import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequestHandler } from './requestHandler.mjs';
import { initialValues } from './requestValidation.mjs';
import { RequestError } from './requestErrors.mjs';

test('concurrent submissions have distinct server IDs linking references, attempts and responses without personal data', async () => {
  const events = [], attempts = [];
  const post = createRequestHandler({
    diagnostic: event => events.push(event),
    security: { rateLimit: async () => {}, verifyCaptcha: async () => {} },
    now: () => new Date('2026-11-07T12:00:00Z'),
    sendNotification: async payload => {
      attempts.push(payload);
      if (payload.values.module === 'Failure') {
        const error = new RequestError(502, 'EMAIL_CONNECTION_FAILED', 'Connection unavailable');
        error.outcome = 'not_sent'; throw error;
      }
    },
    sendStudentConfirmation: async payload => {
      assert.equal(payload.requestId, attempts.find(item => item.reference === payload.reference).requestId);
    },
  });
  const request = module => {
    const form = new FormData();
    const values = { ...initialValues, fullName: 'Private Fixture', email: 'private@example.com', whatsapp: '+94761015198', institute: 'ICBT', course: 'Computing', module, assignmentType: 'Written Assignment', requirements: 'Private guidance requirements', deadline: '2030-01-01', consent: true };
    for (const [key,value] of Object.entries(values)) form.append(key,String(value));
    return new Request('http://localhost/api/requests', { method: 'POST', body: form, headers: { 'X-Request-ID': 'caller-controlled' } });
  };
  const responses = await Promise.all([post(request('Success')), post(request('Failure'))]);
  assert.deepEqual(responses.map(r => r.status), [200,502]);
  const ids = responses.map(r => r.headers.get('X-Request-ID'));
  assert.notEqual(ids[0],ids[1]);
  for (const [index,id] of ids.entries()) {
    assert.match(id,/^[a-f0-9-]{36}$/);
    const trace = events.filter(e => e.requestId === id);
    assert.equal(trace.filter(e => e.event === 'team_attempt').length,1);
    assert.equal(trace.filter(e => e.event === 'team_accepted').length,index === 0 ? 1 : 0);
    assert.equal(trace.at(-1).status,responses[index].status);
    assert.equal(trace.at(-1).reference,attempts.find(a => a.requestId === id).reference);
    assert.equal(trace.at(-1).outcome,index === 0 ? 'accepted' : 'not_sent');
  }
  const logs = JSON.stringify(events);
  for (const privateValue of ['Private Fixture','private@example.com','Private guidance','caller-controlled']) assert.ok(!logs.includes(privateValue));
});

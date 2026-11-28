import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import vm from 'node:vm';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { initialValues } from './requestValidation.mjs';
import * as validation from './requestValidation.mjs';
import { submitRequest } from './submitRequest.mjs';

const require = createRequire(import.meta.url);
const { transformSync } = require('next/dist/compiled/babel/core');
const source = readFileSync(new URL('../components/forms/RequestForm.jsx', import.meta.url), 'utf8');
const code = transformSync(source, { filename: 'RequestForm.jsx', presets: [['next/babel', { 'preset-env': { modules: 'commonjs' } }]], babelrc: false, configFile: false }).code;
const reference = 'AB-12345678-1234-1234-1234-123456789abc';
const values = { ...initialValues, fullName: 'Fixture Student', email: 'fixture@example.com', whatsapp: '+94761015198', institute: 'ICBT', course: 'Computing', module: 'Databases', assignmentType: 'Written Assignment', requirements: 'Please provide feedback on my database design.', deadline: '2030-01-01', consent: true };

function mount(responseBody, status = 200) {
  const states = [], refs = [];
  let stateIndex = 0, refIndex = 0, calls = 0;
  const hooks = { ...React,
    useId: () => 'fixture', useCallback: fn => fn,
    useSyncExternalStore: () => '2026-11-07',
    useRef: initial => { const index = refIndex++; return refs[index] ||= { current: initial }; },
    useState: initial => {
      const index = stateIndex++;
      if (!(index in states)) states[index] = index === 0 ? { ...values } : index === 9 ? 'mock-token' : initial;
      return [states[index], value => { states[index] = typeof value === 'function' ? value(states[index]) : value; }];
    },
  };
  const fixtureModule = { exports: {} };
  vm.runInNewContext(code, {
    exports: fixtureModule.exports, module: fixtureModule, AbortController,
    process: { env: { NEXT_PUBLIC_TURNSTILE_SITE_KEY: 'mock-key' } },
    window: { setTimeout, clearTimeout, requestAnimationFrame: fn => fn() },
    require(name) {
      if (name.startsWith('@babel/runtime/')) return require('next/dist/compiled/' + name);
      if (name === 'react') return hooks;
      if (name === 'next/link') return function MockLink({ href, children, ...props }) {
        return React.createElement('a', { href, ...props }, children);
      };
      if (name === './TurnstileVerification') return () => null;
      if (name === '@/lib/requestValidation.mjs') return validation;
      if (name === '@/lib/submitRequest.mjs') return { submitRequest: (...args) => {
        calls++;
        return submitRequest(...args.slice(0,3), { ...args[3], fetchImpl: async () => Response.json(responseBody, { status }) });
      } };
      return require(name);
    },
  });
  const render = () => { stateIndex = 0; refIndex = 0; return fixtureModule.exports.default(); };
  return { render, calls: () => calls };
}

for (const partial of [false, true]) test(`confirmed ${partial ? 'partial' : 'full'} success replaces form with accessible success screen`, async () => {
  const app = mount({ ok: true, reference, ...(partial ? { confirmationEmail: 'unconfirmed', warning: 'The confirmation email could not be sent. Please do not submit again.' } : {}) });
  const before = app.render(); assert.equal(before.type, 'form');
  await before.props.onSubmit({ preventDefault() {} });
  const screen = app.render();
  assert.equal(screen.type, 'section'); assert.equal(screen.props.tabIndex, -1);
  let focused = false, scrolled = false;
  screen.props.ref({ focus(options) { focused = options.preventScroll; }, scrollIntoView(options) { scrolled = options.block === 'start'; } });
  assert.equal(focused, true); assert.equal(scrolled, true);
  const html = renderToStaticMarkup(screen);
  assert.ok(!html.includes('<form')); assert.ok(!html.includes('type="submit"'));
  assert.ok(html.includes('Request Submitted Successfully!')); assert.ok(html.includes(reference));
  assert.ok(html.includes('Thank you for choosing Assignment Buddy. Our team will contact you soon to discuss your requirements.'));
  assert.match(html, /href="\/"[^>]*>Back to Home/);
  assert.equal(html.includes('The confirmation email could not be sent.'), partial);
  assert.equal(app.calls(), 1);
});

for (const outcome of ['not_sent', 'unknown']) test(`${outcome} keeps form and values with fallback and duplicate safeguards`, async () => {
  const app = mount({ ok: false, outcome, message: 'Existing safe error message' }, 502);
  const form = app.render(); await form.props.onSubmit({ preventDefault() {} });
  const after = app.render(); assert.equal(after.type, 'form');
  const html = renderToStaticMarkup(after);
  assert.ok(html.includes('Fixture Student')); assert.ok(html.includes('fixture@example.com'));
  assert.ok(html.includes('Existing safe error message')); assert.ok(html.includes('Contact us on WhatsApp'));
  assert.ok(!html.includes('Request Submitted Successfully!'));
  assert.equal(html.includes('Submitting again is paused'), outcome === 'unknown');
  if (outcome === 'unknown') { await after.props.onSubmit({ preventDefault() {} }); assert.equal(app.calls(), 1); }
});

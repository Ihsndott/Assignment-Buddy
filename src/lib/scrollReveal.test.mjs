import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import vm from 'node:vm';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const require = createRequire(import.meta.url);
const { transformSync } = require('next/dist/compiled/babel/core');
const source = readFileSync(new URL('../components/ui/ScrollReveal.jsx', import.meta.url), 'utf8');
const code = transformSync(source, { filename: 'ScrollReveal.jsx', presets: [['next/babel', { 'preset-env': { modules: 'commonjs' } }]], babelrc: false, configFile: false }).code;
const fixtureModule = { exports: {} };
vm.runInNewContext(code, { module: fixtureModule, exports: fixtureModule.exports, require(name) { return require(name.startsWith('@babel/runtime/') ? 'next/dist/compiled/' + name : name); } });
const ScrollReveal = fixtureModule.exports.default;

test('entrance enhancements server-render visible semantic content without JavaScript', () => {
  for (const [as, direction] of [['h1','left'],['p','right'],['div','up'],['h2','zoom'],['li','fade'],['article','up']]) {
    const html = renderToStaticMarkup(React.createElement(ScrollReveal, { as, direction, id: 'fixture', className: 'existing-layout' }, 'Visible academic guidance'));
    assert.ok(html.startsWith(`<${as} `));
    assert.ok(html.includes('id="fixture"')); assert.ok(html.includes('existing-layout'));
    assert.ok(html.includes('Visible academic guidance'));
    assert.ok(!html.includes('opacity:0')); assert.ok(!html.includes('visibility:hidden')); assert.ok(!html.includes('display:none'));
  }
});

test('disabled reveal leaves shared request-page footer static with no motion attributes', () => {
  const html = renderToStaticMarkup(React.createElement(ScrollReveal, { disabled: true, direction: 'fade', className: 'existing-footer' }, React.createElement('a', { href: '/' }, 'Home')));
  assert.equal(html, '<div class="existing-footer"><a href="/">Home</a></div>');
});

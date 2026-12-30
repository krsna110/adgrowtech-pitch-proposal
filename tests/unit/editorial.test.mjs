import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CASES } from '../../src/data/work.ts';
import { SERVICES } from '../../src/data/services.ts';
import { initMotion } from '../../src/lib/motion.ts';

test('each public scope has a unique route, source and matching service', () => {
  assert.equal(CASES.length, 6);
  assert.equal(new Set(CASES.map(item => item.slug)).size, 6);
  assert.equal(CASES.filter(item => item.featured).length, 3);
  for (const item of CASES) {
    assert.ok(item.publicScope.trim());
    assert.equal(item.approval, 'public-scope-only');
    assert.equal(new URL(item.source).hostname, 'www.adgrowtech.com');
    assert.ok(SERVICES.some(s => s.slug === item.relatedServiceSlug));
  }
});

test('one-shot motion stops on preference change and leaves static content alone', () => {
  const preference = Object.assign(new EventTarget(), {matches: true});
  let observer;
  class Observer {
    constructor(callback) { observer = this; this.callback = callback; }
    observe(target) { this.target = target; }
    unobserve(target) { assert.equal(target, this.target); this.target = null; }
    disconnect() { this.stopped = true; }
  }
  const classes = new Set();
  const node = {classList: classes};
  globalThis.window = Object.assign(new EventTarget(), {IntersectionObserver: Observer});
  globalThis.IntersectionObserver = Observer;
  globalThis.matchMedia = () => preference;
  globalThis.document = {querySelectorAll: () => [node]};
  initMotion();
  observer.callback([{target: node, isIntersecting: false}]);
  assert.equal(classes.size, 0);
  observer.callback([{target: node, isIntersecting: true}]);
  assert.ok(classes.has('arrived'));
  assert.equal(observer.target, null);
  preference.matches = false;
  preference.dispatchEvent(new Event('change'));
  assert.ok(observer.stopped);
  observer = null;
  initMotion();
  assert.equal(observer, null);
  preference.matches = true;
  initMotion();
  window.dispatchEvent(new Event('pagehide'));
  assert.ok(observer.stopped);
});
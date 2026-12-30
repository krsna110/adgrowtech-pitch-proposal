import assert from 'node:assert/strict';
import { mountSignalField } from './signal-field.js';
class Target {
  listeners = new Map();
  addEventListener(name,fn){this.listeners.set(name,fn)}
  removeEventListener(name,fn){if(this.listeners.get(name)===fn)this.listeners.delete(name)}
  fire(name){this.listeners.get(name)?.()}
}
const media=Object.assign(new Target(),{matches:false});
const win=Object.assign(new Target(),{matchMedia:()=>media,devicePixelRatio:3});
const doc=Object.assign(new Target(),{hidden:false});
globalThis.window=win;globalThis.document=doc;
let handles=new Map(),next=0,arcs=0;let resizeObserver,intersectionObserver;
globalThis.requestAnimationFrame=fn=>{handles.set(++next,fn);return next};
globalThis.cancelAnimationFrame=id=>handles.delete(id);
globalThis.ResizeObserver=class {constructor(fn){resizeObserver=this;this.fn=fn}observe(){}disconnect(){this.disconnected=true}};
globalThis.IntersectionObserver=class {constructor(fn){intersectionObserver=this;this.fn=fn}observe(){}disconnect(){this.disconnected=true}};
window.ResizeObserver=globalThis.ResizeObserver;window.IntersectionObserver=globalThis.IntersectionObserver;
class Canvas {width=0;height=0;style={};getBoundingClientRect(){return {width:1440,height:780}}getContext(){return {clearRect(){},setTransform(){},beginPath(){},arc(){arcs++},fill(){}}}}
globalThis.HTMLCanvasElement=Canvas;
const canvas=new Canvas();
const dispose=mountSignalField(canvas);
assert.equal(canvas.width,2160);assert.equal(canvas.height,1170);assert.equal(arcs,880);assert.equal(handles.size,1);
intersectionObserver.fn([{isIntersecting:false}]);assert.equal(handles.size,0);
intersectionObserver.fn([{isIntersecting:true}]);assert.equal(handles.size,1);
media.matches=true;media.fire('change');assert.equal(handles.size,0);assert.equal(canvas.style.visibility,'hidden');
media.matches=false;media.fire('change');assert.equal(handles.size,1);
doc.hidden=true;doc.fire('visibilitychange');assert.equal(handles.size,0);
doc.hidden=false;doc.fire('visibilitychange');assert.equal(handles.size,1);
dispose();dispose();assert.equal(handles.size,0);assert.equal(win.listeners.size,0);assert.equal(doc.listeners.size,0);assert.equal(media.listeners.size,0);assert.ok(resizeObserver.disconnected&&intersectionObserver.disconnected);
console.log('PASS: deterministic field, max DPR, visibility, reduced motion, tab visibility, disposal');

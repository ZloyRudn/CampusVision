import test from 'node:test';import assert from 'node:assert/strict';import {nodes,edges} from './campus.mjs';import {shortestPath} from './routing.mjs';
test('standard route uses stairs',()=>assert.ok(shortestPath(nodes,edges,'entrance','lab').path.includes('stairs1')));
test('step-free route uses elevator',()=>{let p=shortestPath(nodes,edges,'entrance','lab',true);assert.ok(p.path.includes('lift1'));assert.ok(p.distance>shortestPath(nodes,edges,'entrance','lab').distance)});
test('same landmark',()=>assert.equal(shortestPath(nodes,edges,'lab','lab').distance,0));
test('invalid landmark',()=>assert.equal(shortestPath(nodes,edges,'missing','lab'),null));

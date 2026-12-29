// 실행: node tests/rules.test.mjs
import assert from 'node:assert/strict';
import { freshState, judge, regionOf, speedOf, swayOf, exposed } from '../js/rules.js';
const hit = (r, side, t = 0.5) => ({ r, side, t }), S = freshState;

assert.deepEqual(regionOf('DEF-handL'), { r: 'hand', side: 'L' }); assert.equal(regionOf('DEF-head').r, 'head'); assert.equal(regionOf('DEF-hips').r, 'belly');
assert.equal(judge(S(), [], []).dmg, 0);
assert.ok(judge(S(), [hit('head')], []).kill); assert.ok(judge(S(), [hit('chest')], [{ id: 'heart', d: 0.01 }]).kill);
assert.ok(!judge(S(), [hit('chest')], [{ id: 'lungL', d: 0.01 }]).kill, '폐만 맞으면 산다');

const graze = [{ id: 'femurL', d: 0.012 }], one = judge(S(), [hit('thigh', 'L')], graze); assert.equal(one.state.leg.L, 1); assert.equal(one.cuts.length, 0);
const two = judge(one.state, [hit('thigh', 'L')], graze); assert.equal(two.state.leg.L, 2, '같은 뼈를 두 번 맞으면 잘린다'); assert.equal(two.cuts[0].kind, 'leg');
assert.equal(judge(S(), [hit('shin', 'R')], [{ id: 'tibiaR', d: 0.002 }]).state.leg.R, 2, '정중앙이면 바로 잘린다');
assert.equal(judge(S(), [hit('shin', 'L')], [{ id: 'tibiaL', d: 0.0107 }, { id: 'femurL', d: 0.003 }]).state.leg.L, 2, '무릎은 더 정통으로 맞은 뼈로 판정');
const legless = judge({ ...S(), leg: { L: 2, R: 1 } }, [hit('thigh', 'R')], [{ id: 'femurR', d: 0.01 }]); assert.ok(legless.kill, '두 다리를 잃으면 끝');
const nut = k => ({ id: 'testis' + k, d: 0.01 }); assert.equal(judge(S(), [hit('belly')], [nut('L')]).dmg, 70, '급소 한 쪽'); assert.ok(judge(S(), [hit('thigh', 'L')], [nut('L'), nut('R')]).kill, '두 쪽이 다 터지면 끝');
const s = S(); judge(s, [hit('head')], []); assert.equal(s.hp, 100, '원래 상태를 바꾸지 않는다');

assert.equal(speedOf(S()), 1); assert.ok(speedOf(one.state) < 1 && speedOf({ ...S(), leg: { L: 2, R: 2 } }) > 0); assert.equal(swayOf(S()), 0); assert.ok(swayOf({ ...S(), arm: { L: 1, R: 0 } }) > 0);
assert.ok(exposed({ x: 0, c: 0 }, [{ x: 0, y: 1.2 }])); assert.ok(!exposed({ x: 1.5, c: 0 }, [{ x: -1, y: 1.2 }]));
console.log('rules ok');

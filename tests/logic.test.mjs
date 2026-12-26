import {test} from 'node:test';
import assert from 'node:assert';
import {PLANS,planById,membershipExpiry,isMembershipActive,istWeekWindow,inThisWeek,
 gradeQuiz,quizBadge,trending,canAccess,countdownParts} from '../src/lib/logic.mjs';

test('plan prices match spec',()=>{
  assert.deepEqual(PLANS.map(p=>p.priceInr),[0,19,59,499,1499]);});
test('weekly expiry = +7 days',()=>{
  const exp=membershipExpiry(planById('weekly'),new Date('2026-12-26T00:00:00Z'));
  assert.equal(exp.toISOString().slice(0,10),'2027-01-02');});
test('monthly = 1 calendar month, yearly = 1 calendar year',()=>{
  assert.equal(membershipExpiry(planById('monthly'),new Date('2026-01-31T00:00:00Z')).getMonth(),1);
  assert.equal(membershipExpiry(planById('yearly'),new Date('2026-12-26T00:00:00Z')).getFullYear(),2027);});
test('lifetime has no expiry and stays active',()=>{
  assert.equal(membershipExpiry(planById('lifetime')),null);
  assert.equal(isMembershipActive({plan_id:'lifetime',status:'active',expires_at:null}),true);});
test('early renewal keeps remaining days',()=>{
  const exp=membershipExpiry(planById('weekly'),new Date('2026-12-26T00:00:00Z'),new Date('2027-01-10T00:00:00Z'));
  assert.equal(exp.toISOString().slice(0,10),'2027-01-17');});
test('expired membership loses premium access',()=>{
  const sub={plan_id:'yearly',status:'active',expires_at:'2020-01-01'};
  assert.equal(isMembershipActive(sub),false);
  assert.equal(canAccess({access:'premium',status:'released'},sub),false);
  assert.equal(canAccess({access:'free',status:'released'},null),true);
  assert.equal(canAccess({access:'free',status:'draft'},null),false);});
test('IST week window is Monday-Sunday',()=>{
  const {start,end}=istWeekWindow(new Date('2026-12-26T10:00:00+05:30')); // Saturday IST
  assert.equal(end-start,7*86400000);
  assert.equal(inThisWeek('2026-12-26T05:00:00+05:30',new Date('2026-12-26T10:00:00+05:30')),true);
  assert.equal(inThisWeek('2026-12-01T05:00:00+05:30',new Date('2026-12-26T10:00:00+05:30')),false);});
test('quiz grading + badges',()=>{
  const qs=[{correctIndex:1,xp:20,explanation:'a'},{correctIndex:0,xp:20,explanation:'b'}];
  const r=gradeQuiz(qs,[1,0]);assert.equal(r.scorePct,100);assert.equal(r.badge,'Legendary Reader');assert.equal(r.xp,40);
  assert.equal(quizBadge(80),'Kingdom Guardian');assert.equal(quizBadge(60),'Rising Hero');});
test('trending never invents engagement',()=>{
  assert.deepEqual(trending([{slug:'a',engagement:null},{slug:'b',engagement:0}]),[]);
  assert.equal(trending([{slug:'a',engagement:5},{slug:'b',engagement:9}])[0].slug,'b');});
test('countdown',()=>{const c=countdownParts(new Date(Date.now()+90061000).toISOString());
  assert.equal(c.days,1);assert.equal(c.released,false);});

// Pure business logic — shared by app + tests. No fake metrics anywhere.
export const PLANS = [
  { id:'free', name:'FREE MEMBER', tier:'Free', priceInr:0, days:0, badge:'Standard profile icon',
    benefits:['Free content','Trailers','Free comic previews'] },
  { id:'weekly', name:'WEEKLY — BRONZE', tier:'Bronze', priceInr:19, days:7, badge:'Animated bronze shield',
    benefits:['Premium movies','Premium comics','Exclusive stories','Ad-free experience'] },
  { id:'monthly', name:'MONTHLY — SILVER', tier:'Silver', priceInr:59, days:30, calendarMonths:1, badge:'Animated silver crown',
    benefits:['Premium movies & comics','Exclusive challenges','Early access when configured','Premium profile badge'] },
  { id:'yearly', name:'YEARLY — GOLD', tier:'Gold', priceInr:499, days:365, calendarYears:1, badge:'Glowing golden crown',
    benefits:['Everything in Silver','Exclusive bonus content','Early access when configured','Ad-free experience'] },
  { id:'lifetime', name:'LIFETIME — DIAMOND', tier:'Diamond', priceInr:1499, days:null, badge:'Rotating diamond emblem',
    benefits:['Lifetime premium access','All exclusive content','No scheduled expiry'] },
];
export function planById(id){ return PLANS.find(p=>p.id===id) || null; }

/** Expiry for a plan starting at `start` (Date). Early renewal extends from current expiry. */
export function membershipExpiry(plan, start=new Date(), currentExpiry=null){
  if(!plan || plan.id==='free') return null;
  if(plan.days===null) return null; // lifetime: no expiry
  const base = (currentExpiry && new Date(currentExpiry) > start) ? new Date(currentExpiry) : new Date(start);
  const exp = new Date(base);
  const addMonths=(d,n)=>{const day=d.getDate();d.setDate(1);d.setMonth(d.getMonth()+n);
    const last=new Date(d.getFullYear(),d.getMonth()+1,0).getDate();d.setDate(Math.min(day,last));};
  if(plan.calendarYears) addMonths(exp,plan.calendarYears*12);
  else if(plan.calendarMonths) addMonths(exp,plan.calendarMonths);
  else exp.setDate(exp.getDate()+plan.days);
  return exp;
}
export function isMembershipActive(sub, now=new Date()){
  if(!sub || sub.status!=='active') return false;
  if(sub.plan_id==='lifetime' || sub.expires_at===null) return sub.plan_id!=='free';
  return new Date(sub.expires_at) > now;
}
export function daysRemaining(expiresAt, now=new Date()){
  if(!expiresAt) return null;
  return Math.max(0, Math.ceil((new Date(expiresAt)-now)/86400000));
}
export function expiryReminderDue(expiresAt, now=new Date()){
  const d = daysRemaining(expiresAt, now);
  if(d===null) return null;
  if(d===0) return 'expired'; if([7,3,1].includes(d)) return `${d}-day`; return null;
}
/** Monday..Sunday window containing `date`, in Asia/Kolkata. Returns {start,end} as Dates (UTC instants). */
export function istWeekWindow(date=new Date()){
  const fmt = new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit',weekday:'short'});
  const parts = Object.fromEntries(fmt.formatToParts(date).map(p=>[p.type,p.value]));
  const dow = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].indexOf(parts.weekday);
  // IST midnight of that calendar day = UTC 18:30 previous day
  const istMidnightUtc = Date.UTC(+parts.year, +parts.month-1, +parts.day) - (5*60+30)*60000;
  const start = new Date(istMidnightUtc - dow*86400000);
  return { start, end:new Date(start.getTime()+7*86400000) };
}
export function inThisWeek(releasedAt, now=new Date()){
  if(!releasedAt) return false;
  const {start,end}=istWeekWindow(now); const t=new Date(releasedAt);
  return t>=start && t<end;
}
export function isNew(releasedAt, now=new Date()){ return !!releasedAt && (now-new Date(releasedAt)) < 7*86400000 && new Date(releasedAt)<=now; }
export function countdownParts(target, now=new Date()){
  let ms = Math.max(0, new Date(target)-now);
  const d=Math.floor(ms/86400000); ms-=d*86400000;
  const h=Math.floor(ms/3600000); ms-=h*3600000;
  const m=Math.floor(ms/60000); const s=Math.floor((ms-m*60000)/1000);
  return {days:d,hours:h,minutes:m,seconds:s,released:new Date(target)<=now};
}
export function quizBadge(scorePct){
  if(scorePct>=100) return 'Legendary Reader';
  if(scorePct>=80) return 'Kingdom Guardian';
  if(scorePct>=60) return 'Rising Hero';
  return 'Kingdom Explorer';
}
export function gradeQuiz(questions, answers){
  // questions: [{correctIndex, explanation, xp}] — server-side only shape
  let correct=0, xp=0; const detail=questions.map((q,i)=>{
    const ok = answers[i]===q.correctIndex; if(ok){correct++; xp+=q.xp??10;}
    return {correct:ok, explanation:q.explanation||''};
  });
  const scorePct = questions.length? Math.round(correct/questions.length*100):0;
  return {correct,total:questions.length,scorePct,xp,badge:quizBadge(scorePct),detail};
}
/** Trending only from genuine engagement; items without engagement data are excluded, never invented. */
export function trending(items, limit=12){
  return items.filter(i=>typeof i.engagement==='number' && i.engagement>0)
    .sort((a,b)=>b.engagement-a.engagement).slice(0,limit);
}
export function canAccess(item, sub, now=new Date()){
  if(!item) return false;
  if(item.status && item.status!=='released') return false;
  if(item.access==='free') return true;
  return isMembershipActive(sub, now);
}

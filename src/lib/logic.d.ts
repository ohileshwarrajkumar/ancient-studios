export interface Plan{id:string;name:string;tier:string;priceInr:number;days:number|null;calendarMonths?:number;calendarYears?:number;badge:string;benefits:string[]}
export const PLANS:Plan[];
export function planById(id:string):Plan|null;
export function membershipExpiry(plan:Plan,start?:Date,currentExpiry?:string|Date|null):Date|null;
export function isMembershipActive(sub:any,now?:Date):boolean;
export function daysRemaining(expiresAt:string|null,now?:Date):number|null;
export function expiryReminderDue(expiresAt:string|null,now?:Date):string|null;
export function istWeekWindow(date?:Date):{start:Date;end:Date};
export function inThisWeek(releasedAt:string|null|undefined,now?:Date):boolean;
export function isNew(releasedAt:string|null|undefined,now?:Date):boolean;
export function countdownParts(target:string,now?:Date):{days:number;hours:number;minutes:number;seconds:number;released:boolean};
export function quizBadge(scorePct:number):string;
export function gradeQuiz(q:any[],a:number[]):any;
export function trending<T extends {engagement?:number|null}>(items:T[],limit?:number):T[];
export function canAccess(item:any,sub:any,now?:Date):boolean;

import {NextResponse} from 'next/server';
import {QUIZZES,publicQuiz} from '@/lib/quiz-server';
import {gradeQuiz} from '@/lib/logic.mjs';
import {supabaseServer} from '@/lib/supabase/server';
export async function GET(_:Request,{params}:{params:Promise<{id:string}>}){
 const {id}=await params;const q=publicQuiz(id);
 return q?NextResponse.json(q):NextResponse.json({error:'no_quiz'},{status:404});}
export async function POST(req:Request,{params}:{params:Promise<{id:string}>}){
 const {id}=await params;const quiz=QUIZZES[id];
 if(!quiz)return NextResponse.json({error:'no_quiz'},{status:404});
 const {answers}=await req.json().catch(()=>({answers:[]}));
 if(!Array.isArray(answers))return NextResponse.json({error:'bad_answers'},{status:400});
 const result=gradeQuiz(quiz.questions,answers); // server-side validation
 let saved=false;
 const sb=await supabaseServer();
 if(sb){const {data:{user}}=await sb.auth.getUser();
   if(user){ // anti-farming: XP only for first attempt per quiz per day (unique index in DB too)
     const {error}=await sb.from('quiz_attempts').insert({user_id:user.id,quiz_key:id,
       score_pct:result.scorePct,xp_earned:result.xp,badge:result.badge});
     saved=!error;}}
 return NextResponse.json({...result,saved});}

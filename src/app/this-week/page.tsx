'use client';
import Listing from '@/components/listing';
import {CONTENT} from '@/lib/data';
import {inThisWeek} from '@/lib/logic.mjs';
export default function Page(){
 const items=CONTENT.filter(c=>c.status==='released'&&inThisWeek(c.releasedAt));
 return <Listing title="This Week's Releases" sub="Monday–Sunday (Asia/Kolkata) • movies, chapters, stories, episodes, trailers, events" items={items}/>;}

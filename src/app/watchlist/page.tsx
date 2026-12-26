'use client';
import {CONTENT} from '@/lib/data';
import {PosterCard,SectionTitle,useLocalList} from '@/components/ui';
export default function Page(){
 const {list}=useLocalList('as_watchlist');
 const items=CONTENT.filter(c=>list.includes(c.slug));
 return (<div><SectionTitle sub="Saved movies, comics & stories">My Watchlist</SectionTitle>
  {items.length?<div className="flex flex-wrap gap-4 px-4 py-6 sm:px-8">{items.map(i=><PosterCard key={i.slug} item={i}/>)}</div>
   :<p className="px-4 py-6 text-mist sm:px-8">Empty. Tap + on any poster to save it here.</p>}</div>);
}

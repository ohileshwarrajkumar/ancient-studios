import {notFound} from 'next/navigation';
import Detail from '@/components/detail';
import {bySlug} from '@/lib/data';


export default async function Page({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params; const item=bySlug(slug); if(!item) notFound();
  return <Detail item={item}></Detail>;
}

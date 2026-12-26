import Listing from '@/components/listing';
import {CONTENT} from '@/lib/data';
export default function Page(){return <Listing title="Movies" sub="Ancient Studios films — drafts stay hidden from public release until admin confirms." items={CONTENT.filter(c=>c.type==='movie')}/>;}

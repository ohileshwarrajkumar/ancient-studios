import Listing from '@/components/listing';
import {CONTENT} from '@/lib/data';
export default function Page(){return <Listing title="Trailers" sub="Official trailers & teasers." items={CONTENT.filter(c=>c.type==='trailer')}/>;}

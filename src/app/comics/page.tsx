import Listing from '@/components/listing';
import {CONTENT} from '@/lib/data';
export default function Page(){return <Listing title="Comics Library" sub="All • Latest • This Week • Superhero • Action • Mystery • Mythology • Premium • Free • Continue Reading • Coming Soon" items={CONTENT.filter(c=>c.type==='comic')}/>;}

import Listing from '@/components/listing';
import {CONTENT} from '@/lib/data';
export default function Page(){return <Listing title="Stories" sub="Tamil & English written stories." items={CONTENT.filter(c=>c.type==='story')}/>;}

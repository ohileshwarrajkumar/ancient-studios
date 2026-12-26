import Listing from '@/components/listing';
import {CONTENT} from '@/lib/data';
export default function Page(){return <Listing title="Web Series" sub="Seasons & episodes with continue watching." items={CONTENT.filter(c=>c.type==='series')}/>;}

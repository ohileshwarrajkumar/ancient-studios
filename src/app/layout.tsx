import type {Metadata,Viewport} from 'next';
import './globals.css';
import Shell from '@/components/shell';
export const metadata:Metadata={title:'ANCIENT STUDIOS — Every Frame Creates an Emotion',
 description:'OTT streaming, digital comics, stories and games by Ohileshwar Rajkumar. Kaala Rajiyam universe.',
 manifest:'/manifest.webmanifest',icons:{icon:'/icon.svg'}};
export const viewport:Viewport={themeColor:'#050505',width:'device-width',initialScale:1};
export default function RootLayout({children}:{children:React.ReactNode}){
 return (<html lang="en"><body><Shell>{children}</Shell>
 <script dangerouslySetInnerHTML={{__html:`if('serviceWorker' in navigator){addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(()=>{}))}`}}/>
 </body></html>);}

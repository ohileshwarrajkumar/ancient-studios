// Preview seed catalogue. In production these rows live in Supabase (see supabase/migrations)
// and are edited from /admin. Projects start as DRAFTS until the admin confirms release status.
// Book order is deliberate: Book 1 shows Rudhran like a villain; Book 2 explains why.
export type ContentType='movie'|'series'|'comic'|'story'|'trailer'|'game';
export type Access='free'|'premium';
export type Status='draft'|'released'|'coming-soon'|'in-development'|'pre-production'|'in-production'|'post-production'|'scheduled'|'delayed';
export interface ContentItem{
  slug:string; title:string; type:ContentType; universe?:string; access:Access; status:Status;
  poster:string; backdrop:string; year?:number; language:string; duration?:string; chapters?:number;
  genre:string; age?:string; description:string; director?:string; cast?:string[];
  releasedAt?:string|null; releaseDate?:string|null; engagement?:number|null; // null = no real data yet
  videoUrl?:string|null; trailerUrl?:string|null; issue?:string; creator?:string; characters?:string[];
  seasons?:{season:number;episodes:{n:number;title:string;desc:string;thumb:string}[]}[];
}
const daysAgo=(n:number)=>new Date(Date.now()-n*86400000).toISOString();
const daysAhead=(n:number)=>new Date(Date.now()+n*86400000).toISOString();
export const CHARACTERS=[
 {slug:'rudhran',name:'Rudhran',role:'The Buried King',universe:'KAALA RAJIYAM',desc:'Shown first like a villain — Book 2 reveals why he became that way.',img:'/images/rudhran-cover.jpg'},
 {slug:'ravindran',name:'Ravindran',role:'Hero of The Buried Kingdom',universe:'KAALA RAJIYAM',desc:'The man who walks into the buried kingdom to uncover the truth.',img:'/images/kaala-cover.jpg'},
 {slug:'mayasuran',name:'Mayasuran',role:'The Mastermind',universe:'KAALA RAJIYAM',desc:'The shadow behind the empire’s fall.',img:'/images/characters.jpg'},
 {slug:'nandhini',name:'Nandhini',role:'Heart of Rudhran’s past',universe:'KAALA RAJIYAM',desc:'The love and loss that shaped a king.',img:'/images/sample1.jpg'},
 {slug:'sivanathan',name:'Sivanathan',role:'Father of Rudhran',universe:'KAALA RAJIYAM',desc:'A Shiva devotee whose values live on in his son.',img:'/images/sample2.jpg'},
 {slug:'sivagami',name:'Sivagami',role:'Mother of Rudhran',universe:'KAALA RAJIYAM',desc:'The strength behind the family.',img:'/images/sample1.jpg'},
 {slug:'thirumoorthy',name:'Thirumoorthy',role:'Keeper of secrets',universe:'KAALA RAJIYAM',desc:'Knows what happened in 1998.',img:'/images/characters.jpg'},
 {slug:'meenakshi',name:'Meenakshi',role:'Voice of the people',universe:'KAALA RAJIYAM',desc:'Stands between the kingdom and its fall.',img:'/images/sample2.jpg'},
 {slug:'muthuvel-pandian',name:'Muthuvel Pandian',role:'Power of the border',universe:'KAALA RAJIYAM',desc:'Mining, money and fear on the Kerala–Tamil Nadu border.',img:'/images/kaala-cover.jpg'},
 {slug:'devaraj',name:'Devaraj',role:'The final reveal',universe:'KAALA RAJIYAM',desc:'Appears only at the end. His arrival changes everything.',img:'/images/characters.jpg'},
 {slug:'agniyan',name:'Agniyan',role:'The Living Fire',universe:'SUPERHERO UNIVERSE',desc:'A hero born of fire.',img:'/images/sample1.jpg'},
 {slug:'prahari',name:'Prahari',role:'The First Watch',universe:'SUPERHERO UNIVERSE',desc:'The first guardian of the night.',img:'/images/sample2.jpg'},
];
export const CONTENT:ContentItem[]=[
 {slug:'the-buried-kingdom',title:'KAALA RAJIYAM — Book 1: THE BURIED KINGDOM',type:'comic',universe:'KAALA RAJIYAM',access:'free',status:'released',
  poster:'/images/kaala-cover.jpg',backdrop:'/images/characters.jpg',year:2026,language:'Tamil / English',chapters:1,genre:'Gangster / Crime / Mystery',
  description:'Ravindran enters a buried kingdom where Rudhran first appears like a ketavan — a villain. The mystery begins here. (80 pages)',
  creator:'Ohileshwar Rajkumar',issue:'Book 1',characters:['Ravindran','Rudhran','Mayasuran','Meenakshi','Thirumoorthy','Devaraj'],
  releasedAt:daysAgo(2),engagement:null},
 {slug:'rudhran-birth-of-a-king',title:'RUDHRAN — THE BIRTH OF A KING (Book 2)',type:'comic',universe:'KAALA RAJIYAM',access:'premium',status:'released',
  poster:'/images/rudhran-cover.jpg',backdrop:'/images/characters.jpg',year:2026,language:'Tamil / English',chapters:10,genre:'Origin / Drama / Crime',
  description:'Why did Rudhran become that way? Childhood, Sivanathan & Sivagami, Nandhini, tragedy, Shiva devotion — and the transformation. (100 pages / 10 chapters)',
  creator:'Ohileshwar Rajkumar',issue:'Book 2',characters:['Rudhran','Nandhini','Sivanathan','Sivagami'],
  releasedAt:daysAgo(1),engagement:null},
 {slug:'kaala-rajiyam-part-1',title:'Kaala Rajiyam Part 1',type:'movie',universe:'KAALA RAJIYAM',access:'premium',status:'draft',
  poster:'/images/kaala-cover.jpg',backdrop:'/images/characters.jpg',language:'Tamil',genre:'Gangster / Crime',
  description:'Draft project — release status to be confirmed by admin. Kerala–Tamil Nadu border mining empire, 1998 prison mystery.',
  director:'Ohileshwar Rajkumar',cast:['Rudhran','Ravindran','Mayasuran'],releasedAt:null,engagement:null,videoUrl:null,trailerUrl:'/videos/ancient-studios-intro.mp4'},
 {slug:'kaala-rajiyam-part-2',title:'Kaala Rajiyam Part 2',type:'movie',universe:'KAALA RAJIYAM',access:'premium',status:'draft',
  poster:'/images/rudhran-cover.jpg',backdrop:'/images/characters.jpg',language:'Tamil',genre:'Gangster / Crime',
  description:'Draft project — release status to be confirmed by admin.',director:'Ohileshwar Rajkumar',releasedAt:null,engagement:null},
 {slug:'kaala-rajiyam-part-3',title:'Kaala Rajiyam Part 3',type:'movie',universe:'KAALA RAJIYAM',access:'premium',status:'draft',
  poster:'/images/characters.jpg',backdrop:'/images/kaala-cover.jpg',language:'Tamil',genre:'Gangster / Crime',
  description:'Draft project — release status to be confirmed by admin.',director:'Ohileshwar Rajkumar',releasedAt:null,engagement:null},
 {slug:'agniyan-living-fire',title:'AGNIYAN — THE LIVING FIRE',type:'movie',universe:'SUPERHERO UNIVERSE',access:'premium',status:'in-development',
  poster:'/images/sample1.jpg',backdrop:'/images/sample1.jpg',language:'Tamil',genre:'Superhero',
  description:'In development. A hero born of living fire.',director:'Ohileshwar Rajkumar',releaseDate:daysAhead(90),releasedAt:null,engagement:null},
 {slug:'agniyan-project-zero',title:'AGNIYAN — PROJECT ZERO',type:'series',universe:'SUPERHERO UNIVERSE',access:'premium',status:'pre-production',
  poster:'/images/sample2.jpg',backdrop:'/images/sample2.jpg',language:'Tamil',genre:'Superhero / Sci-Fi',
  description:'Pre-production. The experiment that started everything.',
  seasons:[{season:1,episodes:[{n:1,title:'Episode 1 — Zero Hour',desc:'Draft episode listing.',thumb:'/images/sample2.jpg'}]}],
  releaseDate:daysAhead(150),releasedAt:null,engagement:null},
 {slug:'prahari-first-watch',title:'PRAHARI — THE FIRST WATCH',type:'comic',universe:'SUPERHERO UNIVERSE',access:'free',status:'coming-soon',
  poster:'/images/sample2.jpg',backdrop:'/images/sample1.jpg',language:'Tamil / English',genre:'Superhero / Mythology',chapters:1,
  description:'Coming soon — the first guardian takes his watch.',creator:'Ohileshwar Rajkumar',
  releaseDate:daysAhead(30),releasedAt:null,engagement:null},
 {slug:'ancient-studios-trailer',title:'ANCIENT STUDIOS — Official Intro Trailer',type:'trailer',access:'free',status:'released',
  poster:'/images/characters.jpg',backdrop:'/images/characters.jpg',language:'Tamil / English',duration:'0:08',genre:'Studio Trailer',
  description:'Every Frame Creates an Emotion.',releasedAt:daysAgo(3),engagement:null,videoUrl:'/videos/ancient-studios-intro.mp4'},
 {slug:'buried-kingdom-story',title:'The Buried Kingdom — Written Story',type:'story',universe:'KAALA RAJIYAM',access:'free',status:'released',
  poster:'/images/kaala-cover.jpg',backdrop:'/images/characters.jpg',language:'Tamil / English',chapters:3,genre:'Crime / Mystery',
  description:'Read the story in Tamil and English with dark / sepia reading modes.',creator:'Ohileshwar Rajkumar',
  releasedAt:daysAgo(4),engagement:null},
 {slug:'rudhran-story',title:'Rudhran — Written Story (Premium)',type:'story',universe:'KAALA RAJIYAM',access:'premium',status:'released',
  poster:'/images/rudhran-cover.jpg',backdrop:'/images/characters.jpg',language:'Tamil / English',chapters:10,genre:'Origin / Drama',
  description:'Premium written edition of Rudhran’s origin.',creator:'Ohileshwar Rajkumar',
  releasedAt:daysAgo(5),engagement:null},
 {slug:'guess-the-character',title:'Guess the Character — Kaala Rajiyam',type:'game',universe:'KAALA RAJIYAM',access:'free',status:'released',
  poster:'/images/characters.jpg',backdrop:'/images/characters.jpg',language:'Tamil / English',genre:'Quiz Game',
  description:'Test your knowledge and earn XP.',releasedAt:daysAgo(2),engagement:null},
];
export const bySlug=(s:string)=>CONTENT.find(c=>c.slug===s);
export const STORY_CHAPTERS:Record<string,{n:number;title:string;en:string;ta:string;access:Access}[]>={
 'buried-kingdom-story':[
  {n:1,title:'Chapter 1 — The Border',access:'free',
   en:'On the Kerala–Tamil Nadu border, red earth hid black secrets. Ravindran arrived with one question: what really happened in 1998?',
   ta:'கேரளா–தமிழ்நாடு எல்லையில், சிவப்பு மண் கருப்பு ரகசியங்களை மறைத்தது. ரவீந்திரன் ஒரே கேள்வியுடன் வந்தான்: 1998-ல் உண்மையில் என்ன நடந்தது?'},
  {n:2,title:'Chapter 2 — The Villain Appears',access:'free',
   en:'Then Rudhran appeared — and everyone called him a ketavan, a villain. But Ravindran saw something else in his eyes.',
   ta:'அப்போது ருத்ரன் தோன்றினான் — எல்லோரும் அவனை கெட்டவன் என்றனர். ஆனால் ரவீந்திரன் அவன் கண்களில் வேறொன்றைக் கண்டான்.'},
  {n:3,title:'Chapter 3 — Mayasuran’s Shadow',access:'premium',
   en:'Behind every fall stands a mastermind. Mayasuran had planned it all — almost.',
   ta:'ஒவ்வொரு வீழ்ச்சிக்கும் பின்னால் ஒரு மூளை இருக்கும். மாயாசுரன் எல்லாவற்றையும் திட்டமிட்டிருந்தான் — கிட்டத்தட்ட.'}],
 'rudhran-story':[
  {n:1,title:'Chapter 1 — Sivanathan’s Son',access:'premium',
   en:'Before the kingdom feared Rudhran, he was Sivanathan and Sivagami’s son, a boy who prayed to Shiva every morning.',
   ta:'ராஜ்ஜியம் ருத்ரனை அஞ்சுவதற்கு முன், அவன் சிவநாதன்–சிவகாமியின் மகன்; தினமும் காலை சிவனை வணங்கும் சிறுவன்.'}],
};
export const READER_PAGES:Record<string,string[]>={
 'the-buried-kingdom':['/images/kaala-cover.jpg','/images/characters.jpg','/images/sample1.jpg','/images/sample2.jpg'],
 'rudhran-birth-of-a-king':['/images/rudhran-cover.jpg','/images/characters.jpg','/images/sample1.jpg','/images/sample2.jpg'],
 'prahari-first-watch':['/images/sample2.jpg','/images/sample1.jpg'],
};
export const UNIVERSES=[
 {slug:'kaala-rajiyam',name:'KAALA RAJIYAM — THE FALL OF AN EMPIRE',desc:'Kerala–Tamil Nadu border mining, a 1998 prison mystery, and a king shown first as a villain.'},
 {slug:'superhero',name:'SUPERHERO UNIVERSE',desc:'Agniyan, the Living Fire. Prahari, the First Watch.'},
];

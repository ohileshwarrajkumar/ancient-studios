// SERVER ONLY — correct answers never ship to the browser.
export const QUIZZES:Record<string,{id:string;title:string;questions:{q:string;options:string[];correctIndex:number;explanation:string;xp:number}[]}>={
 'the-buried-kingdom':{id:'the-buried-kingdom',title:'TEST YOUR KNOWLEDGE — The Buried Kingdom',questions:[
  {q:'In Book 1, how is Rudhran first shown?',options:['Like a hero','Like a villain (ketavan)','Like a comedian','He never appears'],correctIndex:1,explanation:'Book 1 shows Rudhran like a villain; Book 2 explains why.',xp:20},
  {q:'Who is the hero who enters the buried kingdom?',options:['Mayasuran','Devaraj','Ravindran','Muthuvel Pandian'],correctIndex:2,explanation:'Ravindran is the hero of The Buried Kingdom.',xp:20},
  {q:'Who is the mastermind behind the fall?',options:['Meenakshi','Mayasuran','Thirumoorthy','Nandhini'],correctIndex:1,explanation:'Mayasuran is the mastermind.',xp:20},
  {q:'Where is the empire set?',options:['Chennai city','Kerala–Tamil Nadu border mining region','Delhi','Sri Lanka'],correctIndex:1,explanation:'The border mining region is the kingdom.',xp:20},
  {q:'True or False: Devaraj appears only at the end.',options:['True','False','Only in Book 2','Never'],correctIndex:0,explanation:'True — Devaraj’s arrival is the final reveal.',xp:20}]},
 'rudhran-birth-of-a-king':{id:'rudhran-birth-of-a-king',title:'TEST YOUR KNOWLEDGE — Rudhran',questions:[
  {q:'Who are Rudhran’s parents?',options:['Sivanathan & Sivagami','Devaraj & Meenakshi','Mayasuran & Nandhini','Thirumoorthy & Sivagami'],correctIndex:0,explanation:'Sivanathan and Sivagami.',xp:25},
  {q:'Which god is Rudhran devoted to?',options:['Vishnu','Shiva','Murugan','Brahma'],correctIndex:1,explanation:'His Shiva devotion shapes him.',xp:25},
  {q:'How many chapters does Book 2 have?',options:['5','10','20','3'],correctIndex:1,explanation:'100 pages / 10 chapters.',xp:25},
  {q:'What does Book 2 explain?',options:['A new villain','Why Rudhran became the way he is','A comedy track','Nothing'],correctIndex:1,explanation:'Book 2 is Rudhran’s origin.',xp:25}]},
};
export const publicQuiz=(id:string)=>{const q=QUIZZES[id];if(!q)return null;
 return {id:q.id,title:q.title,questions:q.questions.map(({q,options})=>({q,options}))};};

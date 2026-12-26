import type { Config } from 'tailwindcss';
export default {content:['./src/**/*.{ts,tsx}'],theme:{extend:{
 colors:{ink:'#050505',coal:'#101010',gold:'#D4AF37',lightgold:'#FFD700',crimson:'#760D16',mist:'#B8B8B8'},
 fontFamily:{cinzel:['Cinzel','serif'],inter:['Inter','system-ui','sans-serif'],tamil:['"Noto Sans Tamil"','sans-serif']},
 boxShadow:{gold:'0 0 32px rgba(212,175,55,.35)'}}},plugins:[]} satisfies Config;

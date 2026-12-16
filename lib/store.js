import seed from "./seed.js";
export async function getContent(env){
 const raw=env.CONTENT?await env.CONTENT.get("content"):null;
 if(raw){try{return JSON.parse(raw)}catch(e){}}
 return JSON.parse(JSON.stringify(seed));
}
export async function getCodes(env){const raw=await env.CONTENT.get("codes");try{return raw?JSON.parse(raw):{}}catch(e){return{}}}
// What a student without a valid unlock gets: paid pages keep their name and counts, not their lessons or questions.
export function studentView(c,full){
 const free=new Set(c.levels.filter(l=>l.free).map(l=>l.id));
 const s=c.settings||{};
 return{full:!!full,settings:{site_title:s.site_title||"Maths practice",payment_link:s.payment_link||"",price_text:s.price_text||""},
  levels:c.levels,
  pages:c.pages.map(p=>full||free.has(p.level)?Object.assign({},p,{question_count:p.questions.length}):
   {id:p.id,level:p.level,name:p.name,lessons:[],questions:[],homework:[],question_count:p.questions.length,locked:true})};
}

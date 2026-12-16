// Checks a content file before it is saved. Used by the admin page and by the server.
export function problems(c){
 const P=[];if(!c||typeof c!=="object")return["The file is not a JSON object."];
 if(!Array.isArray(c.levels)||!c.levels.length)P.push("levels is missing.");
 if(!Array.isArray(c.pages))return P.concat("pages is missing.");
 const lv=new Set((c.levels||[]).map(l=>l.id)),ids=new Set();
 c.pages.forEach((p,i)=>{const n=`Page ${i+1} (${p&&p.name||"no name"})`;
  if(!p||typeof p.id!=="string"||!/^[a-z0-9_-]+$/i.test(p.id))return P.push(`${n}: id must be letters or numbers.`);
  if(ids.has(p.id))P.push(`${n}: id "${p.id}" is used twice.`);ids.add(p.id);
  if(!lv.has(p.level))P.push(`${n}: level "${p.level}" is not one of ${[...lv].join(", ")}.`);
  if(!p.name)P.push(`${n}: needs a name.`);
  const V=Array.isArray(p.lessons)?p.lessons:[];if(!V.length)P.push(`${n}: needs at least one lesson.`);
  V.forEach((v,j)=>{const m=`${n}, lesson ${j+1}`;if(!v||!v.title||!v.explain)P.push(`${m}: needs a title and an explanation.`);
   if(!v||!Array.isArray(v.steps)||!v.steps.length||v.steps.some(x=>typeof x!=="string"||!x.trim()))P.push(`${m}: needs at least one worked step.`);
   if(v&&v.my_video_url&&!/^https:\/\/[^\s"<>]+$/i.test(v.my_video_url))P.push(`${m}: your video link must start with https://`)});
  (Array.isArray(p.questions)?p.questions:(P.push(`${n}: questions must be a list.`),[])).forEach((q,j)=>{const m=`${n}, question ${j+1}`;
   if(![1,2,3].includes(q.difficulty))P.push(`${m}: difficulty must be 1, 2 or 3.`);
   if(!q.question||!q.correct||!q.worked_answer)P.push(`${m}: needs question, correct and worked_answer.`);
   if(!Array.isArray(q.wrong)||q.wrong.length!==3)P.push(`${m}: needs exactly 3 wrong answers.`);
   else if(new Set([q.correct,...q.wrong]).size!==4)P.push(`${m}: the 4 answers must all be different.`);
   if(!Array.isArray(q.wrong_explain)||q.wrong_explain.length!==3)P.push(`${m}: needs 3 wrong_explain entries.`);
   else q.wrong_explain.forEach((w,k)=>{if(!w||!w.mistake)P.push(`${m}: wrong answer ${k+1} needs a mistake.`);if(!w||!Number.isInteger(w.lesson)||w.lesson<1||w.lesson>V.length)P.push(`${m}: wrong answer ${k+1} points to lesson ${w&&w.lesson}, but the page has ${V.length}.`)})});
  if(p.homework!=null&&!Array.isArray(p.homework))P.push(`${n}: homework must be a list.`);
  (Array.isArray(p.homework)?p.homework:[]).forEach((h,j)=>{if(!h||!h.question||!h.answer)P.push(`${n}, homework ${j+1}: needs question and answer.`)});
 });
 const s=c.settings||{};
 if(s.payment_link&&!/^https:\/\//i.test(s.payment_link))P.push("The payment link must start with https://");
 return P;
}

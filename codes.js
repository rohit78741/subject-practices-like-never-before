import {json} from "../../../lib/util.js";
import {getCodes} from "../../../lib/store.js";
const ALPH="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const rand=n=>{const b=crypto.getRandomValues(new Uint8Array(n));return[...b].map(x=>ALPH[x%ALPH.length]).join("")};
export async function onRequestGet({env}){return json({codes:await getCodes(env)})}
export async function onRequestPost({request,env}){
 let body;try{body=await request.json()}catch(e){return json({error:"Bad request"},400)}
 const codes=await getCodes(env);
 if(body.action==="add"){
  if(Object.keys(codes).length>=5000)return json({error:"Too many codes."},400);
  const id=rand(10),code=`ENG-${rand(4)}-${rand(4)}`;
  codes[id]={code,note:String(body.note||"").slice(0,80),created:new Date().toISOString()};
  await env.CONTENT.put("codes",JSON.stringify(codes));return json({ok:true,id,code,codes});
 }
 if(body.action==="remove"){delete codes[String(body.id)];await env.CONTENT.put("codes",JSON.stringify(codes));return json({ok:true,codes})}
 return json({error:"Unknown action"},400);
}

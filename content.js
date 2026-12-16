import {json} from "../../../lib/util.js";
import {getContent} from "../../../lib/store.js";
import {problems} from "../../../public/admin/validate.js";
export async function onRequestGet({env}){
 const c=await getContent(env);const prev=await env.CONTENT.get("content:prev");
 return json({content:c,can_undo:!!prev,saved_at:(await env.CONTENT.get("content:saved_at"))||null});
}
export async function onRequestPut({request,env}){
 const text=await request.text();
 if(text.length>2_000_000)return json({error:"The content is too big (over 2 MB)."},413);
 let body;try{body=JSON.parse(text)}catch(e){return json({error:"Not valid JSON."},400)}
 if(body&&body.undo){const prev=await env.CONTENT.get("content:prev");if(!prev)return json({error:"Nothing to undo."},400);
  await env.CONTENT.put("content",prev);await env.CONTENT.delete("content:prev");return json({ok:true,content:JSON.parse(prev)})}
 const c=body&&body.content;const P=problems(c);if(P.length)return json({error:"Not saved.",problems:P},422);
 const cur=(await env.CONTENT.get("content"))||JSON.stringify(await getContent(env));await env.CONTENT.put("content:prev",cur);
 await env.CONTENT.put("content",JSON.stringify(c));
 const at=new Date().toISOString();await env.CONTENT.put("content:saved_at",at);
 return json({ok:true,saved_at:at,can_undo:true});
}

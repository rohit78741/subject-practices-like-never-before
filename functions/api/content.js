import {json,verify} from "../../lib/util.js";
import {getContent,getCodes,studentView} from "../../lib/store.js";
export async function onRequestGet({request,env}){
 const c=await getContent(env);
 let full=false;
 const auth=request.headers.get("authorization")||"";
 if(auth.startsWith("Bearer ")&&env.SESSION_SECRET&&env.CONTENT){
  const p=await verify(env.SESSION_SECRET,auth.slice(7));
  if(p&&p.t==="unlock"){const codes=await getCodes(env);full=!!codes[p.c]}
 }
 return json(studentView(c,full));
}

import {json,verify,cookie,setupProblem,signingKey} from "../../../lib/util.js";
export async function onRequest({request,env,next}){
 const bad=setupProblem(env);if(bad)return json({error:"Setup not finished: "+bad},503);
 const url=new URL(request.url);
 if(request.method!=="GET"){
  const origin=request.headers.get("origin");
  if(origin&&origin!==url.origin)return json({error:"Wrong origin"},403);
  if(!(request.headers.get("content-type")||"").includes("application/json"))return json({error:"Send JSON"},415);
 }
 if(url.pathname==="/api/admin/login")return next();
 const p=await verify(await signingKey(env),cookie(request,"admin"));
 if(!p||p.t!=="admin")return json({error:"Please log in."},401);
 return next();
}

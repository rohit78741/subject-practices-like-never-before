import {json,sign,limited,setupProblem,signingKey} from "../../lib/util.js";
import {getCodes} from "../../lib/store.js";
export async function onRequestPost({request,env}){
 const bad=setupProblem(env);if(bad)return json({error:"The site isn't set up yet."},503);
 if(await limited(env,request,"unlock",20,900))return json({error:"Too many tries. Wait 15 minutes."},429);
 let body;try{body=await request.json()}catch(e){return json({error:"Bad request"},400)}
 const code=String(body&&body.code||"").trim().toUpperCase();
 if(!code||code.length>40)return json({error:"That code doesn't match."},400);
 const codes=await getCodes(env);
 const id=Object.keys(codes).find(k=>codes[k].code===code);
 if(!id)return json({error:"That code doesn't match."},403);
 const token=await sign(await signingKey(env),{t:"unlock",c:id,exp:Math.floor(Date.now()/1000)+365*86400});
 return json({token});
}

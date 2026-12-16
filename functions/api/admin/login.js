import {json,sign,sameText,limited,clearLimit,signingKey} from "../../../lib/util.js";
export async function onRequestPost({request,env}){
 if(await limited(env,request,"login",8,900))return json({error:"Too many wrong tries. Wait 15 minutes."},429);
 let body;try{body=await request.json()}catch(e){return json({error:"Bad request"},400)}
 if(!(await sameText(String(body&&body.password||""),env.ADMIN_PASSWORD)))return json({error:"Wrong password."},403);
 await clearLimit(env,request,"login");
 const hours=12;const token=await sign(await signingKey(env),{t:"admin",exp:Math.floor(Date.now()/1000)+hours*3600});
 const secure=new URL(request.url).protocol==="https:"?"; Secure":"";
 return json({ok:true},200,{"set-cookie":`admin=${token}; Path=/api/admin; HttpOnly; SameSite=Strict; Max-Age=${hours*3600}${secure}`});
}

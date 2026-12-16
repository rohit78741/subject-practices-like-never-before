const enc=new TextEncoder();
const b64u=buf=>btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
const fromB64u=s=>{s=s.replace(/-/g,"+").replace(/_/g,"/");while(s.length%4)s+="=";return Uint8Array.from(atob(s),c=>c.charCodeAt(0))};
async function key(secret){return crypto.subtle.importKey("raw",enc.encode(secret),{name:"HMAC",hash:"SHA-256"},false,["sign","verify"])}
export async function sign(secret,payload){
 const body=b64u(enc.encode(JSON.stringify(payload)));
 const sig=b64u(await crypto.subtle.sign("HMAC",await key(secret),enc.encode(body)));
 return body+"."+sig;
}
export async function verify(secret,token){
 if(!secret||typeof token!=="string"||token.length>2000)return null;
 const [body,sig]=token.split(".");if(!body||!sig)return null;
 let ok=false;try{ok=await crypto.subtle.verify("HMAC",await key(secret),fromB64u(sig),enc.encode(body))}catch(e){return null}
 if(!ok)return null;
 let p;try{p=JSON.parse(new TextDecoder().decode(fromB64u(body)))}catch(e){return null}
 if(!p||typeof p.exp!=="number"||p.exp<Date.now()/1000)return null;
 return p;
}
export async function sameText(a,b){ // compares without leaking timing
 const h=async s=>new Uint8Array(await crypto.subtle.digest("SHA-256",enc.encode(String(s))));
 const x=await h(a),y=await h(b);let d=0;for(let i=0;i<x.length;i++)d|=x[i]^y[i];return d===0;
}
export const json=(data,status=200,headers={})=>new Response(JSON.stringify(data),{status,headers:Object.assign({"content-type":"application/json; charset=utf-8","cache-control":"no-store"},headers)});
export function cookie(req,name){const c=req.headers.get("cookie")||"";for(const part of c.split(/;\s*/)){const i=part.indexOf("=");if(i>0&&part.slice(0,i)===name)return decodeURIComponent(part.slice(i+1))}return null}
export function setupProblem(env){
 if(!env.CONTENT)return"The KV namespace is not bound yet. Add a KV binding named CONTENT and redeploy.";
 if(!env.ADMIN_PASSWORD||env.ADMIN_PASSWORD.length<12)return"ADMIN_PASSWORD is missing or shorter than 12 characters.";
 return null;
}
// counts attempts per IP in KV; returns true when over the limit
export async function limited(env,req,bucket,max,windowSec){
 const ip=req.headers.get("cf-connecting-ip")||"local";const k=`rl:${bucket}:${ip}`;
 const n=parseInt(await env.CONTENT.get(k)||"0",10);
 if(n>=max)return true;
 await env.CONTENT.put(k,String(n+1),{expirationTtl:Math.max(60,windowSec)});
 return false;
}
export async function clearLimit(env,req,bucket){const ip=req.headers.get("cf-connecting-ip")||"local";await env.CONTENT.delete(`rl:${bucket}:${ip}`)}
// Key that signs the admin login and student unlock tokens. Uses SESSION_SECRET if you set one;
// otherwise makes a random key once and keeps it in your KV storage, so there's one less setting.
export async function signingKey(env){
 if(env.SESSION_SECRET&&env.SESSION_SECRET.length>=32)return env.SESSION_SECRET;
 if(!env.CONTENT)return null;
 let k=await env.CONTENT.get("sys:signing_key");
 if(k&&k.length>=64)return k;
 const b=crypto.getRandomValues(new Uint8Array(32));
 k=Array.from(b,x=>x.toString(16).padStart(2,"0")).join("");
 await env.CONTENT.put("sys:signing_key",k);
 return (await env.CONTENT.get("sys:signing_key"))||k;
}

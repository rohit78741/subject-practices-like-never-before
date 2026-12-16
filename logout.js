import {json} from "../../../lib/util.js";
export async function onRequestPost(){return json({ok:true},200,{"set-cookie":"admin=; Path=/api/admin; HttpOnly; SameSite=Strict; Max-Age=0"})}

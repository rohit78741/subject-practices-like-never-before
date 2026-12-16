// AI helper for the admin site. It suggests a change to ONE part of the content
// (site settings, one page, or a new page) and sends it back as a preview.
// It never saves: the admin page shows the preview, and only "Save and publish"
// (the normal content save, which keeps the old version for Undo) makes it live.
// It runs on Cloudflare Workers AI (free daily allowance), through a binding named AI.
import {json} from "../../../lib/util.js";
import {getContent} from "../../../lib/store.js";
import {problems} from "../../../public/admin/validate.js";

const MODEL = "@cf/meta/llama-3.3-70b-instruct-fp8-fast";
const DAILY_ASKS = 20; // keeps well inside the free daily allowance

const FORMAT = `A page looks like this:
{"id":"det","level":"eng","name":"Determinants",
 "lessons":[{"title":"...","explain":"...","example":"...","steps":["step 1","step 2"],"my_video_url":""}],
 "questions":[{"difficulty":1,"question":"...","correct":"...","wrong":["...","...","..."],
   "wrong_explain":[{"mistake":"why a student picks wrong answer 1","lesson":1},{"mistake":"...","lesson":1},{"mistake":"...","lesson":2}],
   "worked_answer":"..."}],
 "homework":[{"question":"...","answer":"..."}]}
Rules for questions: difficulty is 1 (easy), 2 (medium) or 3 (hard). Exactly 3 wrong answers, all different from each other and from the correct one, each a believable student mistake. wrong_explain has 3 entries in the same order as wrong; "lesson" is the number (1, 2, 3...) of the page's lesson that fixes that mistake. Write a matrix as M{1,2;3,4} (commas between entries, semicolons between rows). Work every answer out step by step and double-check it before you write it. Use plain, simple English for a student.`;

function prompt(target, c, item, instruction) {
  const levels = c.levels.map(l => `${l.id} = ${l.name}${l.free ? " (free)" : " (paid)"}`).join(", ");
  let task, reply;
  if (target === "settings") {
    task = `Change the site settings. Current settings: ${JSON.stringify(item)}`;
    reply = `Reply with only a JSON object, no other text, like {"summary":"one short sentence saying what you changed","settings":{"site_title":"...","price_text":"...","payment_link":"https://...","levels":[{"id":"...","name":"...","free":true}]}}. Include only the keys you change inside "settings". Never change a level id. payment_link must start with https:// or be "".`;
  } else if (target === "__new") {
    task = `Make a new page (one skill). Levels: ${levels}. Existing page ids: ${c.pages.map(p => p.id).join(", ")}.\n${FORMAT}`;
    reply = `Reply with only a JSON object, no other text: {"summary":"one short sentence","page":{...the whole new page...}}. Give it a new short id (lowercase letters and numbers), at least 1 lesson with a worked example, and at least 3 questions from easy to hard.`;
  } else {
    task = `Change this page. Levels: ${levels}.\n${FORMAT}\nThe page now:\n${JSON.stringify(item)}`;
    reply = `Reply with only a JSON object, no other text: {"summary":"one short sentence saying what you changed","changes":{...}}. In "changes" include ONLY what changes:
- "name": new skill name
- "level": a level id
- "add_questions": [new questions to add at the end]
- "questions": the whole new list, only if you edit or remove existing questions
- "add_lessons": [new lessons to add at the end]
- "lessons": the whole new list, only if you edit or remove existing lessons
- "add_homework": [new homework to add]
- "homework": the whole new list, only if you edit or remove existing homework
Never change "id".`;
  }
  return [
    { role: "system", content: "You edit the content of a maths practice website for its owner. You only change the content he asks about and you only reply with JSON." },
    { role: "user", content: `${task}\n\nThe owner asks: """${instruction}"""\n\n${reply}` },
  ];
}

export function readJson(r) {
  if (r && typeof r === "object" && !Array.isArray(r)) return r;
  let s = String(r || "").replace(/```(?:json)?/gi, "");
  const a = s.indexOf("{"), b = s.lastIndexOf("}");
  if (a < 0 || b <= a) return null;
  try { return JSON.parse(s.slice(a, b + 1)); } catch (e) { return null; }
}

const isList = x => Array.isArray(x);
// Applies the helper's answer to a copy of the content. Returns {next, before, after} or {error}.
export function applyAnswer(c, target, ans) {
  const next = JSON.parse(JSON.stringify(c));
  if (!ans || typeof ans !== "object") return { error: "The helper didn't send a usable answer. Try again, or say it more simply." };
  if (target === "settings") {
    const s = ans.settings && typeof ans.settings === "object" ? ans.settings : null;
    if (!s) return { error: "The helper didn't send any settings to change." };
    const before = { settings: c.settings || {}, levels: c.levels };
    next.settings = Object.assign({}, next.settings);
    for (const k of ["site_title", "price_text", "payment_link"]) if (typeof s[k] === "string") next.settings[k] = s[k].trim();
    if (isList(s.levels)) for (const l of s.levels) {
      const t = next.levels.find(x => x.id === (l && l.id)); if (!t) continue;
      if (typeof l.name === "string" && l.name.trim()) t.name = l.name.trim();
      if (typeof l.free === "boolean") t.free = l.free;
    }
    return { next, before, after: { settings: next.settings, levels: next.levels } };
  }
  if (target === "__new") {
    const p = ans.page;
    if (!p || typeof p !== "object") return { error: "The helper didn't send a new page." };
    const page = { id: String(p.id || "").toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 30) || "page" + Date.now().toString(36),
      level: p.level, name: p.name, lessons: p.lessons, questions: p.questions, homework: isList(p.homework) ? p.homework : [] };
    while (next.pages.some(x => x.id === page.id)) page.id += "2";
    next.pages.push(page);
    return { next, before: null, after: page };
  }
  const i = next.pages.findIndex(p => p.id === target);
  if (i < 0) return { error: "That page doesn't exist any more." };
  const ch = ans.changes && typeof ans.changes === "object" ? ans.changes : null;
  if (!ch) return { error: "The helper didn't send any changes." };
  const p = next.pages[i], before = c.pages[i];
  if (typeof ch.name === "string" && ch.name.trim()) p.name = ch.name.trim();
  if (typeof ch.level === "string" && next.levels.some(l => l.id === ch.level)) p.level = ch.level;
  for (const k of ["questions", "lessons", "homework"]) {
    if (isList(ch[k])) p[k] = ch[k];
    if (isList(ch["add_" + k])) p[k] = (p[k] || []).concat(ch["add_" + k]);
  }
  for (const L of p.lessons || []) if (L && typeof L === "object" && typeof L.my_video_url !== "string") L.my_video_url = "";
  p.id = before.id;
  if (JSON.stringify(p) === JSON.stringify(before)) return { error: "The helper didn't change anything. Try saying it another way." };
  return { next, before, after: p };
}

export async function onRequestPost({ request, env }) {
  if (!env.AI) return json({ error: "The AI helper isn't switched on yet. In Cloudflare, add a Workers AI binding named AI to this project, then redeploy." }, 503);
  let body; try { body = await request.json(); } catch (e) { return json({ error: "Not valid JSON." }, 400); }
  const instruction = String(body && body.instruction || "").trim();
  const target = String(body && body.target || "");
  if (!instruction) return json({ error: "Type what you'd like changed." }, 400);
  if (instruction.length > 1500) return json({ error: "Please keep the request under 1,500 characters." }, 400);
  const c = await getContent(env);
  let item;
  if (target === "settings") item = { site_title: c.settings && c.settings.site_title, price_text: c.settings && c.settings.price_text, payment_link: c.settings && c.settings.payment_link, levels: c.levels };
  else if (target === "__new") item = null;
  else { item = c.pages.find(p => p.id === target); if (!item) return json({ error: "Pick a page first." }, 400); }

  const day = new Date().toISOString().slice(0, 10), k = "ai:count:" + day;
  const used = parseInt(await env.CONTENT.get(k) || "0", 10);
  if (used >= DAILY_ASKS) return json({ error: `The helper has had ${DAILY_ASKS} requests today, which is its free daily limit here. It's back tomorrow (after 5:30 AM India time).` }, 429);
  await env.CONTENT.put(k, String(used + 1), { expirationTtl: 172800 });

  let out;
  try { out = await env.AI.run(MODEL, { messages: prompt(target, c, item, instruction), max_tokens: 3500, temperature: 0.2 }); }
  catch (e) { return json({ error: "The helper couldn't answer just now" + (/limit|neuron|quota|429/i.test(String(e && e.message)) ? " because today's free allowance is used up. Try again tomorrow." : ". Try again in a minute.") }, 502); }
  const ans = readJson(out && out.response !== undefined ? out.response : out);
  const r = applyAnswer(c, target, ans);
  if (r.error) return json({ error: r.error, asks_left: DAILY_ASKS - used - 1 }, 422);
  return json({ summary: String(ans.summary || "").slice(0, 300), target, before: r.before, after: r.after,
    problems: problems(r.next), asks_left: DAILY_ASKS - used - 1 });
}

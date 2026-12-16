# Maths practice site

Free maths practice from Class 9 to Engineering: tests that go from easy to hard, a written lesson with a worked example for every wrong answer, and homework. Class 9 to 12 are free; Engineering needs an unlock code.

- **Student site:** https://subject-practices-like-never-before.madugularohit891.workers.dev/
- **Admin site (only you):** the same address with `/admin/` at the end. Log in with your admin password.

## How it runs (all free)
- GitHub keeps the files. Every change you commit here makes Cloudflare rebuild the site by itself.
- Cloudflare Workers hosts it (`wrangler.jsonc` and `worker.js` set this up).
- Your edits and unlock codes are kept in the Cloudflare storage "practies of subjects".
- Your two secrets, `ADMIN_PASSWORD` and `SESSION_SECRET`, are in Cloudflare → the Worker → Settings → Variables and Secrets, type **Secret** (so they stay when the site rebuilds).

## Admin site
- **Pages:** edit lessons, questions and homework, or add a page. Save makes it live within about a minute.
- **AI helper:** type a change in plain words ("add 2 hard questions to Determinants"), press Ask, read the preview, then Save or Discard. Nothing changes until you press Save.
  - It is a smaller free AI, not Claude, so it can make mistakes, including in maths. Check every answer before you save.
  - About 20 asks a day on Cloudflare's free allowance; the count starts again at 5:30 AM India time.
  - It can only change questions, lessons, homework and settings, never the code, your password or your codes.
- **Undo my last save** brings back the version before your last save.
- **Unlock codes:** when a student pays on Topmate, type their name, make a code and send it to them. Remove a code to switch it off.
- **Backup:** download one now and then and keep it in Google Drive.

## Your own videos
Paste a link to a video you made into "Your own video link" on a lesson. Students then see a "Watch the video for this lesson" link. Only link videos you made yourself or have permission to share.

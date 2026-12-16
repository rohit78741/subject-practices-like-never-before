# Maths practice site: how to put it live (free)

Two parts, one website:
- **Student site:** `https://YOUR-PROJECT.pages.dev/` — tests, a written lesson with a worked example for every wrong answer, homework. Class 9 to 12 free, Engineering needs a code.
- **Admin site (only you):** `https://YOUR-PROJECT.pages.dev/admin/` — log in with your password to edit pages, lessons, questions, prices, free/paid levels and unlock codes. A save goes live for every student within about a minute.

Everything runs on free plans: GitHub keeps the files, Cloudflare Pages hosts the site, Cloudflare KV stores your edits and codes.

## Accounts to open (in this order)
1. **Gmail for the course** (optional, keeps business mail separate).
2. **GitHub** — github.com, free plan.
3. **Cloudflare** — dash.cloudflare.com, free plan.
4. **Topmate** — for taking payments.

## Steps
1. **GitHub:** New repository → name it `maths-practice` → Private is fine → Create.
   Then "uploading an existing file" → drag in the folders `functions`, `lib`, `public` and the file `README.md` from this folder → Commit changes.
2. **Cloudflare, storage:** Storage & Databases → KV → Create → name it `maths-content`.
3. **Cloudflare, site:** Workers & Pages → Create → Pages → Connect to Git → pick `maths-practice`.
   - Framework preset: None
   - Build command: leave empty
   - Build output directory: `public`
   - Save and Deploy.
4. **Connect the storage:** open the project → Settings → Bindings → Add → KV namespace. Variable name: `CONTENT`. Namespace: `maths-content`. Save.
5. **Your password:** Settings → Variables and Secrets → Add:
   - `ADMIN_PASSWORD` — your admin password, at least 12 characters. Tap Encrypt. Save.
   - `SESSION_SECRET` — at least 32 random letters and numbers (you never need to remember it). Tap Encrypt. Save.
6. **Redeploy:** Deployments → on the latest one, ⋯ → Retry deployment. (Bindings and secrets only work after a new deploy.)
7. **Check:** open `/admin/`, log in, go to Settings and prices, paste your Topmate link and price, Save. Make a test code under Unlock codes and try it on your phone on the student site.
8. When you're happy, share the student link.

## Selling
When a student pays on Topmate: Admin → Unlock codes → type their name → Make a code → send them the code. To switch a code off, tap Remove.
A student could share their code with a friend. If you see that, remove the code and make a new one.

## Changing the site's look or adding features
Edit the files in `public/` on GitHub. Cloudflare redeploys by itself after each commit.

## Backups
Admin → Backup → Download a backup now and then and keep it in Google Drive. "Undo my last save" goes back one save.

## Lessons and your own videos

The site links to no outside videos. Every wrong answer opens a short written lesson with a worked, step-by-step example.

If you record your own video later, open the admin site, pick the page, and paste the link into **Your own video link** on that lesson. Students then see a "Watch the video for this lesson" link under it. Leave the box empty and nothing shows.

Only link videos you made yourself, or ones you have permission to share.


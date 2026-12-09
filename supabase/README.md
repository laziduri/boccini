# Connecting the Boccini website editor (/admin)

The editor works in **test mode** until these steps are done: changes stay in that browser and Publish downloads a
changes file. Once connected, editors sign in at `https://www.astera.com.sg/admin/`, change words, photos and blog
posts, and press **Publish**: GitHub rebuilds the pages and Vercel puts them live in about two minutes.

GitHub repository: `laziduri/boccini`. Vercel project: `boccini-2cog` (www.astera.com.sg).

## 1. Supabase (stores the changes, the blog posts and the logins)

1. Create a free project at supabase.com (any name, region Singapore).
2. Open `supabase/schema.sql`, replace `OWNER_EMAIL` with the address that will sign in, then in Supabase:
   **SQL Editor > New query**, paste the whole file, **Run**.
3. **Authentication > Users > Add user**: the same email and a password (tick *Auto confirm user*).
4. **Authentication > URL Configuration**: Site URL `https://www.astera.com.sg`, and add the redirect URL
   `https://www.astera.com.sg/admin/`.
5. **Project Settings > API Keys**: copy the **Project URL** and the **publishable** key (`sb_publishable_…`, called
   *anon public* on older projects) into `admin/config.js` (both are safe to be public). Keep the **secret** key
   (`sb_secret_…`, or the legacy *service_role* key) private: it only goes in steps 2 and 3 below.

## 2. GitHub (rebuilds the site when someone presses Publish)

1. github.com > Settings > Developer settings > **Fine-grained tokens** > Generate new token.
   Repository access: only `laziduri/boccini`. Permissions: **Contents: Read and write**, **Actions: Read and write**.
   Copy the token (it is only shown once).
2. In the repository: **Settings > Secrets and variables > Actions > New repository secret**:

| Name | Value |
| --- | --- |
| `SUPABASE_URL` | the Project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | the secret key (`sb_secret_…` or legacy service_role) |

## 3. Vercel (the Publish button and the Editors screen)

Project `boccini-2cog` > **Settings > Environment Variables**, for Production:

| Name | Value |
| --- | --- |
| `SUPABASE_URL` | the Project URL |
| `SUPABASE_ANON_KEY` | the publishable key (`sb_publishable_…`) |
| `SUPABASE_SERVICE_ROLE_KEY` | the secret key (`sb_secret_…` or legacy service_role) |
| `GITHUB_TOKEN` | the token from step 2 |
| `GITHUB_REPO` | `laziduri/boccini` |

Then **Deployments > Redeploy** once so the settings take effect.

## 4. Try it

Open `https://www.astera.com.sg/admin/`, sign in, change a word, press **Publish**. GitHub > Actions shows the
"Publish from CMS" run; when it is green the site has the change. Add more editors under **Editors** (owner only).

## Good to know

- Only words and photos change. Layout, colours and animations are locked.
- Blog posts: blank line = new paragraph, `## ` = heading, `- ` = list item, `**bold**`, `[words](https://link)`.
- A changes file downloaded in test mode can be applied by hand: `python3 tools/cms/cms.py apply boccini-changes.json`.
- `python3 tools/cms/cms.py` rebuilds the blog, applies `data/cms.json` and refreshes `admin/seed.json`. Run it after
  changing page text in the code, so the editor lists the new words.

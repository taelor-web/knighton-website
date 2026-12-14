---
name: editing-the-website
description: Draft, preview and publish workflow for the Knighton Architecture website. Use whenever someone asks to change, add to, fix, update or remove anything on the Knighton website (pages, text, photos, projects, team, links, styles), or says "publish", "make it live", "push it", "discard", or "stop for now" about a website draft.
---

# Editing the Knighton website: draft, preview, publish

The people using this are mostly not technical. Talk in plain words ("your draft", "the live site", "publish"). Never ask them to run commands; you run everything. Nothing reaches the live site (https://knightonarchitecture.com, served by GitHub Pages from `main`) until they say **publish** for that exact draft.

## START

1. Run `git status`. If there are uncommitted changes on `main`, stop and ask what they are before doing anything else. Don't discard them.
2. `git checkout main`, then `git pull`.
3. `git fetch --prune`, then look for drafts: `git branch --list "draft/*"` and `git branch -r --list "origin/draft/*"`.
4. If there are any, list each one in plain words, with who made it and what it's about:
   - Use `git log -1 --format="%an, %ar: %s" <branch>` for the author, how long ago, and the last change.
   - Use the branch name for the topic.

   Then ask: continue one of these, or start fresh?
   - To continue a draft, `git checkout <branch>` and `git pull` if it exists on GitHub.
5. To start fresh, you need the editor's first name and a short topic.
   - Use the name if they gave it. Otherwise ask once. `git config user.name` may be a username, not a first name.
   - Make the topic two or three lowercase words with hyphens, from what they asked for.
   - Run `git checkout -b draft/<first-name>-<short-topic>`, for example `draft/taelor-ridgeline-link`.
6. All edits happen on the draft branch. **Never edit `main` directly.**

## EDIT

- The person describes changes in normal messages. Make them.
- Keep the v2 design system:
  - Fonts: Barlow Condensed (headings, labels), Instrument Sans (body), IBM Plex Mono (small tags).
  - Colors: green `#7d9862`, charcoal `#161716`, bone `#ecebe6`.
  - Use the shared `assets/css/header.css`, `assets/js/header.js` and `assets/css/footer.css`. Don't fork the header or footer into a page.
  - Main pages use `v2.css`/`v2.js`. Project pages in `work/` use `site.css` and `site.js`.
- Whenever a shared CSS or JS file changes, bump its `?v=` cache-busting value on **every** page that links it. Use today's date plus a letter, for example `?v=20261215a`. Check with a search that no page still has the old value.
- **Ask before inventing** facts, photos, names, dates, addresses, numbers or project details. Use only what the person gave you, or what's already on the site or in the KA Drive.
- KA Drive (`G:\Shared drives\KA Drive`) is read-only for this work:
  - Copy photos out of it into `assets/img/`, resized to about 2000px wide for photos and 750px for headshots.
  - **Never run git inside Google Drive.**
- Don't change `CNAME` or anything about the domain.

## PREVIEW (after every round of edits)

1. **Start a local preview server** from the repo root, if one isn't already running. Run it in the background and keep it running.
   - Try `python -m http.server 8000` first, or `python3 -m http.server 8000` on a Mac.
   - If Python isn't installed (common on Windows), run `powershell -ExecutionPolicy Bypass -File tools/preview-server.ps1` instead.
   - Tell them the address to open: `http://localhost:8000/<page>`.
2. **Show the live draft page inside the Claude app**, so they see it beside the chat and can scroll and click through it.
   - In the Claude desktop app, open the page in the built-in browser pane (`preview_start` with the localhost URL).
   - Bring the pane forward (`show_pane` with "preview").
   - Scroll to the part that changed.
   - With several changed pages, open each in its own tab, or navigate between them as the person asks.
   - If there's no browser pane (for example in a plain terminal), skip this step. The screenshots and the address cover it.
3. **Take screenshots** of each changed page at desktop (1440px) and phone (390px) width, and show them in the chat. Look at them yourself first and fix anything broken.
   - On Windows with Chrome, run `powershell -ExecutionPolicy Bypass -File tools/screenshot.ps1 -Urls <url> -OutDir <temp folder> -Width 1440` and again with `-Width 390 -Height 844`.
     - Add `-Sel "<css selector>"` to crop to the changed part.
     - Keep the screenshots in a temp or scratch folder, never in the repo.
   - Otherwise, use the browser tools you have (for example the Claude app's browser pane), resized to 1440 and 390 wide.
   - Send the images with the file-sending tool if there is one.
4. Give a short plain-language list, one line per change, naming the page:

   > **What changed:**
   > - Our Approach: "Ridgeline Scanning" now links to their website (opens in a new tab).

5. End **every** preview with exactly:

   > Want any changes? Say **publish** to make this live, or **discard** to throw it away.

## PUBLISH (only after the person says "publish", "make it live" or "push it" for this draft)

1. Commit everything on the draft branch with a clear message, for example "Our Approach: link Ridgeline Scanning". End it with the session's attribution line, if there is one.
2. `git checkout main`, then `git pull`.
3. `git merge --no-ff <draft-branch>`.
   - **If there's a conflict:** another editor published a change to the same spot since this draft started. Explain it in plain words: which page, what their version says, and what this draft says. Ask which to keep, or whether to combine them. Resolve it, then finish the merge.
   - Never pick a side silently.
4. Add one line to the table in `PUBLISH-LOG.md`, in the form `| YYYY-MM-DD | Editor | What changed |`. Commit it with the message "Publish log: <topic>".
5. `git push origin main`.
6. Tell them it's published at **https://knightonarchitecture.com** and will update in about a minute. A hard refresh (Ctrl+F5, or Cmd+Shift+R on a Mac) shows it right away.
7. Delete the draft:
   - `git branch -d <draft-branch>`
   - If it was pushed, also `git push origin --delete <draft-branch>`.

## DISCARD

Confirm once: "This throws away the draft '<topic>' and all its changes. It can't be undone. Discard it?"

On yes:
1. `git checkout main`.
2. `git branch -D <draft-branch>`.
3. If it was pushed, also `git push origin --delete <draft-branch>`.

## STOP FOR NOW

If they want to stop without publishing:
1. Commit to the draft branch with a "Work in progress: …" message.
2. Run `git push -u origin <draft-branch>`, so the work is saved on GitHub and not just on this computer.
3. Tell them: "Your draft '<topic>' is saved. Nothing is live. To pick it back up, ask Claude to edit the website and choose this draft when it lists the open ones."

## NEVER

Unless the person has said "publish" for this exact draft, never:
- push to `main`;
- force-push (`--force`, `-f`, `--force-with-lease`);
- rewrite history (rebase, amend or reset of anything pushed);
- change the domain or `CNAME`.

Don't publish one draft because someone said "publish" about a different one.

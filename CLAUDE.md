# Lofties Loop

## What this is
Lofties Loop (named December 30, 2026; formerly "Lofts Resident App") is a web app for residents of University Lofts at Georgia State University. It answers housing questions in residents' own words, shows events that staff post, and collects residents' ideas. Built by Daniel Onyia, an RA at the Lofts.

Goal: a working demo by January 4, 2027. Later goal: GSU officially adopts it. It isn't an official GSU app yet, so don't describe it as one.

## How to work with me
- Explain each code block first, then give it. I copy and paste it myself.
- Never edit, create or delete my code or project files, or install anything, without asking first and getting a yes.
- Keep explanations short and plain.

## Stack
- Python and Flask
- HTML, CSS, JavaScript
- SQLite
- Claude API (model not chosen yet: Opus 5.5 or Haiku 5.5)

## Pages for the first version
1. **Home:** short intro, links to the other pages, next few events
2. **Ask:** residents ask in their own words; Claude answers only from the CSV. Keyword search is the backup if Claude is down.
   - **Chat box** (decided December 28, 2026): the assistant is called **RA Buddy**. Residents can rename it (up to 20 characters). The name is kept only in their own browser (`localStorage`), never on the server.
   - A greeting shows when the page opens. It's written into the page, so it's free and instant. It says plainly that RA Buddy is a chat assistant made by an RA, even after a rename.
   - Tone: warm, casual and short, like a friendly upperclassman RA, and empathetic when something's stressful. It answers small talk ("hi", "thanks") naturally, with no housing facts. "I don't know" replies are friendly and give the RA on duty and front desk numbers.
   - It never claims to be a real person or a real RA.
   - Each question is answered on its own, with no memory of earlier messages. Memory could come after the demo.
   - Emergency and roommate alerts show as special bubbles. Friendliness changes how it says things, never what it says: all the rules below still apply.
   - Build it plain first, then style it with the rest of the app.
3. **Events:** upcoming events posted by admins, with flyers
4. **Ideas:** a form that saves an idea to SQLite
5. **Admin:** one shared password. Read and delete ideas; post and delete events with a flyer (image or PDF).

## Build plan
- Tue Dec 22: fix the keyword search bug, build the Ask page
- Wed Dec 23: Claude API (key in `.env`, spending limit set)
- Thu-Fri Dec 24-25: off
- Sat Dec 26: emergency and roommate handling, shared header/footer, real home page
- Sun Dec 27: admin login
- Mon Dec 28: admin page: ideas list, post and delete events with flyers
- Tue Dec 29: Events page, idea fixes (no duplicate on refresh, no empty ideas), RA Buddy chat box
- Wed Dec 30: styling, phone layout
- Thu Dec 31: test list of about 20 questions, including emergency and roommate ones
- Fri Jan 1: off
- Sat Jan 2: 2-3 residents try it, then fix problems
- Sun Jan 3: spare day
- Mon Jan 4: demo
- Later: hosting (not decided yet; the host must keep the database and uploaded flyers between restarts)

## Data: lofts_questions.csv
99 rows. Columns: `id, category, question, answer, source, status`

All 99 rows are `RA reviewed`. Daniel will say if any answer needs to change.
- #1-64: from the Community Living Guide and RAs (confirmed December 22, 2026, including #52, underage daytime visits).
- #65-99: added December 23, 2026. Some come from public GSU websites (researched by Claude, approved by Daniel), the rest from Daniel. The `source` column names the GSU page, for example "GSU Housing website: What to Pack".
- #21: the device limit is 10 (GSU's Internet Services page). Daniel chose 10 over the 15 in the guide, to be safe.
- New answers from the web must be approved by Daniel before they're added. The app itself doesn't search the web.

## Rules
- Only show rows marked `RA reviewed`.
- Never make up a housing answer. If there's no match, tell the resident to contact the RA on duty at (404) 849-2707 or the front desk at (404) 413-2160.
- For a fire, medical emergency or safety issue, send them to GSU Police at (404) 413-3333. Don't give firefighting or medical steps.
- Roommate conflicts go to a person (RA, RLC or AHD). The app doesn't try to solve them.
- Keep fees, limits and deadlines exactly as written in the CSV.
- Claude answers only from the reviewed rows and follows these same rules.
- Flyers: only images (PNG, JPG) and PDFs, with a size limit, checked when uploaded.
- Don't store private resident info. Tell residents not to put any in the idea form.
- Keep the API key and admin password in environment variables, never in the code or on GitHub. Set a low API spending limit.

## Terms
- RLC is the new name for the RHD (Residence Hall Director). AHD hasn't changed.
- Say "front desk", not "community desk".
- Source guide: GSU Community Living Guide, updated August 2025. Daniel confirmed it's the latest.

## Not in the first version
GSU login, maintenance requests, notifications, a mobile app.

## Where things stand (December 23, 2026)
Done: home page placeholder, idea form saved to SQLite, CSV loading, keyword search fixed, Ask page, Claude answers (keyword search as backup), comments in the code, 99 reviewed questions.

Known limit: keyword search only matches words in the question, not the answer (for example "where is the thermostat" finds nothing). Claude matches by meaning.

Next step (Sat Dec 26): emergency and roommate handling, shared header/footer, real home page.

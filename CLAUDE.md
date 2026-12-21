# Lofts Resident App

## What this is
A web app for residents of University Lofts at Georgia State University. It answers common housing questions and collects residents' ideas. Built by Daniel Onyia, an RA at the Lofts.

Goal: a working demo by January 4, 2027. Later goal: GSU officially adopts it. It isn't an official GSU app yet, so don't describe it as one.

## How to work with me
- Explain the code before giving it.
- Let me try each part myself first. Give hints, then help where I'm stuck.
- Keep explanations short and plain.

## Stack
- Python and Flask
- HTML, CSS, JavaScript
- SQLite
- Claude API, added last

## Pages for the first version
1. **Ask:** residents type a question and get an answer from the list
2. **Ideas:** a form that saves an idea to SQLite
3. **Admin:** password-protected page to read the ideas

## Build order
1. Flask home page that says "Hello Lofts"
2. Idea form, saved to SQLite
3. Q&A with a simple search over the CSV
4. Admin page
5. Styling and testing
6. Claude API, so residents can ask in their own words
7. Hosting (not decided yet)

## Data: lofts_questions.csv
64 rows. Columns: `id, category, question, answer, source, status`

Status values:
- `RA reviewed` (23): ready to show
- `Needs check` (40): Daniel still has to read these
- `Ask supervisor` (1): #52, underage daytime visits. The answer differs from page 3 of the housing guide, so it's waiting on the RLC.

## Rules
- Only show rows marked `RA reviewed`.
- Never make up a housing answer. If there's no match, tell the resident to contact the RA on duty at (404) 849-2707 or the front desk at (404) 413-2160.
- For a fire, medical emergency or safety issue, send them to GSU Police at (404) 413-3333. Don't give firefighting or medical steps.
- Roommate conflicts go to a person (RA, RLC or AHD). The app doesn't try to solve them.
- Keep fees, limits and deadlines exactly as written in the CSV.
- Once Claude is added, it answers only from the reviewed rows and follows these same rules.
- Don't store private resident info. Tell residents not to put any in the idea form.
- Keep the API key and admin password in environment variables, never in the code or on GitHub. Set a low API spending limit.

## Terms
- RLC is the new name for the RHD (Residence Hall Director). AHD hasn't changed.
- Say "front desk", not "community desk".
- Source guide: GSU Community Living Guide, updated August 2025. Daniel confirmed it's the latest.

## Not in the first version
GSU login, maintenance requests, notifications, a mobile app.

## Where things stand (December 20, 2026)
The question list is done except for the checks above. No code has been written yet. Next step: build order #1.

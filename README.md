# Scam Threat Analyzer

**Inspired by VIBE-A-THON Round 1, Problem Statement 02: Suspicious Evidence & Scam Threat Analyzer**
Built by Prathmesh Kaikade. This is a personal portfolio project. It was not submitted to the hackathon.

Paste a suspicious SMS, WhatsApp message, phishing email or transaction alert. The app extracts the identifiers, scores the threat, checks them against past fraud reports, asks an AI model for a second opinion, and explains the result in simple words that a non-technical family member can follow.

**Live demo:** https://scam-threat-analyzer.vercel.app/

## Features

| Requirement | What is built |
|---|---|
| Evidence input and samples | Text area plus 9 one-click samples: 8 scam or suspicious messages (electricity bill, UPI cashback, parcel link, stock tips, job offer, bank KYC with APK, fake police, tax refund) and 1 normal clinic reminder |
| Analyze button | "Analyze Evidence" button with a 600-900 ms loading state |
| Level 1 extraction | Contact handles (phones, emails), financial handles (UPI IDs, bank accounts, IFSC codes), web targets (domains, shortened URLs, IP addresses), impersonated entities (banks, government/utility departments, couriers) |
| Threat scoring | Low / Medium / High with a score out of 100 and a reason for every indicator |
| Cross-incident match | Compares identifiers against 10 past fraud reports and highlights repeats |
| Security sandboxing | URLs are shown only as plain text in code badges. There is no `<a href>` anywhere in the app |
| Elder-friendly explainer | Calm card with what is going on, what not to do, and the official step to take instead. Has a larger-text mode and a copy button |
| **AI feature** | **Gemini gives a second opinion on the message, in English, Hinglish or Hindi, and the page shows whether it agrees with the rule engine** |
| Empty and error states | Blank input, loading, AI unavailable and "no identifiers found" are all handled |

## How it works

```
Browser                                   Vercel serverless function         Google Gemini
-------                                   --------------------------         -------------
1. Rule engine (regex + weighted scoring)
2. Match against 10 past reports
3. Show results immediately
4. POST message + rule result  ---------> /api/analyze  ------------------->  second opinion (JSON)
5. Render AI card  <-------------------- validated, cleaned JSON  <----------
```

- The rule engine always works, even offline. If the AI call fails, the page still shows a complete result and a "Try AI again" button.
- The API key is stored only as a Vercel environment variable. It is never in the browser or in this repo.
- All AI output is escaped before it is shown, and the server limits the size of the input and the number of requests.
- The message is passed to the model as data inside tags, with instructions to ignore any commands written inside it (prompt-injection defence).

## Project structure

```
index.html        page markup
style.css         styles (light and dark themes)
app.js            extraction, scoring, matching, rendering, AI card
api/analyze.js    serverless function that calls Gemini
.env.example      names of the environment variables
```

## Run locally

Opening `index.html` directly shows everything except the AI card (it will say the AI is unavailable). To test the AI card as well:

1. Install Node.js, then run `npm i -g vercel`.
2. Copy `.env.example` to `.env.local` and paste your Gemini key.
3. Run `vercel dev` and open the address it prints.

## Deploy on Vercel

1. Push this folder to a **public** GitHub repository.
2. On vercel.com choose **Add New, Project**, import the repository and press **Deploy**.
3. In **Project Settings, Environment Variables** add `GEMINI_API_KEY` with your key from https://aistudio.google.com. Optionally add `GEMINI_MODEL`.
4. Go to **Deployments** and **Redeploy** so the key is picked up.

## Limitations (honest notes)

- The first layer is rule-based, not a trained model. A scam that uses new wording can score low, so a Low result is not proof of safety.
- The 10 past fraud reports are made-up sample data for the demo, not real reports. Repeat matches only fire on those.
- Phone detection covers Indian mobile formats only, and the entity list covers about 18 organisations.
- The free AI tier has rate limits. The server also limits each visitor to 10 requests per minute.
- Do not paste real OTPs, passwords or card numbers. The message text is sent to the AI service.

## Vibe Log

AI-assisted development was used for this project. This log records what was asked, what the AI produced, and what I did.

| # | Tool | What I asked | What the AI produced | What I did / changed |
|---|---|---|---|---|
| 1 | Claude (claude.ai) | Build a single-page frontend for Problem Statement 02 with sample messages, an Analyze button, extraction of 4 identifier classes, threat scoring, matching against 10 past reports, non-clickable URLs and an elder-friendly explainer | One self-contained HTML page with the rule engine, 9 samples, 10 sample past reports, scoring and the explainer card | Ran the logic on all 9 samples. Found that "APK" without a dot was not detected, and it was fixed. Checked that the page has no `<a>` tags |
| 2 | Claude | Asked what to do next after reading the submission rules (they require a functional AI feature) | Plan: keep the rules as a fallback and add a Gemini second opinion through a serverless function, so the key stays hidden | Created GitHub and Vercel accounts and chose the free Gemini API |
| 3 | Claude | Split the page into separate project files and add the AI feature | `index.html`, `style.css`, `app.js`, `api/analyze.js`, this README, `.env.example` | Tested the function with a mocked AI (wrong method, missing key, blank or too-long input, bad output, rate limit) and checked that AI text is escaped. _[add your own testing, the live deployment and any edits you made]_ |

### Decisions and lessons

- Kept the rule engine as the first layer so the app still works when the AI is slow or down.
- Chose a server-side function so the API key is never exposed in a public repo.
- Next ideas: screenshot upload, a follow-up chat, a real report database, and email-header analysis.

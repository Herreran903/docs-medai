---
sidebar_position: 1
---

# MedAI

MedAI reads intensive care notes written in Spanish and finds 23 kinds of clinical data in them:
ventilator settings, blood gases, vital signs, patient data and diagnoses. It is part of an
undergraduate thesis at Universidad del Valle. It is a demonstration, not a medical device.

## Models

| Model      | Where it runs |
| ---------- | ------------- |
| CRF        | Browser       |
| BiLSTM     | Browser       |
| BiLSTM-CRF | Backend       |
| RoBERTa    | Backend       |
| LLM        | Backend       |

## Web page

The [app](https://medai-frontend-seven.vercel.app/) runs CRF and BiLSTM inside the browser, without a
server. With these two models the note never leaves the computer that opens it.

- **Files**: TXT, DOCX, DOC and PDF files are read in the browser. A PDF that is only a picture has no
  text to read.
- **Storage**: notes are kept in the `localStorage` of the browser, grouped by episode, until they are
  removed from the list. On a shared computer, anyone who opens the page in the same browser can see
  them.

## Backend

The [backend](https://github.com/Herreran903/medai-api) is optional. It is only needed for BiLSTM-CRF,
RoBERTa and the LLM, which stay grey in the app unless `NEXT_PUBLIC_MODELS_URL` points to a running
backend. With one of them selected, the note is sent to that backend.

It is a FastAPI gateway with one service per model, and it stores its results in MongoDB. Its endpoints
are in the [Backend API](/backend-api).

## This site

It is built with Docusaurus and published on GitHub Pages on every push to `main`:

- The [Frontend API](/docs/api/front) pages come from the code of the app, through TypeDoc.
- The [Backend API](/backend-api) page shows with ReDoc the OpenAPI files that the backend exports.

## Repositories

- App: https://github.com/Herreran903/medai-frontend
- Backend: https://github.com/Herreran903/medai-api
- Documentation: https://github.com/Herreran903/docs-medai

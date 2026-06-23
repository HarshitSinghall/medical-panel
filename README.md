# MedCRM — Medical Store CRM (UI prototype)

A front-end-only CRM dashboard for a medical store that runs an **AI WhatsApp agent** and a
**medicine refill follow-up system**. All data is mock data (`src/data/mockData.js`) — there is
no backend yet.

## What it does

- **Dashboard** — KPIs, WhatsApp activity chart, refill funnel, reminders due now.
- **Customers** — searchable CRM with conditions, adherence and profile drawer.
- **Invoices** — upload a bill; the UI shows how each medicine's supply duration is detected and a
  refill reminder is auto-scheduled **7 days before the medicine runs out**.
- **Follow-ups** — the refill pipeline (Due / Scheduled / Sent / Reordered / Snoozed) with one-tap
  "send WhatsApp reminder" and bulk send.
- **Deliveries** — order tracking with status stages (Pending → Packed → Out for delivery → Delivered).
- **Medicines** — catalogue with stock, low-stock alerts and inline editing.
- **WhatsApp Agent** — AI agent status, message stats and activation toggles.
- **Knowledge Base** — articles that power the customer query chatbot; add/edit/delete.

## Stack

React 19 · Vite · React Router · Tailwind CSS v4 · lucide-react · recharts · react-hot-toast

## Run locally

```bash
npm install
npm run dev      # start dev server
npm run build    # production build
npm run preview  # preview the build
```

## Notes

- This is the **UI layer only**. Buttons that would hit a backend (send reminder, advance delivery,
  save article) update local React state and show a toast so the flows are demonstrable.
- Designed to share the visual language of the existing MedStore admin portal (teal theme, Inter).
- Next step would be wiring pages to Supabase + the n8n WhatsApp automation.
"# medical-panel" 

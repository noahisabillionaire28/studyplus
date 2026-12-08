# Study Plus — Launch Checklist

Live preview: https://study-plus-ten.vercel.app

---

## 🚨 Fix first

- [x] **Contact form connected.** Branded email (Resend) and Google Sheet both tested and working. Still to do: Philip's domain in Resend, then switch the lead email to Philip.
  - The page says "Message sent!", but the details are only written to a server log.
  - Every lead sent today is lost.
  - It needs email delivery before any traffic goes to the site. See section 3.

---

## 0. Question tracker (keep asking until answered)

### Answered
- [x] Selling point: owner-run academy with real teachers who care. Keep the current headline for now.
- [x] Are all staff real teachers? **Yes**, per Philip.
- [x] Service to focus on: **after-school** (recurring, most consistent). Philip still needs to confirm with real numbers.
- [x] Resend: one agency account, one API key per client site.

### Still open, asking in this order
1. [x] Test leads go to **Noah@lucrosai.com** (set in Vercel)
2. [ ] Philip's email for leads (after his domain is connected)
3. [ ] Philip's domain name (on Squarespace)
4. [ ] Is a live Squarespace website on that domain now?
5. [ ] A typical after-school day: **not found online**, so ask Philip
6. [ ] Schools and school pickup: **not found online**, so ask Philip
7. [ ] Monthly after-school price and open spots (Philip)
8. [~] Summer: field trips are posted (Aquarium, Discovery Cube, Knott's, park days). Ask Philip whether there's a summer program with a price.
9. [ ] Real teacher names, photos and bios for Teachers B–F (Philip)
10. [~] Photos: candidates on Instagram (piano room, trips, science lab). Need originals from Philip, plus parent OK for any kids' faces.
11. [ ] Everything in PHILIP-QUESTIONS.md (including the new "conflicts" section)
12. [ ] Did the test lead email arrive at Noah@lucrosai.com?

---

## 1. Must-do before launch

### Domain and hosting
- [ ] Buy or connect the real domain (studyplus.com, studypluscypress.com, or what Philip already owns).
- [ ] Point the domain to Vercel and turn on HTTPS. Vercel does HTTPS automatically.
- [ ] Update `siteUrl` in `content/site.ts` to the real domain. Search results, the sitemap and llms.txt all use it.
- [ ] Decide who owns the Vercel account long-term: Philip, or you as his agency.

### Form and leads
- [x] Email Philip every time someone submits the form.
- [ ] Send the parent an automatic "we got your request" email.
- [x] Add spam protection: a hidden honeypot field plus rate limiting. Add Cloudflare Turnstile only if spam gets through.
- [x] Store every lead somewhere permanent (Google Sheet, Airtable or a CRM), so nothing is lost if an email fails.
- [ ] Test it end to end from a phone and a laptop.

### Real content
- [ ] Teachers B–F are placeholders. Get real names, photos, roles and bios, or remove the cards.
- [x] The rest of Yahya K.'s Yelp review (the full text).
- [ ] Exact map coordinates for the address (right-click the pin in Google Maps).
- [ ] The Google Business Profile link (and Facebook, if any).
- [ ] Confirm every service, the grades served, the hours and the phone number are correct.
- [x] A social share image (`og.jpg`) for when the link is texted or posted.

### Legal
- [x] A privacy policy page. It's needed because the form collects parent and child information.
- [ ] Decide whether any photos show real students. If so, get written photo releases from the parents.

---

## 2. Should-do (first 2 weeks after launch)

- [ ] **Google Business Profile:** claim or verify it, match the name, address, phone and hours exactly, add photos, link the site.
- [ ] **Google Search Console:** verify the domain and submit the sitemap.
- [~] **Analytics:** code added; still needs Enable in the Vercel dashboard (Analytics tab). turn on Vercel Analytics (free and privacy friendly) or GA4.
- [ ] **Conversion tracking:** count form submissions and taps on the phone number.
- [ ] **Bing Places:** list the business there too. ChatGPT search draws on Bing.
- [ ] **Review engine:** a QR code or text link asking happy parents for Google reviews.

---

## 3. Form backend — recommended setup

**Recommended: Resend plus Google Sheets.** It's the simplest setup that's reliable.

- [ ] Create a Resend account (free tier: 3,000 emails a month) and verify the domain.
- [ ] Add the `RESEND_API_KEY` to Vercel's environment variables.
- [ ] The form handler (`app/api/contact/route.ts`) then:
  1. Emails Philip the lead: name, phone, email, grade, service and message.
  2. Emails the parent a branded confirmation.
  3. Adds a row to a Google Sheet (or sends it to an n8n webhook for a CRM).
- [ ] Optional: text Philip about each new lead (Twilio).
- [ ] Optional: send leads to a CRM (HubSpot free, GoHighLevel or Airtable).

**Alternative: an n8n webhook.** The form posts to n8n, and n8n handles email, the sheet, texts and the CRM. It's more flexible and easier to grow into follow-up automations.

---

## 4. Upsell and growth (after launch)

### Quick wins outside the site
- [ ] **Google profile:** it shows no website. Once the domain is live, adding the link is the biggest free boost for local search.
- [ ] **Address:** Google and Yelp leave off "#2." The listings should match the site exactly.

### Paid add-ons

- [ ] Online enrollment and payments (Stripe) for monthly tuition.
- [ ] Booking a tour through a calendar (Cal.com or Calendly) instead of a callback.
- [ ] An AI voice receptionist for missed calls and after-hours calls.
- [ ] Automatic follow-up texts when a lead hasn't enrolled.
- [ ] Automatic review requests after a student has been enrolled for 30 days.
- [ ] Pages in Korean and/or Spanish, if that fits the families.
- [ ] Location pages (Buena Park, La Palma, Los Alamitos) for local search.
- [ ] Monthly blog or tips posts for SEO.

---

## 5. Questions for Philip

Moved to **PHILIP-QUESTIONS.md**, the short list to use on the next call.

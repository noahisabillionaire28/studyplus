# Study Plus — Launch Checklist

Live preview: https://study-plus-ten.vercel.app

---

## 🚨 Fix first

- [ ] **The contact form is built but not yet connected.** The code is done; it still needs the Resend email and Google Sheet steps.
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
1. [ ] Which email address is your Resend account under? (for test leads)
2. [ ] Philip's email for leads (after his domain is connected)
3. [ ] Philip's domain name (on Squarespace)
4. [ ] Is a live Squarespace website on that domain now?
5. [ ] A typical after-school day (pickup, snacks, homework, activities). Waiting on the Instagram research.
6. [ ] Which schools do the students come from, and is there school pickup? (Instagram research)
7. [ ] Monthly after-school price and open spots (Philip)
8. [ ] Summer or holiday camps? (Instagram research)
9. [ ] Real teacher names, photos and bios for Teachers B–F (Philip)
10. [ ] Real photos of the center (Philip or Instagram)
11. [ ] The remaining questions in section 5, in order

---

## 1. Must-do before launch

### Domain and hosting
- [ ] Buy or connect the real domain (studyplus.com, studypluscypress.com, or what Philip already owns).
- [ ] Point the domain to Vercel and turn on HTTPS. Vercel does HTTPS automatically.
- [ ] Update `siteUrl` in `content/site.ts` to the real domain. Search results, the sitemap and llms.txt all use it.
- [ ] Decide who owns the Vercel account long-term: Philip, or you as his agency.

### Form and leads
- [ ] Email Philip every time someone submits the form.
- [ ] Send the parent an automatic "we got your request" email.
- [ ] Add spam protection: a hidden honeypot field plus rate limiting. Add Cloudflare Turnstile only if spam gets through.
- [ ] Store every lead somewhere permanent (Google Sheet, Airtable or a CRM), so nothing is lost if an email fails.
- [ ] Test it end to end from a phone and a laptop.

### Real content
- [ ] Teachers B–F are placeholders. Get real names, photos, roles and bios, or remove the cards.
- [x] The rest of Yahya K.'s Yelp review (the full text).
- [ ] Exact map coordinates for the address (right-click the pin in Google Maps).
- [ ] The Google Business Profile link (and Facebook, if any).
- [ ] Confirm every service, the grades served, the hours and the phone number are correct.
- [ ] A social share image (`og.jpg`) for when the link is texted or posted.

### Legal
- [ ] A privacy policy page. It's needed because the form collects parent and child information.
- [ ] Decide whether any photos show real students. If so, get written photo releases from the parents.

---

## 2. Should-do (first 2 weeks after launch)

- [ ] **Google Business Profile:** claim or verify it, match the name, address, phone and hours exactly, add photos, link the site.
- [ ] **Google Search Console:** verify the domain and submit the sitemap.
- [ ] **Analytics:** turn on Vercel Analytics (free and privacy friendly) or GA4.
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

### The business
1. In one sentence, what is Study Plus, in your words?
2. Roughly how many students attend now, and how many can you hold?
3. Which service brings in the most revenue: after-school, tutoring, SAT prep or piano?
4. Which service do you most want to grow?
5. How long has Study Plus been open, and what's the story behind it?
6. What makes you different from other tutoring centers in Cypress?
7. Who is the typical family? (Grades, area, language spoken at home, how they found you.)
8. Do you serve any families in a language other than English, such as Korean or Spanish?

### Programs and pricing
9. What does the after-school program include, day by day? (School pickup? Snacks? Homework time? Enrichment?)
10. Do you pick students up from school? If so, from which schools?
11. Do you run summer or holiday camps?
12. Should pricing go on the site? (Showing prices filters out the wrong families; hiding them gets more calls.)
13. How do families pay: monthly tuition, packages or hourly?
14. Are classes grouped by grade or level? What are the class sizes?
15. Is online tutoring live over video, and on which platform?

### Teachers
16. How many teachers and staff do you have? Can we get their names, photos and short bios?
17. Are the teachers credentialed or certified? Background-checked?
18. Who teaches piano?

### Proof and trust
19. Do you have results to share, such as score improvements, grade gains or acceptances? Only real numbers.
20. Can parents be quoted (with their permission) beyond the Google and Yelp reviews?
21. Any awards, memberships or community involvement?
22. Do you have photos of the real center: classrooms, the front of the building, the team?

### Leads and the form
23. Where should form submissions go? (Which email? Should a text go to which phone?)
24. Who answers the leads, and how fast? (The site promises a call back within one business day.)
25. Do you use any software now for scheduling, billing or student management? (For example Jackrabbit, Sawyer, QuickBooks or Google Sheets.)
26. Would you rather families book a tour on a calendar than wait for a call back?
27. Do you want to collect a deposit or enrollment fee online?
28. Is there an enrollment season you should be ready for (August back-to-school, January)?

### Brand and site
29. Do you own a domain already? Do you have a business email?
30. Any websites (tutoring centers or not) you love the look of?
31. Anything on the current site you don't like, or something missing?
32. Instagram: who posts, and how often? Should the site show the latest posts?

### Goals
33. What does success look like six months after launch? (New students per month?)
34. What's the average value of one student, per month and per year?
35. Are you open to running ads (Google or Meta) once the site is live?

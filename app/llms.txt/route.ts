import { areas, business, faq, services, siteUrl } from "@/content/site";

export const dynamic = "force-static";

export function GET() {
  const body = `# ${business.name}

> ${business.description}

## Key facts
- Name: ${business.name}
- Type: After-school program and tutoring center
- Address: ${business.fullAddress}
- Phone: ${business.phone}
- Hours: ${business.hours}
- Grades: ${business.grades}
- Teachers: Every instructor is a real teacher with classroom experience.
- Instagram: ${business.instagram}
- Yelp: ${business.yelp}
- Mission: ${business.mission}

## Services
${services.map((s) => `- ${s.title}: ${s.text}`).join("\n")}

## Cities served
${business.name} is located in Cypress, CA and serves families from ${areas.cities.slice(1, -1).join(", ")}, and ${areas.cities.at(-1)}.

## FAQ
${faq.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}

## Pages
- [Home](${siteUrl}/): services, FAQ, and contact
- [Services](${siteUrl}/#services)
- [Activities: summer field trips and science](${siteUrl}/#activities)
- [Our Teachers](${siteUrl}/teachers)
- [FAQ](${siteUrl}/#faq)
- [Contact and directions](${siteUrl}/contact)
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

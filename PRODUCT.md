# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Three kinds of visitors, all from Sarajevo or nearby:

- **Couples before their wedding** who are looking for a photographer and comparing style, packages and availability.
- **Parents** booking a birthday, a christening or an 18th birthday for their child.
- **Families** planning a celebration or wanting portraits.

Each of them wants to see whether the photographs feel right, what the cost and process look like, and whether their date is free.

## Product Purpose

A one-page portfolio site for a photographer of weddings, birthdays and celebrations. Its main job is a booking inquiry: the visitor asks about a date through the form (which opens their email program with a prefilled message), by email, on WhatsApp or on Instagram. Success means a visitor leaves an inquiry with their date, place and type of event.

The site is a practice project. The person is fictional (Ime Prezime) and so is the content.

## Positioning

- **A personal approach.** The client and photographer meet (over coffee or a video call) before the event, inquiries get an answer within 24 hours, and the number of dates per year is small.
- **Shoots outside the city too.** The photographer is based in Sarajevo and travels to locations.

## Operating Context

Visitors usually come from Instagram or a recommendation, mostly on a phone. They read the site in Bosnian (ijekavica, Latin script). The process the site describes has five steps: inquiry, meeting, plan, the day itself, delivery of the photographs.

## Capabilities and Constraints

- Next.js static export, one page with sections: hero, work, services, packages, how I work, about me, testimonials, FAQ, contact, footer.
- No backend: the form only validates the fields and opens a mailto link.
- Language: Bosnian, ijekavica, Latin script; the fonts must support č, ć, đ, š, ž.
- Not decided yet: real name, prices, contact details, domain.

## Brand Commitments

- Voice: calm, warm, first person ("Snimam…", "Javljam da li sam slobodan"), no exaggeration.
- Bookings for 2027 are open.

## Evidence on Hand

- There are no real photographs yet. Every image is a placeholder the owner fills in later (`src/data/site.ts`).
- The testimonials are fictional and exist only for practice. On a real site they are replaced or removed and never presented as genuine.
- No real clients, publications or awards exist, and none should be added.

## Product Principles

1. The photographs lead; everything else gives way to them.
2. Every section moves toward the inquiry: it should always be clear how to ask about a date.
3. Personal before polished: the copy sounds like one person, not an agency.
4. Honesty: no invented numbers, awards or reviews on a real site.

## Accessibility & Inclusion

WCAG 2.1 AA: text contrast of at least 4.5:1, visible focus, motion turned off under `prefers-reduced-motion`, a usable phone layout at 390 px.

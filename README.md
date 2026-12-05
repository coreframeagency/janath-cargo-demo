# Janath Cargo — website

Public website for Janath Cargo: door-to-door cargo from Israel to Sri Lanka and to the Philippines. Built by COREFRAME.

Static site, no build step. Everything that is served lives in `site/`.

```
site/
  index.html            the page (English is the source text; the route map is inline SVG)
  404.html              not-found page
  assets/css/site.css   styles: Janath palette, Figtree / Noto Sans Sinhala
  assets/js/i18n.js     Sinhala text, Philippines-route English text, WhatsApp messages
  assets/js/site.js     route switch, language switch, quote form, header, scroll effects
  assets/fonts/         self-hosted subsets of the brand fonts (SIL OFL)
  assets/img/           logo files and legacy portal assets
  assets/photos/        imagery used on the site
```

## Page

1. Hero — route switch (Israel → Sri Lanka or Israel → Philippines), shipping headline, and Israel team phone and WhatsApp contacts.
2. Routes — the selected destination's card, with door-to-door collection and delivery information.
3. How it works — four steps beside a route map. For Israel → Sri Lanka the section pins on desktop and the map animates as you scroll; for Israel → Philippines it shows a still map of that route.
3b. The doorstep — full-screen delivery photograph. The framed photo opens to full screen while the section is pinned, then the line "Every parcel has someone waiting at the other end." appears.
4. Parcel updates — customers can ask the team for a status update using their receipt number on WhatsApp.
5. About, the Sri Lanka customer's review on that route, Help, the selected Israel team contact card, and Contact.

Scrolling: on a mouse or trackpad, wheel scrolling glides (eased in `site.js`). Touch, keyboard, scrollbar and in-page links keep the browser's own scrolling. Photographs have gentle parallax and the journey map animates with the steps. With reduced motion turned on, nothing moves or pins.

The route switch changes the selected desk, route steps, map and WhatsApp messages, and is remembered. `?to=ph` opens the Israel → Philippines route; `?lang=si` opens Sinhala.

Unconfirmed contact details, social accounts and statistics are omitted from the public page.

The route, about and delivery photographs are illustrative licensed stock images, not photographs of Janath Cargo shipments. Sources: [Israel route](https://unsplash.com/photos/woman-checking-package-with-phone-near-laptop-and-boxes-k63Or81F8-M) by Rifki Kurniawan, [Philippines route](https://unsplash.com/photos/cargo-ship-loaded-with-shipping-containers-at-a-port-T2zsJgHKW3U) by Wolfgang Weiser, [about](https://unsplash.com/photos/delivery-person-loading-cardboard-boxes-a85IYeAXgxU) by Claudio Schwarz, and [delivery](https://unsplash.com/photos/couple-signing-for-a-package-delivery-at-the-door-Kd27X69pYyo) by Vitaly Gariev. These are free under the Unsplash License. Replace them with approved company photographs when supplied.

## Map

Coastlines come from Natural Earth 1:50m land (public domain). Land and sea only — no country borders. The route lines are schematic arcs, not shipping lanes or port itineraries.

## Hosting

Render static site `janath-cargo-site`, branch `website`, publish directory `site`, no build command. Every push to `website` deploys.

## Contact numbers

The Sri Lanka route uses +972 54-741-5262 and +972 54-950-5979. The Philippines route uses +972 54-582-5163 and +972 54-213-6595. All four are Israel numbers. Route defaults are in `site/assets/js/site.js`, and direct phone and WhatsApp links are in `site/index.html`.

## Content rules

No invented prices, transit times, partners or statistics. The Isuru Sampath review was supplied by the site owner. The public site directs parcel status requests to the team on WhatsApp.

## Sign-ups backend

`server/` is the Janath Cargo API (update sign-ups, welcome email, the `/admin` dashboard). See `server/README.md`. The website form posts to it; its address is written into `index.html` (`data-api`) at build time.

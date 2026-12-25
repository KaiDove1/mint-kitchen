# Design references

Well-made restaurant sites in Mint Kitchen's cuisine to borrow ideas from. Reviewed December 2026.
Borrow ideas only. Do not copy their photos, copy, logos or illustrations.

Mint Kitchen is different from all of these: it is **takeout-only** and most visitors are on a phone looking
for hours and an order button. These sites are mostly sit-down places built around "Book a table". Where they
put "Book", we put "Order pickup / Order delivery".

## Verdict (Dec 22, 2026)

After looking at all five:

- **Liked:** the **moving background** behind the hero (Hoppers, Kolamba) and Kolamba's **small photo
  gallery strip**. The menu presentation on Hoppers is good too.
- **Too much for us:** Hoppers has more content than Mint Kitchen does. Keep the homepage short.
- **Disliked:** Semma (too many images; the menu on the front page), Madras Dosa, Dishoom.

Direction: a short homepage with a moving hero background, a small gallery strip, and order buttons.
No menu on the site (removed Dec 2026): link to the Square ordering page for the menu.

## Hoppers (London, Sri Lankan & South Indian)

https://hoppersrestaurants.com

The closest match in cuisine and the strongest overall.

- Full-bleed hero **video of hands tearing a hopper**. Food in motion, close up, sells it instantly.
- Warm sand background (not white), dark brown text, deep green buttons. Calm and earthy.
- Big, high-contrast display serif for headings ("Our Story", "Menus") with a plain sans for body text.
- A soft **botanical leaf pattern** behind story cards. Gives a sense of place without photos.
- Hand-drawn, slightly wobbly frame lines around images. Feels hand-made, not corporate.
- Location names set as one huge line of type separated by dots.
- Cookie banner is opt-in and has a clear "I do not accept" button.

**Borrow:** a subtle leaf or spice pattern in our cream background; a hand-drawn frame or border detail;
a short looping video of a dosa being made (if the owner can film one); bold one-line type moments
("Thursday · Friday · Saturday").

## Kolamba (London, Sri Lankan)

https://www.kolamba.co.uk

- Hero video of food on a **live grill**, with a short, punchy line: "Big flavours from a small island".
- Maroon announcement bar with a gold pattern for seasonal news (Christmas bookings).
- Gold/turmeric buttons on dark photos; white text block for the welcome story.
- Three-photo strip of dishes straight after the intro.

**Borrow:** a thin **announcement bar** we can switch on from data (holiday closures, "Dosa Night this Friday",
catering for the holidays); a short confident tagline; turmeric buttons (we already use turmeric).

## Semma (New York, Michelin-starred South Indian)

https://www.semma.nyc

- Hero photo of the **Kerala backwaters** (palms, houseboat) instead of food. Sets the region first.
- Simple centered uppercase heading, one button.
- Photo carousel mixing overhead dish shots on patterned tile with the storefront.
- Dark olive-green sections.

**Borrow:** overhead "spread" photos of many dishes on a patterned surface (great for the menu and catering
pages; needs a photo shoot); a storefront photo on the contact page so people recognise the place at
221 Carlton Road.

## Madras Dosa (Geneva, Sri Lankan & South Indian)

https://madrasdosa.ch

The closest match in size: one small dosa restaurant run by its founder. Built in Framer by a local agency,
with real results reported (reservations each month, 4.8 rating on Google).

- Dark, moody site with an elegant italic serif for headings ("About", "Our menu").
- **Hours and contact sit right next to the about text**, near the top, not buried in the footer.
- Menu teaser is a **photo mosaic** of dishes in different sizes, then a button to the full menu.
- Seasonal popup for holiday hours. (A popup plus a language prompt plus a cookie banner at once was
  too much; an announcement bar is kinder on phones.)

**Borrow:** hours and address close to the top of the homepage (we already have the open-now pill; add the
full hours nearer the top on phones); a photo mosaic for the menu teaser; showing holiday hours from data.
**Avoid:** stacking popups on arrival.

## Dishoom (UK, Bombay café)

https://www.dishoom.com

Not South Indian, but the best-known Indian restaurant brand online.

- Dark, cinematic, video-first. Story and atmosphere before anything else.
- **Voice is the standout.** Even the cookie banner is on-brand ("The best cookies are for dipping…
  into a warming cup of our House Chai").
- Small-caps letter-spaced navigation, a script logo.

**Borrow:** the playful, warm voice in small places (404 page, empty states, the form's thank-you message,
the "closed now" text). **Avoid:** making people scroll past a mood film before they see food or an order
button; that's wrong for a takeout site on phones.

## What this means for Mint Kitchen

Things we already do that these sites confirm:

- Warm off-white background instead of white, deep green and turmeric accents.
- A strong display font for headings with a simple sans for body text.
- Big food photos and a clear call to action at the top.

Ideas to add, roughly in order of value:

1. **Announcement bar** driven by `src/data/` (holiday closures, specials, catering season). Off by default.
2. **Hours near the top on phones**, not only in the footer (Madras Dosa).
3. **Subtle pattern or texture**: a faint leaf, banana-leaf or kolam line pattern on cream sections (Hoppers).
   Kolam (rice-flour floor drawings) would be a nice nod to both South India and Sri Lanka, drawn in SVG.
4. **Photo mosaic** for the menu teaser instead of three equal cards (Madras Dosa, Kolamba).
5. **Short dosa video** in the Dosa Night section, if the owner can film one (Hoppers, Kolamba). Must be
   muted, looping, small, and paused for people who prefer reduced motion.
6. **Warmer microcopy** in the small places (Dishoom).
7. **Photo shoot wish list** for the owner: an overhead spread of many dishes, the storefront, hands making
   a dosa, the Friday Dosa Night line.

Keep what makes us different: order buttons on every page, the open-now status, and a fast, light,
phone-first page. Heavy hero videos and popups would hurt the Lighthouse 95+ goal.

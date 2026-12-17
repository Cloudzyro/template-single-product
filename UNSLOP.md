# Unslop pass (November 25, 2026)

Done with the unslop skill by Damir Sokolovsky (@heydamir), CC BY 4.0. Built new in wave 2, then audited against `references/signs.md` before shipping.

## Audit

Light slop on the first build. Signs found and fixed:

- The kettle's colors set as `var()` in SVG presentation attributes, which browsers ignore, so the finish couldn't recolor it (`src/components/Kettle.astro`)
- The pouring view's water falling from the kettle's body instead of the spout tip
- The kettle display reading "HOLD 60" in capitals
- Reviews with star rows and no source would be unverifiable claims; they're labeled as sample reviews and rated in plain text instead
- No other signs: no badge above the name, no gradients between hues, glows or blobs, no uppercase tracked labels, no emoji, weights 400 to 600, no looping motion

## Direction

- Product: a store page for one electric gooseneck kettle in three finishes and two sizes, for people who make pour-over at home
- Character: quiet, precise, warm
- World: a kitchen worktop in morning light; enamel steel, oiled walnut, an amber temperature display
- Moments: the kettle itself, shaded in its finish and recolored live when you choose one, and the dial view at 205°
- Signature: the display's amber, used only for temperatures, feature numbers and ratings

## Changes

- Visuals: finish colors applied through `style`, so the gallery and thumbnails recolor on selection; the stream now leaves the spout tip into the dripper
- Copy: the display reads "°F, hold 60 min"; reviews carry a dashed "Sample reviews" note and "5 out of 5" in mono
- Color: graphite-warm neutrals, ink primary button, amber kept to the display moments; the stage uses one neutral with a counter edge, no hue gradients
- Layout: gallery and buy panel as a product page, features as numbered rows, specs as a table, the first review larger than the other two

screenshot-2: Sage finish, 1.2 L selected, showing the pouring view
screenshot-3: Specifications, with the sticky buy bar in Stone

UK rewrite (17 December 2026): pounds, Celsius dial (40 to 100°C), 230 V UK plug, free UK delivery, two-year guarantee, reviews from Leeds, Cardiff and Leicester.

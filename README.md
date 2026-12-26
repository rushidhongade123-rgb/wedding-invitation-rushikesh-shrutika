# Rushikesh & Shrutika — Wedding Invitation

Two personalized designs, based on the original MIT-licensed template. The original Classic and Royal Rose artwork, animations, scratch effects, timing, visual sections and bundled music remain. Content is bilingual: English for decorative headings and event logistics, Marathi for traditional wishes and family particulars.

## Replace the photos

Both Classic and Royal Rose share the root `photos/` folder. Replace the included JPEG placeholders with your own files named `groom.jpg`, `bride.jpg`, and `gallery-01.jpg` through `gallery-06.jpg`. No code changes are required. Open a gallery tile to view full size; the lightbox supports arrows, Escape and mobile swipes. See `photos/HOW_TO_ADD_PHOTOS.txt`.

Marathi uses locally bundled Noto Serif Devanagari with Noto Sans Devanagari as fallback. The original English fonts are unchanged.

## Preview
Extract the ZIP and open this folder in VS Code. Run:

```
python -m http.server 8000
```

Windows alternative: `py -m http.server 8000`.

- Classic: http://localhost:8000/
- Royal Rose: http://localhost:8000/royal-rose/

No Node.js installation or build required. Internet is needed for the original Google script fonts, embedded maps, Google Calendar, and WhatsApp; the included local serif and Marathi fonts act as fallbacks. The original background music and video are included. The Royal Rose calendar booking has a one-hour placeholder duration, as a confirmed end time was not supplied. Confirm the English spellings, venue, and event times before sharing.

Credit: original template by digitalhulk (MIT license included). Bundled music: “Canon in D Major” by Kevin MacLeod (incompetech.com), CC BY 3.0, as credited in the uploaded source. Local font licenses are in fonts/.

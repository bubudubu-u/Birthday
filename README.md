# Bubu's Birthday Website ♡

A one-off, responsive birthday surprise for Bubu from Harry. Birthday: 13 December 2026.

## Add your photos
Upload your photos into the `images/` folder with these exact names:
`jpg1.jpg`, `jpg2.jpg`, `jpg3.jpg`, `jpg4.jpg`, `jpg5.jpg`.
Optional slots: `jpg6.jpg` through `jpg10.jpg`.

## Add the romantic song
Upload the chosen audio file to `audio/music.mp3`. Browsers require a visitor tap before music can start.

The provided LoveArea URL is a birthday template collection, not one specific preview, so it does not identify one exact track. Add the song file you want to use as `music.mp3`.

## Deploy on Vercel
Import this GitHub repository into Vercel. Select **Other** as framework preset, leave build command blank, and use `.` as output directory. No build step is required.
harry


## Birthday cake interaction
The cake section lights eight candles one by one. Once all are lit, press and hold **Hold to make a wish** for about two seconds to blow them out and reveal the birthday message with confetti. The interaction is in `cake.js`.

## Updated gallery
All ten photo slots are visible on desktop and mobile. The gallery expands to a wider four-column layout on large screens, then adapts to tablet and phone widths. Keep the existing `images/jpg1.jpg` through `images/jpg10.jpg` filenames.

## Extra birthday experiences
- Our Story timeline, ten tap-to-reveal reasons, and a swipeable memory book use the existing photos.
- Secret Gift opens a final birthday note.
- Harry's Voice Message plays your own pre-recorded `audio/harry-voice.mp3` file. Voice and background music pause each other so they never overlap. Both stop when the page is hidden, loses focus, or is left; audio does not auto-resume when returning.
- Letter transitions are serialized: rapid taps are temporarily locked while a letter opens, closes, or changes.

All original image and audio files are retained. Replace the generic story/reason text in `index.html` if you want to add more personal memories.

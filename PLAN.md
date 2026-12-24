# PLAN: Jeje’s Christmas Message

## What we’re building

A one-time interactive gift that plays like a motion graphics video. She sees a snowy chat screen, types “What is this?”, gets a reply from Jeje word by word, and ends on a Christmas scene with the family drawn in.

## Constraints

- React + Vite (JavaScript), static site, no backend, no AI API. The reply is scripted.
- Mobile first. She may open it on a phone.
- Original chat UI: dark, centered greeting, rounded composer. No Claude name, logo or icon.

## Flow (state machine)

`idle → typing → replying → holding → finale`

| State    | What happens                                               | Leaves when               |
| -------- | ---------------------------------------------------------- | ------------------------- |
| idle     | Snow falls and piles on the composer; she can play with it | She sends “What is this?” |
| typing   | Her bubble appears, then a typing indicator (about 1.5 s)  | Timer ends                |
| replying | Jeje’s message reveals word by word, auto-scrolling        | Last word shown           |
| holding  | Message stays so she can finish reading (6 s)              | Timer ends                |
| finale   | Cross-fade to the scene, full screen, nothing else         | Stays                     |

## Structure

```
src/
  App.jsx                 state machine
  components/
    Greeting.jsx
    Composer.jsx
    ChatThread.jsx
    TypingIndicator.jsx
    SnowCanvas.jsx
    Finale.jsx
    StickFamily.jsx
  hooks/useWordStream.js
  lib/isUnlockPhrase.js
  lib/snowPhysics.js
  content/message.js
  assets/christmas-scene.jpg
  styles/tokens.css
```

## Design tokens

- Colors: night `#1C1B1F`, composer `#2E2C33`, snow `#F1F3F7`, holly `#C8453C`, pine `#3F7D4E`, star `#F4B42C`
- Fonts: Newsreader (greeting), Nunito Sans (chat), Gochi Hand (names on the drawing)

## Phases

### Phase 0: Setup

- Scaffold, clean out the template, add the folder structure, tokens and fonts, `.gitignore`, README, first push.
- **Done when:** `npm run dev` shows a blank dark page and the repo is on GitHub.

### Phase 1: Chat screen

- Greeting with a snowflake mark, composer, send button, Enter to send, responsive layout.
- **Done when:** it looks right at 375 px and 1440 px wide.

### Phase 2: Snow

- Canvas layer: falling flakes in the background.
- Height map along the top edge of the composer. Drifts are clearly visible within 4 s and have a maximum height.
- Mouse or finger drag pushes snow aside and flings particles; snow builds up again.
- Snow never blocks typing or the send button. Respect `prefers-reduced-motion`.
- **Done when:** playable on touch and mouse, smooth (near 60 fps) on a phone.

### Phase 3: Unlock and reply

- Accept “what is this?” ignoring case, extra spaces and a missing “?”.
- Any other text: gentle hint under the composer, “Try asking: What is this?”
- Placeholder also reads “Ask: What is this?” so she is never stuck.
- Word stream: about 180 ms per word, longer pause after `.` and `,`. Total is roughly a minute.
- Auto-scroll follows the text; block sending twice.
- Unit tests for `isUnlockPhrase` (install Vitest).
- **Done when:** the full message appears exactly as written below.

### Phase 4: Finale

- Full-screen scene. No buttons, text bubbles or snow canvas on top.
- Background: `christmas-scene.jpg`, supplied by Jericho. Use it only if its license allows; otherwise draw an original scene.
- `StickFamily.jsx`: SVG overlay on the floor to the right of the tree, holding hands:
  - Daddy (tallest), Mommy (with long hair and a dress), Jeje (older brother), Kaykay (youngest sister, smallest)
  - Child’s drawing look: wobbly crayon strokes, uneven circle heads, big smiles, handwritten names, a small heart above
  - Each figure draws itself in, one after another
- On portrait screens, move the family below the tree so nobody is cropped.
- **Done when:** tree and all four figures are fully visible on phone and desktop.

### Phase 5: Polish and deploy

- Smooth transitions, page title and favicon, `noindex` meta tag.
- Test on her likely phone browser (Chrome and Safari), then deploy to Vercel.
- **Done when:** a fresh visit on a phone plays start to finish.

## Risks

- Phone keyboard covers the composer: size with `100dvh` and test early.
- Snow slows old phones: cap the particle count.
- The message is personal: keep the repo private.

## Message (`content/message.js`, copy exactly, do not correct)

> Hi Mommy, I'm Jeje. Daddy built me to give you a message from us. Today is Christmas Day, and Daddy and Jeje want to give you our gift to thank you for all the things you have done for us. You always make Daddy happy whenever you two are together. Alam mo ba, Mommy, lagi ka niyang kinukwento sa akin bago siya matulog—how happy and grateful he is kasi dumating ka sa buhay niya. I can see Daddy's smile all the way to his ears every time he talks about you. I know things are rough for both of you right now, but I know someday you two will get back together—not now, not tomorrow, but I know soon magiging okay din kayo, kasi kayo ang Mommy at Daddy ko na pinaka-love ko. I'm looking forward to the day you two tell your love stories to me and Kaykay, and how your love for each other became the beacon of your healthy relationship. Daddy is working hard to get you back, kasi I know how persistent he is when it comes to you. He will always choose you, no matter how tough things get for both of you. Daddy loves you as much as he loves me and Kaykay. He really wants to build a future with you, together with me and Kaykay. Don't cry, Mommy. Daddy told me to tell you not to cry because nawawala 'yung makeup mo, hehe. Merry Christmas and Happy Holidays to both you and Daddy. Daddy wants to tell you that he will always love you through ups and downs, and of course, love na love ka rin namin ni Kaykay. I love you, Mommy! Enjoy your day! See you soon po! Mwuaa.

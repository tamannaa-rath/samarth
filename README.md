# Samarth

**Samarth** means "capable". It is a practice phone, in Hindi and English, where older people learn to pay by UPI, meet a scammer, and report him, all with pretend money.

**Try it:** https://samarth-chi.vercel.app/

## The problem

Families are often too busy to teach, so they take the phone and do it themselves. The older person never learns, and is alone when a scammer calls. Practising on a real phone is frightening, because a mistake can cost real money.

## How it works

| Step | What happens |
|---|---|
| **1. Do it** | She pays a shop ₹40. A ring and a voice guide every touch. |
| **2. Do it alone** | A new shop and amount, with no ring. Help comes only if she asks. |
| **3. Something goes wrong** | A "bank officer" calls about a refund. She can talk to him, take the money or cut the call. |
| **4. Report it** | She calls a pretend 1930, then answers one question: when do you need your PIN? |

If she is fooled, she loses only pretend money. The app shows the clue she missed and does not blame her.

- **Made for people who can't read well.** Instructions are spoken and describe colours and places. "Read this page to me" reads out the scam page.
- **Ask me.** She can ask a question aloud, such as "What is a PIN?"
- **Real help is separate.** The red button gives real steps and opens the dialler with 1930. She presses call herself.

## Show me: help on a real screen

Practice only matters if it carries over to her own phone. She can choose a screenshot, or a photo of a form, and say what she wants to do. A ring marks where to touch.

1. **Clean.** `cleanPicture.js` finds the background shade in each small square and turns everything that stands out into black on white. Without this, white words on coloured buttons were mostly missed.
2. **Read.** The words and their exact positions are read on the phone itself, once from the cleaned picture and once from the original. The picture is never uploaded.
3. **Check.** If the page asks for a PIN, OTP or password, it stops and warns her. It never points on those pages.
4. **Choose.** AI sees only the list of words, with long numbers hidden, and may answer with a line number or "none". It can't invent a position.
5. **Point, or don't.** If nothing clearly fits, there is no ring. No ring is better than a wrong one.

**Early check:** we made 7 sample screens in English and Hindi and used each one straight, then tilted and blurred. Using the written rules without AI, the ring was right in 14 of 16 tries, never on the wrong place, and absent in the other 2 (tilted Hindi). It stopped on both PIN pages. We built the feature using these same samples, so real screens will be harder.

## Where AI is used

AI (Google Gemini) plays the scammer after his first line, and answers questions in "Ask me", and chooses a line in "Show me". It never decides what happens to the pretend money, whether she was fooled, or which step comes next. Those are fixed rules. If the AI is slow or unavailable, written lines take over.

## Safety and privacy

- The only PIN that works is 1234, and the app says never to type a real one.
- If she says four or more digits in a row, they are not shown or sent to the AI.
- The app has no accounts and saves nothing. The help count on the last page disappears when she starts again.
- "Show me" sends the words in a picture to the AI, so she is told not to choose pages with private messages.
- Speech recognition comes from the browser, which may send audio to its maker. When AI is on, her words go to Google as text. On Gemini's free tier, Google may use them to improve its products.

## Limits

- Speech recognition works best in Chrome and depends on accent and background noise.
- Digits spoken as words, such as "one two three four", may not be caught by the number check.
- "Show me" can't find buttons that are only pictures, and it may misread blurry photos.
- Only one full lesson exists so far. Other apps on the practice phone just open and close.
- Nobody should treat this as proof against scams. It is practice.

## What we learned from testing

[Later: who tried it, what they did, where they got stuck, what I changed]

## Run it

```
npm install
npm run dev
```

AI is optional. To turn it on, create a file called `.env.local`:

```
GEMINI_API_KEY=your-key
```

| File | What it does |
|---|---|
| `app/page.js` | Remembers where she is and shows the right screen |
| `app/lesson.js` | Decides what the helper says and where the ring goes |
| `app/words.js` | Every sentence, in both languages |
| `app/voice.js` | Speaking, listening and ringing |
| `app/ShowMe.js`, `reader.js`, `cleanPicture.js`, `pointer.js` | Help on a real screen |
| `app/api/talk/route.js` | Talks to the AI, keeping the key on the server |

## Next

More lessons (sending a photo, booking a ticket), more languages, and a fake "new number" message from a family member.

## Credits

Text reading uses [Tesseract.js](https://github.com/naptha/tesseract.js). Designed by Tamanna Rath. App names and icons are our own, and Samarth is not connected to any payment app, bank or government service. Claude (Anthropic) helped with research, design and code.

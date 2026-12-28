<div align="center">

# Samarth

**अब मुझे आता है** · Now I can do it myself

A practice phone, in Hindi and English, where older people learn to pay by UPI, meet a scammer, and report him, all with pretend money.

**[Try it live](https://samarth-chi.vercel.app/)**

<img src="docs/screenshots/09-hindi.png" width="220" alt="Practice phone home screen in Hindi, with a ring around the payment app">
<img src="docs/screenshots/05-scam-call.png" width="220" alt="A pretend scam call, with choices to speak, take the money or cut the call">
<img src="docs/screenshots/10-show-me.png" width="220" alt="A photo of a bill form with a ring around the Fetch bill button">

</div>

## Contents

- [The problem](#the-problem) 
- [How it works](#how-it-works) 
- [Screenshots](#screenshots) 
- [Architecture](#architecture) 
- [Show me](#show-me-help-on-a-real-screen) 
- [Where AI is used](#where-ai-is-used) 
- [Safety and privacy](#safety-and-privacy) 
- [Testing](#testing) 
- [Run it](#run-it) 
- [Project structure](#project-structure) 
- [Limits](#limits) 
- [What's next](#whats-next)

## The problem

**Samarth** means "capable". Most help for older people does the task for them. This project teaches them to do it themselves.

- Only **8%** of Indians aged 60 and above know how to report cyber fraud on the official portal, against 24.2% of younger adults ([Dey and Paul, using the 2025 NSS telecom survey](https://www.ideasforindia.in/topics/governance/making-indias-digital-public-infrastructure-work-for-older-citizens)).
- In a HelpAge India study of ten cities, **66%** of elders found technology confusing and **51%** feared making mistakes ([The Tribune](https://www.tribuneindia.com/news/delhi/helpage-india-report-highlights-strong-familial-ties-evolving-challenges)).

Families are often too busy to teach, so they take the phone and do the task. The older person never learns, and is alone when a scammer calls. Practising on a real phone is frightening, because a mistake can cost real money.

## How it works

She chooses a language, then goes through four steps on a pretend phone.

| Step | What happens | What she learns |
|---|---|---|
| **1. Do it** | She pays a shop ₹40. A ring and a voice guide every touch. | The steps of a payment |
| **2. Do it alone** | A new shop and amount, with no ring. Help comes only if she asks. | To do it without help |
| **3. Something goes wrong** | A "bank officer" calls about a refund. She can talk to him, take the money or cut the call. | To spot the trick |
| **4. Report it** | She calls a pretend 1930, then answers one question: when do you need your PIN? | What to do next, and why |

```mermaid
flowchart TD
    A([Choose Hindi or English]) --> B["1. Do it<br/>Pay ₹40 with the ring and voice"]
    B --> C["2. Do it alone<br/>Pay ₹75 with no ring"]
    C --> D["3. Something goes wrong<br/>The phone rings"]
    D -->|Declines| S[Keeps the money]
    D -->|Answers| E{Talks to the scammer}
    E -->|Cuts the call| S
    E -->|Takes the money| F["Page says: ₹2,000 to R Kumar"]
    F -->|Enters the practice PIN| L["Loses pretend money<br/>and sees the clue"]
    S --> R["4. Report it<br/>Call the pretend 1930"]
    L --> R
    R --> Q{When do you need your PIN?}
    Q -->|Not right yet| Q
    Q -->|To pay someone| Z([Done])
```

**Choices made for older people**

- **Little reading needed.** Instructions are spoken and describe colours and places, such as "the green telephone, at the bottom left". "Read this page to me" reads out the scam page.
- **Help fades.** The ring disappears once she has done the task.
- **No blame.** If she is fooled, the app shows the clue she missed.
- **Ask me.** She can speak, tap or type a question, such as "What is a PIN?"
- **Real help is separate.** The red button gives real steps and opens the dialler with 1930. She presses call herself.

## Screenshots

| Choose a language | Do it | Pay a shop |
|:---:|:---:|:---:|
| <img src="docs/screenshots/01-language.png" width="220" alt="Choice of Hindi or English"> | <img src="docs/screenshots/02-home.png" width="220" alt="Practice phone home screen with a ring around UPI Pay"> | <img src="docs/screenshots/03-pay.png" width="220" alt="Payment app with a ring around Scan QR"> |

| The phone rings | The scammer talks | The trap |
|:---:|:---:|:---:|
| <img src="docs/screenshots/04-ringing.png" width="220" alt="Incoming call from an unknown number"> | <img src="docs/screenshots/05-scam-call.png" width="220" alt="Conversation with the pretend scammer"> | <img src="docs/screenshots/06-trap.png" width="220" alt="PIN page that says 2,000 rupees to R Kumar"> |

| If she is fooled | Report it to 1930 | Show me |
|:---:|:---:|:---:|
| <img src="docs/screenshots/07-fooled.png" width="220" alt="Page explaining the trick, without blame"> | <img src="docs/screenshots/08-dial-1930.png" width="220" alt="Practice dialler with 1930 typed in"> | <img src="docs/screenshots/10-show-me.png" width="220" alt="Ring on the right button in a photo of a form"> |

## Architecture

Almost everything runs in the browser. The server has one job: talking to the AI while keeping the key secret.

```mermaid
flowchart LR
    subgraph phone["Her phone or laptop (browser)"]
        P["page.js<br/>remembers where she is"]
        L["lesson.js<br/>what to say, where to ring"]
        W["words.js<br/>Hindi and English"]
        V["voice.js<br/>speak and listen"]
        SC["scammer.js and helper.js<br/>written replies"]
        SM["ShowMe.js<br/>help on a real screen"]
        RD["reader.js and cleanPicture.js<br/>read words in a picture"]
        PT["pointer.js<br/>choose a line"]
        AI["ai.js"]
    end
    subgraph server["Server (Vercel)"]
        API["api/talk<br/>checks input, holds the key"]
    end
    G[("Google Gemini")]

    P --> L
    P --> W
    P --> V
    P --> SC
    P --> SM
    SM --> RD
    SM --> PT
    SC --> AI
    PT --> AI
    AI -->|words only| API
    API --> G
```

| Part | Built with |
|---|---|
| App | Next.js 16, React 19, plain CSS |
| Voice | The browser's own speech tools |
| Reading pictures | Tesseract.js, running on the device |
| AI | Google Gemini, called only from the server |
| Hosting | Vercel |

### What happens when she asks something

```mermaid
sequenceDiagram
    actor U as Older person
    participant B as Browser
    participant S as Our server
    participant G as Gemini

    U->>B: Speaks, taps or types a question
    alt It holds four or more digits in a row
        B-->>U: "Stop! Never tell anyone a secret number"
    else Safe to send
        B->>S: Her words, language and screen
        S->>G: Role, rules and her words
        alt AI replies in time
            G-->>S: A short reply
            S-->>B: Reply
            B-->>U: Speaks the reply
        else AI is off, slow or fails
            S-->>B: Nothing
            B-->>U: Speaks a written answer
        end
    end
```

## Show me: help on a real screen

Practice only matters if it carries over to her own phone. She can choose a screenshot, or a photo of a form, and say what she wants to do. A ring marks where to touch.

```mermaid
flowchart TD
    A([Picture of a real page]) --> B["Clean it<br/>words become black on white"]
    A --> C["Read the original"]
    B --> D["Read the cleaned copy"]
    C --> E["Words and their exact places"]
    D --> E
    E --> F{Asks for a PIN,<br/>OTP or password?}
    F -->|Yes| X["Stop and warn<br/>never point here"]
    F -->|No| G["Hide long numbers"]
    G --> H["AI picks one line, or none<br/>written rules if AI is off"]
    H --> I{Does a line clearly fit?}
    I -->|Yes| J([Draw the ring on those words])
    I -->|No| K([No ring: ask someone you trust])
```

1. **Clean.** `cleanPicture.js` finds the background shade in each small square and turns everything that stands out into black on white. Without this, white words on coloured buttons were mostly missed.
2. **Read.** The words and their exact positions are read on the phone itself, once from the cleaned picture and once from the original. The picture is never uploaded.
3. **Check.** If the page asks for a PIN, OTP or password, it stops and warns her. It never points on those pages.
4. **Choose.** AI sees only the list of words, with long numbers hidden, and may answer with a line number or "none". It can't invent a position.
5. **Point, or don't.** If nothing clearly fits, there is no ring. No ring is better than a wrong one.

## Where AI is used

| AI does this | Fixed rules do this |
|---|---|
| Plays the scammer after his first line | Decide what happens to the pretend money |
| Answers questions in "Ask me" | Decide which step comes next |
| Chooses a line in "Show me" | Find where the words are, and stop on PIN pages |

If the AI is slow or unavailable, written lines take over.

## Safety and privacy

- The only PIN that works is 1234, and the app says never to type a real one.
- If she says four or more digits in a row, they are not shown or sent to the AI.
- The app has no accounts and saves nothing. The help count on the last page disappears when she starts again.
- "Show me" sends the words in a picture to the AI, so she is told not to choose pages with private messages.
- Speech recognition comes from the browser, which may send audio to its maker. When AI is on, her words go to Google as text. On Gemini's free tier, Google may use them to improve its products.

## Testing

### "Show me" check

Seven sample screens in English and Hindi were each used straight, then tilted and blurred. This used the written rules, without AI.

| Result | Count |
|---|---|
| Ring on the right button | 14 of 16 tries |
| Ring on the wrong place | 0 |
| No ring, because it wasn't sure | 2 (tilted Hindi) |
| Stopped on a page asking for a PIN | 2 of 2 |

The feature was built using these same samples, so real screens will be harder.

### With older people

Three people aged 67 to 79 tried Samarth. **All three could mostly follow the lesson.**

| | |
|---|---|
| **Who** | 3 people, aged 67 to 79 |
| **What they tried** | The practice phone |
| **Result** | They could mostly follow it |
| **Not measured yet** | Whether they can do the same tasks on their own phones afterwards |

This was a small, informal test. It suggests that people in this age group can follow the lesson, but it doesn't prove that the skills last or carry over to a real phone.

- They used it in English.
- All three reached the end.
- 2 of the 3 kept their money in the scam call.
- I helped them only when they asked.

**Next round of testing**

1. **Before:** ask each person to do a safe task on their real phone, such as sending a photo. Note where they stop.
2. **Practice:** let them use Samarth without explaining it. The last page counts how often they needed help with each shop, and whether they kept the money in the scam call.
3. **After:** repeat the task on their real phone, and ask when they would need their PIN.
4. **A week later:** repeat step 3 to see what they remember.

The practice works if they need less help with the second shop, get further on their real phone, and can explain that a PIN is never needed to receive money.

## Run it

You need [Node.js](https://nodejs.org) 20.9 or higher.

```bash
git clone https://github.com/tamannaa-rath/samarth.git
cd samarth
npm install
npm run dev
```

Open http://localhost:3000. Chrome works best for the microphone.

**AI is optional.** To turn it on, get a key from [Google AI Studio](https://aistudio.google.com) and create a file called `.env.local`:

```bash
GEMINI_API_KEY=your-key
```

Restart the app, then open `/api/talk` to check it. It should say `"ai":"working"`.

| Setting | Needed? | What it does |
|---|---|---|
| `GEMINI_API_KEY` | Optional | Turns on AI replies. Never commit it. |
| `GEMINI_MODEL` | Optional | Changes which Gemini model is tried first |

## Project structure

```
samarth/
├── app/
│   ├── page.js            Remembers where she is and shows the right screen
│   ├── lesson.js          Decides what the helper says and where the ring goes
│   ├── words.js           Every helper sentence, in both languages
│   ├── voice.js           Speaking, listening and ringing
│   ├── PhoneHome.js       The practice phone's home screen
│   ├── PayApp.js          The pretend payment app
│   ├── CallApp.js         The ringing phone and the scam call
│   ├── ReportApp.js       The pretend 1930 call and the last question
│   ├── ShowMe.js          Help on a real screen
│   ├── reader.js          Reads words in a picture, on the device
│   ├── cleanPicture.js    Makes the picture easier to read
│   ├── pointer.js         Chooses which words to ring
│   ├── scammer.js         The scammer's written lines
│   ├── helper.js          The helper's written answers
│   ├── ai.js              Asks our server for an AI reply
│   ├── icons.js           Every icon, drawn in code
│   ├── layout.js          Page title and fonts
│   ├── globals.css        All the styling
│   └── api/talk/route.js  Talks to Gemini, keeping the key on the server
├── docs/screenshots/      Pictures used in this file
└── scripts/
    └── copy-reader.mjs    Puts the text reader in place after npm install
```

**To add a language:** copy a block in `words.js`, `scammer.js` and `helper.js`, translate it, then add its button in `page.js`, its voice code in `voice.js` and its name in `api/talk/route.js`.

## Limits

- Speech recognition works best in Chrome and depends on accent and background noise.
- Digits spoken as words, such as "one two three four", may not be caught by the number check.
- "Show me" can't find buttons that are only pictures, and it may misread blurry photos.
- Only one full lesson exists so far. Other apps on the practice phone just open and close.
- This is practice, not proof against scams.

## What's next

- More lessons, such as sending a photo or booking a ticket
- A pretend "this is my new number" message from a family member
- More Indian languages

## Credits

Designed by Tamanna Rath.

Text reading uses [Tesseract.js](https://github.com/naptha/tesseract.js). App names and icons are our own, and Samarth is not connected to any payment app, bank or government service. Claude (Anthropic) helped with research, design and code.

# Mystery Message

An anonymous messaging app built with Next.js. Every user gets a public link where anyone can send them a message without revealing who they are. Users read and manage their messages from a private dashboard, and an AI assistant suggests message ideas for people who don't know what to write.

**Live demo:** _add your deployed link here_

## Features

- **Public message page** at `/u/<username>`, so anyone can send an anonymous message (10 to 300 characters, validated with Zod)
- **AI message suggestions** that stream in live from Gemini through the Vercel AI SDK, with default suggestions shown before the first request. Click a suggestion to fill the message box
- **Account verification** with a one-time code sent by email
- **Live username check** while signing up, debounced so the API isn't called on every keystroke
- **Authentication** with NextAuth (credentials), signing in with email or username
- **Private dashboard** to copy your unique link, switch incoming messages on or off, refresh, and delete messages (with a confirmation dialog)
- **Landing page** with an auto-playing carousel of sample messages
- Toast notifications, loading states and responsive layouts throughout

## Tech Stack

| Area               | Tools                                                               |
| ------------------ | ------------------------------------------------------------------- |
| Framework          | Next.js (App Router, Turbopack), React, TypeScript                  |
| Styling / UI       | Tailwind CSS, shadcn/ui, Lucide icons, Sonner (toasts)              |
| Forms / validation | React Hook Form, Zod                                                |
| Auth               | NextAuth (credentials provider), bcrypt                             |
| Database           | MongoDB with Mongoose                                               |
| AI                 | Vercel AI SDK (`ai`, `@ai-sdk/google`, `@ai-sdk/react`) with Gemini |
| Email              | Resend                                                              |
| Other              | Axios, usehooks-ts, Embla Carousel                                  |

## Getting Started

### 1. Clone and install

```bash
git clone <your-repo-url>
cd mystery-message
npm install
```

### 2. Set up environment variables

Create a `.env` file in the project root:

```env
MONGODB_URI=your_mongodb_connection_string
NEXTAUTH_SECRET=a_long_random_string
NEXTAUTH_URL=http://localhost:3000
RESEND_API_KEY=your_resend_api_key
GOOGLE_GENERATIVE_AI_API_KEY=your_gemini_api_key
```

| Variable                       | Where to get it                                                              |
| ------------------------------ | ---------------------------------------------------------------------------- |
| `MONGODB_URI`                  | MongoDB Atlas, or a local MongoDB instance                                   |
| `NEXTAUTH_SECRET`              | Generate with `openssl rand -base64 32`                                      |
| `RESEND_API_KEY`               | [resend.com](https://resend.com)                                             |
| `GOOGLE_GENERATIVE_AI_API_KEY` | [Google AI Studio](https://aistudio.google.com/apikey) (free tier available) |

> **Note:** Resend's free test sender (`onboarding@resend.dev`) only delivers to the email address your Resend account was registered with. To send verification codes to other users, verify your own domain in Resend and update the `from` address in the email helper.

### 3. Run the app

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
app/
  (app)/            Home page and dashboard (with navbar)
  (auth)/           Sign-up, sign-in and verify pages
  u/[username]/     Public page for sending anonymous messages
  api/              Route handlers (auth, messages, AI suggestions)
components/         Navbar, message card and shadcn/ui components
context/            Auth session provider
model/              Mongoose models
schemas/            Zod validation schemas
types/              Shared TypeScript types
```

## API Routes

| Route                                    | Purpose                                          |
| ---------------------------------------- | ------------------------------------------------ |
| `POST /api/sign-up`                      | Create an account and send the verification code |
| `POST /api/verify-code`                  | Verify an account with its code                  |
| `GET /api/check-username-unique`         | Check if a username is available                 |
| `GET / POST /api/accept-messages`        | Read or change whether the user accepts messages |
| `GET /api/get-messages`                  | Get the signed-in user's messages                |
| `POST /api/send-message`                 | Send an anonymous message to a user              |
| `DELETE /api/delete-message/[messageid]` | Delete one of your messages                      |
| `POST /api/suggest-messages`             | Stream AI-generated message suggestions          |

## How the AI Suggestions Work

`POST /api/suggest-messages` sends a fixed prompt to Gemini using `streamText` and returns a plain text stream. The public page reads it with `useCompletion`, splits the text on `||` into three suggestions, and shows them as clickable buttons.

## Author

Built by Atta.

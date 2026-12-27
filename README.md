# plank-fde-training

Your project for Plank's [AI FDE Course](https://joinplank.com/ai-fde-course).

One repository for the whole course. Day 1 scaffolds it, and every day after
adds to it: WorkBot, an enterprise workflow platform, grows here week by week.
There are no per-day folders. The project is the deliverable.

## How verification works

When you finish a day, open the day's page in the course and press
**Verify Day N**. Plank reads this public repository (it never writes to it)
and checks whether the commits since your last verified day are broadly that
day's work. What the day ships is the yardstick, and partial progress counts.
Days verify in order.

Keep commits small and messages honest. They are what the check reads.

## Structure

Yours to decide. From Week 6 the course moves WorkBot into a config-first
monorepo, so a layout with room for several apps and shared packages saves a
move later.

## Your profile

Every verified day appears on your public profile at
`joinplank.com/fde/<your-github-login>`, with what you shipped and the skills
it added. The repository description links to it; add the same link as the
repository's website so it shows under the name.

## WorkBot - Enterprise AI Assistant

### Project Overview

WorkBot is a web application that aims to become an AI assistant for the workplace. It is at an early stage of development: the current version provides a simple chat-style interface where you can type messages and see them on screen.

> **Note:** WorkBot is not connected to an AI model yet, so it does not reply to messages.

### Project Objectives

- Build a clear, easy-to-use chat interface for workplace users.
- Grow that interface into an AI assistant that can help with everyday work tasks.
- Keep the codebase simple, typed and approachable for new contributors.
- Develop in small, well-documented steps tracked with Git.

### Technology Stack

| Technology | Version | Purpose |
| --- | --- | --- |
| [Next.js](https://nextjs.org) (App Router) | 16.5.3 | Web application framework, built on React 19 |
| [TypeScript](https://www.typescriptlang.org) | 5.x | Type-safe JavaScript |
| [Tailwind CSS](https://tailwindcss.com) | 4.3.3 | Styling |
| [pnpm](https://pnpm.io) | 12.21.0 | Package manager |
| [Git](https://git-scm.com) | Any recent version | Version control |

### Getting Started

#### Prerequisites

Install the following before you begin:

- [Node.js](https://nodejs.org): version 20.19 or later in the 20.x line, 22.13 or later in the 22.x line, or 24 and above
- [Git](https://git-scm.com/downloads)
- [pnpm](https://pnpm.io/installation): you can install it with `npm install -g pnpm@12.21.0`

You also need an internet connection to install packages and to download the fonts the app uses.

#### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/priyam432/plank-fde-training.git
   ```

2. Move into the project folder:

   ```bash
   cd plank-fde-training
   ```

3. Install the dependencies:

   ```bash
   pnpm install
   ```

#### Start the Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The page updates automatically when you save changes to the code. Press `Ctrl+C` in the terminal to stop the server.

#### Other Commands

| Command | Description |
| --- | --- |
| `pnpm build` | Create a production build |
| `pnpm start` | Run the production build (run `pnpm build` first) |
| `pnpm lint` | Check the code with ESLint |

### Project Structure

```text
app/
  components/
    ChatInput.tsx   # Message list, text box and Send button
  globals.css       # Global styles and Tailwind CSS import
  layout.tsx        # Root layout and page metadata
  page.tsx          # Home page
```

### Current Features

- Home page with the WorkBot title and tagline.
- Text box for typing a message, sent with the **Send** button or the `Enter` key.
- Sent messages appear in a list on the page.
- Empty messages are blocked, and extra spaces at the start and end are removed.
- Light and dark colour schemes that follow your system setting.

### Current Limitations

- No AI model is connected, so there are no replies.
- Messages are kept only in the browser's memory and are lost when the page is refreshed.
- There is no backend, API or database.
- There is no user sign-in or access control. Despite the "Enterprise" goal, the app is not ready for business use or sensitive information.
- There are no automated tests.

### Development Milestones

#### Day 1: Application Foundation

- [x] Initialized the project with Next.js, TypeScript and Tailwind CSS.
- [x] Set up pnpm as the package manager.
- [x] Created the home page with the WorkBot heading and tagline.
- [x] Built the message input component and on-screen message list.
- [x] Made the first Git commit.

### Future Roadmap (Planned Features)

> **These features are planned and are not available yet.** The list and its order may change.

- [ ] **Planned:** Connect an AI model so WorkBot can reply to messages.
- [ ] **Planned:** Add a server-side API to handle requests securely.
- [ ] **Planned:** Show loading and error states in the chat.
- [ ] **Planned:** Save conversation history.
- [ ] **Planned:** Add user sign-in and role-based access.
- [ ] **Planned:** Let WorkBot answer questions using company documents.
- [ ] **Planned:** Add automated tests.
- [ ] **Planned:** Deploy the application.

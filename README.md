# Snippet Vault 💾

A lightweight, local code snippet vault and smart clipboard manager made because opening an entire heavy IDE, Notion, or a bloated notes app just to copy a 3-line utility function is an absolute waste of life.

[Try Yourself / Clone the Repo]

## What is this?

Most snippet managers out there are either hidden behind a $10/month subscription or want you to create an account, verify your email, and sync to the cloud just to store a piece of text. 

Bro, I just want a local, fast-as-lightning vault where I can drop my reusable code snippets, tag them, and grab them with one click. 😭

So I built this. It runs entirely on your local machine, saves your data into a lightweight local database, and features a one-click clipboard copy feature that actually works.

## Features

📋 **Instant Clipboard Integration** – Click "Copy" and it's instantly in your OS clipboard with clean visual feedback.
🔍 **Tag-Based Searching** – Filter through hundreds of code blocks by title or tags instantly as you type.
🗄️ **Zero-Cloud Local Storage** – Powered by a local SQLite file. Your code stays on *your* machine.
🔌 **Consolidated Single-Command Architecture** – No complicated setup. The backend hosts the frontend natively.
🌙 **Developer Dark Mode** – Because looking at a blinding white screen while grabbing code at 3 AM is a safety hazard.

## Why did I make this?

While studying and building projects, I noticed I kept rewriting the exact same boilerplate code (like Express server setups, database connections, or fetch requests) over and over again.

Using standard operating system clipboards sucks because they only hold *one* item. I needed a vault that:
1. Doesn't lag my PC.
2. Doesn't require internet.
3. Keeps my favorite configurations organized.

## Tech Stack (Simple & Solid)

Built cleanly without unneeded framework bloat:
* **Frontend:** Vanilla HTML5, Custom Modern CSS Grid, JavaScript (Fetch API & Clipboard API)
* **Backend:** Node.js + Express.js (Serving static files + API endpoints simultaneously)
* **Database:** SQLite3 (A single, lightweight `.db` file in your directory)

## How to Run It Locally

You only need one terminal and one command.

1. Clone this repository:
   
   git clone [https://github.com/iitianyugank/snippet-vault.git](https://github.com/iitianyugank/snippet-vault.git)
   cd snippet-vault

Install the three basic dependencies:

Bash
npm install
Fire up the unified server:

Bash
node backend/server.js
Open your browser and go to: http://localhost:5000 🚀

Future Roadmap
[ ] Syntax highlighting for code blocks (using Prism.js or Highlight.js)

[ ] A global system keyboard shortcut to pop open the vault instantly

[ ] Categories/Folders for different languages (Python, JS, SQL, Markdown)

[ ] Darker "Amoled" theme option

If you find bugs
Congratulations 🎉 You are now an official debugger. Open an issue and let me know.

Made with focus, manual code supervision, and a massive aversion to bloated software. ☕🔥
— Yugank

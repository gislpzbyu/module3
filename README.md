# Overview

This project is a simple yet functional **Note-Taking Application** built with **TypeScript** and **Node.js**.  
It allows users to create, edit, delete, list, and search notes directly from the terminal.

As a software engineer, my goal with this project was to deepen my understanding of **TypeScript’s static typing**, **asynchronous programming**, and **modular architecture**. I wanted to move beyond syntax practice and create a small but complete command-line application that demonstrates how these concepts work together in real-world development.

[Software Demo Video](https://youtube.com/your-demo-link)

---

# Development Environment

This project was developed in **Visual Studio Code** using the following tools and technologies:

- **Programming Language:** TypeScript (compiled to JavaScript)
- **Runtime Environment:** Node.js v18+
- **Package Manager:** npm
- **Libraries/Modules:** 
  - `fs/promises` — to handle file reading/writing asynchronously
  - TypeScript Compiler (`tsc`) — to transpile TypeScript to JavaScript
- **Version Control:** Git & GitHub for source management and version tracking

---

# Repository Tour

| File / Folder | Description |
|----------------|--------------|
| `src/note.ts` | Defines the Note class and data structure |
| `src/noteManager.ts` | Handles the main app logic (CRUD operations and search) |
| `src/utils.ts` | Helper functions for formatting and validation |
| `src/index.ts` | Entry point that runs the app |
| `notes.json` | Local JSON file used as storage for notes |
| `dist/` | Compiled JavaScript output folder after running `npx tsc` |
| `tsconfig.json` | TypeScript compiler configuration file |

---

# How to Run the Project

1. **Clone the repository**
   ```bash
   git clone https://github.com/gislpzbyu/module3.git
   cd module3

Install dependencies

bash
npm install
Compile the TypeScript files

bash
npx tsc
Run the project

bash
node dist/index.js
If everything is set up correctly, you’ll see terminal output similar to this:

yaml
Copiar código
 No existing notes found. Starting fresh.
 Added note: "TypeScript Basics"
 Added note: "Async Functions"
 Your Notes:
1. TypeScript Basics — Learn classes, interfaces, and types.
2. Async Functions — Understand promises and await.
  Note 1 updated.
 Search Results: [Note { … }]
  Note 2 deleted.


# Additional Information
 What I Learned
During development, I learned how to:

Define reusable TypeScript classes and interfaces for data modeling.

Manage asynchronous file operations using async/await.

Implement recursion for searching notes.

Separate project code into distinct modules:

Domain model: note.ts

Repository (data storage): notes.json

Controller (logic): noteManager.ts

Entry point (UI flow): index.ts

Apply clean architecture principles in a small but realistic codebase.

# Future Enhancements
If I were to continue improving this project, I would:

Add a command-line interface for interactive note management.

Include Jest unit tests for core CRUD operations.

Add input validation and exception handling.

Sync notes with a cloud-based database such as Firebase.


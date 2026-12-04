# Code Problems

> A React and TypeScript workspace for exploring programming challenges, currently featuring solutions to Codewars’ “Find the odd int” kata.

---

## Table of Contents

1. [Overview](#overview)
2. [Tech Stack](#tech-stack)
3. [Prerequisites](#prerequisites)
4. [Getting Started](#getting-started)
5. [Available Scripts](#available-scripts)
6. [Project Structure](#project-structure)
7. [Architecture & Conventions](#architecture--conventions)
8. [Build](#build)
9. [Browser Support](#browser-support)
10. [Contributing](#contributing)
11. [License & Credits](#license--credits)

---

## Overview

Code Problems is a small learning workspace for solving and running programming kata solutions in a React and TypeScript project. Its current exercise is Codewars’ [Find the odd int](https://www.codewars.com/kata/54da5a58ea159efa38000836/train/typescript): find the integer that appears an odd number of times in an array.

The exercise currently includes two exported implementations, `findOdd` and `findOddV2`, in `src/Problem_1.ts`. The Vite page loads that module as its entry point; the repository does not currently define a challenge browser or a dedicated rendered interface.

## Tech Stack

- React 19 and React DOM for the frontend runtime
- TypeScript 6 for typed source code
- Vite 8 for the development server and production bundling
- React Compiler through the Babel plugin in the Vite configuration
- ESLint 10 with TypeScript, React Hooks, and React Refresh rules
- pnpm, with dependency versions recorded in `pnpm-lock.yaml`

## Prerequisites

- Node.js compatible with Vite 8 (Node.js 20.19+ or 22.12+)
- pnpm

The repository does not pin Node.js or pnpm versions in a version file or package manager field.

## Getting Started

```sh
git clone <repository-url>
cd Code-Problems
pnpm install
pnpm dev
```

Open the local URL printed by Vite, usually `http://localhost:5173/`. Replace `<repository-url>` with the URL of your Git repository.

## Available Scripts

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Start the Vite development server with hot module replacement. |
| `pnpm build` | Run TypeScript project checks, then create a production build. |
| `pnpm preview` | Serve the production build locally for review. |
| `pnpm lint` | Run ESLint across the project. |

## Project Structure

```text
Code-Problems/
├── src/
│   └── Problem_1.ts       # Find-the-odd-int kata description and two solutions
├── index.html             # Vite HTML entry point
├── vite.config.ts         # Vite, React, and React Compiler configuration
├── tsconfig.json          # TypeScript project references
├── tsconfig.app.json      # TypeScript settings for application source
├── tsconfig.node.json     # TypeScript settings for Vite configuration
├── eslint.config.js       # ESLint rules for TypeScript and React
├── package.json           # Project metadata, dependencies, and scripts
└── pnpm-lock.yaml         # Locked dependency versions
```

The current exercise lives in a single source file. As more problems are added, keep each solution and its explanation in a clearly named source file; extract shared utilities only when multiple challenges need them.

## Architecture & Conventions

`index.html` loads `src/Problem_1.ts` as the application module. The source file contains the kata prompt and exports two functions: `findOdd` and `findOddV2`. The current solutions count occurrences and return the value whose frequency is odd; both use `null` for some unsupported or unmatched cases even though the kata guarantees one answer.

Use TypeScript for source files and keep reusable solution functions exported. ESLint applies recommended JavaScript and TypeScript rules, React Hooks rules, and React Refresh rules to TypeScript files. No commit message or branching convention is defined in the repository.

## Build

Run `pnpm build` to type-check and bundle the project. Vite writes production assets to `dist/`, which is generated output and should not be committed. Use `pnpm preview` to inspect the built site locally. No hosting provider, deployment workflow, or release process is defined in the repository.

## Browser Support

No Browserslist configuration or explicit Vite browser target is present. The TypeScript application target is ES2023 and includes DOM library types; the production browser target is otherwise Vite’s default. Use a modern browser with ES2023 support.

## Contributing

Add challenge solutions as focused TypeScript modules, include the problem statement or a source link when useful, and export functions that can be imported and reviewed. Before proposing changes, run `pnpm lint` and `pnpm build`. Open an issue or pull request in the repository hosting this project to discuss or contribute changes.

## License & Credits

No license file or license declaration is present, so the repository’s reuse terms have not been specified. The current exercise is based on Codewars’ [Find the odd int](https://www.codewars.com/kata/54da5a58ea159efa38000836/train/typescript).

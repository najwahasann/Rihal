# Rihal

A modern React application built with Vite, featuring security-focused utilities and a responsive user interface.

## Table of Contents

- [Features](#features)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Available Scripts](#available-scripts)
- [Project Structure](#project-structure)
- [Security](#security)
- [Development](#development)
- [Building](#building)
- [Linting](#linting)

## Features

- **Fast Development** - Powered by Vite for instant server start and hot module replacement
- **Security First** - Built-in CSRF protection and sanitization utilities
- **Responsive Design** - Mobile-friendly UI with CSS modules
- **Modern Setup** - React 19 with ES modules and modern JavaScript
- **Security Headers** - Configured Content Security Policy and other protective headers

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn package manager

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd rihal
```

2. Install dependencies:
```bash
npm install
```

## Available Scripts

### `npm run dev`
Starts the development server with hot module replacement.
- Local: `http://localhost:5173`

### `npm run build`
Builds the project for production.
- Output directory: `dist/`

### `npm run preview`
Locally preview the production build.

### `npm run lint`
Runs ESLint to check code quality and style issues.

### `npm audit`
Performs security audit of dependencies at moderate risk level.

## Project Structure

```
rihal/
├── public/
│   └── models/          # Static model files
├── src/
│   ├── assets/
│   │   └── images/      # Image assets
│   ├── security/
│   │   ├── fetchWithCsrf.js   # CSRF-protected fetch utility
│   │   └── sanitize.js         # HTML/input sanitization
│   ├── App.jsx          # Root component
│   ├── App.css          # Root styles
│   ├── HeroHeader.jsx   # Hero header component
│   ├── HeroHeader.css   # Hero header styles
│   ├── index.css        # Global styles
│   └── main.jsx         # Application entry point
├── eslint.config.js     # ESLint configuration
├── vite.config.js       # Vite configuration
├── package.json         # Project dependencies
└── index.html           # HTML entry point
```

## Security

This project implements several security measures:

### CSRF Protection
The `fetchWithCsrf.js` utility provides a secure fetch wrapper that automatically includes CSRF tokens with requests.

### Input Sanitization
The `sanitize.js` module provides functions to sanitize user input and prevent XSS attacks.

### Security Headers
Vite is configured with security headers including:
- **Content-Security-Policy** - Restricts resource loading
- **X-Frame-Options** - Prevents clickjacking
- **Referrer-Policy** - Controls referrer information
- **X-Content-Type-Options** - Prevents MIME sniffing

## Development

1. Start the development server:
```bash
npm run dev
```

2. Open your browser to the displayed local URL (typically `http://localhost:5173`)

3. Edit files in the `src/` directory - changes will hot reload automatically

## Building

To create a production build:

```bash
npm run build
```

The optimized files will be output to the `dist/` directory.

To preview the production build locally:

```bash
npm run preview
```

## Linting

To check code for style and quality issues:

```bash
npm run lint
```

The project uses ESLint with React hooks and React refresh plugins configured.



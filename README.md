# Instant Queue - Spicetify Extension

**Instant Queue** is a [Spicetify](https://spicetify.app/) extension that lets you instantly add the currently selected
songs to your Spotify queue using a shortcut (`Alt+Q`).

> [!IMPORTANT]
> This extension is a small personal utility. It is not perfect and **has** it's limitations.

## Installation

### Requirements

- Spicetify installed
- Node.js + npm

1. Download or clone this repository
2. Build the extension:

```bash
npm install
npm run build
```

3. The file `instant-queue.js` will be generated in:
- %appdata%\spicetify\Extensions (Windows)

4. Enable the extension:

```bash
spicetify config extensions instant-queue.js
spicetify apply
```
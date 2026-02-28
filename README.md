# Console Copy

A Chrome extension that captures all console output and copies it to your clipboard with a single keyboard shortcut.

## Install

1. Clone this repo
2. Open `chrome://extensions`
3. Enable **Developer mode** (top right)
4. Click **Load unpacked** and select the cloned folder

## Usage

**`Cmd+Shift+Y`** (Mac) / **`Ctrl+Shift+Y`** (Windows/Linux)

Copies all console logs since page load to your clipboard. You'll see a green confirmation in the console.

Output format:

```
[LOG] page loaded
[WARN] deprecated API usage
[ERROR] failed to fetch /api/data
[LOG] { "key": "value" }
```

## How It Works

The extension monkey-patches `console.log`, `console.warn`, `console.error`, `console.info`, and `console.debug` to buffer all output. When the shortcut is pressed, the buffer is copied to the clipboard.

## Customize the Shortcut

Go to `chrome://extensions/shortcuts` and rebind "Copy console logs to clipboard" to whatever you prefer.

## License

MIT

# chathub-free

A fork of [ChatHub](https://github.com/chathub-dev/chathub) (GPL-3.0) with the premium paywall removed. Ask one question and get answers from several chatbots side by side, using your existing web logins (ChatGPT, Claude, Gemini and others), so no API keys are needed.

## Changes from upstream

- All features unlocked: more than two chatbots at once, web access and history search. No license key check.
- Analytics removed (Plausible).
- Premium entry removed from the sidebar.
- Fixed a TypeScript error that broke `npm run build` with a recent `tsc`.

## Build and install (Chrome / Chromium / Edge)

```bash
npm install
npm run build
```

Then open `chrome://extensions`, enable Developer mode, click "Load unpacked" and choose the `dist` folder. Sign in to chatgpt.com, claude.ai and gemini.google.com in the same browser first.

## Notes

- The Gemini web mode (`bard` bot) in upstream may be out of date against the current Gemini site. Report problems as issues.
- Not affiliated with ChatHub. Licensed GPL-3.0, same as upstream. The original README follows.

---

<p align="center">
    <img src="./src/assets/icon.png" width="150">
</p>

<h1 align="center">ChatHub</h1>

<div align="center">

### Install

<a href="https://chrome.google.com/webstore/detail/chathub-all-in-one-chatbo/iaakpnchhognanibcahlpcplchdfmgma?utm_source=github"><img src="https://user-images.githubusercontent.com/64502893/231991498-8df6dd63-727c-41d0-916f-c90c15127de3.png" width="200" alt="Get ChatHub for Chromium"></a>

</div>

## 📷 Screenshot

![Screenshot](screenshots/extension.png?raw=true)

## 🤝 Sponsors

<a href="https://getstream.io/chat/sdk/react/?utm_source=github&utm_medium=referral&utm_content=&utm_campaign=wong2">
  <img src="screenshots/stream-logo.jpg" width="200" />
</a>

## ✨ Features

- 🤖 Use different chatbots in one app, currently supporting ChatGPT, new Bing Chat, Google Bard, Claude, and open-source models including LLama2, Vicuna, ChatGLM etc
- 💬 Chat with multiple chatbots at the same time, making it easy to compare their answers
- 🚀 Support ChatGPT API and GPT-4 Browsing
- 🔍 Shortcut to quickly activate the app anywhere in the browser
- 🎨 Markdown and code highlight support
- 📚 Prompt Library for custom prompts and community prompts
- 💾 Conversation history saved locally
- 📥 Export and Import all your data
- 🔗 Share conversation to markdown
- 🌙 Dark mode
- 🌐 Web access

## 🤖 Supported Bots

- ChatGPT (via Webapp/API)
- Gemini
- Claude (via Webapp/API)
- Grok
- DeepSeek
- Qianwen
- Llama
- ...

## 🔨 Build from Source

- Clone the source code
- `corepack enable`
- `yarn install`
- `yarn build`
- In Chrome/Edge go to the Extensions page (chrome://extensions or edge://extensions)
- Enable Developer Mode
- Drag the `dist` folder anywhere on the page to import it (do not delete the folder afterward)

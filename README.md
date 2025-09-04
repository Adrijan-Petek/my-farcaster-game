# 🐱 Farcaster Clicker Game

![Farcaster](https://img.shields.io/badge/Farcaster-MiniApp-blueviolet?logo=farcaster)
![License](https://img.shields.io/badge/license-MIT-green)

A **Farcaster Mini App game** where you tap the cat 🐱 to earn points!  
Built with [`@farcaster/miniapp-sdk`](https://miniapps.farcaster.xyz/).

---

## 🚀 Features
- Fun **clicker game** (earn points by tapping)
- React + Vite + Farcaster SDK
- Works inside Farcaster Mini Apps
- Shareable embed card (`fc:miniapp`)

---

## 🛠️ Setup

```bash
git clone https://github.com/yourusername/my-farcaster-game
cd my-farcaster-game
npm install
npm run dev
```

Then open 👉 http://localhost:5173

---

## 🌐 Deployment

Deploy with:
- [Vercel](https://vercel.com)
- [Netlify](https://netlify.com)
- Or any HTTPS hosting

Place manifest here:
```
https://yourdomain.com/.well-known/farcaster.json
```

---

## 🔗 Embed in Farcaster

Add this meta tag in your `index.html`:

```html
<meta
  name="fc:miniapp"
  content='{
    "version": "1",
    "imageUrl": "https://yourdomain.com/og-image.png",
    "button": {
      "title": "Play Cat Game",
      "action": {
        "type": "launch_frame",
        "name": "Farcaster Cat Game",
        "url": "https://yourdomain.com/",
        "splashImageUrl": "https://yourdomain.com/icon.png",
        "splashBackgroundColor": "#ffffff"
      }
    }
  }'
/>
```

Preview 👉 [Farcaster Mini App Preview Tool](https://farcaster.xyz/~/developers/mini-apps/preview)

---

## 📸 Screenshots

### 🏠 Game View
![Home](./docs/screenshot-home.png)

### 📱 Embed Card
![Embed](./docs/screenshot-embed.png)

---

## 🧩 Next Steps
- Save scores to localStorage or a backend
- Add Farcaster sign-in (`sdk.actions.signIn()`)
- Make it multiplayer 🎮

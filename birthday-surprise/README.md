# 🎉 Birthday Surprise Website for Your BFF! 🎂

A beautiful, interactive birthday surprise website perfect for wishing your long-distance best friend a happy birthday!

## ✨ Features

- **Interactive Surprise Experience**: Multi-stage birthday celebration
- **Animated Confetti**: Falling confetti animation throughout
- **Balloon Popping Game**: Click balloons to reveal special messages:
  - "You're amazing!"
  - "Best friend ever!"
  - "Distance means nothing!"
  - "You light up my life!"
  - "Forever grateful for you!"
- **Virtual Birthday Cake**: Interactive candles to blow out
- **Heartfelt Final Message**: Beautiful closing message
- **Responsive Design**: Works on mobile and desktop
- **Beautiful Gradients**: Pink, purple, and blue color scheme

## 🚀 How to Use

### Running Locally

1. Navigate to the project directory:
```bash
cd birthday-surprise
```

2. Install dependencies (if needed):
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit: `http://localhost:3000`

### Building for Production

```bash
npm run build
npm start
```

## 🎨 Customizing the Messages

You can personalize the messages for your BFF by editing the `app/page.tsx` file:

### Birthday Messages (Stage 1)
Find the `messages` array around line 40 and customize:
```typescript
const messages = [
  "Happy Birthday to my amazing BFF! 🎉",
  "Even though we're miles apart...",
  "You're always close to my heart ❤️",
  "Here's to another year of friendship!",
  "Can't wait to celebrate together soon! 🎂"
];
```

### Balloon Messages (Stage 2)
Find the `balloons` state around line 15 and customize the `message` property:
```typescript
{ id: 1, popped: false, color: "bg-pink-400", left: "10%", message: "Your custom message!" },
```

### Final Message (Stage 4)
Find the Stage 4 section around line 180 and customize the text in the paragraphs.

## 🌐 Deploying Online

### Option 1: Vercel (Recommended - Free)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Sign up/login with GitHub
4. Click "New Project"
5. Import your repository
6. Click "Deploy"
7. Share the generated link with your BFF!

### Option 2: Netlify (Free)

1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Sign up/login
4. Click "Add new site" → "Import an existing project"
5. Connect to GitHub and select your repository
6. Click "Deploy"
7. Share the generated link!

### Option 3: GitHub Pages

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add to `package.json`:
```json
"homepage": "https://yourusername.github.io/birthday-surprise",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d out"
}
```

3. Update `next.config.js`:
```javascript
module.exports = {
  output: 'export',
  images: { unoptimized: true }
}
```

4. Deploy:
```bash
npm run deploy
```

## 🎁 How Your BFF Will Experience It

1. **Stage 1**: Opens with "SURPRISE!" and a continue button
2. **Stage 2**: Shows birthday messages with a beautiful card
3. **Stage 3**: Interactive balloon popping game with hidden messages
4. **Stage 4**: Virtual birthday cake with candles to blow out
5. **Stage 5**: Final heartfelt birthday message

## 💝 Tips for Sharing

- Send the link with a simple message like "I have something for you 🎁"
- Don't spoil the surprise!
- Make sure they open it on a device with a decent screen size
- Best viewed in Chrome, Firefox, or Safari

## 🛠️ Tech Stack

- **Next.js 16** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React Hooks** - State management
- **CSS Animations** - Smooth transitions and effects

## 📱 Browser Compatibility

Works on all modern browsers:
- Chrome/Edge (recommended)
- Firefox
- Safari
- Mobile browsers

## 🎨 Color Scheme

- Pink gradients: `from-pink-300 to-pink-600`
- Purple accents: `from-purple-300 to-purple-600`
- Blue backgrounds: `to-blue-300`
- Confetti: Yellow dots

## 💌 Making It Extra Special

Consider adding:
- Your BFF's name in the messages
- Inside jokes or shared memories
- Specific dates or milestones
- Photos (you can add image components)
- A Spotify playlist link in the final message

---

Made with ❤️ for your amazing BFF!

Enjoy celebrating their special day, even from miles away! 🎉🎂🎈

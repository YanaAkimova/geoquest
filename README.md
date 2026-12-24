# New Year Feast Around the World — Grade 7 English Quiz

An interactive **English quiz for Grade 7** about the festive dishes and lucky foods people eat on **New Year’s Eve** in different countries. The cover shows animated fireworks and winter lights videos, a gentle ambient soundtrack plays on the title screen, and every question has a photo or a fun food fact.

Интерактивный **квиз на английском языке для 7 класса** о новогодних блюдах и традициях разных стран: видео с фейерверками и зимними огнями на заставке, лёгкая музыка, 20 вопросов с пояснениями и именной сертификат о прохождении.

---

## Topics / Темы

1. **Europe’s Midnight Tables** — Olivier salad (Russia), 12 grapes (Spain), oliebollen (Netherlands), Vasilopita (Greece), kransekage (Denmark).
2. **Asian New Year Feasts** — toshikoshi soba and osechi-ryori (Japan), dumplings (China), tteokguk (Korea), bánh chưng (Vietnam), kagami mochi (Japan).
3. **The Americas** — black-eyed peas and collard greens (Southern USA).
4. **Lucky Symbols** — lentils like coins (Italy), lucky pig (Germany), round fruits (Philippines), fish (China).
5. **Food Facts** — cooking methods, main ingredients, and black bun (Scotland).

The quiz includes 17 multiple-choice and 3 true/false questions.

---

## Features / Возможности

- **Festive title screen** with bundled fireworks and winter-lights videos and an animated snowfall & fireworks canvas fallback.
- **Ambient intro music** generated with the Web Audio API, with mute/play controls.
- **20 questions** with instant *Food Facts* after every answer.
- **Relaxed or Timed mode**, keyboard shortcuts (`A–D` / `1–4`, `Enter`), *Practice Missed Only*, and question shuffling.
- **Downloadable certificate of achievement** (PNG or A4 landscape PDF) with a name editor and two themes (Royal Ivory and Midnight Atlas).

---

## Tech Stack

- **React 19** + **TypeScript**
- **Vite** + `vite-plugin-singlefile`
- **Tailwind CSS v4**
- **Lucide Icons** + **Web Audio API**

---

## Local Development / Локальный запуск

```bash
npm install
npm run dev
# type-check and build (outputs dist/index.html)
npx tsc --noEmit && npm run build
```

---

## Publish to GitHub Pages / Публикация

The repository includes a GitHub Actions workflow at `.github/workflows/deploy.yml`.

1. Create a new repository on GitHub.
2. Push the project to `main`:
   ```bash
   git init -b main
   git add .
   git commit -m "Initial commit: New Year Feast quiz"
   git remote add origin https://github.com/<YOUR_USERNAME>/<YOUR_REPO>.git
   git push -u origin main
   ```
3. Open **Settings → Pages** and select **GitHub Actions** as the source.
4. The site will be published at `https://<YOUR_USERNAME>.github.io/<YOUR_REPO>/`.

---

## License

MIT — see [LICENSE](LICENSE).

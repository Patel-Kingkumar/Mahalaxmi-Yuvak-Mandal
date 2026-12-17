# Mahalaxmi Yuvak Mandal – Angular 20

    npm install
    npm start        # http://localhost:4200
    npm run build    # production build in dist/

## Images (sirf image change karni hai)
Saari images `src/assets/images/` me hain. Apni photo ko **same naam (.jpg)** se replace karo – code change nahi.
Full list: `src/assets/images/README.txt`. Kisi bhi size ki image chalegi (auto-crop + responsive).
Logo: `src/assets/images/logo.png` (transparent PNG).

## Themes
Header me 🎨 button se 5 themes: Saffron Maroon, Royal Blue, Sky Blue, Royal Purple, Sunrise Orange.
Colours `src/styles.css` ke top par `[data-theme=...]` blocks me hain.

## Content
Events, albums, videos, contact info: `src/app/core/data.ts`
Language texts (EN/हिं/ગુ), all pages: src/app/core/lang.ts (+ events/seva/team data in core/data.ts)
"# Mahalaxmi-Yuvak-Mandal" 

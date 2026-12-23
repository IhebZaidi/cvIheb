# <img src="assets/logo.svg" width="34" height="34" alt=""> Iheb Zaidi, portfolio

My personal website: experience, projects, skills and contact details, in English, French and Arabic.

**[Visit the website](https://cv-iheb-zaidi.vercel.app/)** · [Français](https://cv-iheb-zaidi.vercel.app/?lang=fr) · [العربية](https://cv-iheb-zaidi.vercel.app/?lang=ar)

[![Home page of the portfolio](assets/preview.jpg)](https://cv-iheb-zaidi.vercel.app/)

## What is on the page

- **A name made of data points** that gather into letters and move away from the pointer
- **An introduction** with my studies and my experience, counted up to today
- **An animated diagram** of the multimodal RAG system I built, with prepared questions about me
- **A timeline** where work and studies share the same scale
- **My projects** from internships, personal work and university
- **Examples to try**: multimodal RAG, an online shop (video), a ride booking app, a hair salon, [Data Masker](https://github.com/IhebZaidi/masque-donnees) and [questions about a CV](https://github.com/IhebZaidi/RAG)
- **Light and dark modes**, with a moving background
- **A contact form**, plus WhatsApp, phone and email

Animations are turned off for visitors who ask their device for reduced motion.

## Built with

HTML, CSS and JavaScript, with no framework and no build step. The site is hosted on Vercel, and the contact form sends messages through [EmailJS](https://www.emailjs.com/).

| File | Role |
|---|---|
| `index.html` | The page, with its text in English |
| `css/style.css` | Colours, layout and right-to-left support |
| `js/main.js` | Languages, animations and contact form |
| `js/translations.js` | French and Arabic text |
| `api/config.js` | Gives the form its settings, read from Vercel |
| `pages/` | Redirects from the addresses of the old version |

## Run it on your computer

```bash
git clone https://github.com/IhebZaidi/cvIheb.git
cd cvIheb
python -m http.server 8000
```

Then open <http://localhost:8000>. The contact form needs Vercel to work: run `npx vercel dev` instead to test it.

## Contact form settings

Add these three environment variables in the Vercel project, then redeploy:

| Variable | Where to find it in EmailJS |
|---|---|
| `SERVICE_ID` | Email Services |
| `TEMPLATE_ID` | Email Templates |
| `PUBLIC_KEY` | Account, General |

The template receives `prenom`, `email`, `sujet` and `message`.

## Credits

The typeface is [Readex Pro](https://github.com/ThomasJockin/readexpro), under the SIL Open Font License. The LinkedIn and WhatsApp icons come from [Font Awesome Free](https://fontawesome.com/license/free), under CC BY 4.0. The product photos in the shop videos are under Creative Commons licences: see the [list of authors](assets/video/CREDITS.md).

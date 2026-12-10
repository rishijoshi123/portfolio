# Rishi Joshi · Portfolio

Personal portfolio of **Rishi Joshi**: final-year B.E. Computer Science & Engineering student (CSE ’27) and full-stack web developer.

**Live:** https://rishi-joshi.vercel.app

## Stack

- [Vite](https://vitejs.dev) + [React 18](https://react.dev), no UI framework
- Self-hosted [Inter](https://rsms.me/inter/) via Fontsource (no third-party requests)
- Plain CSS with custom properties, light/dark theme that follows the OS and remembers your choice
- Deployed on [Vercel](https://vercel.com)

## Sections

Hero · About · Skills · Projects · Certifications · Education · Contact

## Editing content

| What | Where |
| --- | --- |
| Projects grid | [`src/data/projects.json`](src/data/projects.json): set `live` and `repo` for each project (empty hides the link) |
| Bio, skills, certifications, education | [`src/data/profile.js`](src/data/profile.js) |
| Resume | replace [`public/resume.pdf`](public/resume.pdf) (served at `/resume.pdf`) |
| Certificates | PDFs in [`public/certificates/`](public/certificates), thumbnails in [`public/images/certificates/`](public/images/certificates) |

Certificate thumbnails were rendered from the PDFs with:

```bash
pdftoppm -png -singlefile -scale-to-x 800 -scale-to-y -1 public/certificates/<name>.pdf <name>
```

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Certificates

- [The Complete Full-Stack Web Development Bootcamp (Udemy)](https://rishi-joshi.vercel.app/certificates/udemy-full-stack-web-development.pdf)
- [Microsoft Certificate of Internship, delivered by CloudThat](https://rishi-joshi.vercel.app/certificates/microsoft-cloudthat-internship.pdf)
- [Nasscom FutureSkills Prime × SmartBridge GenAI Career Accelerator](https://rishi-joshi.vercel.app/certificates/nasscom-genai-career-accelerator.pdf)

## License

Code is [MIT](LICENSE). Certificates, resume and personal content belong to Rishi Joshi.

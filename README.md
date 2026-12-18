# ResumePulse AI — Resume Analyzer

A polished, responsive resume analysis dashboard built with **HTML, CSS and vanilla JavaScript**.

## Features
- Paste resume text or upload a `.txt` file.
- Enter a target job title and optional job description.
- Readiness snapshot, detected skills and word count.
- Compare resume skills with skills found in the job description.
- Resume content checks for contact details, summary, experience, projects, education and measurable impact.
- Actionable editing suggestions.
- Export the report as a `.txt` file.
- Responsive dark UI with a premium purple/cyan visual style.

## Run in VS Code
1. Extract `RESUME-PULSE-AI.zip`.
2. Open the `RESUME-PULSE-AI` folder in VS Code.
3. Open `index.html` in a browser, or use the VS Code **Live Server** extension.
4. No `npm install`, Python, or backend is required.

## Publish with GitHub Pages
1. Create a new GitHub repository.
2. Upload `index.html`, `style.css`, `script.js`, and `README.md` (or upload the whole folder contents).
3. Open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Choose branch `main` and folder `/ (root)`, then save.
6. Wait for GitHub Pages to publish the site.

## Important project note
This is a **frontend demo with rule-based keyword analysis**, not a trained AI model. It recognizes a built-in list of skills, checks common resume sections and compares keywords. It does not send resume data to a server. The current upload feature supports `.txt` files only. Real AI analysis and PDF/DOCX parsing would require a secure backend or hosted model. Never place private API keys in public frontend JavaScript.

## Files
- `index.html` — page structure
- `style.css` — responsive design
- `script.js` — analysis logic and interactions

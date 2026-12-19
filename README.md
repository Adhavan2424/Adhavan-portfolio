# Adhavan M — Personal Portfolio

A responsive personal portfolio website built with **React**, **TypeScript**, **Vite**, and **CSS**.

## Sections
1. Hero (name, role, intro, Download Resume & Contact buttons, social links)
2. About Me
3. Technical Skills (with Automation Testing in Quality Engineering & Testing, and Building AI Agents & Turing Testing under Learning Interests)
4. Experience (Accenture — Quality Engineering)
5. Education (M.Sc. Electronics, St. Joseph's College (Autonomous), Tiruchirappalli)
6. Projects (Gesture Control System using ESP32-CAM & Wireless Power Transfer)
7. Achievements (Accenture Bright Beginners Award, FY'26 Q4, Individual Category)
8. Internship (Vasantha Advanced Systems — STM32 embedded development and testing)
9. Contact (LinkedIn, GitHub, Email with copy-to-clipboard)

## Placeholders to Replace
- **Resume PDF**: Replace `public/resume/Adhavan_M_Resume.pdf` with your final resume PDF (keep the same filename or update `PROFILE.resumePath` / `PROFILE.resumeFilename` in `src/data/portfolio.ts`).
- **Project links**: When your repositories or documentation are ready, update the `PROJECTS` array in `src/data/portfolio.ts` and add links in `src/components/Projects.tsx`.

## Local Development
```bash
npm install
npm run dev
```

## Production Build & Type Check
```bash
npm run build
npm run preview
```

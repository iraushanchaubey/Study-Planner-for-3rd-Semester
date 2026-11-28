# Semester 3 Study Buddy

Syllabus tracker for B.Tech CSE (AI & ML), Semester 3, theory subjects only. Track every topic, plan each day, schedule revisions, keep PYQ papers and see analytics, with a small mascot cheering you on.

Plain HTML, CSS and JavaScript. No framework and no build step.

## Run

- Quick: open `index.html` in Chrome, Edge or Firefox.
- Local server: `npm start`, or `python3 -m http.server 8000` and open http://localhost:8000.

## Structure

```
index.html            page shell, loads the scripts below in order
assets/favicon.svg
css/styles.css        theme tokens (light and dark), layout, components, animations
js/
  data.js             syllabus: 6 subjects, 36 units, 403 topics
  utils.js            dates, escaping, ids, DOM helper
  state.js            state in localStorage, topic model, progress maths
  storage.js          IndexedDB for uploaded PYQ PDFs
  constants.js        colours, icons per subject, revision schedule, mascot messages
  icons.js            inline SVG icons
  ui.js               rings, bars, counters, mascot, confetti, toast, tooltips
  study.js            marking topics, streak, revision schedule
  components.js       shared view fragments
  views/              dashboard, subjects, planner, revision, pyq, analytics, profile
  render.js           navigation and render()
  actions.js          all click and change handlers
  app.js              entry point
```

Scripts are classic scripts that share globals, so the order in `index.html` matters.

## How it works

- Unit % = completed topics / total topics in the unit. Subject % works the same way.
- Overall % = all completed topics / all topics. It is not an average of subject percentages.
- Daily target = remaining topics / days left until the exam date (set it in Profile).
- Revision: first revision 1 day after completion, second 6 days after the first, final 14 days after the second.
- Data stays in your browser: progress, notes and plans in localStorage, PDFs in IndexedDB. Profile > Backup exports everything except the PDFs.

## Editing the syllabus

Each unit in `js/data.js` is `[unitNo, title, hours, "topic|topic|..."]`. Topic ids are positional (`subject-unit-topic`), so reordering topics there shifts saved progress. For small changes, use the add and rename controls inside the app.

## Formatting

`npm run format` runs Prettier to lay the code out for easier reading.

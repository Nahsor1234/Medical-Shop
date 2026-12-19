# Gayatri Medical Store — website

Static website (no build step) for **Gayatri Medical Store**, Kalchini, Alipurduar, and its two branches:

- **Verma Diagnostic Centre** — USG, digital X-ray, ECG, echo, pathology
- **Radhika Homeo Pharmacy** — homeopathy, Sunday specialist visits

Design: Material 3 roles and shapes in a mixed "Dusk" theme — dark teal bands (app bar, hero, lab, footer) over a mid-tone sage page with tonal cards.

## Run locally
Open `index.html`, or serve the folder: `python3 -m http.server`.

## Edit content
- Doctors, timings, phones: `index.html` (each doctor is one `<article class="card doc">`; `data-loc` sets which shop filter shows it).
- Colours: the role tokens at the top of `css/styles.css` (`:root` for the page, `.dark` for dark bands).
- Photos: `assets/img/`.

Doctor details and timings were transcribed from photos of the shops' notice boards; confirm them with the shops before publishing changes.

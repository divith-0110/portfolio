# Divith M — Programming Assignments

This ZIP contains the complete portfolio and registration project.

## Project files
- `index.html` — portfolio home page
- `resume.html` — resume page with Print / Save as PDF
- `biodata.html` — bio-data page
- `registration.html` — online registration form
- `submit.php` — validates form data and displays the submitted details
- `assets/style.css` — shared responsive styling
- `assets/script.js` — shared JavaScript
- `Dockerfile` and `render.yaml` — Render deployment configuration

## Run locally
For the portfolio pages, open `index.html` in a browser. To test the PHP registration submission, use XAMPP:
1. Copy this project folder into `xampp/htdocs/`.
2. Start Apache in XAMPP.
3. Open `http://localhost/divith_programming_assignments/registration.html`.
4. Submit the form to see the confirmation page.

The registration demonstration validates and displays the submitted details; it does not store them in a database.

## Deploy on Render
1. Extract this ZIP.
2. Upload the **contents of the extracted folder** to the top level (root) of your GitHub repository. `Dockerfile`, `render.yaml`, `index.html`, `submit.php`, and the `assets` folder must all be visible at the repository root. Do not put them one extra folder level down.
3. In Render, choose **New → Blueprint** and connect that GitHub repository. Render will read `render.yaml` and build the Docker service.
4. After deployment, open the Render URL. Check the home page and visit `/resume.html`, `/biodata.html`, and `/registration.html`.
5. Submit a test registration to verify that the PHP confirmation page works.

If the site still appears unstyled, check that `https://YOUR-SITE/assets/style.css?v=2` opens the CSS file in the browser. If it shows a 404, the `assets` folder is not at the repository root or was not included in the deployment.

## Before submission
- Verify personal details and links.
- Test all four pages and the registration form.
- Keep the public website URL ready for demonstration.

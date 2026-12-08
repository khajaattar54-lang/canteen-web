# Campus Canteen Management System

A responsive, browser-based campus canteen management website that allows students to browse food items, add items to a cart, place orders, track order progress, reserve tables, submit reviews, and use a lost-and-found section. A staff-facing interface provides canteen operations and management views.

> **Project status:** Student/demo project. The current login page is a demonstration-only role selector, not real authentication. Do not use it to protect real student, staff, payment, or personal data.

## Features

### Student interface
- Browse the canteen menu and add food items to a cart.
- Proceed through checkout and payment screens.
- View order information and order status.
- Submit food and hygiene reviews.
- Make table reservations.
- Access the lost-and-found page.
- View and manage a profile.

### Staff interface
- Staff dashboard.
- Kitchen/live order view.
- Table booking management.
- Lost-and-found management.
- Order forecasting dashboard.

### Data and libraries
- HTML5, CSS3 and JavaScript (ES modules).
- Cloud Firestore through the Firebase Web SDK.
- Chart.js for the forecast chart.
- Browser `localStorage` and `sessionStorage` for cart/session demo state.

## Project structure

```text
canteen-web/
├── index.html
├── login.html
├── admin.html
├── admin-lostfound.html
├── checkout.html
├── forecast.html
├── kitchen.html
├── lostfound.html
├── manage-tables.html
├── orders.html
├── payment.html
├── profile.html
├── reviews.html
├── tables.html
├── css/
│   └── style.css
└── js/
    ├── checkout.js
    ├── firebase.js
    ├── forecast.js
    ├── kitchen.js
    ├── menu.js
    ├── navbar.js
    ├── orders.js
    ├── reviews.js
    └── tables.js
```

## Run locally

Because the project uses JavaScript modules and Firebase, run it through a local web server rather than opening the HTML file directly.

### Option 1: VS Code Live Server
1. Open the project folder in Visual Studio Code.
2. Install the **Live Server** extension if it is not already installed.
3. Right-click `login.html` and choose **Open with Live Server**.
4. Open the local URL shown by Live Server.

### Option 2: Python
From the project directory, run:

```bash
python -m http.server 5500
```

Then open `http://localhost:5500/login.html`.

## Firebase configuration

The project initializes Firebase in `js/firebase.js` and connects to Cloud Firestore.

1. Open the Firebase project associated with this application in the Firebase Console.
2. Confirm that Cloud Firestore is enabled and that the expected collections exist (the code uses collections such as `orders`, `reviews`, `table_bookings`, and menu data).
3. In **Project settings → Your apps**, check that the web app configuration in `js/firebase.js` belongs to the intended Firebase project.
4. After deployment, add the deployed website hostname to **Authentication → Settings → Authorized domains** only if Firebase Authentication is introduced and used.
5. Configure and test Firestore Security Rules before allowing public access.

**Important security notes**
- The current `login.html` accepts any non-empty name and password and stores the selected role in `sessionStorage`. It does not verify credentials. A visitor can select the staff role themselves. This is not secure authentication or authorization.
- Do not rely on front-end role checks or hidden links to protect admin functions.
- Firebase web configuration values are visible in browser code by design; Firestore Security Rules and proper Firebase Authentication are what protect database access. Never publish service-account private keys.
- Never use permissive Firestore rules such as `allow read, write: if true` for a public deployment. The database may be read or modified by anyone if rules permit it.
- The payment page is part of the front-end demonstration. Do not collect or store real card details unless a compliant payment provider and secure server-side integration are implemented.

## Deploy with GitHub Pages

This is a static HTML/CSS/JavaScript project, so it can be hosted using GitHub Pages without a build step.

1. Push the project files so that `index.html`, `login.html`, `css/`, and `js/` are in the repository's publishing root.
2. Open the GitHub repository.
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Select the branch containing the website (usually `main`) and choose **/(root)** as the folder.
6. Click **Save** and wait for the Pages deployment to finish.
7. Open the published URL shown in the Pages settings. For this repository it will normally be:
   `https://khajaattar54-lang.github.io/canteen-web/`

If the repository uses a different branch or folder, the URL may differ. GitHub Pages deployment can take a few minutes after the first save or a new push.

### Important repository sync check

The supplied project archive contains pages including `profile.html`, `manage-tables.html`, and `admin-lostfound.html`. The public GitHub repository's file listing may not yet contain every page in the archive. Before deploying, make sure the latest complete project files are committed to the branch selected in GitHub Pages. Otherwise, navigation links to missing pages will return 404 errors.

## Troubleshooting

- **Page is blank or Firebase data does not load:** open browser Developer Tools → Console and check for Firebase configuration, network, or Firestore permission errors.
- **Firestore `Missing or insufficient permissions`:** review the Firestore rules and the access model. Do not solve this by enabling unrestricted public read/write access.
- **A page returns 404:** verify that the linked HTML file exists in the deployed branch and that filename capitalization matches exactly.
- **JavaScript module errors:** run the project through Live Server or another local HTTP server; do not open the HTML file with a `file://` URL.
- **GitHub Pages shows an old version:** check the latest workflow run under the repository's **Actions** tab and confirm the correct branch/folder is selected in Pages settings.

## Future improvements

- Replace the demo login with Firebase Authentication.
- Enforce student/staff roles using trusted claims or server-side authorization and Firestore Security Rules.
- Add server-side validation for orders, prices, availability, and payment workflows.
- Add automated tests for core student and staff workflows.
- Add a privacy notice and avoid storing unnecessary personal information.

## License

No license has been specified yet. Unless a license is added to this repository, the default copyright rules apply and others do not automatically receive permission to reuse or redistribute the code.

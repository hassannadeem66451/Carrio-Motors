# Carrio Motors

A complete responsive single-page automobile dealership website built with HTML5, CSS3, Bootstrap 5, JavaScript and JSON.

## Project structure

```text
Carrio-Motors/
├── index.html
├── style.css
├── script.js
├── cars.json
├── README.md
├── Documentation/
│   └── Project-Report.docx
└── assets/
    ├── images/
    ├── logos/
    └── icons/
```

## Run locally

Use a local web server because the inventory is loaded from `cars.json`.

From the project folder:

```powershell
python -m http.server 8000
```

Open `http://localhost:8000` in a browser.

## Features

- Responsive sticky navigation and active section highlighting
- Automatic hero carousel with manual controls
- Brand, price, fuel, transmission and text filtering
- Performance category filtering
- Dynamic car detail modal
- Brand warranty information
- Illustrative finance calculator
- Contact form validation
- Responsive image gallery with lightbox
- Session-based browser visitor counter
- Live date, time and optional geolocation ticker
- Back-to-top control

## Assumptions

- Contact details and company information are clearly identified sample data.
- Vehicle specifications, prices and warranty plans are realistic demonstration data, not verified offers.
- The finance calculator is illustrative and uses a 14% annual sample rate.
- The visitor counter is browser-specific and is stored in `localStorage`; it is not a real global counter.
- Location is available only after browser permission is granted. If denied or unsupported, the ticker shows `Location unavailable`.
- Internet access is required for Bootstrap, Font Awesome, Google Fonts and the Unsplash image URLs.

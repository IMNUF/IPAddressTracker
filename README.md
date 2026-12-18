# IP Address Tracker

A responsive web app that shows where any IP address or domain is located. It displays the IP address, location, timezone and internet service provider (ISP), with the location pinned on an interactive map.
built with HTML, CSS and JavaScript, the [IPify Geolocation API](https://geo.ipify.org/) and [Leaflet](https://leafletjs.com/).

**Live site:** https://github.com/IMNUF/IPAddressTracker

---

## Table of contents

1. [Overview](#overview)
2. [Features](#features)
3. [Built with](#built-with)
4. [Getting started](#getting-started)
5. [Configuration](#configuration)
6. [Project structure](#project-structure)
7. [Approach and how it works](#approach-and-how-it-works)
8. [Responsive layout](#responsive-layout)
9. [Accessibility](#accessibility)
10. [Deployment](#deployment)
11. [Troubleshooting](#troubleshooting)
12. [Reflection](#reflection)

---

## Overview

### The challenge

Users should be able to:

- See their own IP address on the map when the page first loads
- Search for any IP address or domain and see the key information and location
- See the best layout for their device's screen size
- See hover states for all interactive elements on the page

### Project requirements

| Requirement | How it's met |
| --- | --- |
| Responsive design | Mobile-first CSS, tested at 320px, 375px, 768px and 1440px |
| API integration | Live data from the IPify Geolocation API, fetched with `fetch()` |
| Interactivity | Search form with validation, loading state, error messages and live map updates |
| Accessibility | Semantic HTML, labels, ARIA attributes, live announcements, keyboard support, AA contrast |
| Version control | Git, with small commits in the [Conventional Commits](https://www.conventionalcommits.org/) style |
| Documentation | This README |

---

## Features

- **Your own IP on load.** The visitor's IP address and location appear as soon as the page opens.
- **Search by IP or domain.** Accepts IPv4 (`8.8.8.8`), IPv6 (`2001:4860:4860::8888`) and domains (`google.com`).
- **Input validation.** Empty or badly formatted searches are caught and addressed with a clear message before any request is sent.
- **Readable errors.** API problems are turned into understandable messages: a missing or invalid key, too many requests, no results for private addresses, or no connection.
- **Loading state.** The results fade while a search is in progress, and repeat submissions are ignored until it finishes.
- **Interactive map.** Leaflet map with the custom location pin from the design. You can drag to move and zoom with the buttons, scroll wheel or keyboard.
- **Formatted like the frontendmentor design.** US states are shortened ("Brooklyn, NY 10001"), and timezones read as "UTC -05:00".
- **Hover and focus states** on the input, search button and map zoom buttons.

---

## Built with

| Tool | Purpose |
| --- | --- |
| HTML5 | Semantic page structure |
| CSS3 | Custom properties, Flexbox, Grid, media queries (mobile-first) |
| JavaScript (ES2020+) | App logic, with no framework and no build step |
| [Leaflet 1.9.4](https://leafletjs.com/) | Interactive map, loaded from the jsDelivr CDN |
| [IPify Geolocation API](https://geo.ipify.org/) | IP and domain location data |
| [CARTO Voyager](https://carto.com/basemaps) or [OpenStreetMap](https://www.openstreetmap.org/) tiles | The map images |
| [Rubik](https://fonts.google.com/specimen/Rubik) | Font from the style guide (weights 400, 500, 700) |
| Git and GitHub | Version control and hosting |

---

## Getting started
### Prerequisites

- A modern browser (Chrome, Edge, Firefox or Safari)
- A code editor, such as [VS Code](https://code.visualstudio.com/)
- A free IPify API key
- Optional: a free CARTO map key (see [Configuration](#configuration))

### Installation

1. **Clone the repository**

   ```bash
   git clone: https://github.com/IMNUF/IPAddressTracker
   cd ip-address-tracker
   ```

2. **Get an IPify key.** Sign up at [geo.ipify.org](https://geo.ipify.org/). The key on your dashboard starts with `at_`.

3. **Add the key** at the top of `js/app.js`, between the quotes:

   ```js
   const API_KEY = "at_yourKeyHere";
   ```

4. **Open the project.** Open `index.html` in your browser, or right-click it in VS Code and choose **Open with Live Server**.

No installation or build step is needed. Everything runs in the browser.

---

## Configuration

All settings are in **(Settings)** at the top of `js/app.js`:

```js
const API_KEY = "";      // IPify key (required)
const CARTO_KEY = "";    // CARTO map key (optional)
const API_URL = "https://geo.ipify.org/api/v2/country,city";
const MAP_ZOOM = 13;     // higher = closer
```

| Setting | Required? | What happens if it's empty |
| --- | --- | --- |
| `API_KEY` | Yes | The page shows "Add your IPify API key at the top of js/app.js." |
| `CARTO_KEY` | No | The map uses OpenStreetMap's standard tiles instead of CARTO's Voyager style |

**About the CARTO key:** CARTO's map tiles now need a free key. Without one, the tiles show an "API key required" watermark on a live site. You can get a key, with no account needed, at [carto.com/basemaps/apikey](https://carto.com/basemaps/apikey/). CARTO's Voyager style is closest to the design. If you'd rather not sign up, leave `CARTO_KEY` empty and the map uses OpenStreetMap.

---

## Project structure

```
ip-address-tracker/
├── index.html          # Page structure: header, search form, results card, map
├── css/
│   └── style.css       # All styles, mobile first, breakpoint at 768px
├── js/
│   └── app.js          # Settings, map, validation, API requests, page updates
├── images/
│   ├── icon-arrow.svg        # Search button arrow
│   ├── icon-location.svg     # Map pin
│   ├── favicon-32x32.png
│   ├── pattern-bg-desktop.png
│   └── pattern-bg-mobile.png
├── design/             # Design images from the challenge
├── style-guide.md      # Colors and fonts from the challenge
└── README.md
```

---

## Approach and how it works

### Overall approach

1. **Markup** Built the page from the design images using semantic elements, starting with the mobile layout.
2. **Styles: mobile first.** Base styles target the 375px design. Media queries add the four-column desktop card from 768px, plus small adjustments for 320px screens.
3. **Map, then data.** Set up the Leaflet map and pin, then connected the IPify API and wired the search form to it.
4. **Validation and errors.** Checked input before sending requests and turned API error codes into readable messages.
5. **Accessibility pass.** Added labels, ARIA attributes and live announcements, then checked contrast and tested with the keyboard and an automated checker (axe).

### Data flow

```
Page load / search submitted
        │
        ▼
  Validate input ──── invalid ──► show error message
        │ valid
        ▼
  fetch() IPify API ──── error ──► show readable error
        │ success
        ▼
  Format data ──► fill results card ──► move map and pin ──► announce result
```

### Inside `js/app.js`

The file is organized into  sections:

| Section | What it does |
| --- | --- |
| 1. Settings | API keys, API address, map zoom |
| 2. Page elements | Finds the form, input, results card and other elements |
| 3. Map | Creates the Leaflet map, picks CARTO or OpenStreetMap tiles, adds the pin, moves it to each result |
| 4. Checking input | `isIPv4()`, `isIPv6()` and `isDomain()` |
| 5. Formatting | `formatLocation()` ("Brooklyn, NY 10001") and `formatTimezone()` ("UTC -05:00") |
| 6. Getting the data | `fetchLocation()` calls IPify, and `errorMessage()` turns error codes into messages |
| 7. Updating the page | Shows results and errors, and handles the loading state |
| 8. Events | The search form's submit handler, and the lookup on page load |

### The API request

The app calls IPify's Country + City endpoint:

```
https://geo.ipify.org/api/v2/country,city?apiKey=KEY                       ← visitor's own IP (page load)
https://geo.ipify.org/api/v2/country,city?apiKey=KEY&ipAddress=8.8.8.8     ← IP search
https://geo.ipify.org/api/v2/country,city?apiKey=KEY&domain=google.com     ← domain search
```

The response provides the IP, city, region, postal code, timezone, ISP and the latitude and longitude used to place the map pin.

### Error handling

| Situation | Message shown |
| --- | --- |
| Empty search | "Please enter an IP address or domain." |
| Not a valid IP or domain | "Enter a valid IP address or domain." |
| Missing or invalid key (401/403) | "The API key is missing or invalid." |
| Rate limit reached (429) | "Too many requests. Please wait a moment and try again." |
| No result, e.g. a private IP (400/422) | "No results for that IP address or domain." |
| Network failure or blocked request | "Couldn't reach the location service. Check your connection." |

---

## Responsive layout

| Screen width | Layout |
| --- | --- |
| 320–359px | Smaller gutters, title and input text so everything fits |
| 360–767px | Mobile design: centred, stacked results card overlapping the header |
| 768–1023px | Four-column card with smaller values |
| 1024px and up | Desktop design: four columns with divider lines |

The page fills the full screen height using `min-height: 100dvh`, which adjusts for mobile browser toolbars. The map stretches to fill the space below the header.

---

## Accessibility

- **Semantic HTML:** `<header>`, `<main>`, a search form (`role="search"`), and a description list (`<dl>`, `<dt>`, `<dd>`) that pairs each result label with its value.
- **Labels:** the input has a label for screen readers (`.sr-only`), and the icon-only button reads as "Search".
- **Error linking:** `aria-describedby` connects the input to its error message, and `aria-invalid` marks the input when there's a problem. The red outline uses the same attribute.
- **Live announcements:** a `role="status"` region reads out each new result and each error.
- **Loading state:** `aria-busy` marks the results while loading. The button uses `aria-disabled` rather than `disabled`, so keyboard focus isn't lost.
- **Keyboard:** all controls can be reached with Tab and show a visible focus outline. The map can be panned with the arrow keys.
- **Colour contrast:** the style guide's Gray 400 (`hsl(0, 0%, 58%)`) is about 3:1 on white, below the WCAG AA minimum of 4.5:1 for small text. The labels and placeholder use `hsl(0, 0%, 46%)` instead (about 4.6:1), which looks almost the same.
- **Reduced motion:** map animation and transitions are turned off when the device's "reduce motion" setting is on.
- **Tested:** axe (WCAG 2.1 A and AA, plus best practices) at 320px, 375px and 1440px reported **0 violations**.

---


## Deployment

The site is static, so it can be hosted anywhere.

**GitHub Pages**
1. Push the repository to GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, and save.
4. The site is published at `https://github.com/IMNUF/IPAddressTracker` after a minute or two.


---

## Troubleshooting

| Problem | Fix |
| --- | --- |
| "Add your IPify API key at the top of js/app.js." | Paste your key between the quotes in `js/app.js` and save. |
| "The API key is missing or invalid." | Check the key for typos or extra spaces, and check your remaining credits on the IPify dashboard. |
| "No results for that IP address or domain." | Private addresses (`10.x.x.x`, `192.168.x.x`, `127.0.0.1`) have no public location. |
| "Couldn't reach the location service." | An ad blocker or privacy extension may be blocking the request. Allow the site and reload. |
| "API key required" watermark on the map | Add a CARTO key to `CARTO_KEY`, or leave it empty to use OpenStreetMap tiles. Then hard refresh. |
| The map is gray or missing | Check that the Leaflet `<link>` and `<script>` tags are in `index.html`, and that the Leaflet script loads before `app.js`. |
| Changes don't appear on the live site | Wait a minute for the deploy to finish, then hard refresh. |

---

## Reflection

I started by turning the design images from frontendmentor into semantic HTML and mobile-first CSS, then added the Leaflet map and connected the IPify API. My first version included extras such as dark mode and header colors that changed with each location. I eventually removed them (as the code was getting too complicated for my comprehension at this time) and decided to  focus on what the project asked for. I wanted to understand in depth every line of code as well as every file within the project.

The challenges were both configuration and logic. Leaflet's website now shows a 2.0 beta that uses JavaScript modules, which didn't match my 1.9.4 code. I learned to tell library versions apart, and to read the integrity hashes that confirm a CDN file is genuine. I also wondered whether my API key belonged in a `.env` file. I learned that browsers can't read `.env` files, and that any key used in front-end code is visible to visitors. Restricting the key to my domain is the realistic protection for a static site. Another challenge was when i went live on my server, CARTO's map tiles showed an "API key required" watermark. I signed up for an account and added an optional CARTO key setting, with OpenStreetMap tiles as a fallback that needs no key.

Accessibility:  The style guide's light gray failed contrast checks for the small labels, so I used a slightly darker shade. I used a description list for the results, and linked error messages to the input with ARIA attributes.

Potential changes will be possibly moving the API calls into a serverless function to keep the keys private, adding automated tests, cache recent lookups to save API credits, and bring dark mode back as an optional feature as well as a color theme that changes with every location/ip address.


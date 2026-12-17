# Random Quote

A responsive Random Quote app built as part of the [devChallenges Random Quote challenge](https://devchallenges.io/challenge/random-quote).

## Overview

The app displays random quotes and allows users to filter them by category. It uses a JavaScript fetch request to load quote data and adapts to desktop, tablet, and mobile layouts.

## Features

- Displays a random quote on page load
- Loads another quote with the Random button
- Filters quotes with the Famous Quotes and Inspirational buttons
- Shares the current quote through the Web Share API
- Copies the quote to the clipboard when native sharing is unavailable
- Handles loading, empty, and error states

## Technologies

- HTML
- CSS
- JavaScript
- Fetch API
- Web Share API
- Clipboard API

## Quote Data

The quote data is loaded from the challenge JSON file:

<https://raw.githubusercontent.com/devchallenges-io/curriculum/refs/heads/main/3-javascript/challenges/group_1/data/random-quotes.json>

## Project Structure

```text
random-quote-master/
|-- index.html
|-- style.css
|-- script.js
`-- resources/
```

## Run Locally

Open `index.html` in a browser, or run a local server from the project folder:

```bash
python -m http.server 5500
```

Then visit `http://localhost:5500`.

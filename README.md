# Odin Restaurant Page

This project is included in The Odin Project (TOP) curriculum. The objective is to build a Restaurant Page using HTML, CSS, JavaScript, and Webpack, focusing on DOM manipulation, ES6 modules, and setting up a build environment.

## Project Overview

A dynamic restaurant website featuring a homepage, menu page, and contact page. The project emphasizes rendering DOM elements entirely using JavaScript and organizing the code using ES6 modules. It uses Webpack as a module bundler.

This project strengthened my comprehension of:

- Structuring code with ES6 modules
- Generating HTML content dynamically via DOM manipulation in JavaScript
- Using Webpack to bundle JavaScript, CSS, and HTML assets
- Implementing basic tabbed navigation without full page reloads

## Features

- Dynamic DOM rendering from JavaScript
- Tabbed navigation (Home, Menu, Contact)
- Styled using CSS with css-loader and style-loader
- Bundled using Webpack
- Local development using webpack-dev-server

## Built With

- HTML5
- CSS3
- JavaScript (ES6+)
- Node.js & npm
- Webpack

## Project Structure

```text
odin-restaurant-page/
│
├── src/
│   ├── contact.js
│   ├── home.js
│   ├── index.js
│   ├── menu.js
│   ├── style.css
│   └── template.html
├── package.json
├── webpack.config.js
└── README.md
```

## What I Learned

While working on this project, I gained experience in:

- Managing project dependencies with npm
- Configuring Webpack for JavaScript modules and CSS stylesheets
- Removing the need for multiple `<script>` tags by utilizing a single bundled JS file
- Clearing and appending DOM elements efficiently when switching tabs
- Using HTMLWebpackPlugin to automate HTML generation

## Future Improvements

Possible improvements for this project include:

- Adding animations when switching between tabs
- Implementing a responsive mobile menu or sidebar
- Adding more real-world restaurant features like an online ordering system
- Fetching the menu content from an external API or JSON file
- Improving accessibility and semantic HTML structure

## Acknowledgements

This project was completed as part of the learning path provided by The Odin Project (TOP).

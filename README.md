# San Diego Top Spots

A React application that displays a curated list of 30 popular places to visit in San Diego, California. Each location is shown as a card with its name, description, distance from downtown San Diego, and a Google Maps link.

## Overview

San Diego Top Spots was built as a React practice project focused on working with components, props, state, API data, and responsive layout design. The app fetches top spot data, stores it in React state, and renders each location as an individual card.

The goal of the project was to create a clean, readable, and user friendly interface while meeting the project requirements for data rendering, component structure, and Google Maps integration.

## Features

- Displays 30 San Diego locations
- Uses React components to organize the UI
- Fetches top spot data with Axios
- Stores API data with React state
- Renders one card per location
- Includes a Google Maps button for every spot
- Shows distance from downtown San Diego
- Uses a responsive 3 column layout on larger screens
- Includes a San Diego background image for visual polish
- Passes all required project tests

## Tech Stack

- React
- Vite
- JavaScript
- Axios
- Bootstrap Grid
- CSS
- Vitest

## Project Structure

```txt
react100-san-diego-top-spots-project
├── public
│   └── san-diego-bg.jpg
├── src
│   ├── App.jsx
│   ├── App.css
│   ├── TopSpot.jsx
│   ├── TopSpots.jsx
│   ├── index.css
│   └── main.jsx
├── tests
│   └── main.test.jsx
├── index.html
├── package.json
└── README.md
```

## How It Works

The app starts in `App.jsx`, where the top spots data is requested from the API using Axios inside of `useEffect`.

Once the data is received, it is saved into state with `useState`.

That data is then passed down into the `TopSpots` component as props. `TopSpots` maps through the array of locations and creates a `TopSpot` card for each item.

Each `TopSpot` card displays:

- Location name
- Location description
- Distance from downtown San Diego
- Button linking to the location in Google Maps

## Components

### App

The main component of the application. It handles:

- Fetching data
- Storing top spots in state
- Rendering the page header
- Passing data into the `TopSpots` component
- Applying the background image layout

### TopSpots

The container component for all location cards. It receives the top spots array and maps through it to render one `TopSpot` component per location.

### TopSpot

The individual card component. It receives a single location’s data through props and displays the name, description, distance, and Google Maps link.

## API

The project uses the following public API endpoint:

```txt
https://ccc.helloworldbox.com/items/top_spots
```

The response contains an array of San Diego locations. Each location includes:

```txt
id
name
description
location
```

The `location` value contains latitude and longitude coordinates, which are used to build the Google Maps link and calculate distance.

## Distance Feature

The app calculates the distance from downtown San Diego using the latitude and longitude of each location.

Downtown San Diego is represented with these coordinates:

```js
[32.7157, -117.1611]
```

Each card displays the result as a mileage badge.

## Getting Started

### 1. Clone the repository

```bash
git clone <your-repository-url>
```

### 2. Move into the project folder

```bash
cd react100-san-diego-top-spots-project
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local server URL shown in the terminal.

Example:

```txt
http://localhost:5173
```

## Running Tests

To run the project tests:

```bash
npm test
```

The completed project passes all required tests.

## Build

To create a production build:

```bash
npm run build
```

## Project Status

Complete.

The main project requirements are finished, including:

- React component structure
- API data fetching
- State management
- Rendering all 30 top spots
- Google Maps links
- Distance display
- Responsive card layout
- Passing test suite

## Future Improvements

Possible improvements for a future version:

- Add search functionality
- Add category filters
- Add card hover animations
- Add individual images for each location
- Add a map view
- Improve mobile spacing
- Add loading and error states

## Author

Kenneth Carter
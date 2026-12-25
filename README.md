# Weather App

A weather forecast web app built as Project 1 of Week 2 of my web development internship. It fetches live data from the OpenWeather API and handles errors gracefully.

**Live Demo:** [your-vercel-link]
**Repository:** https://github.com/devtabish/weather-app

## Features

- City search with a search button and the Enter key
- Current temperature, feels-like, humidity and wind speed
- Condition indicators for Clear, Clouds, Rain, Mist and Snow (emoji and a matching card background)
- Loading spinner while data is being fetched
- Error banners with a Retry button for network and server problems
- Responsive layout, tested from 320px mobile to desktop

## Tech Stack

React, TypeScript, Vite, Tailwind CSS, OpenWeather API, deployed on Vercel.

## Folder Structure

```
src/
├─ components/
│   ├─ Header/MainNavbar.tsx
│   └─ Footer/Footer.tsx
├─ pages/Home/
│   ├─ Home.tsx                   State: weather, error, loading
│   ├─ components/
│   │   ├─ SearchForm.tsx         Input and search button
│   │   ├─ WeatherCard.tsx        Temperature, details, condition style
│   │   ├─ ErrorBanner.tsx        Error message with Retry and dismiss
│   │   └─ LoadingSpinner.tsx
│   └─ utils/
│       ├─ weatherApi.ts          fetchWeather (async/await, error handling)
│       ├─ weatherTypes.ts        Types
│       └─ conditionStyles.ts     Emoji and gradient for each condition
├─ vite-env.d.ts                  Env variable types
└─ routes/, BaseLayout.tsx        Routing and page layout
```

## How It Works

- **Search:** The search box is a `<form>`, so clicking the button and pressing Enter both trigger the same `onSubmit` handler.
- **API call:** `fetchWeather` uses `async/await` to call the OpenWeather current weather endpoint with metric units, then maps the response into a small `WeatherData` type.
- **Defensive coding:** Input is trimmed, length-limited and cleaned before the request. The request has a 10 second timeout and is wrapped in `try/catch`. HTTP status codes (404, 401, 429, others) and unexpected response shapes each produce a clear, user-friendly message in an error banner.
- **Race conditions:** A request id makes sure an older, slower response can never overwrite a newer search.
- **Dynamic rendering:** The weather card is rendered from state. The condition (Rain, Clear, etc.) decides the emoji and background gradient.

## Environment Variables

Get a free key from [OpenWeather](https://openweathermap.org/api) and create a `.env` file in the project root:

```
VITE_WEATHER_API_KEY=your_openweather_key_here
```

`.env` is in `.gitignore` and is never committed. See `.env.example`.

## Run Locally

```bash
git clone https://github.com/devtabish/weather-app.git
cd weather-app
npm install
# create .env with your key, then:
npm run dev
```

Build for production: `npm run build`

## Git Workflow

Work was done on the `dev` branch and merged into `main` after testing.

## Deployment

Deployed on Vercel (Framework: Vite, Build: `npm run build`, Output: `dist`). The API key is set as the `VITE_WEATHER_API_KEY` environment variable in the Vercel project settings.

## Challenges and Learnings

- [e.g. A new OpenWeather API key took a while to activate and returned 401 at first]
- [e.g. Learned to handle every failure case (network, 404, 401, 429) instead of only the happy path]
- [e.g. Fixed TypeScript config issues (env types, lib target)]

## Screenshots

[Add desktop, mobile, error banner and different weather conditions]

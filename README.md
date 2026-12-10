# SustainableSwap

> A mobile marketplace where people buy and sell used electronics parts, so working parts get reused instead of thrown away.

![JavaScript](https://img.shields.io/badge/JavaScript-ES2020-F7DF1E?style=flat&logo=javascript&logoColor=black) ![React Native](https://img.shields.io/badge/React_Native-Expo_48-61DAFB?style=flat&logo=react&logoColor=black) ![Firebase](https://img.shields.io/badge/Firebase-Firestore_%7C_Storage-FFCA28?style=flat&logo=firebase&logoColor=black) ![License](https://img.shields.io/badge/license-MIT-blue?style=flat)

![Project cover](docs/images/cover.png)

## About

Phones and laptops get thrown out whole even when most of their parts still work, and spare parts are hard to find for repairs. SustainableSwap is a React Native app where people list parts they want to sell or are looking for, see how far away each part is, and find electronics repair shops nearby. It was built as a hackathon project.

TODO(Alaap): confirm the hackathon name, year and any prize, then add them here.

## Features

- Lists parts posted for sale, each with a photo, the parts included and the asking price.
- Shows parts other people are looking for, so sellers can see what is in demand.
- Calculates drive time and distance to each listing with the Google Distance Matrix API, and opens directions in Google Maps.
- Lets users post a listing with a photo, device type, condition and price, storing photos in Firebase Storage and details in Cloud Firestore.
- Maps electronics repair shops within 5 km of the user with the Google Places API.

## Gallery

<table>
  <tr>
    <td width="50%"><img src="docs/images/gallery-1.png" alt="Shop tab on an iPhone showing listings for an iPhone 12 mini battery at $50 and an iPhone X Taptic Engine at $10" /><br /><sub>Shop tab: parts for sale with a photo, the part and the price</sub></td>
    <td width="50%"><img src="docs/images/gallery-2.png" alt="Listing detail for an iPhone 12 mini battery showing parts, notes, price, condition, type, drive time, distance and an Open in maps button" /><br /><sub>Listing detail with drive time, distance and an Open in maps button</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/images/gallery-3.png" alt="Upload form with Parts, Condition, Notes and Price fields, a chosen photo and an Upload Now button" /><br /><sub>Upload form for posting a part with a photo</sub></td>
    <td width="50%"><img src="docs/images/gallery-4.png" alt="Repairs Near Me map of Cupertino and Sunnyvale with red pins on nearby electronics repair shops" /><br /><sub>Repairs Near Me map with pins for shops within 5 km</sub></td>
  </tr>
</table>

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React Native 0.71, Expo SDK 48, React Navigation, React Native Paper, react-native-maps |
| Backend | Firebase (Cloud Firestore, Cloud Storage) |
| APIs | Google Places API, Google Distance Matrix API |
| Tools | Expo CLI, Metro, Prettier |

## Getting Started

### Prerequisites

- Node.js 18 (the LTS line Expo SDK 48 was built for)
- macOS with Xcode and the iOS Simulator. Expo CLI installs the matching SDK 48 Expo Go app on the simulator automatically. The current Expo Go app from the App Store or Play Store does not run SDK 48 projects.
- A Firebase project with Cloud Firestore and Cloud Storage turned on
- A Google Maps Platform API key with the Places API and Distance Matrix API turned on

### Installation

~~~bash
git clone https://github.com/alaapjoshi/SustainableSwap.git
cd SustainableSwap
npm install
cp config.example.json config.local.json
~~~

Open `config.local.json` and fill in your Firebase web app config and your Google Maps key. This file is gitignored, so your keys stay on your machine. `app.config.js` reads it at build time and falls back to the placeholder `config.example.json` if it is missing.

### Usage

~~~bash
npx expo start --ios
~~~

The app was built and demoed on iOS. Android should work through Expo, but the map screens there also need a Google Maps SDK key in `app.json`, which this project does not set up yet.

The app opens on the Value Your Device tab. Use the bottom bar to switch between Shop, Sell, Repairs Near Me and Value Your Device, and the center **+** button to post a listing. Allow location access when asked, because distances and the repair map depend on it. Listings are stored in a Firestore collection named `store`.

## Project Structure

~~~text
SustainableSwap/
  App.jsx               # entry point: curved bottom tab bar and navigation
  src/
    services.js         # Firebase and Google Maps setup from the Expo config
    screens/            # Shop, Sell, Upload, Repair map and Value screens
  assets/               # app icon, splash screen and background
  docs/images/          # README images; src/ holds the HTML used to render them
  app.config.js         # loads config.local.json into the Expo config
  app.json              # Expo app settings
  config.example.json   # template for your Firebase and Google Maps keys
  package.json          # dependencies and Expo scripts
~~~

## How It Works

`App.jsx` sets up a curved bottom tab bar with five screens. When Expo builds the app, `app.config.js` reads your keys from `config.local.json` into the app's config, and `src/services.js` uses them to start Firebase and expose the Google Maps key to the screens.

The Upload screen saves the photo to Cloud Storage and the listing (name, parts, notes, price, condition, type, GPS coordinates and whether it is for buying or selling) to the Firestore `store` collection. Shop and Sell read that collection and filter by listing type. Opening a listing calls the Distance Matrix API with your location and the seller's coordinates to show drive time and distance. Repairs Near Me calls the Places API for `electronics_repair` places within 5,000 meters and pins each one on the map.

~~~mermaid
flowchart LR
  config[config.local.json] --> appconfig[app.config.js]
  appconfig --> services[src/services.js]
  services --> screens[Screens]
  screens -- "photos" --> storage[(Cloud Storage)]
  screens -- "listings" --> firestore[(Cloud Firestore)]
  screens -- "nearby repair shops" --> places[Google Places API]
  screens -- "drive time and distance" --> distance[Distance Matrix API]
~~~

## Future Improvements

- Save the listing only after the photo upload finishes. Right now the listing can be written before the image URL is ready.
- Bring back device valuation. The hackathon version used OpenAI's `text-curie-001` model for rough price estimates. That model has since been retired, so the Value Your Device tab is a placeholder for now.
- Add Firebase Authentication so listings belong to a user and buyers can contact sellers in the app.
- Upgrade to a current Expo SDK so the app runs in today's Expo Go.

## Author

**Alaap Joshi** - Computer Science + Data Science, Rutgers University-New Brunswick
[GitHub](https://github.com/alaapjoshi) | [LinkedIn](https://linkedin.com/in/alaapjoshi)

## License

MIT. See [LICENSE](LICENSE).

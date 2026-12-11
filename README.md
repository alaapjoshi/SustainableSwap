<p align="center"><img src="docs/images/banner.png" alt="SustainableSwap, a marketplace for used electronics parts"></p>

SustainableSwap helps people buy and sell used electronics parts and find nearby repair shops.

![JavaScript](https://img.shields.io/badge/JavaScript-ES2020-F7DF1E?style=flat&logo=javascript&logoColor=black) ![React Native](https://img.shields.io/badge/React_Native-Expo_48-61DAFB?style=flat&logo=react&logoColor=black) ![Firebase](https://img.shields.io/badge/Firebase-Firestore_%7C_Storage-FFCA28?style=flat&logo=firebase&logoColor=black) ![License](https://img.shields.io/badge/license-MIT-blue?style=flat)

## Highlights

- **2 listing types.** Browse parts for sale in Shop or see what buyers are looking for in Sell.
- **5 km repair search radius.** See nearby electronics repair shops pinned on a map.
- Open a listing to see driving distance and estimated travel time, then get directions in Google Maps.
- Post a part with a photo, condition, device type, and price.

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

## How it works

The Upload screen sends photos to Cloud Storage and writes listing details to the Firestore `store` collection. Shop and Sell read the same collection and filter by listing type. Google Maps APIs supply driving estimates and nearby repair shop results.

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

## Run it

Use macOS with Xcode and the iOS Simulator. Set up a Firebase project with Cloud Firestore and Cloud Storage and a Google Maps Platform key with Places and Distance Matrix access.

~~~bash
git clone https://github.com/alaapjoshi/SustainableSwap.git
cd SustainableSwap
npm install
cp config.example.json config.local.json
~~~

Fill in the Firebase web app config and Google Maps key in `config.local.json`. Expo embeds this client configuration in the app bundle.

~~~bash
npm run ios
~~~

Use an Expo runtime compatible with SDK 48. Grant location access for driving estimates and the repair map. The app opens on **Value Your Device**. Use the bottom bar to browse or tap **+** to post a listing.

## Stack

| Layer | Technology |
| --- | --- |
| Mobile | JavaScript, React Native 0.71, Expo SDK 48, React Navigation, React Native Paper, react-native-maps |
| Data | Firebase Cloud Firestore and Cloud Storage |
| Maps | Google Places API and Google Distance Matrix API |
| Tooling | Expo CLI, Metro, Prettier |

## Notes

- **Value Your Device** is a placeholder for automated valuation and live demand data.
- A listing can be saved before the photo upload returns its URL.
- The app has no sign-in or in-app messaging. The Android config lacks a Google Maps SDK key.

## Author

**Alaap Joshi** · [GitHub](https://github.com/alaapjoshi) · [LinkedIn](https://linkedin.com/in/alaapjoshi)

## License

[MIT](LICENSE)

import Constants from "expo-constants";
import firebase from "firebase/compat/app";
import "firebase/compat/storage";
import { getFirestore } from "firebase/firestore";

// Expo embeds this public client configuration in the app bundle.
const services = Constants.expoConfig.extra.services;
if (!firebase.apps.length) {
  firebase.initializeApp(services.firebase);
}

export const db = getFirestore(firebase.app());
export const storage = firebase.storage();
export const googleMapsApiKey = services.googleMapsApiKey;
export { firebase };

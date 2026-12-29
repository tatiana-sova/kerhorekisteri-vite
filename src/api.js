// src/api.js
import { members } from "./data.js";

// → Promise, joka 800 ms päästä täyttyy jäsenlistalla
//   tai (20 % kerroista) hylätään virheellä
export function fetchInitialData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Math.random() → luku 0–1, joten alle 0.2 joka viides kerta
      if (Math.random() < 0.2) reject(new Error("Palvelin ei vastaa. Yritä uudelleen."));
      // kopio, kuin palvelimelta
      else resolve(structuredClone(members));
    }, 800);
  });
}
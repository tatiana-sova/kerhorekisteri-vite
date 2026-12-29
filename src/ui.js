// src/ui.js
import { members } from "./data.js";
import { stats } from "./members.js";

// piirtää #list-listan uudelleen: jokaisesta jäsenestä li,
// jossa nimi ja painikkeet Maksettu ja Poista
export function renderList(members) {
  const list = document.querySelector("#list");
  list.replaceChildren();
  for (const member of members) {
    const li = document.createElement("li");
    // maksamaton jäsen saa luokan unpaid (CSS korostaa)
    li.classList.toggle("unpaid", !member.paid);
    const name = document.createElement("span");
    // → "Aino Korhonen (Oulu)"; ilman kaupunkia "(?)"
    name.textContent = `${member.firstName} ${member.lastName} (${member.city ?? "?"})`;
    // append ottaa monta elementtiä kerralla
    li.append(name, button("Maksettu", "pay", member.id), button("Poista", "remove", member.id));
    list.append(li);
  }
}

// apufunktio (ei vientiä): luo painikkeen → button-elementti
// button("Poista", "remove", 1)
// → <button data-action="remove" data-id="1">Poista</button>
function button(text, action, id) {
  const b = document.createElement("button");
  b.textContent = text;
  b.dataset.action = action;
  b.dataset.id = id;
  return b;
}

// näyttää virheviestin lomakkeen alla; tyhjä "" poistaa sen
export function showError(message) {
  document.querySelector("#error").textContent = message;
}
// tee itse: renderStats(stats) → #stats
export function renderStats(stats) {
    const cities = Object.entries(stats.byCity)
        .map(([city, count]) => `${city}: ${count}`)
        .join(", ");
    const s = document.querySelector("#stats");
    s.textContent = `Jäseniä ${stats.count} · maksaneita ${stats.paidMembers} · keski-ikä ${stats.averageAge} · kaupungit: ${cities}`;
}  

export function showState(text) {
  document.querySelector("#status").textContent = text;
}
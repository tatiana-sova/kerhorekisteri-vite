// src/main.js
import { fetchInitialData } from "./api.js";
import { members as initialData } from "./data.js";
import { addMember, removeMember, markAsPaid, filterBy, stats } from "./members.js";
import { ValidationError } from "./validation.js";
import { renderList, renderStats, showError, showState } from "./ui.js";

let members = [];   // tila: kaikki jäsenet
showState("Ladataan…");

let searchTerm = "";         // tila: hakukentän teksti

// piirtää sivun tilasta: suodatettu lista ja tilastot
// koko jäsenlistasta. Kutsu aina, kun tila muuttuu.
function update() {
  renderList(filterBy(members, searchTerm));
  renderStats(stats(members));
}

const form = document.querySelector("#form");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  // kentät name-attribuutin mukaan: f.firstName on
  // <input name="firstName">
  const f = form.elements;
  const newMember = {
    id: Date.now(),   // millisekunnit 1970 alusta → uniikki id
    firstName: f.firstName.value.trim(),
    lastName: f.lastName.value.trim(),
    email: f.email.value.trim(),
    birthYear: Number(f.birthYear.value),
    paid: false,
  };
  try {
    // validoi ja lisää → uusi taulukko (tai heittää virheen)
    members = addMember(members, newMember);
    showError("");   // poista vanha virheviesti
    form.reset();    // tyhjentää kaikki lomakkeen kentät
    update();
  } catch (err) {
    // muut kuin validointivirheet heitetään eteenpäin
    if (!(err instanceof ValidationError)) throw err;
    // esim. "email: Sähköposti puuttuu"
    showError(`${err.field}: ${err.message}`);
  }
});

// delegointi: yksi kuuntelija kaikille listan painikkeille
document.querySelector("#list").addEventListener("click", (e) => {
  const button = e.target.closest("button[data-id]");
  if (!button) return;
  const id = Number(button.dataset.id);
  // painikkeen data-action kertoo, mitä tehdään
  if (button.dataset.action === "remove") members = removeMember(members, id);
  if (button.dataset.action === "pay") members = markAsPaid(members, id);
  update();
});

document.querySelector("#search").addEventListener("input", (e) => {
  searchTerm = e.target.value;
  update();
});

update();   // ensimmäinen piirto sivun latautuessa

fetchInitialData()
  // onnistui: data = jäsenlista
  .then(data => {
    members = data;   // päivitä tila
    showState("");    // poista "Ladataan…"
    update();         // piirrä lista ja tilastot (osio 4)
  })
  // epäonnistui: näytä virheviesti latausviestin tilalle
  .catch(err => showState(err.message));

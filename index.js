//
const BASE = "https://fsa-crud-2aa9294fe819.herokuapp.com/api";
const COHORT = "/2506-ftb-ct-web-pt";
const RESOURCE = "/events";
const API = BASE + COHORT + RESOURCE;

// === State ===
let events = [];
let selectedEvent;

// updates state with all events from the API
async function getEvents() {
  try {
    const response = await fetch(API);
    const result = await response.json();
    events = result.data;
    render();
  } catch (error) {
    console.error("error: couldn't fetch getEvents", error);
  }
}

async function getEvent(id) {
  try {
    const response = await fetch(`${API}/${id}`);
    const result = await response.json();
    selectedEvent = result.data;
    render();
  } catch (error) {
    console.error("error: couldn't fetch selectedEvent", error);
  }
}
// === Components ===

/** Event name that shows more details about the artist when clicked */
function eventListItem(event) {
  const $li = document.createElement("li");
  $li.innerHTML = `
    <a href = "#selcted">${event.name}</a>
    `;
  $li.addEventListener("click", () => getEvent(event.id));
  return $li;
}

/** A list of name of all events */
function eventList() {
  const $ul = document.createElement("ul");
  $ul.classList.add("event");

  const $events = events.map(eventListItem);
  $ul.replaceChildren(...$events);
  return $ul;
}

/** detailed information of the selected event */
function eventDetails() {
  if (!selectedEvent) {
    const $p = document.createElement("p");
    $p.textContent = "Please select an Event to learn more.";
    return $p;
  }

  const $event = document.createElement("section");
  $event.classList.add("body");
  $event.innerHTML = `
  <h3>${selectedEvent.name} #${selectedEvent.id}</h3>
  <p>${selectedEvent.description}</p> 
  <p>${selectedEvent.date}</p>
  <p>${selectedEvent.location}</p>
  `;

  return $event;
}

// === render ===
function render() {
  const $app = document.querySelector("#app");
  $app.innerHTML = `
      <h1>Party Planner</h1>
      <main>
       <section>
        <h2>Upcoming Parties</h2>
        <eventList><eventList>
       </section>
       <section id= "selected">
        <h2>Party Details</h2>
        <eventDetails></eventDetails>
       </section>
     </main>
`;

  $app.querySelector("eventList").replaceWith(eventList());
  $app.querySelector("eventDetails").replaceWith(eventDetails());
}

async function init() {
  await getEvents();
  render();
}

init();

// Moves the demo order along. Without JavaScript the page stays at "On the way".
const stages = {
  placed: ["6:08 PM", "order placed, 34 minutes left"],
  store_confirmed: ["6:13 PM", "being prepared, 29 minutes left"],
  picked_up: ["6:31 PM", "on the way, 11 minutes left"],
  dasher_nearby: ["6:40 PM", "Dasher nearby, 2 minutes left"],
  completed: ["6:42 PM", "delivered"],
};
const desktop = document.querySelector(".desktop");
const panel = document.querySelector(".panel");
const label = document.querySelector(".label");
const clock = document.querySelector(".clock");

function show(stage) {
  const [time, description] = stages[stage];
  desktop.dataset.stage = stage;
  panel.src = `images/panel-${stage}.png`;
  panel.alt = `Doorstep’s dropdown for a demo order: ${description}.`;
  label.src = `images/label-${stage}.png`;
  clock.textContent = time;
}

for (const stage in stages) {
  new Image().src = `images/panel-${stage}.png`;
  new Image().src = `images/label-${stage}.png`;
}
document.querySelector(".steps").addEventListener("change", (event) => show(event.target.value));
// Browsers can restore a different choice on reload.
show(document.querySelector(".steps input:checked").value);

const inputs = [...document.querySelectorAll("[data-brief]")];
const title = document.querySelector("#brief-title");
const list = document.querySelector("#brief-list");

function updateBrief() {
  const selected = inputs.filter((input) => input.checked).map((input) => input.dataset.brief);
  list.replaceChildren();

  if (selected.length === 0) {
    title.textContent = "Select your routine boundaries";
    const item = document.createElement("li");
    item.textContent = "Use the six variables to identify what needs professional translation.";
    list.append(item);
    return;
  }

  title.textContent = `${selected.length} routine ${selected.length === 1 ? "boundary" : "boundaries"} to discuss`;
  selected.forEach((text) => {
    const item = document.createElement("li");
    item.textContent = text;
    list.append(item);
  });
}

inputs.forEach((input) => input.addEventListener("change", updateBrief));

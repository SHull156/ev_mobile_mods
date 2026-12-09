const params = new URLSearchParams(window.location.search);
const carId = params.get("id");

const car = cars.find((car) => car.id === carId);

const carTitle = document.getElementById("car-name");

const modsGrid = document.getElementById("mods-grid");

if (!car) {
  carTitle.textContent = "Car not found";
} else {
  carTitle.textContent = car.name;
  document.title = `${car.name} | EV Mobile Mods`;
  const mods = car.mods;

  mods.forEach((mod) => {
    const card = document.createElement("figure");
    card.classList.add("mod-card");

    const image = document.createElement("img");
    image.src = mod.image;
    image.alt = mod.name;
    const caption = document.createElement("figcaption");
    caption.textContent = mod.name;

    modsGrid.appendChild(card);
    card.appendChild(image);
    card.appendChild(caption);
  });
}

const carGrid = document.getElementById("car-grid");

cars.forEach((car) => {
  const item = document.createElement("p");
  item.textContent = car.name;

  const card = document.createElement("a");
  card.classList.add("car-card");
  card.href = `car.html?id=${car.id}`;

  const image = document.createElement("img");
  image.src = car.mainImage;
  image.alt = car.name;

  carGrid.appendChild(card);
  card.appendChild(image);
  card.appendChild(item);
});

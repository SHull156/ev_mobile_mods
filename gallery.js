const carGrid = document.getElementById("car-grid");

cars.forEach((car) => {
  const item = document.createElement("p");
  item.textContent = car.name;
  carGrid.appendChild(item);
});

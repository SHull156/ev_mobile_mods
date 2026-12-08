const params = new URLSearchParams(window.location.search);
const carId = params.get("id");

const car = cars.find((car) => car.id === carId);

const carTitle = document.getElementById("car-name");
carTitle.textContent = car.name;

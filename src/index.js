ignation = false;
fuelgauge = 0;
acceleration = 0;
gear = 0;
const power = () => {
  return ignation;
};
const toggle = () => {
  if (!ignation && fuelgauge > 0) ignation = true;
  else {
    ignation = false;
    acceleration = 0;
  }
};
const setFuel = (fuel) => {
  newGuage = fuel + fuelgauge;
  if (newGuage <= 50) {
    fuelgauge = newGuage;
  } else fuelgauge = 50;
};
const getfuel = () => {
  return fuelgauge;
};
const getGear = () => {
  if (ignation) {
    if (acceleration >= 0 && acceleration < 20) gear = 1;
    if (acceleration >= 20 && acceleration < 30) gear = 2;
    if (acceleration >= 30 && acceleration < 40) gear = 3;
    if (acceleration > 40) gear = 4;
  }
  return gear;
};
const acclerate = () => {
  if (ignation) acceleration += getGear();
};
const decelerate = () => {
  if (ignation) acceleration -= getGear();
};
const getaccelration = () => {
  return acceleration;
};

const getFuelfficiecy = () => {
  // "1 lter of Fuel = 12kl/m"
  // totalAmountOfFuelInVehivel() = Xklm
  kilometere = fuelgauge * 12;
};

module.exports = {
  power,
  toggle,
  setFuel,
  getfuel,
  getGear,
  acclerate,
  decelerate,
  getaccelration,
};

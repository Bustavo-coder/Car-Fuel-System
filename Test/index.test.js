const car = require("../src/index");

describe("test power Button", () => {
  test("test that my car is off when bought", () => {
    result = car.power();
    expect(result).toBe(false);
  });
  test("test that my car is on when on", () => {
    car.setFuel(10);
    car.toggle();
    result = car.power();
    expect(result).toBe(true);
  });
  test("that when i switched of my car off it off", () => {
    car.toggle();
    expected = car.power();
    expect(expected).toBe(false);
  });
  car.power();
});

describe("test that i can only on Car If There is fuel", () => {
  test("test that i cannot on car if fuel is at 0", () => {
    car.setFuel(0);
    car.toggle();
    result = car.power();
    expect(result).toBe(false);
  });
  test("that when i have fuel i can on my car", () => {
    car.setFuel(10);
    car.toggle();
    result = car.power();
    expect(result).toBe(true);
    car.setFuel(0);
    car.toggle();
  });
});

describe("test that fueling system working", () => {
  test("that if i buy fuel to my car the fuel guage is in current ", () => {
    car.setFuel(0);
    console.log(car.getfuel());
    car.setFuel(30);
    result = car.getfuel();
    expect(result).toBe(30);
  });
  test("that if a buy fuel more than 50 liters let my vehicle only contains 50liters", () => {
    car.setFuel(50);
    result = car.getfuel();
    expect(result).toBe(50);
  });
  test("that my car is off the gear is at 0", () => {
    result = car.getGear();
    expect(result).toBe(0);
  });
  test("test that when my car is off i cannot accelerate my car ", () => {
    car.acclerate();
    result = car.getaccelration();
    expect(result).toBe(0);
  });
  test("that when my car is on i can accelrate to", () => {
    car.toggle();
    for (count = 0; count < 5; count++) car.acclerate();
    result = car.getaccelration();
    expect(result).toBe(5);
    car.toggle();
  });
  test("test that when i increase above twenty my gear move to gear 2", () => {
    car.toggle();
    for (count = 1; count <= 21; count++) car.acclerate();
    result = car.getaccelration();
    expect(result).toBe(22);
  });
  test("test that if i decelratr it declerate by 2", () => {
    car.decelerate();
    result = car.getaccelration();
    expect(result).toBe(20);
  });
  test("i declerate by 1 when am in gear 1", () => {
    car.decelerate();
    car.decelerate();
    result = car.getaccelration();
    expect(result).toBe(17);
  });
});

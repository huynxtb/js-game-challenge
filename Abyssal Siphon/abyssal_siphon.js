const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let hullIntegrity = 100;
let powerReserves = 100;
let pressureStress = 50;
let aetheriumShards = 0;
let cycles = 0;
const maxCycles = 30;

function displayStatus() {
  console.log(`\n--- Current Status ---`);
  console.log(`Hull Integrity: ${hullIntegrity}/100`);
  console.log(`Power Reserves: ${powerReserves}/100`);
  console.log(`Pressure Stress: ${pressureStress}/100`);
  console.log(`Aetherium Shards: ${aetheriumShards}`);
  console.log(`Cycles: ${cycles}/${maxCycles}`);
  console.log(`----------------------`);
}

function randomEvent() {
  const events = [
    { name: 'Thermal Vent Surge', power: -20, pressure: +15 },
    { name: 'Trench Quake', hull: -30 },
    { name: 'Bioluminescent Swarm', power: -10 }
  ];
  const event = events[Math.floor(Math.random() * events.length)];
  console.log(`\n*** Event: ${event.name} Occurred! ***`);
  if (event.power) powerReserves += event.power;
  if (event.pressure) pressureStress += event.pressure;
  if (event.hull) hullIntegrity += event.hull;
}

function checkGameOver() {
  if (hullIntegrity <= 0) {
    console.log(`\nGame Over! Your hull has collapsed.`);
    return true;
  }
  if (powerReserves <= 0) {
    console.log(`\nGame Over! Power reserves depleted.`);
    return true;
  }
  if (pressureStress > 100) {
    console.log(`\nGame Over! Pressure stress exceeded.`);
    return true;
  }
  if (aetheriumShards >= 500) {
    console.log(`\nCongratulations! You've harvested 500 Aetherium Shards!`);
    return true;
  }
  return false;
}

function siphonShards() {
  if (powerReserves < 15) {
    console.log(`Not enough power to siphon shards!`);
    return;
  }
  const shards = Math.floor(Math.random() * 26) + 25;
  aetheriumShards += shards;
  powerReserves -= 15;
  pressureStress += 10;
  console.log(`Siphoned ${shards} Aetherium Shards!`);
}

function ventPressure() {
  if (powerReserves < 10) {
    console.log(`Not enough power to vent pressure!`);
    return;
  }
  pressureStress = Math.max(0, pressureStress - 25);
  powerReserves -= 10;
  console.log(`Vent pressure successfully reduced!`);
}

function rechargeCells() {
  powerReserves = Math.min(100, powerReserves + 30);
  pressureStress += 5;
  console.log(`Recharge complete!`);
}

function fortifyHull() {
  if (powerReserves < 20 || aetheriumShards < 10) {
    console.log(`Not enough resources to fortify hull!`);
    return;
  }
  hullIntegrity = Math.min(100, hullIntegrity + 20);
  powerReserves -= 20;
  aetheriumShards -= 10;
  console.log(`Hull fortified!`);
}

function nextCycle() {
  cycles++;
  if (cycles % 5 === 0) randomEvent();
  if (checkGameOver()) return;
  displayStatus();
  rl.question(`Choose an action: [1] Siphon Shards, [2] Vent Pressure, [3] Recharge Cells, [4] Fortify Hull: `, (answer) => {
    switch (answer) {
      case '1': siphonShards(); break;
      case '2': ventPressure(); break;
      case '3': rechargeCells(); break;
      case '4': fortifyHull(); break;
      default: console.log(`Invalid action!`);
    }
    if (!checkGameOver()) nextCycle();
  });
}

console.log(`Welcome to Abyssal Siphon!`);
nextCycle();
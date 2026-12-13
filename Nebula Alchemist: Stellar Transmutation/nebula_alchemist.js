const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let cycle = 0;
let heat = 0;
let ore = 0;
let catalysts = 0;
let aetherShards = 0;

const maxCycles = 30;
const maxHeat = 100;
const winCondition = 50;

function displayStatus() {
  console.clear();
  console.log(`Cycle: ${cycle} / ${maxCycles}`);
  console.log(`Heat: ${heat}`);
  console.log(`Kinetic Mass (Ore): ${ore}`);
  console.log(`Catalyst Units: ${catalysts}`);
  console.log(`Aether Shards: ${aetherShards}`);
  console.log('Choose an action:');
  console.log('[1] Harvest Debris');
  console.log('[2] Purify Catalyst');
  console.log('[3] Transmute');
  console.log('[4] Vent Coolant');
  console.log('[5] Meditate / Rest');
  console.log('[6] Status & Logs');
}

function randomEvent() {
  const event = Math.floor(Math.random() * 3);
  switch (event) {
    case 0:
      heat += 20;
      console.log('Solar Flare! Heat increases by 20.');
      break;
    case 1:
      ore += Math.floor(Math.random() * 11) + 10;
      console.log('Asteroid Shower! You gain extra Ore.');
      break;
    case 2:
      console.log('Magnetic Storm! One action will be locked next turn.');
      break;
  }
}

function takeTurn(action) {
  switch (action) {
    case '1':
      const harvested = Math.floor(Math.random() * 16) + 10;
      ore += harvested;
      heat += 5;
      console.log(`Harvested ${harvested} Kinetic Mass.`);
      break;
    case '2':
      if (ore >= 15) {
        ore -= 15;
        catalysts++;
        console.log('Converted 15 Kinetic Mass into 1 Catalyst Unit.');
      } else {
        console.log('Not enough Kinetic Mass to purify.');
      }
      break;
    case '3':
      if (ore >= 10 && catalysts > 0) {
        ore -= 10;
        catalysts--;
        aetherShards += 3;
        heat += 15;
        console.log('Transmuted into 3 Aether Shards.');
      } else {
        console.log('Not enough resources to transmute.');
      }
      break;
    case '4':
      if (ore >= 5) {
        ore -= 5;
        heat = Math.max(0, heat - 30);
        console.log('Vented coolant, reducing heat by 30.');
      } else {
        console.log('Not enough Kinetic Mass to vent coolant.');
      }
      break;
    case '5':
      heat = Math.max(0, heat - 10);
      console.log('Meditated, reducing heat by 10.');
      break;
    case '6':
      console.log(`Current Status: Heat: ${heat}, Ore: ${ore}, Catalysts: ${catalysts}, Aether Shards: ${aetherShards}`);
      break;
    default:
      console.log('Invalid action.');
  }
}

function checkGameStatus() {
  if (heat >= maxHeat) {
    console.log('Containment breach! You have lost.');
    process.exit();
  }
  if (aetherShards >= winCondition) {
    console.log('Congratulations! You have forged the Aether Core!');
    process.exit();
  }
  if (cycle >= maxCycles) {
    console.log('Time is up! You have not forged the Aether Core.');
    process.exit();
  }
}

function gameLoop() {
  cycle++;
  displayStatus();
  if (cycle % 5 === 0) randomEvent();
  rl.question('Choose your action: ', (answer) => {
    takeTurn(answer);
    checkGameStatus();
    gameLoop();
  });
}

console.log('Welcome to Nebula Alchemist: Stellar Transmutation!');
gameLoop();
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const factions = {
  Mycelia: { population: 50, toxicity: 0 },
  Flora: { population: 50, toxicity: 0 },
  Fauna: { population: 50, toxicity: 0 },
  Crystaline: { population: 50, toxicity: 0 }
};

let toxicity = 0;
let cycle = 0;
const maxCycles = 30;
const actionPoints = 3;

function displayStatus() {
  console.log(`\nCycle: ${cycle + 1}/${maxCycles}`);
  console.log(`Toxicity: ${toxicity}`);
  console.log(`Factions:`);
  for (const [key, value] of Object.entries(factions)) {
    console.log(`  ${key}: Population: ${value.population}, Toxicity: ${value.toxicity}`);
  }
  console.log(`Available Actions: stimulate [faction] [amount], quell [faction] [amount], infuse [faction1] [faction2], research, end`);
}

function checkGameOver() {
  for (const faction of Object.values(factions)) {
    if (faction.population <= 0 || faction.population >= 100) {
      console.log(`\nGame Over: A faction has reached extinction or overgrowth!`);
      return true;
    }
  }
  if (toxicity >= 100) {
    console.log(`\nGame Over: Biosphere Toxicity has reached critical levels!`);
    return true;
  }
  return false;
}

function randomEvent() {
  const events = [
    { name: 'Solar Flare', effect: () => { toxicity += 10; console.log(`\nA Solar Flare increases toxicity!`); } },
    { name: 'Spore Bloom', effect: () => { factions.Mycelia.population += 20; console.log(`\nA Spore Bloom boosts Mycelia!`); } },
    { name: 'Crystal Resonance', effect: () => { factions.Crystaline.population += 15; console.log(`\nCrystal Resonance enhances Crystaline growth!`); } }
  ];
  const event = events[Math.floor(Math.random() * events.length)];
  event.effect();
}

function processAction(action) {
  const parts = action.split(' ');
  const command = parts[0];
  const faction = parts[1];
  const amount = parseInt(parts[2]);

  if (command === 'stimulate' && factions[faction]) {
    factions[faction].population += amount;
    toxicity += Math.ceil(amount / 10);
  } else if (command === 'quell' && factions[faction]) {
    factions[faction].population -= amount;
    toxicity -= Math.ceil(amount / 20);
  } else if (command === 'infuse' && factions[parts[1]] && factions[parts[2]]) {
    const transferAmount = Math.min(factions[parts[1]].population, amount);
    factions[parts[1]].population -= transferAmount;
    factions[parts[2]].population += transferAmount;
  } else if (command === 'research') {
    console.log(`\nResearching...`);
    const bonus = Math.floor(Math.random() * 3) + 1;
    console.log(`You gain ${bonus} temporary Action Points for next turn!`);
    return bonus;
  } else if (command === 'end') {
    console.log(`\nEnding turn early...`);
    return 0;
  } else {
    console.log(`Invalid action!`);
  }
  return 0;
}

function gameLoop() {
  if (cycle >= maxCycles) {
    console.log(`\nCongratulations! You have stabilized the ecosystem!`);
    rl.close();
    return;
  }

  displayStatus();
  let ap = actionPoints;

  rl.question(`\nEnter your actions (remaining AP: ${ap}): `, (input) => {
    const actions = input.split(';');
    for (const action of actions) {
      if (ap <= 0) break;
      const cost = processAction(action.trim());
      ap -= cost;
    }

    toxicity = Math.max(0, toxicity);
    if (checkGameOver()) {
      rl.close();
      return;
    }

    cycle++;
    if (cycle % 5 === 0) randomEvent();
    gameLoop();
  });
}

gameLoop();
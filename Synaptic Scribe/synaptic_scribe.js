const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let memoryIntegrity = 100;
let synapticBandwidth = 50;
let coherence = 0;
let turn = 0;

const anomalies = ['Memory Leak', 'Logic Loop', 'Garbage Collection Surge'];

function displayStatus() {
  console.log(`
--- Status ---`);
  console.log(`Memory Integrity: ${memoryIntegrity}`);
  console.log(`Synaptic Bandwidth: ${synapticBandwidth}`);
  console.log(`Coherence: ${coherence}`);
  console.log(`Turn: ${turn}`);
}

function randomAnomaly() {
  return anomalies[Math.floor(Math.random() * anomalies.length)];
}

function processTurn(action) {
  if (action.startsWith('patch')) {
    if (synapticBandwidth >= 5) {
      synapticBandwidth -= 5;
      coherence += 10;
      console.log(`Patched a memory sector. Coherence increased by 10.`);
    } else {
      console.log(`Not enough Synaptic Bandwidth to patch.`);
    }
  } else if (action.startsWith('purge')) {
    if (synapticBandwidth >= 10) {
      synapticBandwidth -= 10;
      memoryIntegrity -= 5;
      console.log(`Purged a corrupted node. Memory Integrity decreased by 5.`);
    } else {
      console.log(`Not enough Synaptic Bandwidth to purge.`);
    }
  } else if (action === 'sync') {
    if (synapticBandwidth >= 15) {
      synapticBandwidth -= 15;
      coherence += 20;
      console.log(`Synchronized data. Coherence increased by 20.`);
    } else {
      console.log(`Not enough Synaptic Bandwidth to sync.`);
    }
  } else if (action === 'help') {
    console.log(`Available commands: patch [sector], purge [node], sync, help`);
  } else {
    console.log(`Invalid command. Type 'help' for a list of commands.`);
  }

  memoryIntegrity -= Math.floor(Math.random() * 3);
  turn++;

  if (turn % 3 === 0) {
    console.log(`
--- Anomaly Detected: ${randomAnomaly()} ---`);
    memoryIntegrity -= 5;
  }

  if (memoryIntegrity <= 0) {
    console.log(`Memory Integrity has collapsed. You lose!`);
    rl.close();
  } else if (coherence >= 100) {
    console.log(`Coherence fully restored. You win!`);
    rl.close();
  } else {
    displayStatus();
    promptAction();
  }
}

function promptAction() {
  rl.question(`
Choose your action: `, (action) => {
    processTurn(action);
  });
}

displayStatus();
promptAction();
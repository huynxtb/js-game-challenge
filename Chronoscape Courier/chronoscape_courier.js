const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

class Game {
  constructor() {
    this.eras = ['Prehistoric', 'Ancient Egypt', 'Medieval Europe', 'Victorian Era', 'Futuristic Metropolis'];
    this.currentEra = 0;
    this.temporalEnergy = 100;
    this.paradoxLevel = 0;
    this.packages = [];
    this.deliveriesNeeded = 3;
    this.completedDeliveries = 0;
    this.inventory = { chrononStabilizers: 0 };
    this.initPackages();
  }

  initPackages() {
    this.packages.push({ era: 'Ancient Egypt', deadline: 5 });
    this.packages.push({ era: 'Medieval Europe', deadline: 3 });
    this.packages.push({ era: 'Victorian Era', deadline: 4 });
  }

  start() {
    console.log('Welcome to Chronoscape Courier!');
    this.gameLoop();
  }

  gameLoop() {
    if (this.temporalEnergy <= 0) {
      console.log('You have run out of Temporal Energy. Game Over!');
      return;
    }
    if (this.paradoxLevel >= 5) {
      console.log('Your Paradox Level is too high. Game Over!');
      return;
    }
    if (this.completedDeliveries >= this.deliveriesNeeded) {
      console.log('Congratulations! You have successfully delivered all packages. You win!');
      return;
    }

    console.log(`\nCurrent Era: ${this.eras[this.currentEra]}`);
    console.log(`Temporal Energy: ${this.temporalEnergy}`);
    console.log(`Paradox Level: ${this.paradoxLevel}`);
    console.log(`Packages Remaining: ${this.packages.length}`);
    console.log('Choose an action: 1) Travel 2) Deliver Package 3) Check Inventory 4) End Turn`);

    rl.question('Action: ', (action) => {
      switch (action) {
        case '1':
          this.travel();
          break;
        case '2':
          this.deliverPackage();
          break;
        case '3':
          this.checkInventory();
          break;
        case '4':
          this.endTurn();
          break;
        default:
          console.log('Invalid action. Please choose again.');
          this.gameLoop();
      }
    });
  }

  travel() {
    this.temporalEnergy -= 10;
    this.currentEra = (this.currentEra + 1) % this.eras.length;
    console.log(`You traveled to ${this.eras[this.currentEra]}.`);
    this.checkAnomaly();
    this.gameLoop();
  }

  deliverPackage() {
    if (this.packages.length === 0) {
      console.log('No packages to deliver.');
      this.gameLoop();
      return;
    }
    const packageToDeliver = this.packages[0];
    if (packageToDeliver.era === this.eras[this.currentEra]) {
      console.log(`Delivered package to ${packageToDeliver.era}!`);
      this.completedDeliveries++;
      this.packages.shift();
      this.temporalEnergy += 20;
    } else {
      console.log(`Failed to deliver package. You are in ${this.eras[this.currentEra]} but need to be in ${packageToDeliver.era}.`);
      this.paradoxLevel++;
    }
    this.gameLoop();
  }

  checkInventory() {
    console.log(`Chronon Stabilizers: ${this.inventory.chrononStabilizers}`);
    this.gameLoop();
  }

  endTurn() {
    this.temporalEnergy -= 5;
    this.packages.forEach(pkg => pkg.deadline--);
    this.packages = this.packages.filter(pkg => pkg.deadline > 0);
    this.gameLoop();
  }

  checkAnomaly() {
    const anomalyChance = Math.random();
    if (anomalyChance < 0.3) {
      console.log('You encountered a temporal anomaly!');
      this.handleAnomaly();
    }
  }

  handleAnomaly() {
    const anomalyType = Math.random();
    if (anomalyType < 0.5) {
      console.log('Minor temporal ripple. Gain 10 Temporal Energy.');
      this.temporalEnergy += 10;
    } else {
      console.log('Major paradox! Increase Paradox Level.');
      this.paradoxLevel++;
    }
  }
}

const game = new Game();
game.start();
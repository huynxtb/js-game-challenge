const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

class Game {
  constructor() {
    this.turns = 30;
    this.symbiosis = 10;
    this.biomass = 50;
    this.energy = 0;
    this.thermalLoad = 0;
    this.hullIntegrity = 100;
    this.sporeVitality = 100;
    this.nodeActions = {
      mycelium: { biomass: 5, energy: 0, thermal: 0 },
      solarVane: { biomass: 0, energy: 10, thermal: 0 },
      thermalDissipator: { biomass: 0, energy: 0, thermal: -20 },
      sporeInjector: { biomass: -10, energy: -5, symbiosis: 20 }
    };
  }

  statusReport() {
    console.log(`\n--- Turn ${31 - this.turns} Status Report ---`);
    console.log(`Symbiosis: ${this.symbiosis}%`);
    console.log(`Biomass: ${this.biomass}`);
    console.log(`Energy: ${this.energy}`);
    console.log(`Thermal Load: ${this.thermalLoad}`);
    console.log(`Hull Integrity: ${this.hullIntegrity}`);
    console.log(`Spore Vitality: ${this.sporeVitality}`);
  }

  allocateActions() {
    console.log(`\nAllocate your action points (APs) for this turn.`);
    console.log(`Available APs: 10`);
    console.log(`1. Mycelium Conduit (AP: 1)`);
    console.log(`2. Solar-Vane Cap (AP: 1)`);
    console.log(`3. Thermal Dissipator (AP: 1)`);
    console.log(`4. Spore Injector (AP: 2)`);
    console.log(`Enter actions as comma-separated values (e.g., 1,2,3):`);

    rl.question('Actions: ', (input) => {
      const actions = input.split(',').map(Number);
      this.processActions(actions);
      this.endTurn();
    });
  }

  processActions(actions) {
    actions.forEach(action => {
      switch (action) {
        case 1:
          this.biomass += this.nodeActions.mycelium.biomass;
          break;
        case 2:
          this.energy += this.nodeActions.solarVane.energy;
          break;
        case 3:
          this.thermalLoad += this.nodeActions.thermalDissipator.thermal;
          break;
        case 4:
          if (this.biomass >= 10 && this.energy >= 5) {
            this.biomass += this.nodeActions.sporeInjector.biomass;
            this.energy += this.nodeActions.sporeInjector.energy;
            this.symbiosis += this.nodeActions.sporeInjector.symbiosis;
          } else {
            console.log(`Not enough resources for Spore Injector!`);
          }
          break;
        default:
          console.log(`Invalid action: ${action}`);
      }
    });
  }

  endTurn() {
    this.thermalLoad += 10;
    if (this.thermalLoad > 100) {
      this.hullIntegrity -= (this.thermalLoad - 100) / 10;
      console.log(`Hull Integrity damaged due to high thermal load!`);
    }
    this.checkGameState();
    this.turns--;
    if (this.turns > 0) {
      this.allocateActions();
    } else {
      this.finalReport();
    }
  }

  checkGameState() {
    if (this.hullIntegrity <= 0) {
      console.log(`Hull Integrity reached 0! Game Over!`);
      process.exit();
    }
    if (this.sporeVitality <= 0) {
      console.log(`Spore Vitality reached 0! Game Over!`);
      process.exit();
    }
    if (this.symbiosis >= 100) {
      console.log(`Symbiosis reached 100%! You Win!`);
      process.exit();
    }
  }

  finalReport() {
    if (this.symbiosis >= 100) {
      console.log(`Congratulations! You achieved full Symbiosis!`);
    } else {
      console.log(`Game Over! You failed to achieve full Symbiosis.`);
    }
    rl.close();
  }

  start() {
    console.log(`Welcome to Voidweaver Spore Architect!`);
    this.statusReport();
    this.allocateActions();
  }
}

const game = new Game();
game.start();
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

class Organism {
  constructor() {
    this.size = 1;
    this.health = 10;
    this.energy = 5;
    this.biomas = 0;
    this.lumin = 0;
    this.position = { x: 0, y: 0 };
  }

  grow() {
    if (this.biomas >= 2 && this.energy >= 1) {
      this.size++;
      this.biomas -= 2;
      this.energy--;
      this.lumin += 2;
      console.log('Organism grew! Size:', this.size);
    } else {
      console.log('Not enough resources to grow.');
    }
  }

  reproduce() {
    if (this.biomas >= 5 && this.energy >= 3) {
      this.biomas -= 5;
      this.energy -= 3;
      console.log('Organism reproduced!');
      return new Organism();
    } else {
      console.log('Not enough resources to reproduce.');
      return null;
    }
  }

  absorbNutrients() {
    this.biomas += 1;
    console.log('Nutrients absorbed. Biomass:', this.biomas);
  }

  emitLumin() {
    if (this.energy > 0) {
      this.energy--;
      console.log('Lumin emitted!');
    } else {
      console.log('Not enough energy to emit lumin.');
    }
  }

  defend() {
    if (this.energy > 0) {
      this.energy--;
      console.log('Defense activated!');
    } else {
      console.log('Not enough energy to defend.');
    }
  }
}

class Game {
  constructor() {
    this.organism = new Organism();
    this.turns = 0;
    this.isRunning = true;
  }

  start() {
    console.log('Welcome to Lumina Weaver!');
    console.log('Manage your organism to survive and grow.');
    console.log('Commands: move, absorb, grow, reproduce, emit, defend, quit');
    this.nextTurn();
  }

  nextTurn() {
    if (this.isRunning) {
      this.turns++;
      console.log(`Turn ${this.turns}:`);
      rl.question('Choose an action: ', (action) => {
        this.handleAction(action);
      });
    }
  }

  handleAction(action) {
    switch (action) {
      case 'grow':
        this.organism.grow();
        break;
      case 'reproduce':
        const newOrganism = this.organism.reproduce();
        if (newOrganism) {
          console.log('New organism created!');
        }
        break;
      case 'absorb':
        this.organism.absorbNutrients();
        break;
      case 'emit':
        this.organism.emitLumin();
        break;
      case 'defend':
        this.organism.defend();
        break;
      case 'quit':
        this.isRunning = false;
        console.log('Game Over.');
        rl.close();
        return;
      default:
        console.log('Invalid action.');
    }
    this.nextTurn();
  }
}

const game = new Game();
game.start();
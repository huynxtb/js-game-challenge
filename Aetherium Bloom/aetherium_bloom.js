const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const GRID_SIZE = 5;
const MAX_BLOOMS = 10;
const INITIAL_AETHER_DUST = 5;
const INITIAL_AQUA_VITAE = 3;
const INITIAL_BIO_ENERGY = 10;

class Game {
  constructor() {
    this.grid = this.generateGrid();
    this.player = {
      position: { x: 2, y: 2 },
      aetherDust: INITIAL_AETHER_DUST,
      aquaVitae: INITIAL_AQUA_VITAE,
      bioEnergy: INITIAL_BIO_ENERGY,
      aetheriumSeeds: 3,
      blooms: []
    };
    this.beaconPower = 0;
    this.isGameOver = false;
  }

  generateGrid() {
    const grid = Array.from({ length: GRID_SIZE }, () => Array(GRID_SIZE).fill(null));
    for (let i = 0; i < GRID_SIZE; i++) {
      for (let j = 0; j < GRID_SIZE; j++) {
        if (Math.random() < 0.3) grid[i][j] = 'Aether Pocket';
        if (Math.random() < 0.2) grid[i][j] = 'Dew Pool';
      }
    }
    return grid;
  }

  displayStatus() {
    console.log(`\n--- Status ---`);
    console.log(`Position: (${this.player.position.x}, ${this.player.position.y})`);
    console.log(`Aether Dust: ${this.player.aetherDust}`);
    console.log(`Aqua Vitae: ${this.player.aquaVitae}`);
    console.log(`Bio-Energy: ${this.player.bioEnergy}`);
    console.log(`Aetherium Seeds: ${this.player.aetheriumSeeds}`);
    console.log(`Beacon Power: ${this.beaconPower}`);
    console.log(`Blooms: ${this.player.blooms.length} (Mature: ${this.player.blooms.filter(b => b.isMature).length})`);
    console.log(`Grid: ${JSON.stringify(this.grid)}`);
  }

  move(direction) {
    const { x, y } = this.player.position;
    if (direction === 'N' && x > 0) this.player.position.x--;
    else if (direction === 'S' && x < GRID_SIZE - 1) this.player.position.x++;
    else if (direction === 'E' && y < GRID_SIZE - 1) this.player.position.y++;
    else if (direction === 'W' && y > 0) this.player.position.y--;
    else console.log(`Invalid move!`);
    this.player.bioEnergy--;
  }

  explore() {
    const { x, y } = this.player.position;
    const cell = this.grid[x][y];
    if (cell === 'Aether Pocket') {
      this.player.aetherDust++;
      console.log(`Found Aether Dust!`);
    } else if (cell === 'Dew Pool') {
      this.player.aquaVitae++;
      console.log(`Collected Aqua Vitae!`);
    } else {
      console.log(`Nothing found here.`);
    }
    this.player.bioEnergy--;
  }

  plantSeed() {
    if (this.player.aetheriumSeeds > 0 && this.player.aetherDust > 0 && this.player.aquaVitae > 0) {
      this.player.blooms.push({ growthStage: 0, isMature: false });
      this.player.aetheriumSeeds--;
      this.player.aetherDust--;
      this.player.aquaVitae--;
      console.log(`Planted an Aetherium Seed!`);
    } else {
      console.log(`Not enough resources to plant a seed.`);
    }
    this.player.bioEnergy--;
  }

  waterBloom() {
    const bloom = this.player.blooms.find(b => !b.isMature);
    if (bloom && this.player.aquaVitae > 0) {
      bloom.growthStage++;
      this.player.aquaVitae--;
      console.log(`Watered a bloom! Growth Stage: ${bloom.growthStage}`);
      if (bloom.growthStage >= 3) {
        bloom.isMature = true;
        console.log(`A bloom has matured!`);
      }
    } else {
      console.log(`No blooms to water or not enough Aqua Vitae.`);
    }
    this.player.bioEnergy--;
  }

  harvestBloom() {
    const bloomIndex = this.player.blooms.findIndex(b => b.isMature);
    if (bloomIndex !== -1) {
      this.player.blooms.splice(bloomIndex, 1);
      this.beaconPower++;
      this.player.bioEnergy += 2;
      console.log(`Harvested a mature Aetherium Bloom!`);
    } else {
      console.log(`No mature blooms to harvest.`);
    }
    this.player.bioEnergy--;
  }

  environmentalEvent() {
    if (Math.random() < 0.2) {
      console.log(`An Aether Storm has occurred!`);
      this.player.aetherDust = Math.max(0, this.player.aetherDust - 1);
    }
    if (Math.random() < 0.2) {
      console.log(`A Drought has occurred!`);
      this.player.aquaVitae = Math.max(0, this.player.aquaVitae - 1);
    }
    if (Math.random() < 0.2) {
      console.log(`Symbiotic Spoilage has damaged blooms!`);
      this.player.blooms.forEach(b => { if (!b.isMature) b.growthStage = Math.max(0, b.growthStage - 1); });
    }
  }

  checkGameOver() {
    if (this.player.bioEnergy <= 0) {
      console.log(`You have collapsed! Game Over.`);
      this.isGameOver = true;
    }
    if (this.beaconPower >= MAX_BLOOMS) {
      console.log(`You have powered the beacon! You win!`);
      this.isGameOver = true;
    }
    if (this.player.aetherDust <= 0 && this.player.aquaVitae <= 0) {
      console.log(`You have run out of resources! Game Over.`);
      this.isGameOver = true;
    }
  }

  playTurn() {
    this.displayStatus();
    if (this.isGameOver) return;
    rl.question(`Choose an action (move, explore, plant, water, harvest): `, (action) => {
      switch (action) {
        case 'move':
          rl.question(`Direction (N, S, E, W): `, (direction) => {
            this.move(direction);
            this.environmentalEvent();
            this.checkGameOver();
            this.playTurn();
          });
          break;
        case 'explore':
          this.explore();
          this.environmentalEvent();
          this.checkGameOver();
          this.playTurn();
          break;
        case 'plant':
          this.plantSeed();
          this.environmentalEvent();
          this.checkGameOver();
          this.playTurn();
          break;
        case 'water':
          this.waterBloom();
          this.environmentalEvent();
          this.checkGameOver();
          this.playTurn();
          break;
        case 'harvest':
          this.harvestBloom();
          this.environmentalEvent();
          this.checkGameOver();
          this.playTurn();
          break;
        default:
          console.log(`Invalid action!`);
          this.playTurn();
      }
    });
  }
}

const game = new Game();
game.playTurn();
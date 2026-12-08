const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

class MysticCartographer {
  constructor() {
    this.map = [['Starting Point']];
    this.resources = { magicalInk: 5, artifacts: 0 };
    this.defeats = 0;
    this.exploredAreas = 0;
    this.gameOver = false;
  }

  displayStatus() {
    console.log(`\nCurrent Resources:`);
    console.log(`Magical Ink: ${this.resources.magicalInk}`);
    console.log(`Artifacts Collected: ${this.resources.artifacts}`);
    console.log(`Defeats: ${this.defeats}`);
    console.log(`Explored Areas: ${this.exploredAreas}`);
    console.log(`Current Map:`);
    this.map.forEach(row => console.log(row.join(' | ')));
  }

  explore() {
    if (this.resources.magicalInk <= 0) {
      console.log(`You have run out of magical ink!`);
      this.gameOver = true;
      return;
    }
    this.resources.magicalInk--;
    this.exploredAreas++;
    const outcome = Math.random();
    if (outcome < 0.5) {
      console.log(`You discovered a new area!`);
      this.map.push([`Area ${this.exploredAreas}`]);
      this.gatherResources();
    } else {
      console.log(`You encountered a mystical creature!`);
      this.fightCreature();
    }
  }

  gatherResources() {
    const foundArtifact = Math.random() < 0.3;
    if (foundArtifact) {
      this.resources.artifacts++;
      console.log(`You found a rare artifact! Total artifacts: ${this.resources.artifacts}`);
      if (this.resources.artifacts >= 3) {
        console.log(`Congratulations! You have collected all artifacts and won the game!`);
        this.gameOver = true;
      }
    } else {
      console.log(`You gathered some magical resources.`);
    }
  }

  fightCreature() {
    const outcome = Math.random();
    if (outcome < 0.5) {
      console.log(`You defeated the creature!`);
    } else {
      console.log(`You were defeated by the creature!`);
      this.defeats++;
      if (this.defeats >= 3) {
        console.log(`You have been defeated three times! Game Over!`);
        this.gameOver = true;
      }
    }
  }

  start() {
    console.log(`Welcome to Mystic Cartographer!`);
    this.displayStatus();
    this.nextTurn();
  }

  nextTurn() {
    if (this.gameOver) {
      console.log(`Game Over!`);
      rl.close();
      return;
    }
    rl.question(`\nWhat would you like to do? (explore/gather/quit): `, (action) => {
      switch (action.toLowerCase()) {
        case 'explore':
          this.explore();
          break;
        case 'gather':
          this.gatherResources();
          break;
        case 'quit':
          console.log(`Thanks for playing!`);
          this.gameOver = true;
          break;
        default:
          console.log(`Invalid action. Please choose 'explore', 'gather', or 'quit'.`);
      }
      this.displayStatus();
      this.nextTurn();
    });
  }
}

const game = new MysticCartographer();
game.start();
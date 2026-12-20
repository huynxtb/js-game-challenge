const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

class Game {
  constructor() {
    this.resources = { metal: 10, aetherium: 5, gears: 5 };
    this.contracts = this.generateContracts();
    this.completedContracts = 0;
    this.reputationPoints = 0;
  }

  generateContracts() {
    return [
      { id: 1, functions: { transport: 5 }, cost: 3, reward: 2 },
      { id: 2, functions: { labor: 6 }, cost: 4, reward: 3 },
      { id: 3, functions: { defense: 7 }, cost: 5, reward: 4 },
      { id: 4, functions: { transport: 4, defense: 5 }, cost: 6, reward: 5 },
      { id: 5, functions: { labor: 5, transport: 6 }, cost: 5, reward: 3 }
    ];
  }

  start() {
    console.log('Welcome to Aetherium Automaton Architect!');
    this.nextTurn();
  }

  nextTurn() {
    console.log(`\nCurrent Resources: ${JSON.stringify(this.resources)}`);
    console.log('Available Contracts:');
    this.contracts.forEach(contract => {
      console.log(`Contract ${contract.id}: Functions ${JSON.stringify(contract.functions)}, Cost: ${contract.cost}, Reward: ${contract.reward}`);
    });
    this.promptForContract();
  }

  promptForContract() {
    rl.question('Choose a contract ID to attempt (1-5): ', (answer) => {
      const contractId = parseInt(answer);
      const contract = this.contracts.find(c => c.id === contractId);
      if (contract && this.resources.metal >= contract.cost) {
        this.resources.metal -= contract.cost;
        this.buildAutomaton(contract);
      } else {
        console.log('Invalid choice or insufficient resources.');
        this.nextTurn();
      }
    });
  }

  buildAutomaton(contract) {
    console.log(`\nBuilding automaton for Contract ${contract.id}...`);
    // Simulate building process
    const mobility = Math.floor(Math.random() * 10);
    const strength = Math.floor(Math.random() * 10);
    console.log(`Automaton built with Mobility: ${mobility}, Strength: ${strength}`);

    if (mobility >= contract.functions.transport) {
      console.log('Contract fulfilled!');
      this.reputationPoints += contract.reward;
      this.completedContracts++;
      this.contracts = this.contracts.filter(c => c.id !== contract.id);
    } else {
      console.log('Contract failed.');
    }

    if (this.completedContracts < 5) {
      this.nextTurn();
    } else {
      this.endGame();
    }
  }

  endGame() {
    console.log(`\nGame Over! Total Reputation Points: ${this.reputationPoints}`);
    rl.close();
  }
}

const game = new Game();
game.start();
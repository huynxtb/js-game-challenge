const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const game = {
  gold: 100,
  attempts: 5,
  treasures: 0,
  requiredTreasures: 5,
  dragonAnger: 0,
  treasuresList: [
    { name: 'Golden Ring', value: 20 },
    { name: 'Emerald', value: 30 },
    { name: 'Ancient Sword', value: 50 },
    { name: 'Dragon Scale', value: 40 },
    { name: 'Mystic Gem', value: 60 }
  ],
  randomEvent: function() {
    return Math.random() < 0.3;
  },
  negotiate: function(action) {
    const dragonResponse = Math.floor(Math.random() * 3);
    switch (action) {
      case 'Offer Gold':
        if (this.gold > 0) {
          const offeredGold = Math.min(20, this.gold);
          this.gold -= offeredGold;
          if (dragonResponse === 0) {
            const treasure = this.treasuresList[Math.floor(Math.random() * this.treasuresList.length)];
            this.treasures += treasure.value;
            console.log(`Wyrm accepts your offer and gives you a ${treasure.name}!`);
          } else {
            console.log('Wyrm is not impressed and takes your gold!');
            this.dragonAnger += 1;
          }
        } else {
          console.log('You have no gold to offer!');
        }
        break;
      case 'Persuade':
        if (this.randomEvent()) {
          console.log('You successfully persuade Wyrm!');
          const treasure = this.treasuresList[Math.floor(Math.random() * this.treasuresList.length)];
          this.treasures += treasure.value;
          console.log(`You receive a ${treasure.name}!`);
        } else {
          console.log('Wyrm is not swayed by your words.');
          this.dragonAnger += 1;
        }
        break;
      case 'Threaten':
        if (dragonResponse === 1) {
          console.log('Wyrm laughs at your threat and takes offense!');
          this.dragonAnger += 2;
        } else {
          console.log('Wyrm respects your boldness and grants you a treasure!');
          const treasure = this.treasuresList[Math.floor(Math.random() * this.treasuresList.length)];
          this.treasures += treasure.value;
          console.log(`You receive a ${treasure.name}!`);
        }
        break;
      default:
        console.log('Invalid action!');
    }
    this.attempts--;
  },
  checkGameStatus: function() {
    if (this.treasures >= this.requiredTreasures) {
      console.log('Congratulations! You have secured enough treasures!');
      process.exit();
    }
    if (this.gold <= 0) {
      console.log('You have run out of gold! Game over.');
      process.exit();
    }
    if (this.attempts <= 0) {
      console.log('You have exhausted all negotiation attempts! Game over.');
      process.exit();
    }
    if (this.dragonAnger >= 5) {
      console.log('Wyrm is furious! You have lost the game.');
      process.exit();
    }
  },
  start: function() {
    console.log('Welcome to Wyrm\u2019s Bargain!');
    console.log('You have 100 gold and 5 negotiation attempts.');
    console.log('Your goal is to secure 5 treasures from Wyrm.');
    this.playTurn();
  },
  playTurn: function() {
    this.checkGameStatus();
    rl.question('Choose your action (Offer Gold, Persuade, Threaten): ', (action) => {
      this.negotiate(action);
      this.playTurn();
    });
  }
};

game.start();
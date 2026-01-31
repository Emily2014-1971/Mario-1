let player;
let platforms;
let goal;
let enemies;
let cursors;
let level = 1;

const config = {
  type: Phaser.AUTO,
  width: 800,
  height: 450,
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { y: 600 },
      debug: false
    }
  },
  scene: {
    preload,
    create,
    update
  }
};

new Phaser.Game(config);

function preload() {
  this.load.image('player', 'https://labs.phaser.io/assets/sprites/phaser-dude.png');
  this.load.image('platform', 'https://labs.phaser.io/assets/sprites/platform.png');
  this.load.image('goal', 'https://labs.phaser.io/assets/sprites/star.png');
  this.load.image('enemy', 'https://labs.phaser.io/assets/sprites/robot.png');
}

function create() {
  cursors = this.input.keyboard.createCursorKeys();
  createLevel.call(this);
}

function createLevel() {
  platforms = this.physics.add.staticGroup();
  enemies = this.physics.add.group();

  createPlatforms(level);
  createEnemies(level);

  player = this.physics.add.sprite(50, 350, 'player');
  player.setBounce(0.1);
  player.setCollideWorldBounds(true);

  goal = this.physics.add.staticSprite(750, 100, 'goal');

  this.physics.add.collider(player, platforms);
  this.physics.add.collider(enemies, platforms);
  this.physics.add.collider(enemies, enemies);

  this.physics.add.overlap(player, goal, nextLevel, null, this);
  this.physics.add.overlap(player, enemies, restartLevel, null, this);

  this.add.text(16, 16, `Nivel: ${level}`, {
    fontSize: '20px',
    fill: '#fff'
  });
}

function createPlatforms(level) {
  platforms.create(400, 430, 'platform').setScale(2).refreshBody();

  if (level === 1) {
    platforms.create(300, 300, 'platform');
    platforms.create(500, 200, 'platform');
  }

  if (level === 2) {
    platforms.create(200, 320, 'platform');
    platforms.create(400, 250, 'platform');
    platforms.create(600, 180, 'platform');
  }

  if (level === 3) {
    platforms.create(150, 350, 'platform');
    platforms.create(350, 280, 'platform');
    platforms.create(550, 210, 'platform');
    platforms.create(700, 140, 'platform');
  }
}

function createEnemies(level) {
  for (let i = 0; i < level; i++) {
    let enemy = enemies.create(200 + i * 150, 0, 'enemy');
    enemy.setBounce(1);
    enemy.setCollideWorldBounds(true);
    enemy.setVelocityX(Phaser.Math.Between(-100, 100));
  }
}

function update() {
  if (cursors.left.isDown) {
    player.setVelocityX(-200);
  } else if (cursors.right.isDown) {
    player.setVelocityX(200);
  } else {
    player.setVelocityX(0);
  }

  if (cursors.up.isDown && player.body.touching.down) {
    player.setVelocityY(-400);
  }

  if (player.y > 500) {
    restartLevel.call(this);
  }
}

function nextLevel() {
  level++;
  if (level > 3) level = 1;
  this.scene.restart();
}

function restartLevel() {
  this.scene.restart();
}

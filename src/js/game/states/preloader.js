const preloader = {};

preloader.preload = function () {
  // Only the loading card and the first sprites; load.js fetches the rest
  this.load.image('ground', 'images/ground.webp');
  this.load.spritesheet('ship', 'images/tanukisprite_115_100.webp', 115, 100, 2);
  this.game.load.image('cloud1', 'images/cloud1.webp');
  this.game.load.image('cloud2', 'images/cloud2.webp');
  this.game.load.image('cloud3', 'images/cloud3.webp');

  this.game.load.image('plaque', 'images/load/load-list.webp');
  this.game.load.image('checkmark', 'images/load/checkmark.webp');
  this.game.load.image('underline', 'images/load/underline.webp');

  this.game.load.start();
};

preloader.create = function () {
  this.game.state.start('load');
};

export default preloader;

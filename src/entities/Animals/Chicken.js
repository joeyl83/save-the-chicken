// import BotEntity from "../BotEntity.js";
// import Room from "../../objects/Room.js";
// import ImageName from "../../enums/ImageName.js";
// import Sprite from "../../../lib/Sprite.js";
// import { images, context } from "../../globals.js";
// import Hitbox from "../../../lib/Hitbox.js";
// import Player from "../Player.js";
// import Animation from "../../../lib/Animation.js";

// export default class Chicken extends BotEntity{
//     static WIDTH = 16;
//     static HEIGHT = 16;
//     static SPRITE_WIDTH = 32
//     static SPRITE_LENGTH = 32
//     static INVULNERABLE_DURATION = 1.5;
// 	static INVULNERABLE_FLASH_INTERVAL = 0.1;
// 	static MAX_SPEED = 100;
// 	static MAX_HEALTH = 6;

//     constructor(player){
//         super();
//         this.player = player
//         this.isLifting = false;
//         this.isCarried = false;

//         this.sprites = Sprite.generateSpritesFromSpriteSheet(
// 			images.get(ImageName.Chicken),
// 			Chicken.SPRITE_WIDTH,
// 			Chicken.SPRITE_LENGTH
// 		);

//         this.positionOffset = { x: 0, y: 0 };

//         this.hitboxOffsets = new Hitbox(
// 			10,
// 			Chicken.HEIGHT - 3,
// 			-6,
// 			-Chicken.HEIGHT + 6
// 		);

// 		this.position.x = Room.LEFT_EDGE + 15;
// 		this.position.y = (Room.CENTER_Y - Player.HEIGHT / 2) - 40;
// 		this.dimensions.x = Chicken.WIDTH;
// 		this.dimensions.y = Chicken.HEIGHT;
// 		this.speed = Chicken.MAX_SPEED;
// 		this.totalHealth = Chicken.MAX_HEALTH;
// 		this.health = Chicken.MAX_HEALTH;
// 		this.isInvulnerable = false;
// 		this.alpha = 1;
// 		this.invulnerabilityTimer = null;
//         this.currentAnimation = new Animation([0], 1);
// 		//this.stateMachine = this.initializeStateMachine();
//     }

//     render(){
//         context.save();

// 		context.globalAlpha = this.alpha;

// 		super.render(this.positionOffset);

// 		context.restore();
//     }

//     initializeLift(){
        
//     }

//     receiveDamage(damage) {
// 		this.health -= damage;
// 		//sounds.play(SoundName.HitPlayer);
// 	}
// }


import BotEntity from "../BotEntity.js";
import Room from "../../objects/Room.js";
import ImageName from "../../enums/ImageName.js";
import Sprite from "../../../lib/Sprite.js";
import { images, context, DEBUG } from "../../globals.js";
import Hitbox from "../../../lib/Hitbox.js";
import Animation from "../../../lib/Animation.js";
import Player from "../Player.js";

export default class Chicken extends BotEntity {
    static WIDTH = 16;
    static HEIGHT = 16;
    static SPRITE_WIDTH = 32;
    static SPRITE_LENGTH = 32;
    static MAX_SPEED = 100;
    static MAX_HEALTH = 1;

    constructor(player) {
        super();
        this.player = player;
        this.isDead = false;

        this.sprites = Sprite.generateSpritesFromSpriteSheet(
            images.get(ImageName.Chicken),
            Chicken.SPRITE_WIDTH,
            Chicken.SPRITE_LENGTH
        );
        this.currentAnimation = new Animation([0], 1);

		this.positionOffset = { x: 0, y: 0 };
		this.hitboxOffsets = new Hitbox(
			10,
			Chicken.HEIGHT - 3,
			-6,
			-Chicken.HEIGHT + 6
		);
		this.position.x = Room.LEFT_EDGE + 15;
		this.position.y = (Room.CENTER_Y - Player.HEIGHT / 2) - 40;
		this.dimensions.x = Chicken.WIDTH;
		this.dimensions.y = Chicken.HEIGHT;
        this.speed = Chicken.MAX_SPEED;
        this.health = Chicken.MAX_HEALTH;

        this.direction = this.getRandomDirection();
    }

    getRandomDirection() {
    }

	update(dt) {
		if (this.isDead) return;
	
		if (Math.random() < 0.005) {
			this.direction = this.getRandomDirection();
		}
	
		this.currentAnimation.update(dt);
	}

	render() {
		if (this.isDead) return;
	
		context.save();
		context.globalAlpha = 1;
		const frame = this.currentAnimation.getCurrentFrame();
		this.sprites[frame].render(Math.floor(this.position.x), Math.floor(this.position.y));
		context.restore();
	
		if (DEBUG) {
			context.fillStyle = "rgba(255, 0, 0, 0.5)";
			context.fillRect(
				this.position.x,
				this.position.y,
				this.dimensions.x,
				this.dimensions.y
			);
		}
	}

	initializeLift(){
        
	}
	
    receiveDamage(damage) {
        this.health -= damage;
        if (this.health <= 0) {
            this.isDead = true;
        }
    }
}

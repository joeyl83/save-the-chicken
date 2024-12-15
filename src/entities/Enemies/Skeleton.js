import BotEntity from "../BotEntity.js";
import Room from "../../objects/Room.js";
import ImageName from "../../enums/ImageName.js";
import Sprite from "../../../lib/Sprite.js";
import { images, context, DEBUG } from "../../globals.js";
import Hitbox from "../../../lib/Hitbox.js";
import Animation from "../../../lib/Animation.js";
import Player from "../Player.js";
import StateMachine from "../../../lib/StateMachine.js";
import BotEntityStateName from "../../enums/BotEntityStateName.js";
import BotEntityIdlingState from "../../states/bot/BotEntityIdlingState.js";
import BotEntityWalkingState from "../../states/bot/BotEntityWalkingState.js";
import Direction from "../../enums/Direction.js";
import { getRandomPositiveInteger } from "../../../lib/Random.js";

export default class Skeleton extends BotEntity {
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
            images.get(ImageName.Skeleton),
            Skeleton.SPRITE_WIDTH,
            Skeleton.SPRITE_LENGTH
        );
        //this.currentAnimation = new Animation([0], 1);

		this.positionOffset = { x: 0, y: 0 };
		this.hitboxOffsets = new Hitbox(
			7,
			Skeleton.HEIGHT + 2,
			0,
			-Skeleton.HEIGHT + 6
		);
		this.position.x = Room.RIGHT_EDGE - 15;
		this.position.y = (Room.CENTER_Y - Player.HEIGHT / 2) - 40;
		this.dimensions.x = Skeleton.WIDTH;
		this.dimensions.y = Skeleton.HEIGHT;
        this.speed = 30;
        this.health = Skeleton.MAX_HEALTH;

		// const animations = {
		// 	[BotEntityStateName.Idle]: {
		// 		[Direction.Up]: new Animation([0], 1),
		// 		[Direction.Down]: new Animation([0], 1),
		// 		[Direction.Left]: new Animation([0], 1),
		// 		[Direction.Right]: new Animation([0], 1),
		// 	},
		// 	[BotEntityStateName.Walking]: {
		// 		[Direction.Up]: new Animation([1, 2, 3], 0.15),
		// 		[Direction.Down]: new Animation([1, 2, 3], 0.15),
		// 		[Direction.Left]: new Animation([1, 2, 3], 0.15),
		// 		[Direction.Right]: new Animation([1, 2, 3], 0.15),
		// 	}
		// };
		const animations = {
			[BotEntityStateName.Idle]: {
				[Direction.Up]: new Animation([0, 1, 2, 3], 1),
				[Direction.Down]: new Animation([0, 1, 2, 3], 1),
				[Direction.Left]: new Animation([0, 1, 2, 3],1),
				[Direction.Right]: new Animation([0, 1, 2, 3], 1),
			},
			[BotEntityStateName.Walking]: {
				[Direction.Up]: new Animation([6, 7, 8, 9, 10, 11], 0.15),
				[Direction.Down]: new Animation([6, 7, 8, 9, 10, 11], 0.15),
				[Direction.Left]: new Animation([6, 7, 8, 9, 10, 11], 0.15),
				[Direction.Right]: new Animation([6, 7, 8, 9, 10, 11], 0.15),
			},
			[BotEntityStateName.Death]: {
				[Direction.Up]: new Animation([12, 13, 14, 15, 16, 17], 1),
				[Direction.Down]: new Animation([12, 13, 14, 15, 16, 17], 1),
				[Direction.Left]: new Animation([12, 13, 14, 15, 16, 17], 1),
				[Direction.Right]: new Animation([12, 13, 14, 15, 16, 17], 1),
			}
		};
		

		this.stateMachine = this.initializeStateMachine(animations);

        this.direction = this.getRandomDirection();
    }

    getRandomDirection() {
		return getRandomPositiveInteger(0, 3);
    }

	update(dt) {
		super.update(dt)
	
		if (Math.random() < 0.005) {
			this.direction = this.getRandomDirection();
		}
	
		this.currentAnimation.update(dt);
	}

	render() {
		context.save();

		context.globalAlpha = this.alpha;

		super.render(this.positionOffset);	//

		context.restore();
	}

	initializeLift(){
        
	}
	
    receiveDamage(damage) {
        this.health -= damage;
        if (this.health <= 0) {
            this.isDead = true;
        }
    }

	initializeStateMachine(animations) {
		const stateMachine = new StateMachine();

		stateMachine.add(
			BotEntityStateName.Idle,
			new BotEntityIdlingState(this, animations[BotEntityStateName.Idle])
		);
		stateMachine.add(
			BotEntityStateName.Walking,
			new BotEntityWalkingState(this, animations[BotEntityStateName.Walking])
		);

		stateMachine.change(BotEntityStateName.Idle, {});

		return stateMachine;
	}
}

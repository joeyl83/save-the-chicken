import BotEntity from "../BotEntity.js";
import Room from "../../objects/Room.js";
import ImageName from "../../enums/ImageName.js";
import Sprite from "../../../lib/Sprite.js";
import { images, context } from "../../globals.js";
import Hitbox from "../../../lib/Hitbox.js";
import Player from "../Player.js";
import Animation from "../../../lib/Animation.js";

export default class Chicken extends BotEntity{
    static WIDTH = 16;
    static HEIGHT = 16;
    static SPRITE_WIDTH = 32
    static SPRITE_LENGTH = 32
    static INVULNERABLE_DURATION = 1.5;
	static INVULNERABLE_FLASH_INTERVAL = 0.1;
	static MAX_SPEED = 100;
	static MAX_HEALTH = 6;

    constructor(player){
        super();
        this.player = player
        this.isLifting = false;
        this.isCarried = false;

        this.sprites = Sprite.generateSpritesFromSpriteSheet(
			images.get(ImageName.Chicken),
			Chicken.SPRITE_WIDTH,
			Chicken.SPRITE_LENGTH
		);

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
		this.totalHealth = Chicken.MAX_HEALTH;
		this.health = Chicken.MAX_HEALTH;
		this.isInvulnerable = false;
		this.alpha = 1;
		this.invulnerabilityTimer = null;
        this.currentAnimation = new Animation([0], 1);
		//this.stateMachine = this.initializeStateMachine();
    }

    render(){
        context.save();

		context.globalAlpha = this.alpha;

		super.render(this.positionOffset);

		context.restore();
    }

    initializeLift(){
        
    }

    receiveDamage(damage) {
		this.health -= damage;
		//sounds.play(SoundName.HitPlayer);
	}
}
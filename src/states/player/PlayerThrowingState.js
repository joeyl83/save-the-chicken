import Animation from "../../../../lib/Animation.js";
import State from "../../../../lib/State.js";
import Player from "../../../entities/Player.js";
import Direction from "../../../enums/Direction.js";
import PlayerStateName from "../../../enums/PlayerStateName.js";
import SoundName from "../../../enums/SoundName.js";
import { sounds } from "../../../globals.js";

export default class PlayerSwordSwingingState extends State {
	/**
	 * In this state, the player swings their sword out in
	 * front of them. This creates a temporary hitbox that
	 * enemies can potentially collide into.
	 *
	 * @param {Player} player
	 */
	constructor(player) {
		super();

		this.player = player;

		this.animation = {
			[Direction.Up]: new Animation([8, 7, 6], 0.1, 1),
			[Direction.Down]: new Animation([2, 1, 0], 0.1, 1),
			[Direction.Left]: new Animation([11, 10, 9], 0.1, 1),
			[Direction.Right]: new Animation([5, 4, 3], 0.1, 1),
		};
	}

	enter() {
		//this.player.positionOffset = { x: -Player.WIDTH / 2, y: 0 };
		this.player.sprites = this.player.liftingSprites;
        this.player.pot.isHeld = false;
		this.player.currentAnimation = this.animation[this.player.direction];
	}

	exit() {
		//this.player.positionOffset = { x: 0, y: 0 };
		//this.player.swordHitbox.set(0, 0, 0, 0);
	}

	update() {
		// Idle once one sword swing animation cycle has been played.
		if (this.player.currentAnimation.isDone()) {
			this.player.currentAnimation.refresh();
            this.player.canLift = true;
			this.player.changeState(PlayerStateName.Idle);
		}
	}
}

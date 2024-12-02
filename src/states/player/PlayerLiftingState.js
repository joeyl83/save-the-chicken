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
			[Direction.Up]: new Animation([6, 7, 8], 0.3, 1),
			[Direction.Down]: new Animation([0, 1, 2], 0.3, 1),
			[Direction.Left]: new Animation([9, 10, 11], 0.3, 1),
			[Direction.Right]: new Animation([3, 4, 5], 0.3, 1),
		};
	}

	enter() {
		//this.player.positionOffset = { x: -Player.WIDTH / 2, y: 0 };
		this.player.sprites = this.player.liftingSprites;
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
            this.player.canLift = false;
			this.player.changeState(PlayerStateName.CarryingIdling);
		}

		// if (this.player.currentAnimation.isHalfwayDone()) {
		// 	this.setSwordHitbox();
		// }
	}
}

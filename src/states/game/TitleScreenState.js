import State from "../../../lib/State.js";

import {
	canvas,
	CANVAS_HEIGHT,
	CANVAS_WIDTH,
	context,
	fonts,
	images,
	timer,
	sounds,
	stateMachine,
	input,
} from './../../globals.js';
import SoundName from "../../enums/SoundName.js";
import ImageName from "./../../enums/ImageName.js"
import Input from "../../../lib/Input.js";
import GameStateName from "../../enums/GameStateName.js";

export default class TitleScreenState extends State {
	constructor() {
		super();
	}

	enter() {
		//sounds.play(SoundName.Rain);
	}

	exit() {
		//sounds.stop(SoundName.Rain);
	}

	update(dt) {
		timer.update(dt);

		if (input.isKeyPressed(Input.KEYS.ENTER)) {
			stateMachine.change(GameStateName.Transition, {
				fromState: this,
				toState: stateMachine.states[GameStateName.Play],
			});
		}
	}

	render() {
		images.render(ImageName.Background, 0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
		context.font = '60px Save the Chicken';
		context.fillStyle = 'white';
		context.textBaseline = 'middle';
		context.textAlign = 'center';
		context.fillText('Chicken is the legend', CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2);
		context.font = '30px Save the Chicken';
		context.fillText(
			'press enter to begin',
			CANVAS_WIDTH / 2,
			CANVAS_HEIGHT - 40
		);
	}
}

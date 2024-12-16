import Hitbox from "../../lib/Hitbox.js";
import Sprite from "../../lib/Sprite.js";
import ImageName from "../enums/ImageName.js";
import Timer from "../../lib/Timer.js";
import Animation from "../../lib/Animation.js";
import GameObject from "./GameObject.js";
import { images, debug, DEBUG, context } from "../globals.js";
import Carrot from "./Carrot.js";
import Vector from "../../lib/Vector.js";
import Room from "./Room.js";

export default class Chest extends GameObject{
    static WIDTH = 16;
	static HEIGHT = 16;
    constructor(dimensions, position, room, object){
        super(dimensions, position)
        this.room = room;
        this.object = object;
        this.isOpened = false;

        this.hitboxOffsets = new Hitbox(0, 0, 0, 0);
        this.hitbox = new Hitbox(
			this.position.x + this.hitboxOffsets.position.x,
			this.position.y + this.hitboxOffsets.position.y,
			this.dimensions.x + this.hitboxOffsets.dimensions.x,
			this.dimensions.y + this.hitboxOffsets.dimensions.y
		);
        this.isCollidable = true;
		this.isSolid = true;

        this.sprites = Sprite.generateSpritesFromSpriteSheet(
			images.get(ImageName.Objects),
			Chest.WIDTH,
			Chest.HEIGHT
		);

        this.currentFrame = 12;
        this.room = room
        this.timer = new Timer();
        this.openAnimation = new Animation([12, 13, 14], 0.2);
        this.isOpening = false;
    }

    update(dt){
        super.update(dt);
        if(this.openAnimation.isOpening){
            this.openAnimation.update(dt)
            this.currentFrame = this.openAnimation.getCurrentFrame();
        }

        if(this.openAnimation.isDone() && this.isOpening){
            this.isOpening = false;
            this.isOpened = true;
            this.currentFrame = 13;
        }
    }

    render(offset = { x: 0, y: 0}){
        super.render(offset);

        if(DEBUG){
            this.hitbox.render(context);
        }
    }

    open(){
        this.isOpening = true;
        let carrot = new Carrot(
            new Vector(Carrot.WIDTH, Carrot.HEIGHT),
            new Vector(Room.CENTER_X, Room.CENTER_Y - 25),
            this 
        );
        this.room.objects.push(carrot);
    }

    // onCollision(entity){
    //     super.onCollision(entity);

        
    // }
}
export default class Carrot extends GameObject{
    constructor(dimensions, position, room){
        super(dimensions, position);

		this.isConsumable = true;
		this.isSolid = false;
		this.wasConsumed = false;

		// this.sprites = Sprite.generateSpritesFromSpriteSheet(
		// 	images.get(ImageName.Hearts),
		// 	Heart.WIDTH,
		// 	Heart.HEIGHT
		// );
		// this.currentFrame = Heart.FRAME;
		this.room = room;
    }

    render(){

    }
    
    update(){
        
    }
}
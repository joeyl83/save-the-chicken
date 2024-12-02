export default class Chest extends GameObject{
    constructor(dimensions, position, room, object){
        super(dimensions, position)
        this.room = room;
        this.object = object;
        this.isOpened = false;
    }

    update(){

    }

    render(){
        
    }
}
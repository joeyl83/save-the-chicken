import BotEntity from "../BotEntity";

export default class Chicken extends BotEntity{
    constructor(player){
        this.player = player
        this.isLifting = false;
        this.isCarried = false;
    }

    render(){

    }

    update(dt){

    }

    initializeLift(){
        
    }
}
import EnemyType from "../enums/EnemyType.js";
import Room from "../objects/Room.js";
import Enemy from "../entities/Enemies/Enemy.js";

/**
 * Encapsulates all definitions for instantiating new enemies.
 */
export default class EnemyFactory {
	/**
	 * @param {string} type A string using the EnemyType enum.
	 * @param {array} sprites The sprites to be used for the enemy.
	 * @returns An instance of an enemy specified by EnemyType.
	 */
	static createInstance(type, sprites, room) {
		switch (type) {
			case EnemyType.Skeleton:
				return new Enemy(sprites, room, type);
			case EnemyType.Slime:
				return new Enemy(sprites, room, type);
		}
	}
}

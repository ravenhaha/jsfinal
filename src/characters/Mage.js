import Player from './Player';
import Staff from '../weapons/Staff';

export default class Mage extends Player {
  constructor(position, name) {
    super(position, name);
    this.life = 70;
    this.magic = 100;
    this.attack = 5;
    this.description = 'Маг';
    this.weapon = new Staff();
  }

  takeDamage(damage) {
    // если мана > 50% — урон в 2 раза меньше и минус 12 маны
    if (this.magic > 50) {
      this.magic -= 12;
      if (this.magic < 0) {
        this.magic = 0;
      }
      super.takeDamage(damage / 2);
      return;
    }

    super.takeDamage(damage);
  }
}

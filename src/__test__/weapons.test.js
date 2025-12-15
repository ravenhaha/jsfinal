import Weapon from '../weapons/Weapon';
import Sword from '../weapons/Sword';

describe('Weapon', () => {
  test('create weapon correctly', () => {
    const weapon = new Weapon('Test', 10, 100, 2);

    expect(weapon.name).toBe('Test');
    expect(weapon.attack).toBe(10);
    expect(weapon.durability).toBe(100);
    expect(weapon.range).toBe(2);
  });

  test('takeDamage reduces durability but not below 0', () => {
    const weapon = new Weapon('Test', 10, 50, 1);

    weapon.takeDamage(20);
    expect(weapon.durability).toBe(30);

    weapon.takeDamage(100);
    expect(weapon.durability).toBe(0);
  });

  test('getDamage works depending on durability', () => {
    const sword = new Sword();

    expect(sword.getDamage()).toBe(25);

    sword.takeDamage(400); // durability < 30%
    expect(sword.getDamage()).toBe(12.5);

    sword.takeDamage(200);
    expect(sword.getDamage()).toBe(0);
  });

  test('isBroken returns true when durability is 0', () => {
    const weapon = new Weapon('Test', 10, 10, 1);

    weapon.takeDamage(10);
    expect(weapon.isBroken()).toBe(true);
  });
});

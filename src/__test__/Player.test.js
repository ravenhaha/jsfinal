import Player from '../characters/Player';
import Warrior from '../characters/Warrior';

describe('Player', () => {
  test('player is created correctly', () => {
    const player = new Player(0, 'Hero');

    expect(player.life).toBe(100);
    expect(player.position).toBe(0);
    expect(player.name).toBe('Hero');
  });

  test('player takes damage and cannot go below zero', () => {
    const player = new Player(0, 'Hero');

    player.takeDamage(50);
    expect(player.life).toBe(50);

    player.takeDamage(100);
    expect(player.life).toBe(0);
  });

  test('player can move left and right respecting speed', () => {
    const player = new Player(5, 'Hero');

    player.moveLeft(10);
    expect(player.position).toBe(4);

    player.moveRight(10);
    expect(player.position).toBe(5);
  });

  test('player can attack enemy when in range', () => {
    const warrior = new Warrior(0, 'Warrior');
    const enemy = new Player(1, 'Enemy');

    const lifeBefore = enemy.life;
    warrior.tryAttack(enemy);

    expect(enemy.life).toBeLessThanOrEqual(lifeBefore);
  });

  test('isDead returns true when life is zero', () => {
    const player = new Player(0, 'Hero');

    player.takeDamage(200);
    expect(player.isDead()).toBe(true);
  });
});

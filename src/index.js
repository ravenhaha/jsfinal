import play from './game';

import Warrior from './characters/Warrior';
import Mage from './characters/Mage';
import Archer from './characters/Archer';
import Dwarf from './characters/Dwarf';
import Crossbowman from './characters/Crossbowman';
import Demiurge from './characters/Demiurge';

const players = [
  new Warrior(0, 'Алёша Попович'),
  new Mage(3, 'Гендальф'),
  new Archer(6, 'Леголас'),
  new Dwarf(9, 'Гимли'),
  new Crossbowman(12, 'Арбалетчик'),
  new Demiurge(15, 'Демиург'),
];

play(players);

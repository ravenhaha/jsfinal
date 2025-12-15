export default function play(players) {
  console.log('Начинается королевская битва');

  let alivePlayers = players.filter((player) => !player.isDead());

  while (alivePlayers.length > 1) {
    for (let i = 0; i < alivePlayers.length; i += 1) {
      const player = alivePlayers[i];

      if (!player.isDead()) {
        player.turn(alivePlayers);
      }
    }

    alivePlayers = alivePlayers.filter((player) => !player.isDead());
  }

  const winner = alivePlayers[0];

  console.log(`🏆 Победитель: ${winner.name} (${winner.description})`);
}

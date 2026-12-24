// ==================== WORLD 10: DRAGON BALL (20 LEVELS: 87-106) ====================
// First 10 levels (87-96): Tierra / Isla Kame House / Montañas Paozu / Torneo
// Next 10 levels (97-106): Planeta Namek (3 soles, cielo esmeralda, árboles Ajissa!)
(function () {
    if (typeof WORLD_INFO !== 'undefined') {
        WORLD_INFO[10] = { name: 'Dragon Ball', icon: '🐉', themeColor: '#FF9800' };
    }

    if (typeof LEVEL_DATA === 'undefined') return;

    function buildDBLevel(idx, name, enemyRoster, goalX, stageType) {
        const platforms = [];
        const hearts = [];
        const qblocks = [];
        const enemies = [];
        let px = 220;
        let py = 400;
        let step = 0;

        while (px < goalX - 300) {
            const delta = ((idx * 3 + step * 5 + 11) % 3 === 0) ? -78 : (((step + idx) % 2 === 0) ? 62 : -52);
            py = Math.max(210, Math.min(420, py + delta));
            const widthTiles = ((step + idx) % 3 === 0) ? 3 : 2;
            platforms.push([px, py, widthTiles]);
            hearts.push([px + 32, py - 40]);
            if (step % 4 === 1) {
                qblocks.push([px + 18, py - 84]);
            }
            px += 225 + ((step + idx) % 3) * 20;
            step++;
        }
        // Ground Capsule Corp '?' blocks so Dragon Ball power-ups are always reachable
        qblocks.push([540, 440], [Math.round(goalX * 0.45), 440], [Math.round(goalX * 0.76), 440]);

        const numEnemies = Math.min(4 + Math.floor(idx / 3), 10);
        for (let e = 0; e < numEnemies; e++) {
            const ex = Math.round(420 + (e * (goalX - 660) / numEnemies));
            const type = enemyRoster[(idx + e * 2) % enemyRoster.length];
            enemies.push({ type, x: ex, patrol: 120 + (e % 3) * 15 });
        }
        // Guarantee iconic bosses on milestone levels
        if (idx === 9) enemies.push({ type: 'db_frieza', x: goalX - 280, patrol: 130 });
        if (idx === 19) enemies.push({ type: 'db_beerus', x: goalX - 280, patrol: 130 });

        return {
            world: 10,
            dbStage: idx + 1,        // 1..20 within Dragon Ball world
            dbBiome: stageType,      // 'earth' (1..10) | 'namek' (11..20)
            name,
            platforms,
            enemies,
            hearts,
            qblocks,
            checkpoints: [Math.round(goalX * 0.34), Math.round(goalX * 0.68)],
            goalX
        };
    }

    const dbEnemies = [
        'db_saibaman', 'db_raditz', 'db_vegeta', 'db_frieza', 'db_ginyu',
        'db_android18', 'db_cell', 'db_buu', 'db_broly', 'db_beerus'
    ];

    const dbEarthNames = [
        'DBZ - Montañas Paozu',
        'DBZ - Isla Kame House',
        'DBZ - Camino de la Serpiente',
        'DBZ - Torneo Tenkaichi',
        'DBZ - Torre Karin',
        'DBZ - Desierto de Yamcha',
        'DBZ - Ataque Saibaman',
        'DBZ - Llegada de Raditz',
        'DBZ - Duelo con Vegeta',
        'DBZ - Estadio de Cell'
    ];

    const dbNamekNames = [
        'Namek - Llegada Esmeralda',
        'Namek - Aldea de Dende',
        'Namek - Islas Ajissa',
        'Namek - Fuerzas Ginyu',
        'Namek - Lago Turquesa',
        'Namek - Nave de Freezer',
        'Namek - Androide 18',
        'Namek - Despertar Majin Buu',
        'Namek - Furia de Broly',
        'Namek - Santuario de Bills'
    ];

    dbEarthNames.forEach((name, idx) => {
        const subset = idx < 4 ? dbEnemies.slice(0, 5) : dbEnemies.slice(0, 8);
        LEVEL_DATA.push(buildDBLevel(idx, name, subset, 3150 + idx * 55, 'earth'));
    });

    dbNamekNames.forEach((name, i) => {
        const idx = 10 + i;
        const subset = i < 4 ? dbEnemies.slice(2, 9) : dbEnemies;
        LEVEL_DATA.push(buildDBLevel(idx, name, subset, 3300 + i * 60, 'namek'));
    });
})();

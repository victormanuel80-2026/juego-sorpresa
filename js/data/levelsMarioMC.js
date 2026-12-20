// ==================== WORLDS 8 (MARIO, 20 LVLS) & 9 (MINECRAFT, 20 LVLS) + 5 EXTRA SNOW ENEMIES ====================
(function () {
    if (typeof WORLD_INFO !== 'undefined') {
        WORLD_INFO[8] = { name: 'Reino Mario', icon: '🍄', themeColor: '#E53935' };
        WORLD_INFO[9] = { name: 'Minecraft', icon: '🟩', themeColor: '#5D9C33' };
    }

    if (typeof LEVEL_DATA === 'undefined') return;

    // 1. Add the 5 NEW Snow enemies across Levels 11-15 (World 3)
    const snowBonus = [
        [{ type: 'snowman_evil', x: 1180, patrol: 120 }, { type: 'arctic_fox', x: 1920, patrol: 140 }],
        [{ type: 'walrus', x: 1080, patrol: 120 }, { type: 'snowman_evil', x: 2140, patrol: 120 }],
        [{ type: 'ice_golem', x: 1140, patrol: 120 }, { type: 'arctic_fox', x: 2220, patrol: 140 }],
        [{ type: 'yeti', x: 1320, patrol: 130 }, { type: 'walrus', x: 2260, patrol: 120 }, { type: 'ice_golem', x: 2820, patrol: 120 }],
        [{ type: 'snowman_evil', x: 1220, patrol: 120 }, { type: 'arctic_fox', x: 1820, patrol: 140 }, { type: 'ice_golem', x: 2380, patrol: 120 }, { type: 'yeti', x: 3000, patrol: 130 }]
    ];
    snowBonus.forEach((extras, i) => {
        if (LEVEL_DATA[10 + i] && LEVEL_DATA[10 + i].world === 3) {
            LEVEL_DATA[10 + i].enemies.push(...extras);
        }
    });

    // Helper to build handcrafted varied levels cleanly across 20 stages
    function buildWorldLevel(world, idx, name, enemyRoster, goalX, seedOffset) {
        const platforms = [];
        const hearts = [];
        const qblocks = [];
        const enemies = [];
        let px = 220;
        let py = 400;
        let step = 0;

        while (px < goalX - 300) {
            const delta = ((idx * 3 + step * 5 + seedOffset) % 3 === 0) ? -80 : (((step + idx) % 2 === 0) ? 65 : -50);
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
        // Ground Question Blocks for reliable power-up access
        qblocks.push([540, 440], [Math.round(goalX * 0.45), 440], [Math.round(goalX * 0.76), 440]);

        const numEnemies = Math.min(4 + Math.floor(idx / 3), 10);
        for (let e = 0; e < numEnemies; e++) {
            const ex = Math.round(420 + (e * (goalX - 660) / numEnemies));
            const type = enemyRoster[(idx + e * 2) % enemyRoster.length];
            enemies.push({ type, x: ex, patrol: 120 + (e % 3) * 15 });
        }
        // Guarantee signature enemy on milestone stages
        if (idx === 19) enemies.push({ type: enemyRoster[enemyRoster.length - 1], x: goalX - 280, patrol: 130 });

        return {
            world,
            name,
            platforms,
            enemies,
            hearts,
            qblocks,
            checkpoints: [Math.round(goalX * 0.34), Math.round(goalX * 0.68)],
            goalX
        };
    }

    // 2. WORLD 8: MARIO (20 Levels: 47-66)
    const marioEnemies = [
        'goomba', 'koopa', 'piranha', 'shyguy', 'hammerbro',
        'booboss', 'lakitu', 'bulletbill', 'magikoopa', 'bobomb',
        'chainchomp', 'thwomp', 'drybones', 'spiny', 'bowser'
    ];
    const marioNames = [
        'Mario - Pradera Champiñón', 'Mario - Colinas Verdes', 'Mario - Sendero Goomba', 'Mario - Tuberías Warp',
        'Mario - Caverna Subterránea', 'Mario - Valle Koopa', 'Mario - Jardín Piraña', 'Mario - Fortaleza Shy Guy',
        'Mario - Puente Martillo', 'Mario - Mansión Boo', 'Mario - Nubes de Lakitu', 'Mario - Cañón Bill Bala',
        'Mario - Torre Magikoopa', 'Mario - Mina Bob-omb', 'Mario - Patio Chomp Cadenas', 'Mario - Ruinas Thwomp',
        'Mario - Cripta Huesitos', 'Mario - Pico Pinchón', 'Mario - Puente de Lava', 'Mario - Castillo de Bowser'
    ];
    marioNames.forEach((name, idx) => {
        const subset = idx < 5 ? marioEnemies.slice(0, 6)
            : (idx < 12 ? marioEnemies.slice(0, 11) : marioEnemies);
        LEVEL_DATA.push(buildWorldLevel(8, idx, name, subset, 3050 + idx * 55, 7));
    });

    // 3. WORLD 9: MINECRAFT (20 Levels: 67-86)
    const mcEnemies = [
        'mc_zombie', 'mc_skeleton', 'mc_creeper', 'mc_spider', 'mc_enderman',
        'mc_slime', 'mc_ghast', 'mc_blaze', 'mc_witch', 'mc_pillager',
        'mc_phantom', 'mc_magma_cube', 'mc_guardian', 'mc_piglin', 'mc_wither'
    ];
    const mcNames = [
        'Minecraft - Llanura de Cubos', 'Minecraft - Bosque de Roble', 'Minecraft - Aldea Inicial', 'Minecraft - Cueva de Carbón',
        'Minecraft - Mina de Hierro', 'Minecraft - Pantano de Slimes', 'Minecraft - Barranco Profundo', 'Minecraft - Templo del Agua',
        'Minecraft - Torre Saqueador', 'Minecraft - Choza de la Bruja', 'Minecraft - Noche de Phantoms', 'Minecraft - Caverna de Diamante',
        'Minecraft - Portal al Nether', 'Minecraft - Fortaleza Blaze', 'Minecraft - Valle de Magma', 'Minecraft - Bastión Piglin',
        'Minecraft - Puente de Ghasts', 'Minecraft - Fortificación End', 'Minecraft - Arena del Wither', 'Minecraft - Dimensión Final'
    ];
    mcNames.forEach((name, idx) => {
        const subset = idx < 5 ? mcEnemies.slice(0, 6)
            : (idx < 12 ? mcEnemies.slice(0, 11) : mcEnemies);
        LEVEL_DATA.push(buildWorldLevel(9, idx, name, subset, 3100 + idx * 60, 13));
    });
})();

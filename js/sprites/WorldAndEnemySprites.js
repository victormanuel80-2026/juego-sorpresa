// ==================== WORLD 3 (SNOW), WORLD 4 (DESERT) & CHECKPOINT SPRITES ====================
const WorldAndEnemySprites = {
    generateAll(scene) {
        this.genCheckpoints(scene);
        this.genSnowWorld(scene);
        this.genSnowEnemies(scene);
        this.genDesertWorld(scene);
        this.genDesertCreatures(scene);
        this.genSimpsonWorld(scene);
        this.genSimpsonEnemies(scene);
    },

    r(ctx, x, y, w, h, col) {
        ctx.fillStyle = col;
        ctx.fillRect(x, y, w, h);
    },

    drawMap(ctx, palette, rows) {
        for (let y = 0; y < rows.length; y++) {
            for (let x = 0; x < rows[y].length; x++) {
                const ch = rows[y][x];
                if (ch !== '.' && palette[ch]) {
                    ctx.fillStyle = palette[ch];
                    ctx.fillRect(x, y, 1, 1);
                }
            }
        }
    },

    // ==================== CHECKPOINTS ====================
    genCheckpoints(scene) {
        // Inactive checkpoint (silver pole + lowered grey/pink banner)
        {
            const c = scene.textures.createCanvas('checkpoint_off', 14, 24);
            const ctx = c.getContext();
            this.r(ctx, 2, 2, 2, 22, '#9E9E9E');
            this.r(ctx, 2, 2, 1, 22, '#CFD8DC');
            this.r(ctx, 1, 0, 4, 2, '#B0BEC5');
            this.r(ctx, 0, 22, 6, 2, '#616161');
            // Folded muted pennant
            this.r(ctx, 4, 12, 5, 6, '#90A4AE');
            this.r(ctx, 5, 13, 3, 4, '#B0BEC5');
            this.r(ctx, 6, 14, 1, 2, '#FF80AB');
            c.refresh();
        }
        // Active checkpoint frame 0 (raised glowing heart flag)
        {
            const c = scene.textures.createCanvas('checkpoint_on_0', 14, 24);
            const ctx = c.getContext();
            this.r(ctx, 2, 2, 2, 22, '#FFD700');
            this.r(ctx, 2, 2, 1, 22, '#FFF59D');
            this.r(ctx, 1, 0, 4, 2, '#FFD700');
            this.r(ctx, 0, 22, 6, 2, '#FFA000');
            // Waving pink/gold flag
            this.r(ctx, 4, 2, 9, 7, '#FF1493');
            this.r(ctx, 5, 3, 7, 5, '#FF69B4');
            // Little heart inside flag
            this.r(ctx, 6, 4, 2, 2, '#FFFFFF');
            this.r(ctx, 9, 4, 2, 2, '#FFFFFF');
            this.r(ctx, 7, 5, 3, 2, '#FFFFFF');
            this.r(ctx, 8, 7, 1, 1, '#FFFFFF');
            c.refresh();
        }
        // Active checkpoint frame 1 (flag flutter)
        {
            const c = scene.textures.createCanvas('checkpoint_on_1', 14, 24);
            const ctx = c.getContext();
            this.r(ctx, 2, 2, 2, 22, '#FFD700');
            this.r(ctx, 2, 2, 1, 22, '#FFF59D');
            this.r(ctx, 1, 0, 4, 2, '#FFE082');
            this.r(ctx, 0, 22, 6, 2, '#FFA000');
            // Fluttering offset flag
            this.r(ctx, 4, 3, 4, 6, '#FF1493');
            this.r(ctx, 8, 2, 5, 6, '#FF1493');
            this.r(ctx, 5, 4, 3, 4, '#FF69B4');
            this.r(ctx, 8, 3, 4, 4, '#FF69B4');
            this.r(ctx, 6, 4, 2, 2, '#FFFFFF');
            this.r(ctx, 9, 3, 2, 2, '#FFFFFF');
            this.r(ctx, 7, 5, 3, 2, '#FFFFFF');
            c.refresh();
        }
    },

    // ==================== WORLD 3: SNOW TILES & PROPS ====================
    genSnowWorld(scene) {
        // Ground tile
        {
            const c = scene.textures.createCanvas('ground_snow', 16, 16);
            const ctx = c.getContext();
            // Deep permafrost base
            this.r(ctx, 0, 5, 16, 11, '#455A64');
            this.r(ctx, 0, 5, 16, 2, '#607D8B');
            // Rock / ice pebbles
            this.r(ctx, 2, 8, 2, 2, '#37474F');
            this.r(ctx, 9, 10, 3, 2, '#37474F');
            this.r(ctx, 5, 13, 2, 2, '#546E7A');
            this.r(ctx, 13, 7, 2, 2, '#78909C');
            // Fluffy snow top
            this.r(ctx, 0, 0, 16, 4, '#FFFFFF');
            this.r(ctx, 0, 4, 16, 1, '#B3E5FC');
            // Hanging snow/icicle dips
            this.r(ctx, 2, 5, 2, 2, '#E1F5FE');
            this.r(ctx, 7, 5, 3, 1, '#E1F5FE');
            this.r(ctx, 12, 5, 2, 2, '#B3E5FC');
            // Sparkle highlight
            this.r(ctx, 3, 1, 2, 1, '#E1F5FE');
            this.r(ctx, 10, 2, 2, 1, '#E1F5FE');
            c.refresh();
        }

        // Snow/Ice floating platform
        {
            const c = scene.textures.createCanvas('plat_snow', 16, 8);
            const ctx = c.getContext();
            this.r(ctx, 0, 0, 16, 3, '#FFFFFF');
            this.r(ctx, 0, 3, 16, 3, '#81D4FA');
            this.r(ctx, 0, 6, 16, 2, '#29B6F6');
            // Icicles hanging
            this.r(ctx, 2, 6, 2, 2, '#E1F5FE');
            this.r(ctx, 8, 7, 2, 1, '#E1F5FE');
            this.r(ctx, 13, 6, 2, 2, '#E1F5FE');
            this.r(ctx, 4, 1, 3, 1, '#E1F5FE');
            c.refresh();
        }

        // Snowy Pine Tree
        {
            const c = scene.textures.createCanvas('snow_tree', 16, 24);
            const ctx = c.getContext();
            // Trunk
            this.r(ctx, 6, 18, 4, 6, '#5D4037');
            // Pine tiers + snow caps
            this.r(ctx, 1, 14, 14, 4, '#1B5E20');
            this.r(ctx, 2, 14, 12, 2, '#FFFFFF');
            this.r(ctx, 2, 9, 12, 5, '#2E7D32');
            this.r(ctx, 3, 9, 10, 2, '#FFFFFF');
            this.r(ctx, 4, 4, 8, 5, '#388E3C');
            this.r(ctx, 5, 4, 6, 2, '#FFFFFF');
            this.r(ctx, 6, 1, 4, 3, '#FFFFFF');
            c.refresh();
        }

        // Cute Snowman prop
        {
            const c = scene.textures.createCanvas('snowman', 14, 20);
            const ctx = c.getContext();
            // Hat
            this.r(ctx, 4, 0, 6, 3, '#212121');
            this.r(ctx, 3, 3, 8, 1, '#D32F2F');
            // Head
            this.r(ctx, 4, 4, 6, 5, '#FFFFFF');
            this.r(ctx, 5, 5, 1, 1, '#111111');
            this.r(ctx, 8, 5, 1, 1, '#111111');
            this.r(ctx, 6, 6, 3, 1, '#FF6D00'); // carrot nose
            // Red scarf
            this.r(ctx, 4, 9, 6, 2, '#E53935');
            this.r(ctx, 8, 11, 2, 2, '#C62828');
            // Body
            this.r(ctx, 3, 11, 8, 4, '#FFFFFF');
            this.r(ctx, 2, 14, 10, 5, '#FFFFFF');
            this.r(ctx, 3, 18, 8, 2, '#B3E5FC');
            // Coal buttons
            this.r(ctx, 6, 13, 1, 1, '#212121');
            this.r(ctx, 6, 16, 1, 1, '#212121');
            c.refresh();
        }

        // Snowflake
        {
            const c = scene.textures.createCanvas('snowflake', 5, 5);
            const ctx = c.getContext();
            this.r(ctx, 2, 0, 1, 5, '#FFFFFF');
            this.r(ctx, 0, 2, 5, 1, '#FFFFFF');
            this.r(ctx, 1, 1, 1, 1, '#B3E5FC');
            this.r(ctx, 3, 1, 1, 1, '#B3E5FC');
            this.r(ctx, 1, 3, 1, 1, '#B3E5FC');
            this.r(ctx, 3, 3, 1, 1, '#B3E5FC');
            c.refresh();
        }
    },

    // ==================== WORLD 3 ENEMIES: PENGUIN & POLAR BEAR ====================
    genSnowEnemies(scene) {
        // Penguin palette
        const pengPal = {
            'B': '#1A237E', // dark navy back
            'b': '#283593', // highlight navy
            'W': '#FFFFFF', // snow white belly
            's': '#CFD8DC', // belly shadow
            'O': '#FF9100', // beak & feet
            'o': '#E65100', // beak shadow
            'K': '#111111', // eyes
            'C': '#4FC3F7'  // cute ice cheek / scarf accent
        };

        // Penguin idle / walk frame 0
        {
            const rows = [
                '.....BBBBBB.....',
                '....BBBBBBBB....',
                '...BBWWWWWWBB...',
                '...BWKWWWWKWB...',
                '...BWWOOOOOWB...',
                '....BBooooBB....',
                '....CCCCCCCC....',
                '...BBWWWWWWBB...',
                '..BBBWWWWWWBBB..',
                '..BBWWWWWWWWBB..',
                '.BBBWWWWWWWWBBB.',
                '.BB.BWWWWWWB.BB.',
                '....BWWWWWWB....',
                '....BWWssWWB....',
                '.....BBBBBB.....',
                '....OO....OO....',
                '...OOO....OOO...'
            ];
            const c = scene.textures.createCanvas('penguin', 16, 17);
            this.drawMap(c.getContext(), pengPal, rows);
            c.refresh();
        }

        // Penguin walk frame 1 (flapping wings + step)
        {
            const rows = [
                '.....BBBBBB.....',
                '....BBBBBBBB....',
                '...BBWWWWWWBB...',
                '...BWKWWWWKWB...',
                '...BWWOOOOOWB...',
                '....BBooooBB....',
                '....CCCCCCCC....',
                '.BBBBWWWWWWBBBB.',
                'BBB..WWWWWW..BBB',
                'BB..BWWWWWWB..BB',
                '....BWWWWWWB....',
                '....BWWWWWWB....',
                '....BWWWWWWB....',
                '....BWWssWWB....',
                '.....BBBBBB.....',
                '..OOO......OO...',
                '..OOO......OOO..'
            ];
            const c = scene.textures.createCanvas('penguin_walk', 16, 17);
            this.drawMap(c.getContext(), pengPal, rows);
            c.refresh();
        }

        // Penguin throw frame (holding snowball up)
        {
            const palThrow = { ...pengPal, 'S': '#E1F5FE', 'w': '#FFFFFF' };
            const rows = [
                '...........www..',
                '.....BBBBBBwSw..',
                '....BBBBBBBBww..',
                '...BBWWWWWWBB...',
                '...BWKWWWWKWB...',
                '...BWWOOOOOWB...',
                '....BBooooBB....',
                '....CCCCCCCC.BB.',
                '...BBWWWWWWBBB..',
                '..BBBWWWWWWBB...',
                '..BB.WWWWWWB....',
                '.....WWWWWWB....',
                '....BWWWWWWB....',
                '....BWWssWWB....',
                '.....BBBBBB.....',
                '....OO....OO....',
                '...OOO....OOO...'
            ];
            const c = scene.textures.createCanvas('penguin_throw', 16, 17);
            this.drawMap(c.getContext(), palThrow, rows);
            c.refresh();
        }

        // Snowball projectile
        {
            const c = scene.textures.createCanvas('snowball', 8, 8);
            const ctx = c.getContext();
            this.r(ctx, 2, 0, 4, 8, '#B3E5FC');
            this.r(ctx, 0, 2, 8, 4, '#B3E5FC');
            this.r(ctx, 1, 1, 6, 6, '#FFFFFF');
            this.r(ctx, 2, 2, 2, 2, '#E1F5FE');
            this.r(ctx, 5, 5, 2, 2, '#81D4FA');
            c.refresh();
        }

        // Polar Bear palette
        const bearPal = {
            'W': '#FFFFFF',
            'L': '#E1F5FE', // light ice shadow
            'S': '#B3E5FC', // deeper snow shadow
            'K': '#111111', // nose & eyes
            'R': '#FF1744', // fierce charge eyes
            'P': '#FFCDD2'  // inner ear
        };

        // Polar bear walk 0 (facing right)
        {
            const rows = [
                '.............WW..WW.....',
                '............WPWWWWPW....',
                '...........WWWWWWWWWW...',
                '..WWWWWWWWWWWWWWWKWWWK..',
                '.WWWWWWWWWWWWWWWWWWWWW..',
                'WWWWWWWWWWWWWWWWWWWKKK..',
                'WWWWWWWWLLWWWWWWWWLLLL..',
                'WWWWWWWLLLWWWWWWWWW.....',
                'WWWWWWLLLLWWWWWWLL......',
                '.WWWWWWWWWWWWWWWW.......',
                '.WWLLWWWWWWWWLLWW.......',
                '.WW..SS....SS..WW.......',
                '.WW..SS....SS..WW.......',
                '.LLL.SS....SS..LLL......',
                '.LLL...........LLL......'
            ];
            const c = scene.textures.createCanvas('polarbear', 24, 15);
            this.drawMap(c.getContext(), bearPal, rows);
            c.refresh();
        }

        // Polar bear walk 1
        {
            const rows = [
                '.............WW..WW.....',
                '............WPWWWWPW....',
                '...........WWWWWWWWWW...',
                '..WWWWWWWWWWWWWWWKWWWK..',
                '.WWWWWWWWWWWWWWWWWWWWW..',
                'WWWWWWWWWWWWWWWWWWWKKK..',
                'WWWWWWWWLLWWWWWWWWLLLL..',
                'WWWWWWWLLLWWWWWWWWW.....',
                'WWWWWWLLLLWWWWWWLL......',
                '.WWWWWWWWWWWWWWWW.......',
                '..WWLLWWWWWWLLWW........',
                '...WW.SS..SS..WW........',
                '...WW.SS..SS..WW........',
                '...LLLSS..SS..LLL.......',
                '...LLL........LLL.......'
            ];
            const c = scene.textures.createCanvas('polarbear_walk', 24, 15);
            this.drawMap(c.getContext(), bearPal, rows);
            c.refresh();
        }

        // Polar bear charge 0 (head lowered, red fierce eye, extended gallop!)
        {
            const rows = [
                '........................',
                '..............WW.WW.....',
                '.............WPWWWWPW...',
                '..WWWWWWWWWWWWWWWWWWWW..',
                '.WWWWWWWWWWWWWWWRWWWWK..',
                'WWWWWWWWWWWWWWWWWWWWKKK.',
                'WWWWWWWWLLWWWWWWWWWLLLL.',
                'WWWWWWWLLLWWWWWWWWWW....',
                '.WWWWWLLLLWWWWWWLL......',
                '..WWWWWWWWWWWWWWW.......',
                '.WW..WWWWWWWWWW..WW.....',
                'WW....SS....SS....WW....',
                'LLL...SS....SS....LLL...',
                '........................',
                '........................'
            ];
            const c = scene.textures.createCanvas('polarbear_charge_0', 24, 15);
            this.drawMap(c.getContext(), bearPal, rows);
            c.refresh();
        }

        // Polar bear charge 1 (legs tucked mid-stride)
        {
            const rows = [
                '..............WW.WW.....',
                '.............WPWWWWPW...',
                '..WWWWWWWWWWWWWWWWWWWW..',
                '.WWWWWWWWWWWWWWWRWWWWK..',
                'WWWWWWWWWWWWWWWWWWWWKKK.',
                'WWWWWWWWLLWWWWWWWWWLLLL.',
                'WWWWWWWLLLWWWWWWWWWW....',
                '.WWWWWLLLLWWWWWWLL......',
                '..WWWWWWWWWWWWWWW.......',
                '....WWLL....LLWW........',
                '.....WW......WW.........',
                '.....LLL....LLL.........',
                '........................',
                '........................',
                '........................'
            ];
            const c = scene.textures.createCanvas('polarbear_charge_1', 24, 15);
            this.drawMap(c.getContext(), bearPal, rows);
            c.refresh();
        }
    },

    // ==================== WORLD 4: DESERT TILES & PROPS ====================
    genDesertWorld(scene) {
        // Desert sand ground
        {
            const c = scene.textures.createCanvas('ground_desert', 16, 16);
            const ctx = c.getContext();
            this.r(ctx, 0, 0, 16, 4, '#FFD54F');
            this.r(ctx, 0, 2, 16, 2, '#FFB300');
            // Dune ripple highlights
            this.r(ctx, 1, 0, 5, 1, '#FFE082');
            this.r(ctx, 9, 1, 4, 1, '#FFE082');
            // Terracotta sandstone base
            this.r(ctx, 0, 4, 16, 12, '#C67D38');
            this.r(ctx, 0, 4, 16, 2, '#E09A48');
            this.r(ctx, 3, 8, 3, 2, '#A05C22');
            this.r(ctx, 10, 11, 3, 2, '#A05C22');
            this.r(ctx, 6, 13, 2, 2, '#B06B2B');
            c.refresh();
        }

        // Sandstone floating platform
        {
            const c = scene.textures.createCanvas('plat_desert', 16, 8);
            const ctx = c.getContext();
            this.r(ctx, 0, 0, 16, 2, '#FFD54F');
            this.r(ctx, 0, 2, 16, 6, '#C67D38');
            this.r(ctx, 1, 3, 6, 2, '#D98E45');
            this.r(ctx, 9, 3, 6, 2, '#D98E45');
            this.r(ctx, 4, 6, 7, 1, '#8D4E15');
            c.refresh();
        }

        // Saguaro cactus with flower
        {
            const c = scene.textures.createCanvas('cactus', 12, 22);
            const ctx = c.getContext();
            // Flower on top
            this.r(ctx, 5, 0, 2, 1, '#FF4081');
            this.r(ctx, 4, 1, 4, 1, '#FF80AB');
            // Main stem
            this.r(ctx, 4, 2, 4, 20, '#2E7D32');
            this.r(ctx, 5, 3, 1, 18, '#4CAF50');
            // Left arm
            this.r(ctx, 1, 7, 2, 6, '#2E7D32');
            this.r(ctx, 2, 11, 2, 2, '#2E7D32');
            this.r(ctx, 1, 8, 1, 3, '#4CAF50');
            // Right arm
            this.r(ctx, 9, 5, 2, 6, '#2E7D32');
            this.r(ctx, 8, 9, 2, 2, '#2E7D32');
            this.r(ctx, 9, 6, 1, 3, '#4CAF50');
            // Spines
            this.r(ctx, 3, 5, 1, 1, '#DCEDC8');
            this.r(ctx, 8, 14, 1, 1, '#DCEDC8');
            c.refresh();
        }

        // Tumbleweed
        {
            const c = scene.textures.createCanvas('tumbleweed', 12, 12);
            const ctx = c.getContext();
            this.r(ctx, 3, 1, 6, 10, '#8D6E63');
            this.r(ctx, 1, 3, 10, 6, '#A1887F');
            this.r(ctx, 2, 2, 8, 8, '#BCAAA4');
            this.r(ctx, 4, 4, 2, 2, '#5D4037');
            this.r(ctx, 7, 3, 2, 2, '#5D4037');
            this.r(ctx, 3, 7, 2, 2, '#6D4C41');
            this.r(ctx, 6, 6, 3, 2, '#8D6E63');
            c.refresh();
        }

        // Desert Palm Tree
        {
            const c = scene.textures.createCanvas('palm_tree', 20, 28);
            const ctx = c.getContext();
            this.r(ctx, 9, 10, 3, 18, '#8D6E63');
            this.r(ctx, 8, 15, 3, 13, '#6D4C41');
            this.r(ctx, 9, 12, 1, 2, '#A1887F');
            // Palm fronds
            this.r(ctx, 2, 6, 7, 3, '#388E3C');
            this.r(ctx, 0, 8, 4, 2, '#2E7D32');
            this.r(ctx, 11, 6, 7, 3, '#388E3C');
            this.r(ctx, 16, 8, 4, 2, '#2E7D32');
            this.r(ctx, 5, 3, 10, 3, '#4CAF50');
            this.r(ctx, 8, 1, 4, 3, '#66BB6A');
            // Coconuts
            this.r(ctx, 8, 9, 2, 2, '#5D4037');
            this.r(ctx, 11, 9, 2, 2, '#4E342E');
            c.refresh();
        }
    },

    // ==================== WORLD 4: CAMEL (MOUNT), SNAKE & SCORPION ====================
    genDesertCreatures(scene) {
        // ---- CAMEL (26x22) ----
        const camelPal = {
            'T': '#E6B86A', // tan coat
            't': '#C68B3A', // shadow tan
            'H': '#F5D598', // highlight
            'R': '#E53935', // red saddle blanket
            'C': '#00ACC1', // turquoise trim
            'G': '#FFD54F', // gold trim
            'K': '#1A1A1A', // eye/hoof
            'B': '#5D4037'  // bridle
        };
        // Camel frame 0 (standing/walk 1)
        {
            const rows = [
                '....................HHHHH.',
                '...................TTTTKTT',
                '...................TTBBBB.',
                '..................TTTT....',
                '.........HHHH.....TTT.....',
                '........TTTTTT...TTT......',
                '.......TTRRRRTTTTTT.......',
                '......TTRGCCRTTTTTT.......',
                '.....TTTRRGRRTTTTT........',
                '....TTTTCCCCCCCTT.........',
                '...tTTTTTTTTTTTTt.........',
                '...TTTTTTTTTTTTTt.........',
                '....tTTTTt..tTTt..........',
                '....TT..TT..TT.TT.........',
                '....TT..TT..TT.TT.........',
                '....tt..tt..tt.tt.........',
                '....KK..KK..KK.KK.........'
            ];
            const c = scene.textures.createCanvas('camel', 26, 17);
            this.drawMap(c.getContext(), camelPal, rows);
            c.refresh();
        }
        // Camel frame 1 (walk 2)
        {
            const rows = [
                '.....................HHHHH',
                '....................TTTTKT',
                '....................TTBBBB',
                '...................TTTT...',
                '.........HHHH......TTT....',
                '........TTTTTT....TTT.....',
                '.......TTRRRRTTTTTTT......',
                '......TTRGCCRTTTTTT.......',
                '.....TTTRRGRRTTTTT........',
                '....TTTTCCCCCCCTT.........',
                '...tTTTTTTTTTTTTt.........',
                '...TTTTTTTTTTTTTt.........',
                '....tTTTTt..tTTt..........',
                '...TT....TT.TT..TT........',
                '..TT.....TT..TT..TT.......',
                '..tt.....tt..tt..tt.......',
                '..KK.....KK..KK..KK.......'
            ];
            const c = scene.textures.createCanvas('camel_walk', 26, 17);
            this.drawMap(c.getContext(), camelPal, rows);
            c.refresh();
        }
        // Camel jump frame
        {
            const rows = [
                '....................HHHHH.',
                '...................TTTTKTT',
                '...................TTBBBB.',
                '..................TTTT....',
                '.........HHHH.....TTT.....',
                '........TTTTTT...TTT......',
                '.......TTRRRRTTTTTT.......',
                '......TTRGCCRTTTTTT.......',
                '.....TTTRRGRRTTTTT........',
                '....TTTTCCCCCCCTT.........',
                '...tTTTTTTTTTTTTt.........',
                '...TTTTTTTTTTTTTt.........',
                '..TTtTTTTt..tTTtTT........',
                '.TT....TT....TT..TT.......',
                '.KK....KK....KK..KK.......',
                '..........................',
                '..........................'
            ];
            const c = scene.textures.createCanvas('camel_jump', 26, 17);
            this.drawMap(c.getContext(), camelPal, rows);
            c.refresh();
        }

        // ---- DESERT COBRA / SNAKE (20x16) ----
        const snakePal = {
            'G': '#43A047', // green body
            'g': '#2E7D32', // dark green
            'L': '#8BC34A', // light scale
            'Y': '#FDD835', // gold pattern
            'W': '#FFFFFF', // fangs/eye
            'K': '#111111', // pupil
            'R': '#FF1744', // forked tongue
            'V': '#76FF03'  // venom glow
        };
        // Snake slither 0
        {
            const rows = [
                '....................',
                '....................',
                '....................',
                '.............GGGG...',
                '............GGLKYG..',
                '............GGGGGGGR',
                '............GGgGG...',
                '...........GGYG.....',
                '..GGG.....GGGGG.....',
                '.GGYGG...GGLGG......',
                'GGgGGGGGgGGGGG......',
                'gggggGGGGgggg.......',
                '....................'
            ];
            const c = scene.textures.createCanvas('snake', 20, 13);
            this.drawMap(c.getContext(), snakePal, rows);
            c.refresh();
        }
        // Snake slither 1
        {
            const rows = [
                '....................',
                '....................',
                '....................',
                '....................',
                '.............GGGG...',
                '............GGLKYG..',
                '............GGGGGGGR',
                '...........GGgGGG...',
                '...GGGG...GGYG......',
                '.GGGYGGG.GGLGG......',
                'GGggggGGGGGGGG......',
                'g.....ggggggg.......',
                '....................'
            ];
            const c = scene.textures.createCanvas('snake_walk', 20, 13);
            this.drawMap(c.getContext(), snakePal, rows);
            c.refresh();
        }
        // Snake Cobra Hood Flare (about to spit venom!)
        {
            const rows = [
                '...........GGGGGG...',
                '..........GGYGGYGG..',
                '.........GGGLKYGGGG.',
                '.........GGGVWWVGGR.',
                '.........GGGYGGYGG..',
                '..........GGGGGGGG..',
                '..........GGYGGYG...',
                '..........GGGGGG....',
                '....GGGGGGGGGGG.....',
                '..GGYGGGGGGYGG......',
                '.GGGGggggGGGG.......',
                '.gggg....gggg.......',
                '....................'
            ];
            const c = scene.textures.createCanvas('snake_hood', 20, 13);
            this.drawMap(c.getContext(), snakePal, rows);
            c.refresh();
        }
        // Snake Lunge Strike
        {
            const rows = [
                '....................',
                '....................',
                '....................',
                '..............GGGG..',
                '.............GGLKYGG',
                '.............GGWWWRR',
                '....GGGGGGGGGGGGGGG.',
                '..GGYGGGGYGGGGYGGG..',
                '.GGGGggggGGGGgggg...',
                '....................',
                '....................',
                '....................',
                '....................'
            ];
            const c = scene.textures.createCanvas('snake_lunge', 20, 13);
            this.drawMap(c.getContext(), snakePal, rows);
            c.refresh();
        }

        // Venom droplet & toxic puddle
        {
            const c = scene.textures.createCanvas('venom_drop', 8, 8);
            const ctx = c.getContext();
            this.r(ctx, 2, 0, 4, 2, '#B2FF59');
            this.r(ctx, 1, 2, 6, 4, '#76FF03');
            this.r(ctx, 2, 6, 4, 2, '#64DD17');
            this.r(ctx, 2, 2, 2, 2, '#FFFFFF');
            c.refresh();
        }
        {
            const c = scene.textures.createCanvas('venom_puddle', 18, 5);
            const ctx = c.getContext();
            this.r(ctx, 1, 2, 16, 3, '#64DD17');
            this.r(ctx, 2, 1, 14, 2, '#76FF03');
            this.r(ctx, 4, 0, 3, 2, '#CCFF90');
            this.r(ctx, 11, 0, 2, 1, '#CCFF90');
            c.refresh();
        }

        // ---- DESERT SCORPION (22x16) ----
        const scorpPal = {
            'D': '#4A0E0E', // dark chitin
            'R': '#B71C1C', // crimson carapace
            'O': '#FF6F00', // amber highlight
            'Y': '#FFD54F', // gold stinger glow
            'P': '#E040FB', // purple venom tip
            'K': '#111111'  // eyes
        };
        // Scorpion walk 0
        {
            const rows = [
                '......PY..............',
                '.....YYY..............',
                '....OO................',
                '...RR.................',
                '..RR..........RRR.....',
                '..DR.........RRRRR..OO',
                '..DDRRRRRRRRRRRRRR.ORR',
                '...RRRRRRRRRRRRRROOOR.',
                '...DRRRRRRRRRRRRRO....',
                '....DD.DD.DD.DD.......',
                '...DD..DD..DD..DD.....',
                '..KK...KK..KK...KK....'
            ];
            const c = scene.textures.createCanvas('scorpion', 22, 12);
            this.drawMap(c.getContext(), scorpPal, rows);
            c.refresh();
        }
        // Scorpion walk 1
        {
            const rows = [
                '.......PY.............',
                '......YYY.............',
                '.....OO...............',
                '....RR................',
                '...RR.........RRRR....',
                '..DR.........RRRRR.OOR',
                '..DDRRRRRRRRRRRRRR.OO.',
                '...RRRRRRRRRRRRRRROOR.',
                '...DRRRRRRRRRRRRRR....',
                '....DD.DD.DD.DD.......',
                '....DD..DD..DD..DD....',
                '....KK..KK..KK..KK....'
            ];
            const c = scene.textures.createCanvas('scorpion_walk', 22, 12);
            this.drawMap(c.getContext(), scorpPal, rows);
            c.refresh();
        }
        // Scorpion sting attack (tail whipped forward overhead!)
        {
            const rows = [
                '...........OOOOO......',
                '.........OORRRRRYYP...',
                '........OR......YYP...',
                '.......RR.............',
                '......RR......RRRR....',
                '.....DR......RRRRR.OOR',
                '....DDRRRRRRRRRRRR.OO.',
                '.....RRRRRRRRRRRRROOR.',
                '.....DRRRRRRRRRRRR....',
                '......DD.DD.DD.DD.....',
                '.....DD..DD..DD..DD...',
                '.....KK..KK..KK..KK...'
            ];
            const c = scene.textures.createCanvas('scorpion_sting', 22, 12);
            this.drawMap(c.getContext(), scorpPal, rows);
            c.refresh();
        }

        // Sand burrow mounds (2 frames for rumbling sand ambush!)
        const sandPal = { 'S': '#FFD54F', 'D': '#FFB300', 'B': '#C68B3A', 'P': '#E040FB' };
        {
            const rows = [
                '.......PP.........',
                '......SSSS........',
                '....SSDDDDSS......',
                '..SSDDDDDDDDSS....',
                'BBDDDDDDDDDDDDBB..'
            ];
            const c = scene.textures.createCanvas('sand_mound_0', 18, 5);
            this.drawMap(c.getContext(), sandPal, rows);
            c.refresh();
        }
        {
            const rows = [
                '.........PP.......',
                '.......SSSS.......',
                '.....SSDDDDSS.....',
                '.SSDDDDDDDDDDDDSS.',
                'BBDDDDDDDDDDDDDDBB'
            ];
            const c = scene.textures.createCanvas('sand_mound_1', 18, 5);
            this.drawMap(c.getContext(), sandPal, rows);
            c.refresh();
        }

        // Stinger bolt projectile
        {
            const c = scene.textures.createCanvas('stinger_bolt', 10, 6);
            const ctx = c.getContext();
            this.r(ctx, 0, 2, 5, 2, '#E040FB');
            this.r(ctx, 4, 1, 4, 4, '#FFD54F');
            this.r(ctx, 8, 2, 2, 2, '#FFFFFF');
            c.refresh();
        }
    },

    // ==================== WORLD 5: LOS SIMPSON / SPRINGFIELD ====================
    genSimpsonWorld(scene) {
        if (typeof SimpsonCartoonSprites !== 'undefined') return;
        // Springfield sidewalk + green lawn ground
        {
            const c = scene.textures.createCanvas('ground_simpson', 16, 16);
            const ctx = c.getContext();
            this.r(ctx, 0, 0, 16, 3, '#7CB342');
            this.r(ctx, 0, 0, 16, 1, '#9CCC65');
            this.r(ctx, 0, 3, 16, 2, '#CFD8DC'); // concrete sidewalk edge
            this.r(ctx, 7, 3, 1, 2, '#90A4AE');
            this.r(ctx, 0, 5, 16, 11, '#8D6E63');
            this.r(ctx, 2, 7, 3, 2, '#6D4C41');
            this.r(ctx, 10, 10, 4, 2, '#6D4C41');
            this.r(ctx, 5, 13, 2, 2, '#A1887F');
            c.refresh();
        }

        // Giant Pink Frosted Donut floating platform!
        {
            const c = scene.textures.createCanvas('plat_simpson', 16, 8);
            const ctx = c.getContext();
            // Golden baked dough bottom
            this.r(ctx, 0, 4, 16, 4, '#E6A14A');
            this.r(ctx, 1, 6, 14, 2, '#C68B3A');
            // Pink strawberry icing top
            this.r(ctx, 0, 0, 16, 4, '#FF69B4');
            this.r(ctx, 2, 4, 3, 1, '#FF69B4');
            this.r(ctx, 9, 4, 4, 1, '#FF69B4');
            this.r(ctx, 1, 0, 14, 1, '#FF85C1');
            // Colorful sprinkles
            this.r(ctx, 2, 1, 2, 1, '#FFFFFF');
            this.r(ctx, 6, 2, 2, 1, '#FFEE58');
            this.r(ctx, 10, 1, 2, 1, '#4FC3F7');
            this.r(ctx, 13, 2, 2, 1, '#76FF03');
            c.refresh();
        }

        // Nuclear waste barrel with green glowing plutonium
        {
            const c = scene.textures.createCanvas('nuclear_barrel', 12, 16);
            const ctx = c.getContext();
            this.r(ctx, 2, 0, 8, 2, '#76FF03'); // glowing slime top
            this.r(ctx, 4, 2, 2, 3, '#76FF03'); // drip
            this.r(ctx, 1, 2, 10, 14, '#FDD835');
            this.r(ctx, 1, 2, 10, 1, '#546E7A');
            this.r(ctx, 1, 7, 10, 2, '#212121');
            this.r(ctx, 1, 14, 10, 2, '#546E7A');
            // Radiation trefoil mark
            this.r(ctx, 5, 10, 2, 2, '#212121');
            this.r(ctx, 4, 11, 1, 1, '#212121');
            this.r(ctx, 7, 11, 1, 1, '#212121');
            c.refresh();
        }

        // Giant Lard Lad Donut prop
        {
            const c = scene.textures.createCanvas('lard_donut', 14, 14);
            const ctx = c.getContext();
            this.r(ctx, 3, 1, 8, 12, '#E6A14A');
            this.r(ctx, 1, 3, 12, 8, '#E6A14A');
            this.r(ctx, 3, 1, 8, 7, '#FF69B4');
            this.r(ctx, 1, 3, 12, 5, '#FF69B4');
            ctx.clearRect(5, 5, 4, 4);
            this.r(ctx, 4, 2, 2, 1, '#FFEE58');
            this.r(ctx, 8, 3, 2, 1, '#FFFFFF');
            this.r(ctx, 2, 5, 2, 1, '#4FC3F7');
            this.r(ctx, 10, 6, 2, 1, '#76FF03');
            c.refresh();
        }

        // Lard Lad Donut Boy Statue prop (14x24)
        {
            const c = scene.textures.createCanvas('lard_lad_statue', 14, 24);
            const ctx = c.getContext();
            // Pink Donut held high
            this.r(ctx, 2, 0, 10, 7, '#E6A14A');
            this.r(ctx, 3, 1, 8, 4, '#FF69B4');
            ctx.clearRect(5, 2, 4, 2);
            // White chef cap + rosy head
            this.r(ctx, 4, 7, 6, 2, '#FFFFFF');
            this.r(ctx, 4, 9, 6, 4, '#FFDAB9');
            this.r(ctx, 5, 10, 1, 1, '#111111');
            this.r(ctx, 8, 10, 1, 1, '#111111');
            // Blue overalls & red neckerchief
            this.r(ctx, 3, 13, 8, 2, '#E53935');
            this.r(ctx, 3, 15, 8, 6, '#1E88E5');
            this.r(ctx, 2, 13, 2, 4, '#FFDAB9');
            this.r(ctx, 10, 13, 2, 4, '#FFDAB9');
            this.r(ctx, 4, 21, 2, 3, '#212121');
            this.r(ctx, 8, 21, 2, 3, '#212121');
            c.refresh();
        }

        // Iconic Simpson Living Room Couch prop (20x12)
        {
            const c = scene.textures.createCanvas('simpson_couch', 20, 12);
            const ctx = c.getContext();
            this.r(ctx, 1, 1, 18, 6, '#E67E22'); // back cushions
            this.r(ctx, 2, 2, 16, 4, '#F39C12');
            this.r(ctx, 0, 4, 3, 7, '#D35400'); // left arm
            this.r(ctx, 17, 4, 3, 7, '#D35400'); // right arm
            this.r(ctx, 3, 6, 14, 4, '#E67E22'); // seat cushions
            this.r(ctx, 7, 6, 1, 4, '#BA4A00');
            this.r(ctx, 12, 6, 1, 4, '#BA4A00');
            this.r(ctx, 2, 10, 2, 2, '#5D4037');
            this.r(ctx, 16, 10, 2, 2, '#5D4037');
            c.refresh();
        }

        // Springfield Tire Fire (16x16)
        {
            const c = scene.textures.createCanvas('springfield_tire_fire', 16, 16);
            const ctx = c.getContext();
            // Flames rising from stack
            this.r(ctx, 6, 0, 4, 4, '#FFEB3B');
            this.r(ctx, 4, 2, 8, 4, '#FF7043');
            this.r(ctx, 5, 4, 6, 3, '#E53935');
            // Stacked black tires
            this.r(ctx, 2, 7, 12, 3, '#263238');
            this.r(ctx, 4, 8, 8, 1, '#455A64');
            this.r(ctx, 1, 10, 14, 3, '#1C2529');
            this.r(ctx, 3, 11, 10, 1, '#37474F');
            this.r(ctx, 1, 13, 14, 3, '#263238');
            this.r(ctx, 4, 14, 8, 1, '#455A64');
            c.refresh();
        }

        // Golden Jebediah Springfield Statue (14x24)
        {
            const c = scene.textures.createCanvas('jebediah_statue', 14, 24);
            const ctx = c.getContext();
            // Bronze/Gold explorer hat + head + body
            this.r(ctx, 3, 1, 8, 2, '#FFB300');
            this.r(ctx, 4, 0, 6, 2, '#FFD54F');
            this.r(ctx, 4, 3, 6, 4, '#FFA000');
            this.r(ctx, 5, 4, 1, 1, '#5D4037');
            this.r(ctx, 8, 4, 1, 1, '#5D4037');
            this.r(ctx, 3, 7, 8, 7, '#FFB300');
            this.r(ctx, 2, 8, 2, 4, '#FFA000');
            this.r(ctx, 10, 8, 2, 4, '#FFA000');
            // Stone pedestal
            this.r(ctx, 2, 14, 10, 10, '#78909C');
            this.r(ctx, 3, 15, 8, 8, '#90A4AE');
            this.r(ctx, 1, 22, 12, 2, '#546E7A');
            this.r(ctx, 4, 17, 6, 3, '#FFD54F');
            c.refresh();
        }

        // Springfield Monorail Train (36x14)
        {
            const c = scene.textures.createCanvas('monorail_car', 36, 14);
            const ctx = c.getContext();
            this.r(ctx, 2, 2, 32, 9, '#CFD8DC');
            this.r(ctx, 4, 1, 28, 2, '#FFFFFF');
            this.r(ctx, 0, 5, 36, 3, '#E53935');
            this.r(ctx, 0, 8, 36, 3, '#B0BEC5');
            this.r(ctx, 4, 3, 4, 3, '#4FC3F7');
            this.r(ctx, 11, 3, 4, 3, '#4FC3F7');
            this.r(ctx, 18, 3, 4, 3, '#4FC3F7');
            this.r(ctx, 25, 3, 4, 3, '#4FC3F7');
            this.r(ctx, 31, 3, 3, 4, '#FFEE58');
            this.r(ctx, 2, 11, 32, 3, '#455A64');
            c.refresh();
        }
    },

    genSimpsonEnemies(scene) {
        if (typeof SimpsonCartoonSprites !== 'undefined') return;
        // 1. SIDESHOW BOB (Bob Patino - 16x24)
        const bobPal = {
            'R': '#D32F2F', 'r': '#B71C1C', 'Y': '#FDD835', 'W': '#FFFFFF',
            'K': '#111111', 'G': '#2E7D32', 'B': '#1565C0'
        };
        {
            const rows = [
                'R..R..RR..R..R..',
                '.R.RR.RR.RR.R...',
                'RRRRRRRRRRRRRR..',
                '.rRRRRRRRRRRr...',
                '..RRRRRRRRRR....',
                '....YYYYYY......',
                '....YWKYWK......',
                '....YYYYYY......',
                '.....YKKY.......',
                '....GGGGGG......',
                '...GGGGGGGG.....',
                '..YYGGGGGGYY....',
                '....BBBBBB......',
                '....BB..BB......',
                '....BB..BB......',
                '...RRRRRRRR.....',
                '..RRRR..RRRR....'
            ];
            const c = scene.textures.createCanvas('sideshowbob', 16, 17);
            this.drawMap(c.getContext(), bobPal, rows);
            c.refresh();
        }
        {
            const rows = [
                '.R..R.RR.R..R...',
                'RR.RR.RR.RR.RR..',
                '.RRRRRRRRRRRR...',
                '..rRRRRRRRRr....',
                '..RRRRRRRRRR....',
                '....YYYYYY......',
                '....YWKYWK......',
                '....YYYYYY......',
                '.....YKKY.......',
                '....GGGGGG......',
                '...GGGGGGGG.....',
                '...YGGGGGGY.....',
                '....BBBBBB......',
                '...BB....BB.....',
                '..BB......BB....',
                '.RRRR....RRRR...',
                '.RRRR....RRRR...'
            ];
            const c = scene.textures.createCanvas('sideshowbob_walk', 16, 17);
            this.drawMap(c.getContext(), bobPal, rows);
            c.refresh();
        }
        {
            const rows = [
                'R..R..RR..R..R..',
                '.R.RR.RR.RR.R...',
                'RRRRRRRRRRRRRR..',
                '.rRRRRRRRRRRr...',
                '..RRRRRRRRRR....',
                '....YYYYYY......',
                '....YWKYWK......',
                '....YYKKYY......',
                '....GGGGGGGGYY..',
                '...GGGGGGGGG....',
                '...GGGGGG.......',
                '....BBBBBB......',
                '....BB..BB......',
                '....BB..BB......',
                '...RRRRRRRR.....',
                '..RRRR..RRRR....',
                '................'
            ];
            const c = scene.textures.createCanvas('sideshowbob_throw', 16, 17);
            this.drawMap(c.getContext(), bobPal, rows);
            c.refresh();
        }
        // Rake projectile
        {
            const c = scene.textures.createCanvas('rake_proj', 14, 8);
            const ctx = c.getContext();
            this.r(ctx, 0, 3, 10, 2, '#8D6E63');
            this.r(ctx, 10, 0, 2, 8, '#607D8B');
            this.r(ctx, 12, 0, 2, 1, '#CFD8DC');
            this.r(ctx, 12, 3, 2, 2, '#CFD8DC');
            this.r(ctx, 12, 7, 2, 1, '#CFD8DC');
            c.refresh();
        }

        // 2. MR BURNS (Sr. Burns Radiactivo - 16x18)
        const burnsPal = {
            'G': '#76FF03', 'Y': '#FDD835', 'W': '#FFFFFF', 'K': '#111111',
            'S': '#78909C', 'B': '#1565C0', 'T': '#00838F', 'P': '#FF80AB'
        };
        {
            const rows = [
                '....GGGGGG......',
                '..GGSSSSSSGG....',
                '.G..YYYYYY..G...',
                '....YWKYWK......',
                '....YYYYYYYY....',
                '.....YYKKY......',
                '...TTTTTTTT.....',
                '..TTTPPPTTT.....',
                '..TTTTTTTTYY....',
                '...TTTTTTTT.....',
                '....TTTTTT......',
                '....TT..TT......',
                '....TT..TT......',
                '....KK..KK......'
            ];
            const c = scene.textures.createCanvas('mrburns', 16, 14);
            this.drawMap(c.getContext(), burnsPal, rows);
            c.refresh();
        }
        {
            const rows = [
                '....GGGGGG......',
                '..GGSSSSSSGG....',
                '.G..YYYYYY..G...',
                '....YWKYWK......',
                '....YYYYYYYY....',
                '.....YYKKY......',
                '...TTTTTTTT.....',
                '..TTTPPPTTT.....',
                '...TTTTTTTYY....',
                '...TTTTTTTT.....',
                '....TTTTTT......',
                '...TT....TT.....',
                '...KK....KK.....',
                '................'
            ];
            const c = scene.textures.createCanvas('mrburns_walk', 16, 14);
            this.drawMap(c.getContext(), burnsPal, rows);
            c.refresh();
        }
        {
            const rows = [
                '..GGGGGGGGGG....',
                '.G..SSSSSS..G...',
                '....YYYYYY......',
                '....YWKYWK......',
                '....YYYYYYYY....',
                '.....YYKKY......',
                '...TTTTTTTT..GG.',
                '..TTTPPPTTTYYGG.',
                '..TTTTTTTTT.....',
                '....TTTTTT......',
                '....TT..TT......',
                '....KK..KK......',
                '................',
                '................'
            ];
            const c = scene.textures.createCanvas('mrburns_attack', 16, 14);
            this.drawMap(c.getContext(), burnsPal, rows);
            c.refresh();
        }
        // Nuclear orb projectile
        {
            const c = scene.textures.createCanvas('nuclear_orb', 10, 10);
            const ctx = c.getContext();
            this.r(ctx, 2, 0, 6, 10, '#64DD17');
            this.r(ctx, 0, 2, 10, 6, '#64DD17');
            this.r(ctx, 2, 2, 6, 6, '#B2FF59');
            this.r(ctx, 4, 4, 2, 2, '#FFFFFF');
            c.refresh();
        }

        // 3. KRUSTY (16x18)
        const krustyPal = {
            'C': '#00ACC1', 'W': '#FFFFFF', 'Y': '#FDD835', 'R': '#E53935',
            'K': '#111111', 'P': '#8E24AA', 'G': '#43A047'
        };
        {
            const rows = [
                '.CCC..YY..CCC...',
                'CCCCCYYYYCCCCC..',
                '.CC.WWWWWW.CC...',
                '....WKWWKW......',
                '....WWRRWW......',
                '....YYYYYY......',
                '...GGGGGGGG.....',
                '..PPPPPPPPPP....',
                '..WWPPPPPPWW....',
                '...PPPPPPPP.....',
                '....PP..PP......',
                '....PP..PP......',
                '...RRR..RRR.....'
            ];
            const c = scene.textures.createCanvas('krusty', 16, 13);
            this.drawMap(c.getContext(), krustyPal, rows);
            c.refresh();
        }
        {
            const rows = [
                'CCCCC.YY.CCCCC..',
                '.CCC.YYYY.CCC...',
                '....WWWWWW......',
                '....WKWWKW......',
                '....WWRRWW......',
                '....YYYYYY......',
                '...GGGGGGGG.....',
                '..WWPPPPPPWW....',
                '...PPPPPPPP.....',
                '....PP..PP......',
                '...PP....PP.....',
                '..RRR....RRR....',
                '................'
            ];
            const c = scene.textures.createCanvas('krusty_walk', 16, 13);
            this.drawMap(c.getContext(), krustyPal, rows);
            c.refresh();
        }
        {
            const rows = [
                '.CCC..YY..CCC...',
                'CCCCCYYYYCCCCC..',
                '.CC.WWWWWW.CC...',
                '....WKWWKW......',
                '....WWRRWW......',
                '....YYKKYY......',
                '...GGGGGGGG..WW.',
                '..PPPPPPPPPPWWW.',
                '...PPPPPPPP.....',
                '....PP..PP......',
                '....PP..PP......',
                '...RRR..RRR.....',
                '................'
            ];
            const c = scene.textures.createCanvas('krusty_throw', 16, 13);
            this.drawMap(c.getContext(), krustyPal, rows);
            c.refresh();
        }
        // Krusty cream pie
        {
            const c = scene.textures.createCanvas('krusty_pie', 10, 8);
            const ctx = c.getContext();
            this.r(ctx, 2, 0, 6, 4, '#FFFFFF');
            this.r(ctx, 4, 0, 2, 1, '#E53935'); // cherry on top
            this.r(ctx, 0, 4, 10, 3, '#CFD8DC'); // pie tin
            this.r(ctx, 1, 7, 8, 1, '#90A4AE');
            c.refresh();
        }

        // 4. NELSON MUNTZ (16x16)
        const nelsonPal = {
            'B': '#6D4C41', 'Y': '#FDD835', 'W': '#FFFFFF', 'K': '#111111',
            'P': '#FF80AB', 'V': '#42A5F5', 'N': '#1E88E5'
        };
        {
            const rows = [
                '....BBBBBB......',
                '...BBBBBBBB.....',
                '....YYYYYY......',
                '....YWKYWK......',
                '....YYYYYY......',
                '...VVPPPPVV.....',
                '..VVVPPPPVVV....',
                '..YYVPPPPVVY....',
                '....NNNNNN......',
                '....NN..NN......',
                '....YY..YY......',
                '....KK..KK......'
            ];
            const c = scene.textures.createCanvas('nelson', 16, 12);
            this.drawMap(c.getContext(), nelsonPal, rows);
            c.refresh();
        }
        {
            const rows = [
                '....BBBBBB......',
                '...BBBBBBBB.....',
                '....YYYYYY......',
                '....YWKYWK......',
                '....YYYYYY......',
                '...VVPPPPVV.....',
                '..VVVPPPPVVV....',
                '...YVPPPPVY.....',
                '....NNNNNN......',
                '...NN....NN.....',
                '..YY......YY....',
                '..KK......KK....'
            ];
            const c = scene.textures.createCanvas('nelson_walk', 16, 12);
            this.drawMap(c.getContext(), nelsonPal, rows);
            c.refresh();
        }
        {
            const rows = [
                '....BBBBBB......',
                '...BBBBBBBB.....',
                '....YYYYYY......',
                '....YWKYWK......',
                '....YYKKYY......',
                '...VVPPPPVV.BB..',
                '..VVVPPPPVVYBY..',
                '....NNNNNN......',
                '....NN..NN......',
                '....YY..YY......',
                '....KK..KK......',
                '................'
            ];
            const c = scene.textures.createCanvas('nelson_shoot', 16, 12);
            this.drawMap(c.getContext(), nelsonPal, rows);
            c.refresh();
        }
        {
            const c = scene.textures.createCanvas('slingshot_pellet', 6, 6);
            const ctx = c.getContext();
            this.r(ctx, 1, 0, 4, 6, '#9E9E9E');
            this.r(ctx, 0, 1, 6, 4, '#757575');
            this.r(ctx, 1, 1, 2, 2, '#E0E0E0');
            c.refresh();
        }

        // 5. KANG THE ALIEN (18x18)
        const kangPal = {
            'C': '#80DEEA', 'c': '#E0F7FA', 'G': '#43A047', 'L': '#76FF03',
            'Y': '#FFEE58', 'R': '#E53935', 'W': '#FFFFFF', 'K': '#111111', 'P': '#8E24AA'
        };
        {
            const rows = [
                '.....CCCCCC.......',
                '...CCcGGGGcCC.....',
                '..CCGGGGGGGGCC....',
                '..CGGGYYYYGGGC....',
                '..CGGGYKRYGGGC....',
                '..CGGGGGGGGGGC....',
                '...GGGGWWGGGG.....',
                '....PPPPPPPP......',
                '...GGGGGGGGGG.....',
                '..GG.GG..GG.GG....',
                '.GG..GG..GG..GG...',
                '.LL..........LL...'
            ];
            const c = scene.textures.createCanvas('kang', 18, 12);
            this.drawMap(c.getContext(), kangPal, rows);
            c.refresh();
        }
        {
            const rows = [
                '.....CCCCCC.......',
                '...CCcGGGGcCC.....',
                '..CCGGGGGGGGCC....',
                '..CGGGYYYYGGGC....',
                '..CGGGYKRYGGGC....',
                '..CGGGGGGGGGGC....',
                '...GGGGWWGGGG.....',
                '....PPPPPPPP......',
                '...GGGGGGGGGG.....',
                '...GG.GG.GG.GG....',
                '..LL..GG.GG..LL...',
                '......LL.LL.......'
            ];
            const c = scene.textures.createCanvas('kang_walk', 18, 12);
            this.drawMap(c.getContext(), kangPal, rows);
            c.refresh();
        }
        {
            const rows = [
                '.....CCCCCC.......',
                '...CCcGGGGcCC.....',
                '..CCGGGGGGGGCC....',
                '..CGGGYYYYGGGC....',
                '..CGGGYRRYGGGC....',
                '..CGGGGGGGGGGC....',
                '...GGGGWWGGGG.....',
                '....PPPPPPPP......',
                '...GGGGGGGGGGGGLL.',
                '..GG.GG..GG.......',
                '.LL..GG..GG.......',
                '..................',
            ];
            const c = scene.textures.createCanvas('kang_attack', 18, 12);
            this.drawMap(c.getContext(), kangPal, rows);
            c.refresh();
        }
        {
            const c = scene.textures.createCanvas('alien_ray', 12, 6);
            const ctx = c.getContext();
            this.r(ctx, 0, 1, 12, 4, '#76FF03');
            this.r(ctx, 2, 2, 8, 2, '#FFFFFF');
            c.refresh();
        }

        // 6. CHIEF WIGGUM (Jefe Gorgory - 16x16)
        const wigPal = {
            'B': '#1E88E5', 'N': '#0D47A1', 'Y': '#FDD835', 'W': '#FFFFFF',
            'K': '#111111', 'G': '#FFD54F', 'S': '#90A4AE', 'P': '#FF80AB'
        };
        {
            const rows = [
                '....NNNNNN......',
                '...NNNGGNNN.....',
                '..BBBBBBBBBB....',
                '....YYYYYY......',
                '....YWKYWK......',
                '....YYPPYY......',
                '...YYYYYYYY.....',
                '..BBBBBBBBBB....',
                '..BBBGBBBBBB....',
                '..BB.BBBBBB.BB..',
                '.....BBBBBB.....',
                '.....NN..NN.....',
                '....KK....KK....'
            ];
            const c = scene.textures.createCanvas('wiggum', 16, 13);
            this.drawMap(c.getContext(), wigPal, rows);
            c.refresh();
        }
        {
            const rows = [
                '....NNNNNN......',
                '...NNNGGNNN.....',
                '..BBBBBBBBBB....',
                '....YYYYYY......',
                '....YWKYWK......',
                '....YYPPYY......',
                '...YYYYYYYY.....',
                '..BBBBBBBBBB....',
                '...BBGBBBBB.....',
                '.....BBBBBB.....',
                '....NN....NN....',
                '...KK......KK...',
                '................'
            ];
            const c = scene.textures.createCanvas('wiggum_walk', 16, 13);
            this.drawMap(c.getContext(), wigPal, rows);
            c.refresh();
        }
        {
            const rows = [
                '....NNNNNN......',
                '...NNNGGNNN.....',
                '..BBBBBBBBBB....',
                '....YYYYYY......',
                '....YWKYWK......',
                '....YYKKYY......',
                '...YYYYYYYY.....',
                '..BBBBBBBBBBBB..',
                '...BBGBBBBBBSS..',
                '.....BBBBBB.....',
                '.....NN..NN.....',
                '....KK....KK....',
                '................'
            ];
            const c = scene.textures.createCanvas('wiggum_attack', 16, 13);
            this.drawMap(c.getContext(), wigPal, rows);
            c.refresh();
        }
        {
            const c = scene.textures.createCanvas('siren_wave', 10, 10);
            const ctx = c.getContext();
            this.r(ctx, 2, 0, 6, 5, '#E53935');
            this.r(ctx, 2, 5, 6, 5, '#1E88E5');
            this.r(ctx, 0, 2, 10, 6, '#80DEEA');
            this.r(ctx, 3, 3, 4, 4, '#FFFFFF');
            c.refresh();
        }

        // 7. PROFESSOR FRINK (16x16)
        const frinkPal = {
            'B': '#6D4C41', 'Y': '#FDD835', 'W': '#FFFFFF', 'K': '#111111',
            'C': '#4FC3F7', 'G': '#76FF03', 'P': '#FF80AB', 'L': '#ECEFF1'
        };
        {
            const rows = [
                '.....BBBB.......',
                '...BBBBBBBB.....',
                '....YYYYYY......',
                '...CCKCCKCC.....',
                '....YYYYYY......',
                '....YYPPYY......',
                '....LLLLLL......',
                '...LLLLLLLL.....',
                '..YYLLLLLLYY....',
                '....LLLLLL......',
                '....BB..BB......',
                '....BB..BB......',
                '....KK..KK......'
            ];
            const c = scene.textures.createCanvas('frink', 16, 13);
            this.drawMap(c.getContext(), frinkPal, rows);
            c.refresh();
        }
        {
            const rows = [
                '.....BBBB.......',
                '...BBBBBBBB.....',
                '....YYYYYY......',
                '...CCKCCKCC.....',
                '....YYYYYY......',
                '....YYPPYY......',
                '....LLLLLL......',
                '...LLLLLLLL.....',
                '...YLLLLLLY.....',
                '....LLLLLL......',
                '...BB....BB.....',
                '..KK......KK....',
                '................'
            ];
            const c = scene.textures.createCanvas('frink_walk', 16, 13);
            this.drawMap(c.getContext(), frinkPal, rows);
            c.refresh();
        }
        {
            const rows = [
                '.....BBBB.......',
                '...BBBBBBBB.....',
                '....YYYYYY......',
                '...CCKCCKCC.....',
                '....YYYYYY......',
                '....YYKKYY......',
                '....LLLLLL..GG..',
                '...LLLLLLLLGGG..',
                '....LLLLLL..GG..',
                '....LLLLLL......',
                '....BB..BB......',
                '....KK..KK......',
                '................'
            ];
            const c = scene.textures.createCanvas('frink_attack', 16, 13);
            this.drawMap(c.getContext(), frinkPal, rows);
            c.refresh();
        }
        {
            const c = scene.textures.createCanvas('frink_coil', 10, 10);
            const ctx = c.getContext();
            this.r(ctx, 2, 0, 6, 10, '#00E5FF');
            this.r(ctx, 0, 2, 10, 6, '#76FF03');
            this.r(ctx, 3, 3, 4, 4, '#FFFFFF');
            c.refresh();
        }

        // 8. GROUNDSKEEPER WILLIE (Conserje Willy con Cortadora Roja - 18x15)
        const williePal = {
            'O': '#FF7043', 'o': '#D84315', 'Y': '#FDD835', 'W': '#FFFFFF', 'K': '#111111',
            'G': '#2E7D32', 'R': '#E53935', 'S': '#90A4AE'
        };
        {
            const rows = [
                '.....OOOOOO.......',
                '....OOOOOOOO......',
                '....YYWKYWKY......',
                '....YYOOOOYY......',
                '.....OOOOOO.......',
                '....GGGGGGGG......',
                '...GGG.GGGGGG.....',
                '......GGGGGG......',
                '...RRRRRRRRRR.SS..',
                '..RRRRRRRRRRRRSS..',
                '..KKK....KKK..KK..',
                '..K.K....K.K......'
            ];
            const c = scene.textures.createCanvas('willie', 18, 12);
            this.drawMap(c.getContext(), williePal, rows);
            c.refresh();
        }
        {
            const rows = [
                '....OOOOOOO.......',
                '...OOOOOOOOO......',
                '....YYWKYWKY......',
                '....YYOOOOYY......',
                '.....OOOOOO.......',
                '....GGGGGGGG......',
                '...GGG.GGGGGG.....',
                '......GGGGGG......',
                '..RRRRRRRRRRRRSS..',
                '...RRRRRRRRRRRSS..',
                '..KKK....KKK..KK..',
                '...KK.....KK......'
            ];
            const c = scene.textures.createCanvas('willie_walk', 18, 12);
            this.drawMap(c.getContext(), williePal, rows);
            c.refresh();
        }
        {
            const rows = [
                '....OOOOOOOO......',
                '...OOOOOOOOOO.....',
                '....YYKYYKYY......',
                '....YYOOOOYY......',
                '....GGGGGGGGGG....',
                '...RRRRRRRRRRRRSS.',
                '..RRRRRRRRRRRRRRSS',
                '..KKK......KKK..KK',
                '..K.K......K.K....',
                '..................',
                '..................',
                '..................'
            ];
            const c = scene.textures.createCanvas('willie_attack', 18, 12);
            this.drawMap(c.getContext(), williePal, rows);
            c.refresh();
        }
    }
};

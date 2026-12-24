// ==================== WORLD 6 (POKEMON) & WORLD 7 (JOJO'S BIZARRE ADVENTURE) SPRITES ====================
const World6And7Sprites = {
    generateAll(scene) {
        this.genPokemonWorld(scene);
        this.genPokemonEnemies(scene);
        if (typeof JoJoAnimeSprites === 'undefined') {
            this.genJoJoWorld(scene);
            this.genJoJoEnemies(scene);
        }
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

    makeTripleEnemy(scene, baseName, w, h, pal, f0, f1, f2) {
        const names = [baseName, `${baseName}_walk`, `${baseName}_attack`];
        [f0, f1, f2].forEach((rows, i) => {
            const c = scene.textures.createCanvas(names[i], w, h);
            this.drawMap(c.getContext(), pal, rows);
            c.refresh();
        });
    },

    // ==================== WORLD 6: POKEMON WORLD & PROPS ====================
    genPokemonWorld(scene) {
        // Kanto emerald grass & route dirt (polished with wildflowers)
        {
            const c = scene.textures.createCanvas('ground_pokemon', 16, 16);
            const ctx = c.getContext();
            this.r(ctx, 0, 0, 16, 4, '#2E7D32');
            this.r(ctx, 0, 0, 16, 3, '#43A047');
            this.r(ctx, 0, 0, 16, 1, '#66BB6A');
            this.r(ctx, 2, 1, 1, 1, '#FFEE58'); // wildflower
            this.r(ctx, 11, 1, 1, 1, '#FF80AB');
            this.r(ctx, 0, 4, 16, 12, '#8D6E63');
            this.r(ctx, 0, 4, 16, 2, '#D7CCC8');
            this.r(ctx, 3, 8, 3, 2, '#6D4C41');
            this.r(ctx, 11, 11, 3, 2, '#6D4C41');
            c.refresh();
        }
        // Pokeball floating platform (polished metallic shine)
        {
            const c = scene.textures.createCanvas('plat_pokemon', 16, 8);
            const ctx = c.getContext();
            this.r(ctx, 0, 0, 16, 3, '#E53935');
            this.r(ctx, 1, 0, 14, 1, '#FF8A80');
            this.r(ctx, 0, 3, 16, 2, '#212121');
            this.r(ctx, 0, 5, 16, 3, '#ECEFF1');
            this.r(ctx, 0, 7, 16, 1, '#B0BEC5');
            this.r(ctx, 6, 2, 4, 4, '#212121');
            this.r(ctx, 7, 3, 2, 2, '#4FC3F7');
            c.refresh();
        }
        // Apricorn / Berry Tree prop (16x24)
        {
            const c = scene.textures.createCanvas('apricorn_tree', 16, 24);
            const ctx = c.getContext();
            this.r(ctx, 6, 15, 4, 9, '#6D4C41');
            this.r(ctx, 2, 5, 12, 11, '#2E7D32');
            this.r(ctx, 3, 3, 10, 10, '#43A047');
            this.r(ctx, 5, 1, 6, 4, '#66BB6A');
            // Oran & Pecha berries
            this.r(ctx, 4, 7, 2, 2, '#29B6F6');
            this.r(ctx, 10, 6, 2, 2, '#FF80AB');
            this.r(ctx, 7, 11, 2, 2, '#FFEE58');
            c.refresh();
        }
        // Pokemon Center Healing Stand prop (14x16)
        {
            const c = scene.textures.createCanvas('poke_heal_pad', 14, 16);
            const ctx = c.getContext();
            this.r(ctx, 2, 0, 10, 4, '#E53935');
            this.r(ctx, 3, 1, 8, 2, '#FFFFFF');
            this.r(ctx, 3, 4, 8, 9, '#CFD8DC');
            this.r(ctx, 5, 6, 4, 4, '#FF80AB');
            this.r(ctx, 6, 7, 2, 2, '#FFFFFF');
            this.r(ctx, 1, 13, 12, 3, '#90A4AE');
            c.refresh();
        }
        // Pokeball prop
        {
            const c = scene.textures.createCanvas('pokeball_prop', 10, 10);
            const ctx = c.getContext();
            this.r(ctx, 2, 0, 6, 4, '#E53935');
            this.r(ctx, 1, 2, 8, 2, '#E53935');
            this.r(ctx, 1, 4, 8, 2, '#212121');
            this.r(ctx, 1, 6, 8, 2, '#FFFFFF');
            this.r(ctx, 2, 8, 6, 2, '#FFFFFF');
            this.r(ctx, 4, 4, 2, 2, '#FFFFFF');
            c.refresh();
        }
        // Wild tall grass tuft
        {
            const c = scene.textures.createCanvas('tall_grass', 12, 12);
            const ctx = c.getContext();
            this.r(ctx, 1, 5, 2, 7, '#2E7D32');
            this.r(ctx, 4, 2, 2, 10, '#43A047');
            this.r(ctx, 7, 4, 2, 8, '#2E7D32');
            this.r(ctx, 10, 6, 2, 6, '#66BB6A');
            this.r(ctx, 3, 8, 7, 4, '#388E3C');
            c.refresh();
        }
    },

    // ==================== WORLD 6: 10 DIFFERENT POKEMON ENEMIES + ATTACKS ====================
    genPokemonEnemies(scene) {
        // 1. BULBASAUR (16x14)
        this.makeTripleEnemy(scene, 'bulbasaur', 16, 14, {
            'G': '#2E7D32', 'g': '#4CAF50', 'T': '#4DD0E1', 't': '#0097A7',
            'R': '#E53935', 'W': '#FFFFFF', 'K': '#111111'
        }, [
            '....GGGG........',
            '...GGGGGG.......',
            '..GGgGGGgG..TT..',
            '..GGGGGGGG.TTTT.',
            '..TTTTTTTTTTWRT.',
            '..TTtTTTTtTTTTT.',
            '...TTTTTTTTTTT..',
            '...TT..TT..TT...',
            '...tt..tt..tt...'
        ], [
            '....GGGG........',
            '...GGGGGG.......',
            '..GGgGGGgG...TT.',
            '..GGGGGGGG..TTTT',
            '..TTTTTTTTTTWRT.',
            '..TTtTTTTtTTTTT.',
            '...TTTTTTTTTTT..',
            '..TT...TT...TT..',
            '..tt...tt...tt..'
        ], [
            '....GGGGGG......',
            '...GGgGGGgG.....',
            '..GGGGGGGG..TT..',
            '..TTTTTTTT.TTTT.',
            '..TTtTTTTTTTWRT.',
            '...TTTTTTTTTTGG.',
            '...TTTTTTTTGGGG.',
            '...TT..TT..TT...',
            '...tt..tt..tt...'
        ]);
        {
            const c = scene.textures.createCanvas('razor_leaf', 10, 6);
            const ctx = c.getContext();
            this.r(ctx, 1, 2, 8, 2, '#43A047');
            this.r(ctx, 3, 1, 4, 4, '#76FF03');
            this.r(ctx, 8, 2, 2, 2, '#CCFF90');
            c.refresh();
        }

        // 2. SQUIRTLE (16x15)
        this.makeTripleEnemy(scene, 'squirtle', 16, 15, {
            'B': '#4FC3F7', 'b': '#0288D1', 'S': '#8D5524', 'Y': '#FFE082',
            'W': '#FFFFFF', 'K': '#111111', 'R': '#D84315'
        }, [
            '......BBBB......',
            '.....BBBBBB.....',
            '.....BBWBKB.....',
            '.....BBBBBB.....',
            '...SSBBBBBB.....',
            '..SSSYYYYYYBB...',
            '..SSSYYYYYY.....',
            '..SSSYYYYYY.....',
            '...SSBBBBBB.....',
            '....BB....BB....',
            '....bb....bb....'
        ], [
            '......BBBB......',
            '.....BBBBBB.....',
            '.....BBWBKB.....',
            '.....BBBBBB.....',
            '..SSSBBBBBB.....',
            '.SSSSYYYYYYBB...',
            '.SSSSYYYYYY.....',
            '..SSSYYYYYY.....',
            '...SSBBBBBB.....',
            '...BB......BB...',
            '...bb......bb...'
        ], [
            '................',
            '......BBBB......',
            '.....BBWBKBB....',
            '...SSSSSSSS.....',
            '..SSYYYYYYSS....',
            '..SSYYYYYYSS....',
            '...SSSSSSSS.....',
            '....bb..bb......',
            '................',
            '................',
            '................'
        ]);
        {
            const c = scene.textures.createCanvas('water_pulse', 8, 8);
            const ctx = c.getContext();
            this.r(ctx, 2, 0, 4, 8, '#039BE5');
            this.r(ctx, 0, 2, 8, 4, '#29B6F6');
            this.r(ctx, 2, 2, 3, 3, '#E1F5FE');
            c.refresh();
        }

        // 3. RATTATA (16x13)
        this.makeTripleEnemy(scene, 'rattata', 16, 13, {
            'P': '#9C27B0', 'p': '#7B1FA2', 'C': '#FFF8E1', 'R': '#FF1744', 'W': '#FFFFFF'
        }, [
            '..PP......PP....',
            '.PP.......PP....',
            '.P.......PPPP...',
            '.P......PPPRPP..',
            '..PP...PPPPWWP..',
            '...PPPPPPPPCC...',
            '...PPCCCCCCPP...',
            '....PP....PP....',
            '....CC....CC....'
        ], [
            '.PP.......PP....',
            'PP.......PP.....',
            '.P......PPPP....',
            '..PP...PPPRPP...',
            '...PPPPPPPWWPP..',
            '....PPCCCCCC....',
            '...CC......CC...',
            '..CC........CC..',
            '................'
        ], [
            '..........PP....',
            '..PPP....PPPP...',
            'PPPPPPPPPPPRPP..',
            '.PPPPPPPPPPWWP..',
            '..PPCCCCCCCC....',
            '..CC........CC..',
            '................',
            '................',
            '................'
        ]);

        // 4. KOFFING (16x15)
        this.makeTripleEnemy(scene, 'koffing', 16, 15, {
            'P': '#9575CD', 'p': '#7E57C2', 'W': '#FFFFFF', 'K': '#111111', 'C': '#FFE082', 'G': '#B39DDB'
        }, [
            '.....PPPP.......',
            '...PPPPPPPP.....',
            '..PPPWKPWKP.....',
            '.PPPPPPPPPPPP...',
            '.PPpPPWWWWPPP...',
            '..PPPPPPPPPPP...',
            '..PPPCCPPCCPP...',
            '...PPCCCCCCPP...',
            '....PPPPPPPP....',
            '.....PP..PP.....'
        ], [
            '....PP..PPPP....',
            '..PPPPPPPPPP....',
            '.PPPWKPWKP..P...',
            '.PPPPPPPPPPPP...',
            '.PPpPPWWWWPPP...',
            '..PPPPPPPPPP....',
            '..PPPCCPPCCPP...',
            '...PPCCCCCCPP...',
            '....PPPPPPPP....',
            '......PPPP......'
        ], [
            '..G..PPPP..G....',
            '.GGPPPPPPPPGG...',
            '..PPPWKPWKP.....',
            '.PPPPPPPPPPPP...',
            '..PPPWWWWWWPP...',
            '..PPPPPPPPPPP...',
            '..PPPCCPPCCPP...',
            '...PPCCCCCCPP...',
            '....PPPPPPPP....',
            '.....GGGGGG.....'
        ]);
        {
            const c = scene.textures.createCanvas('smog_cloud', 12, 10);
            const ctx = c.getContext();
            this.r(ctx, 2, 1, 8, 8, '#7E57C2');
            this.r(ctx, 0, 3, 12, 4, '#9575CD');
            this.r(ctx, 3, 3, 4, 3, '#D1C4E9');
            c.refresh();
        }

        // 5. GEODUDE (18x13)
        this.makeTripleEnemy(scene, 'geodude', 18, 13, {
            'R': '#8D6E63', 'r': '#5D4037', 'L': '#BCAAA4', 'W': '#FFFFFF', 'K': '#111111'
        }, [
            '......RRRRRR......',
            '.....RLLLLLLR.....',
            '....RRWKRRWKRR....',
            '..RRRRRRRRRRRRRR..',
            '.RR..RRRRRRRR..RR.',
            'RR...RrrrrrrR...RR',
            '......RRRRRR......',
            '..................',
            '..................'
        ], [
            '......RRRRRR......',
            '.RR..RLLLLLLR..RR.',
            'RR..RRWKRRWKRR..RR',
            'RRR.RRRRRRRRRR.RRR',
            '....RRRRRRRRRR....',
            '.....RrrrrrrR.....',
            '......RRRRRR......',
            '..................',
            '..................'
        ], [
            '..RR..RRRRRR..RR..',
            '.RRR.RLLLLLLR.RRR.',
            '.....RWKRRWKR.....',
            '....RRRRRRRRRR....',
            '....RRRRRRRRRR....',
            '.....RrrrrrrR.....',
            '......RRRRRR......',
            '..................',
            '..................'
        ]);
        {
            const c = scene.textures.createCanvas('rock_proj', 8, 8);
            const ctx = c.getContext();
            this.r(ctx, 1, 1, 6, 6, '#795548');
            this.r(ctx, 2, 0, 4, 8, '#8D6E63');
            this.r(ctx, 2, 2, 2, 2, '#BCAAA4');
            c.refresh();
        }

        // 6. VOLTORB (14x14)
        this.makeTripleEnemy(scene, 'voltorb', 14, 14, {
            'R': '#E53935', 'r': '#FF8A80', 'W': '#FFFFFF', 'w': '#CFD8DC', 'K': '#111111', 'Y': '#FFEE58'
        }, [
            '....RRRRRR....',
            '..RRRRRRRRRR..',
            '.RRRRRrrRRRRR.',
            '.RRWKRRRRWKRR.',
            '.RRRRRRRRRRRR.',
            'WWWWWWWWWWWWWW',
            'WWWWWWWWWWWWWW',
            '.WWWWWWWWWWWW.',
            '..WWWWwwWWWW..',
            '....WWWWWW....'
        ], [
            '....WWWWWW....',
            '..WWWWWWWWWW..',
            '.WWWWWWWWWWWW.',
            '.RRRRRRRRRRRR.',
            '.RRWKRRRRWKRR.',
            'RRRRRRRRRRRRRR',
            '.RRRRRRRRRRRR.',
            '..RRRRRRRRRR..',
            '....RRRRRR....',
            '..............'
        ], [
            '..Y.RRRRRR.Y..',
            '.YRRRRRRRRRRY.',
            'YRRRRRRRRRRRRY',
            '.RRWKRRRRWKRR.',
            '.RRRRRRRRRRRR.',
            'WWWWWWWWWWWWWW',
            '.WWWWWWWWWWWW.',
            '..WWWWWWWWWW..',
            '...YWWWWWWY...',
            '..............'
        ]);

        // 7. GASTLY (16x15)
        this.makeTripleEnemy(scene, 'gastly', 16, 15, {
            'P': '#6A1B9A', 'p': '#AB47BC', 'D': '#212121', 'W': '#FFFFFF', 'K': '#111111', 'R': '#FF80AB'
        }, [
            '..P...PPPP...P..',
            '.PP.PPPPPPPP.PP.',
            '..PPDDDDDDDDPP..',
            '..PDDWWDDWWDDP..',
            '.PPDDWKDDKWDDPP.',
            '.PPDDDDDDDDDDPP.',
            '..PDDDRRRRDRDP..',
            '...PPDDDDDDPP...',
            '....PPPPPPPP....',
            '..PP....PP..PP..'
        ], [
            '.P...PPPPPP...P.',
            '..PPPPPPPPPPPPP.',
            '..PPDDDDDDDDPP..',
            '..PDDWWDDWWDDP..',
            '.PPDDWKDDKWDDPP.',
            '.PPDDDDDDDDDDPP.',
            '..PDDDRRRRDRDP..',
            '...PPDDDDDDPP...',
            '..PP..PPPP..PP..',
            '......PP........'
        ], [
            '..p..PPPPPP..p..',
            '.ppPPPPPPPPPPpp.',
            '..PPDDDDDDDDPP..',
            '..PDDWWDDWWDDP..',
            '.PPDDWKDDKWDDPP.',
            '.PPDDDDWWDDDDPP.',
            '..PDDDRRRRDRDP..',
            '...PPDDDDDDPP...',
            '....PPPPPPPP....',
            '.....pp..pp.....'
        ]);
        {
            const c = scene.textures.createCanvas('shadow_ball', 8, 8);
            const ctx = c.getContext();
            this.r(ctx, 1, 1, 6, 6, '#4A148C');
            this.r(ctx, 2, 0, 4, 8, '#7B1FA2');
            this.r(ctx, 2, 2, 3, 3, '#EA80FC');
            c.refresh();
        }

        // 8. MACHOP (16x16)
        this.makeTripleEnemy(scene, 'machop', 16, 16, {
            'G': '#90A4AE', 'g': '#607D8B', 'Y': '#FFEE58', 'R': '#E53935', 'W': '#FFFFFF', 'K': '#111111'
        }, [
            '.....YYY........',
            '....GGGGG.......',
            '...GGGGGGG......',
            '...GGWRWG.......',
            '....GGGGGG......',
            '..GGGGGGGGGG....',
            '.GG.GGGGGG.GG...',
            '....GGGGGG......',
            '....gGGGGg......',
            '....GG..GG......',
            '....GG..GG......',
            '...gGG..GGg.....'
        ], [
            '.....YYY........',
            '....GGGGG.......',
            '...GGGGGGG......',
            '...GGWRWG.......',
            '....GGGGGG......',
            '..GGGGGGGGGGG...',
            '.GG..GGGGG..GG..',
            '.....GGGGG......',
            '....gGGGGg......',
            '...GG....GG.....',
            '..gGG....GGg....',
            '................'
        ], [
            '.....YYY........',
            '....GGGGG.......',
            '...GGGGGGG......',
            '...GGWRWG.......',
            '....GGGGGG......',
            '...GGGGGGGGGGGG.',
            '..GG.GGGGGG.....',
            '.....GGGGG......',
            '....gGGGGg......',
            '....GG..GG......',
            '...gGG..GGg.....',
            '................'
        ]);
        {
            const c = scene.textures.createCanvas('karate_wave', 8, 12);
            const ctx = c.getContext();
            this.r(ctx, 0, 2, 4, 8, '#FF9100');
            this.r(ctx, 3, 0, 3, 12, '#FFEE58');
            this.r(ctx, 6, 3, 2, 6, '#FFFFFF');
            c.refresh();
        }

        // 9. MAGMAR (16x17)
        this.makeTripleEnemy(scene, 'magmar', 16, 17, {
            'R': '#E53935', 'O': '#FF7043', 'Y': '#FFEE58', 'W': '#FFFFFF', 'K': '#111111'
        }, [
            '....YY..YY......',
            '....RRRRRR......',
            '...RRRRRRRR.....',
            '...RWRRRRWR.....',
            '...ROOOOOOR.....',
            '..YRRRRRRRRY....',
            '.YYROOOOOORY....',
            '..RROOOOOORR....',
            '...YYYYYYYY.....',
            '..RRYYYYYYRR....',
            '....RR..RR......',
            '....KK..KK......'
        ], [
            '....Y....Y......',
            '...YRRRRRRY.....',
            '...RRRRRRRR.....',
            '...RWRRRRWR.....',
            '...ROOOOOOR.....',
            '..RRRRRRRRRR....',
            '.YYROOOOOORR....',
            '....YYYYYYYY....',
            '...RRYYYYYYRR...',
            '...RR......RR...',
            '..KK........KK..',
            '................'
        ], [
            '....YY..YY......',
            '....RRRRRR......',
            '...RRRRRRRR.....',
            '...RWRRRRWR.....',
            '...ROOOOOOR.YY..',
            '..YRRRRRRRRYYO..',
            '...ROOOOOOR.....',
            '...YYYYYYYY.....',
            '..RRYYYYYYRR....',
            '....RR..RR......',
            '....KK..KK......',
            '................'
        ]);
        {
            const c = scene.textures.createCanvas('fire_proj', 8, 8);
            const ctx = c.getContext();
            this.r(ctx, 2, 0, 4, 8, '#FF5722');
            this.r(ctx, 0, 2, 8, 4, '#FF9800');
            this.r(ctx, 2, 2, 4, 4, '#FFEB3B');
            c.refresh();
        }

        // 10. MEWTWO (16x18)
        this.makeTripleEnemy(scene, 'mewtwo', 16, 18, {
            'W': '#EDE7F6', 'L': '#D1C4E9', 'P': '#9C27B0', 'p': '#CE93D8', 'K': '#111111', 'C': '#E040FB'
        }, [
            '...WW....WW.....',
            '...WWWWWWWW.....',
            '....WWPKPW......',
            '....WWWWWW......',
            '.....WWWW.......',
            '...WWWWWWWW.....',
            '..WW.PPPP.WW....',
            '.PP..PPPP.......',
            '.PP.WWWWWW......',
            '..PPWW..WW......',
            '....WW..WW......',
            '....WW..WW......'
        ], [
            '...WW....WW.....',
            '...WWWWWWWW.....',
            '....WWPKPW......',
            '....WWWWWW......',
            '.....WWWW.......',
            '..WWWWWWWWWW....',
            '.PP..PPPP..WW...',
            '.PP..PPPP.......',
            '..PPWWWWWW......',
            '...PWW..WW......',
            '...WW....WW.....',
            '...WW....WW.....'
        ], [
            '..CWW....WWC....',
            '.CCWWWWWWWWCC...',
            '....WWPKPW......',
            '....WWWWWW......',
            '.....WWWW.......',
            '..WWWWWWWWWWCC..',
            '.PP..PPPP..WWC..',
            '..PP.PPPP.......',
            '...PWWWWWW......',
            '....WW..WW......',
            '....WW..WW......',
            '................'
        ]);
        {
            const c = scene.textures.createCanvas('psychic_orb', 10, 10);
            const ctx = c.getContext();
            this.r(ctx, 2, 0, 6, 10, '#E040FB');
            this.r(ctx, 0, 2, 10, 6, '#AB47BC');
            this.r(ctx, 3, 3, 4, 4, '#E1BEE7');
            this.r(ctx, 4, 4, 2, 2, '#FFFFFF');
            c.refresh();
        }
    },

    // ==================== WORLD 7: JOJO'S BIZARRE ADVENTURE WORLD, STAND POWER & 5 ENEMIES ====================
    genJoJoWorld(scene) {
        // Royal purple & gold Cairo/Morioh stone ground (ornate marble pattern)
        {
            const c = scene.textures.createCanvas('ground_jojo', 16, 16);
            const ctx = c.getContext();
            this.r(ctx, 0, 0, 16, 2, '#FFD54F');
            this.r(ctx, 0, 0, 16, 1, '#FFF59D');
            this.r(ctx, 0, 2, 16, 2, '#AB47BC');
            this.r(ctx, 0, 4, 16, 12, '#311B92');
            this.r(ctx, 0, 4, 8, 6, '#5E35B1');
            this.r(ctx, 8, 10, 8, 6, '#5E35B1');
            this.r(ctx, 3, 6, 2, 2, '#FFD54F');
            this.r(ctx, 11, 12, 2, 2, '#FFD54F');
            c.refresh();
        }
        // Floating Golden Stand Arrow Platform
        {
            const c = scene.textures.createCanvas('plat_jojo', 16, 8);
            const ctx = c.getContext();
            this.r(ctx, 0, 0, 16, 3, '#FFD700');
            this.r(ctx, 1, 0, 14, 1, '#FFF59D');
            this.r(ctx, 0, 3, 16, 5, '#4A148C');
            this.r(ctx, 1, 4, 14, 2, '#7B1FA2');
            this.r(ctx, 6, 2, 4, 4, '#E040FB');
            this.r(ctx, 7, 3, 2, 2, '#FFFFFF');
            c.refresh();
        }
        // Ancient Colosseum / Pillar Men stone pillar prop (12x24)
        {
            const c = scene.textures.createCanvas('jojo_pillar', 12, 24);
            const ctx = c.getContext();
            this.r(ctx, 1, 0, 10, 3, '#FFD54F');
            this.r(ctx, 3, 3, 6, 18, '#7E57C2');
            this.r(ctx, 4, 4, 1, 16, '#B39DDB');
            this.r(ctx, 7, 4, 1, 16, '#5E35B1');
            this.r(ctx, 2, 10, 8, 2, '#FFD54F');
            this.r(ctx, 1, 21, 10, 3, '#FFD54F');
            c.refresh();
        }
        // Golden Stand Arrow Shrine Pedestal (14x20)
        {
            const c = scene.textures.createCanvas('stand_arrow_pedestal', 14, 20);
            const ctx = c.getContext();
            this.r(ctx, 6, 0, 2, 3, '#FFD700');
            this.r(ctx, 4, 2, 6, 3, '#FFA000');
            this.r(ctx, 5, 5, 4, 2, '#E040FB');
            this.r(ctx, 6, 7, 2, 4, '#8D6E63');
            this.r(ctx, 3, 11, 8, 9, '#4A148C');
            this.r(ctx, 2, 18, 10, 2, '#FFD54F');
            this.r(ctx, 5, 13, 4, 3, '#FFD54F');
            c.refresh();
        }
        // Menacing "ゴ" (JoJo aura kanji!)
        {
            const c = scene.textures.createCanvas('menacing_kanji', 10, 12);
            const ctx = c.getContext();
            this.r(ctx, 1, 1, 7, 2, '#E040FB');
            this.r(ctx, 6, 3, 2, 6, '#E040FB');
            this.r(ctx, 1, 8, 7, 2, '#AB47BC');
            this.r(ctx, 8, 0, 1, 2, '#FF80AB');
            this.r(ctx, 9, 1, 1, 2, '#FF80AB');
            c.refresh();
        }
        // Stand Arrow icon
        {
            const c = scene.textures.createCanvas('stand_arrow', 12, 12);
            const ctx = c.getContext();
            this.r(ctx, 5, 0, 2, 3, '#FFD700');
            this.r(ctx, 4, 2, 4, 3, '#FFA000');
            this.r(ctx, 3, 4, 6, 3, '#FFD700');
            this.r(ctx, 5, 7, 2, 5, '#8D6E63');
            this.r(ctx, 4, 5, 1, 1, '#E040FB');
            this.r(ctx, 7, 5, 1, 1, '#E040FB');
            c.refresh();
        }
        // Player's Guardian Stand ("Star Heart" Stand aura behind player!)
        this.makeTripleEnemy(scene, 'player_stand', 16, 20, {
            'P': '#AB47BC', 'L': '#EA80FC', 'G': '#FFD54F', 'K': '#111111', 'W': '#FFFFFF', 'B': '#3F51B5'
        }, [
            '.....KKK.KKK....',
            '....PPPPPPPP....',
            '....PPWKPWKP....',
            '....PPPPPPPP....',
            '..GGPPPPPPPPGG..',
            '.PPPPGGGGGGPPPP.',
            '.PP.PPPPPPPP.PP.',
            '....PPGGGGPP....',
            '....BBBBBBBB....',
            '....BB....BB....',
            '....GG....GG....'
        ], [
            '.....KKK.KKK....',
            '....PPPPPPPP....',
            '....PPWKPWKP....',
            '....PPPPPPPP....',
            '.GGGPPPPPPPPGGG.',
            'PPP..GGGGGG..PPP',
            '....PPPPPPPP....',
            '....PPGGGGPP....',
            '....BBBBBBBB....',
            '...BB......BB...',
            '...GG......GG...'
        ], [
            '.....KKK.KKK....',
            '....PPPPPPPP....',
            '....PPWKPWKP....',
            '....PPPPPPPP....',
            '..GGPPPPPPPPPPPP',
            '..PPGGGGGGGGLLLL',
            '....PPPPPPPP....',
            '....PPGGGGPP....',
            '....BBBBBBBB....',
            '....BB....BB....',
            '....GG....GG....'
        ]);
        // ORA Punch Fist projectile!
        {
            const c = scene.textures.createCanvas('ora_fist', 10, 8);
            const ctx = c.getContext();
            this.r(ctx, 0, 2, 4, 4, '#EA80FC');
            this.r(ctx, 3, 1, 5, 6, '#AB47BC');
            this.r(ctx, 7, 1, 3, 6, '#FFD54F');
            this.r(ctx, 8, 2, 2, 2, '#FFFFFF');
            c.refresh();
        }
    },

    genJoJoEnemies(scene) {
        // 1. DIO BRANDO (16x18)
        this.makeTripleEnemy(scene, 'dio', 16, 18, {
            'Y': '#FFEE58', 'K': '#111111', 'W': '#FFFFFF', 'S': '#FFDAB9',
            'G': '#7CB342', 'O': '#FFB300', 'B': '#4A148C'
        }, [
            '...YYYYYYYY.....',
            '..YYYYYYYYYY....',
            '....SSKWKWSS....',
            '....SSSSSSSS....',
            '.....SSGGSS.....',
            '..OOOOOOOOOOOO..',
            '.OOKKKKKKKKKKOO.',
            '..OOOGGGGGGOOO..',
            '....OOOOOOOO....',
            '....OO....OO....',
            '....OO....OO....',
            '...GG......GG...'
        ], [
            '...YYYYYYYY.....',
            '..YYYYYYYYYY....',
            '....SSKWKWSS....',
            '....SSSSSSSS....',
            '.....SSGGSS.....',
            '..OOOOOOOOOOOO..',
            '.OOKKKKKKKKKKOO.',
            '..OOOGGGGGGOOO..',
            '....OOOOOOOO....',
            '...OO......OO...',
            '..GG........GG..',
            '................'
        ], [
            '..YYYYYYYYYY....',
            '..YYYYYYYYYY....',
            '....SSKWKWSS....',
            '....SSSSSSSS....',
            '.....SSGGSS.....',
            '..OOOOOOOOOOOOOO',
            '.OOKKKKKKKKKKWWW',
            '..OOOGGGGGGOO...',
            '....OOOOOOOO....',
            '....OO....OO....',
            '...GG......GG...',
            '................'
        ]);
        {
            const c = scene.textures.createCanvas('dio_knife', 10, 4);
            const ctx = c.getContext();
            this.r(ctx, 0, 1, 3, 2, '#5D4037');
            this.r(ctx, 3, 1, 6, 2, '#CFD8DC');
            this.r(ctx, 8, 1, 2, 1, '#FFFFFF');
            c.refresh();
        }

        // 2. JOTARO KUJO (16x18)
        this.makeTripleEnemy(scene, 'jotaro', 16, 18, {
            'K': '#1A237E', 'D': '#111111', 'G': '#FFD54F', 'S': '#FFDAB9',
            'W': '#FFFFFF', 'P': '#AB47BC'
        }, [
            '....KKKKKKK.....',
            '...KKKGKKKKK....',
            '...DDDDDDDDDD...',
            '....SSKWKWSS....',
            '....SSSSSSSS....',
            '...KKKKKKKKKK...',
            '..KKKPPPPPPKKK..',
            '..KK.KKKKKK.KK..',
            '.....KKKKKK.....',
            '....DD....DD....',
            '....DD....DD....',
            '...KK......KK...'
        ], [
            '....KKKKKKK.....',
            '...KKKGKKKKK....',
            '...DDDDDDDDDD...',
            '....SSKWKWSS....',
            '....SSSSSSSS....',
            '...KKKKKKKKKK...',
            '..KKKPPPPPPKKK..',
            '..KK.KKKKKK.KK..',
            '.....KKKKKK.....',
            '...DD......DD...',
            '..KK........KK..',
            '................'
        ], [
            '....KKKKKKK.....',
            '...KKKGKKKKK....',
            '...DDDDDDDDDD...',
            '....SSKWKWSS....',
            '....SSSSSSSS....',
            '...KKKKKKKKKKKKK',
            '..KKKPPPPPPKKPPP',
            '.....KKKKKK.....',
            '.....KKKKKK.....',
            '....DD....DD....',
            '...KK......KK...',
            '................'
        ]);
        {
            const c = scene.textures.createCanvas('ora_wave', 12, 8);
            const ctx = c.getContext();
            this.r(ctx, 0, 2, 5, 4, '#AB47BC');
            this.r(ctx, 4, 1, 6, 6, '#EA80FC');
            this.r(ctx, 9, 2, 3, 4, '#FFFFFF');
            c.refresh();
        }

        // 3. YOSHIKAGE KIRA (16x18)
        this.makeTripleEnemy(scene, 'kira', 16, 18, {
            'Y': '#FFF176', 'S': '#FFDAB9', 'K': '#111111', 'W': '#FFFFFF',
            'P': '#9C27B0', 'G': '#43A047', 'R': '#F48FB1'
        }, [
            '....YYYYYYY.....',
            '...YYYYYYYYY....',
            '....SSKWKWSS....',
            '....SSSSSSSS....',
            '....PPPPPPPP....',
            '...PPPPGGPPPP...',
            '..PP.PPGGPP.PP..',
            '..PP.PPPPPP.PP..',
            '.....PP..PP.....',
            '.....PP..PP.....',
            '....KK....KK....'
        ], [
            '....YYYYYYY.....',
            '...YYYYYYYYY....',
            '....SSKWKWSS....',
            '....SSSSSSSS....',
            '....PPPPPPPP....',
            '...PPPPGGPPPP...',
            '..PP.PPGGPP.PP..',
            '.....PPPPPP.....',
            '....PP....PP....',
            '...KK......KK...',
            '................'
        ], [
            '....YYYYYYY.....',
            '...YYYYYYYYY....',
            '....SSKWKWSS....',
            '....SSSSSSSS....',
            '....PPPPPPPP.RR.',
            '...PPPPGGPPPRRRR',
            '..PP.PPGGPP..RR.',
            '.....PPPPPP.....',
            '.....PP..PP.....',
            '....KK....KK....',
            '................'
        ]);
        {
            const c = scene.textures.createCanvas('kira_bomb', 10, 10);
            const ctx = c.getContext();
            this.r(ctx, 2, 0, 6, 10, '#F48FB1');
            this.r(ctx, 0, 2, 10, 6, '#EC407A');
            this.r(ctx, 3, 3, 4, 4, '#FFFFFF');
            this.r(ctx, 4, 4, 2, 2, '#FFD700');
            c.refresh();
        }

        // 4. GIORNO GIOVANNA (16x18)
        this.makeTripleEnemy(scene, 'giorno', 16, 18, {
            'Y': '#FFEE58', 'S': '#FFDAB9', 'K': '#111111', 'W': '#FFFFFF',
            'P': '#EC407A', 'G': '#FFD54F', 'B': '#1E88E5'
        }, [
            '...YY..YY..YY...',
            '..YYYYYYYYYYYY..',
            '....SSKWKWSS....',
            '....SSSSSSSS....',
            '....PPPPPPPP....',
            '..PPPBSSSSBPPP..',
            '.PP..PPPPPP..PP.',
            '....PPPPPPPP....',
            '....PP....PP....',
            '....PP....PP....',
            '...GG......GG...'
        ], [
            '...YY..YY..YY...',
            '..YYYYYYYYYYYY..',
            '....SSKWKWSS....',
            '....SSSSSSSS....',
            '....PPPPPPPP....',
            '..PPPBSSSSBPPP..',
            '.PP..PPPPPP..PP.',
            '....PPPPPPPP....',
            '...PP......PP...',
            '..GG........GG..',
            '................'
        ], [
            '...YY..YY..YY...',
            '..YYYYYYYYYYYY..',
            '....SSKWKWSS....',
            '....SSSSSSSS....',
            '....PPPPPPPP.GG.',
            '..PPPBSSSSBPPGG.',
            '.PP..PPPPPP.....',
            '....PPPPPPPP....',
            '....PP....PP....',
            '...GG......GG...',
            '................'
        ]);
        {
            const c = scene.textures.createCanvas('gold_butterfly', 10, 8);
            const ctx = c.getContext();
            this.r(ctx, 1, 1, 3, 5, '#FFEE58');
            this.r(ctx, 6, 1, 3, 5, '#FFEE58');
            this.r(ctx, 4, 2, 2, 5, '#FFA000');
            this.r(ctx, 2, 2, 1, 2, '#FFFFFF');
            this.r(ctx, 7, 2, 1, 2, '#FFFFFF');
            c.refresh();
        }

        // 5. DIAVOLO (16x18)
        this.makeTripleEnemy(scene, 'diavolo', 16, 18, {
            'P': '#FF4081', 'K': '#111111', 'S': '#FFDAB9', 'W': '#FFFFFF',
            'R': '#B71C1C', 'G': '#76FF03', 'D': '#4A148C'
        }, [
            '....PPPPPPP.....',
            '...PPKPPPKPP....',
            '..PPSSKWKWSSP...',
            '..PPSSSSSSSSP...',
            '...DDDDDDDDDD...',
            '..DD.RRRRRR.DD..',
            '.PP..RRRRRR..PP.',
            '....RRRRRRRR....',
            '....RR....RR....',
            '....RR....RR....',
            '...KK......KK...'
        ], [
            '....PPPPPPP.....',
            '...PPKPPPKPP....',
            '..PPSSKWKWSSP...',
            '..PPSSSSSSSSP...',
            '...DDDDDDDDDD...',
            '..DD.RRRRRR.DD..',
            '.....RRRRRR.....',
            '....RR....RR....',
            '...RR......RR...',
            '..KK........KK..',
            '................'
        ], [
            '....PPPPPPP.....',
            '...PPKPPPKPP....',
            '..PPSSKWKWSSP...',
            '..PPSSSSSSSSP...',
            '...DDDDDDDDDD...',
            '..DD.RRRRRRRRRR.',
            '.....RRRRRR..GG.',
            '....RRRRRRRR....',
            '....RR....RR....',
            '...KK......KK...',
            '................'
        ]);
        {
            const c = scene.textures.createCanvas('crimson_slash', 10, 10);
            const ctx = c.getContext();
            this.r(ctx, 1, 1, 8, 2, '#FF1744');
            this.r(ctx, 3, 3, 6, 4, '#D50000');
            this.r(ctx, 5, 4, 4, 2, '#FFFFFF');
            this.r(ctx, 1, 7, 7, 2, '#FF1744');
            c.refresh();
        }

        // 6. JEAN PIERRE POLNAREFF (16x18)
        this.makeTripleEnemy(scene, 'polnareff', 16, 18, {
            'W': '#ECEFF1', 'L': '#CFD8DC', 'S': '#FFDAB9', 'K': '#111111', 'B': '#1565C0', 'R': '#E53935'
        }, [
            '.....WWWWWW.....',
            '.....WWWWWW.....',
            '.....WWWWWW.....',
            '....SSKWKWSS....',
            '....SSSSSSSS....',
            '....KKKKKKKK....',
            '...KK.SSSS.KK...',
            '..WW..KKKK..LL..',
            '......KKKK..WW..',
            '.....KK..KK.....',
            '.....KK..KK.....',
            '....BB....BB....'
        ], [
            '.....WWWWWW.....',
            '.....WWWWWW.....',
            '.....WWWWWW.....',
            '....SSKWKWSS....',
            '....SSSSSSSS....',
            '....KKKKKKKK....',
            '...KK.SSSS.KK...',
            '.....KKKKKK.....',
            '....KK....KK....',
            '...BB......BB...',
            '................',
            '................'
        ], [
            '.....WWWWWW.....',
            '.....WWWWWW.....',
            '.....WWWWWW.....',
            '....SSKWKWSS....',
            '....SSSSSSSS....',
            '....KKKKKKKKLLLL',
            '...KK.SSSS.KWWWW',
            '......KKKK......',
            '.....KK..KK.....',
            '....BB....BB....',
            '................',
            '................'
        ]);
        {
            const c = scene.textures.createCanvas('silver_rapier', 14, 4);
            const ctx = c.getContext();
            this.r(ctx, 0, 1, 4, 2, '#FFD54F');
            this.r(ctx, 4, 1, 8, 2, '#CFD8DC');
            this.r(ctx, 11, 1, 3, 1, '#FFFFFF');
            c.refresh();
        }

        // 7. BRUNO BUCCIARATI (16x18)
        this.makeTripleEnemy(scene, 'bucciarati', 16, 18, {
            'K': '#111111', 'S': '#FFDAB9', 'W': '#FFFFFF', 'G': '#FFD54F', 'B': '#1E88E5', 'L': '#B0BEC5'
        }, [
            '....KKKKKKKK....',
            '...KKKKKKGGGG...',
            '..KKSSKWKWSSKK..',
            '..KKSSSSSSSSKK..',
            '....WWWWWWWW....',
            '...WWWKKKKWWW...',
            '..WW..WWWW..WW..',
            '..WW.WWGGWW.WW..',
            '....WWWWWWWW....',
            '....WW....WW....',
            '....KK....KK....',
            '...BB......BB...'
        ], [
            '....KKKKKKKK....',
            '...KKKKKKGGGG...',
            '..KKSSKWKWSSKK..',
            '..KKSSSSSSSSKK..',
            '....WWWWWWWW....',
            '...WWWKKKKWWW...',
            '....WWGGGGWW....',
            '....WWWWWWWW....',
            '...WW......WW...',
            '..KK........KK..',
            '................',
            '................'
        ], [
            '....KKKKKKKK....',
            '...KKKKKKGGGG...',
            '..KKSSKWKWSSKK..',
            '..KKSSSSSSSSKK..',
            '....WWWWWWWW.BB.',
            '...WWWKKKKWWBBBB',
            '....WWWWWWWW.GG.',
            '....WW....WW....',
            '....KK....KK....',
            '................',
            '................',
            '................'
        ]);
        {
            const c = scene.textures.createCanvas('zipper_punch', 12, 8);
            const ctx = c.getContext();
            this.r(ctx, 0, 2, 6, 4, '#1E88E5');
            this.r(ctx, 5, 1, 5, 6, '#FFD54F');
            this.r(ctx, 9, 2, 3, 4, '#FFFFFF');
            c.refresh();
        }

        // 8. ENRICO PUCCI (16x18)
        this.makeTripleEnemy(scene, 'pucci', 16, 18, {
            'W': '#FFFFFF', 'D': '#5D4037', 'K': '#111111', 'P': '#6A1B9A', 'G': '#FFD54F', 'C': '#4FC3F7'
        }, [
            '....WWWWWWWW....',
            '...WWDDDDDDWW...',
            '....DDKWKWDD....',
            '....DDDDDDDD....',
            '...PPPPPPPPPP...',
            '..PPPGGGGGGPPP..',
            '..PP.PPPPPP.PP..',
            '....PPPPPPPP....',
            '....PP.GG.PP....',
            '....PP....PP....',
            '....KK....KK....',
            '................'
        ], [
            '....WWWWWWWW....',
            '...WWDDDDDDWW...',
            '....DDKWKWDD....',
            '....DDDDDDDD....',
            '...PPPPPPPPPP...',
            '..PPPGGGGGGPPP..',
            '....PPPPPPPP....',
            '...PP..GG..PP...',
            '..PP........PP..',
            '..KK........KK..',
            '................',
            '................'
        ], [
            '....WWWWWWWW....',
            '...WWDDDDDDWW...',
            '....DDKWKWDD....',
            '....DDDDDDDD....',
            '...PPPPPPPPPPCC.',
            '..PPPGGGGGGPPCCC',
            '....PPPPPPPP.CC.',
            '....PP....PP....',
            '....KK....KK....',
            '................',
            '................',
            '................'
        ]);
        {
            const c = scene.textures.createCanvas('stand_disc', 10, 10);
            const ctx = c.getContext();
            this.r(ctx, 2, 0, 6, 10, '#CFD8DC');
            this.r(ctx, 0, 2, 10, 6, '#B0BEC5');
            this.r(ctx, 3, 3, 4, 4, '#6A1B9A');
            this.r(ctx, 4, 4, 2, 2, '#FFFFFF');
            c.refresh();
        }
    }
};

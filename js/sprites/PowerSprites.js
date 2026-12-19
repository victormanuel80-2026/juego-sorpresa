// ==================== PLAYER TRANSFORMATIONS, MULTI-STANDS & POWER PROJECTILES ====================
const PowerSprites = {
    generateAll(scene) {
        this.genPenguinSuit(scene);
        this.genPolarBearSuit(scene);
        this.genSimpsonForm(scene);
        this.genPokemonForms(scene);
        this.genPlayableStands(scene);
        this.genPowerProjectiles(scene);
    },

    r(ctx, x, y, w, h, col) {
        ctx.fillStyle = col;
        ctx.fillRect(x, y, w, h);
    },

    drawFrames(scene, keys, w, h, pal, frames) {
        frames.forEach((rows, i) => {
            const c = scene.textures.createCanvas(keys[i], w, h);
            const ctx = c.getContext();
            for (let y = 0; y < rows.length; y++) {
                for (let x = 0; x < rows[y].length; x++) {
                    const ch = rows[y][x];
                    if (ch !== '.' && pal[ch]) {
                        ctx.fillStyle = pal[ch];
                        ctx.fillRect(x, y, 1, 1);
                    }
                }
            }
            c.refresh();
        });
    },

    // ==================== 1. PENGUIN SUIT (16x24) ====================
    genPenguinSuit(scene) {
        const pal = {
            'N': '#1A237E', 'n': '#283593', 'W': '#FFFFFF', 'S': '#FFDAB9',
            'K': '#111111', 'P': '#FF80AB', 'O': '#FF9100', 'C': '#4FC3F7'
        };
        this.drawFrames(scene, ['player_penguin', 'player_penguin_walk', 'player_penguin_slide'], 16, 24, pal, [
            [
                '....NNNNNNNN....',
                '...NNNNNNNNNN...',
                '..NNSSSSSSSSNN..',
                '..NNSKSSSSKSNN..',
                '..NNSPOOOOPSNN..',
                '...NNSSSSSSNN...',
                '...CCCCCCCCCC...',
                '..NNNWWWWWWNNN..',
                '.NNNNWWWWWWNNNN.',
                '.NN.NWWWWWW.NNN.',
                '....NWWWWWW.....',
                '....NWWWWWW.....',
                '....NWWWWWW.....',
                '.....NNNNNN.....',
                '....OO....OO....',
                '...OOO....OOO...'
            ],
            [
                '....NNNNNNNN....',
                '...NNNNNNNNNN...',
                '..NNSSSSSSSSNN..',
                '..NNSKSSSSKSNN..',
                '..NNSPOOOOPSNN..',
                '...NNSSSSSSNN...',
                '...CCCCCCCCCC...',
                '.NNNNWWWWWWNNNN.',
                'NNN..WWWWWW..NNN',
                'NN..NWWWWWW..NN.',
                '....NWWWWWW.....',
                '....NWWWWWW.....',
                '.....NNNNNN.....',
                '...OO......OO...',
                '..OOO......OOO..',
                '................'
            ],
            [
                '................',
                '................',
                '................',
                '.........NNNN...',
                '........NNSSSN..',
                '.......NNSKOOSN.',
                '..NNNNNNNNSSSN..',
                '.NNNNNNNNWWWW...',
                'OO..WWWWWWWWW...',
                '....CCCCCCCCCC..',
                '................',
                '................',
                '................',
                '................',
                '................',
                '................'
            ]
        ]);
    },

    // ==================== 2. POLAR BEAR SUIT (16x24) ====================
    genPolarBearSuit(scene) {
        const pal = {
            'W': '#FFFFFF', 'L': '#E1F5FE', 'B': '#81D4FA', 'S': '#FFDAB9',
            'K': '#111111', 'P': '#FF80AB', 'C': '#0288D1'
        };
        this.drawFrames(scene, ['player_polarbear', 'player_polarbear_walk', 'player_polarbear_charge'], 16, 24, pal, [
            [
                '..WW........WW..',
                '..WLWWWWWWWWLW..',
                '..WWWWWWWWWWWW..',
                '..WWSSSSSSSSWW..',
                '..WWSKSSSSKSWW..',
                '..WWSPSSSSPSWW..',
                '...WWSSSSSSWW...',
                '...CCCCCCCCCC...',
                '..WWWWLLLLWWWW..',
                '.WWWWLLLLLLWWWW.',
                '.WW.WWWWWWWW.WW.',
                '....WWWWWWWW....',
                '....WWWWWWWW....',
                '.....WW..WW.....',
                '....LL....LL....',
                '....KK....KK....'
            ],
            [
                '..WW........WW..',
                '..WLWWWWWWWWLW..',
                '..WWWWWWWWWWWW..',
                '..WWSSSSSSSSWW..',
                '..WWSKSSSSKSWW..',
                '..WWSPSSSSPSWW..',
                '...WWSSSSSSWW...',
                '...CCCCCCCCCC...',
                '.WWWWLLLLLLWWWW.',
                'WWW..LLLLLL..WWW',
                '....WWWWWWWW....',
                '....WWWWWWWW....',
                '...WW......WW...',
                '..LL........LL..',
                '..KK........KK..',
                '................'
            ],
            [
                '................',
                '.....WW..WW.....',
                '....WLWWWWLW....',
                '..WWWWSSSSSSWW..',
                '.WWWWWSKSSKSWWW.',
                'WWWWWWLLLLLLWWWW',
                'BBB..CCCCCCCC...',
                '.....WWWWWWWW...',
                '...WW........WW.',
                '..LL..........LL',
                '................',
                '................',
                '................',
                '................',
                '................',
                '................'
            ]
        ]);
    },

    // ==================== 3. SIMPSON FORM (16x24) ====================
    genSimpsonForm(scene) {
        const pal = {
            'B': '#5C3317', 'Y': '#FDD835', 'y': '#FBC02D', 'W': '#FFFFFF',
            'K': '#111111', 'P': '#FF69B4', 'p': '#FF1493', 'D': '#E6A14A', 'R': '#D90429'
        };
        this.drawFrames(scene, ['player_simpson', 'player_simpson_walk', 'player_simpson_jump'], 16, 24, pal, [
            [
                '...BBBBBBBBBB...',
                '..BBBBBBBBBBBB..',
                '..BBYYYYYYYYBB..',
                '..BBWWYWWYWWBB..',
                '..BBWKYWKYWWBB..',
                '...YYYYYYYYYY...',
                '....YYYYYYYY....',
                '....PPPPPPPP....',
                '...PPPPPPPPPP...',
                '..YYPPPPPPPPYY..',
                '..YYPPPPPPPPPD..',
                '...PPPPPPPPPP...',
                '....YY....YY....',
                '....YY....YY....',
                '...pp......pp...',
                '...pp......pp...'
            ],
            [
                '...BBBBBBBBBB...',
                '..BBBBBBBBBBBB..',
                '..BBYYYYYYYYBB..',
                '..BBWWYWWYWWBB..',
                '..BBWKYWKYWWBB..',
                '...YYYYYYYYYY...',
                '....YYYYYYYY....',
                '....PPPPPPPP....',
                '...PPPPPPPPPP...',
                '..YYPPPPPPPPYY..',
                '...PPPPPPPPPPD..',
                '....PPPPPPPP....',
                '...YY......YY...',
                '..YY........YY..',
                '..pp........pp..',
                '................'
            ],
            [
                '..BBBBBBBBBBBB..',
                '.BBBBBBBBBBBBBB.',
                '..BBYYYYYYYYBB..',
                '..BBWWYWWYWWBB..',
                '..BBWKYWKYWWBB..',
                '...YYYYYYYYYY...',
                '.YY.PPPPPPPP.YY.',
                '.YYPPPPPPPPPPYY.',
                '...PPPPPPPPPP...',
                '....PPPPPPPP....',
                '...YY......YY...',
                '..pp........pp..',
                '................',
                '................',
                '................',
                '................'
            ]
        ]);
    },

    // ==================== 4. PLAYABLE POKEMON TRANSFORMATIONS (16x16) ====================
    genPokemonForms(scene) {
        // Playable Pikachu Form
        this.drawFrames(scene, ['poke_pikachu', 'poke_pikachu_walk', 'poke_pikachu_jump'], 16, 16, {
            'Y': '#FFEE58', 'O': '#FBC02D', 'K': '#111111', 'R': '#FF1744', 'W': '#FFFFFF'
        }, [
            [
                '...KK......KK...',
                '...KY......YK...',
                '....YYYYYYYY....',
                '..Y.YYKYYKYY....',
                '..O.YRYYYYRY....',
                '..YY.YYYYYY.....',
                '...YYYYYYYYYY...',
                '....YYYYYYYY....',
                '....YY....YY....',
                '....YY....YY....'
            ],
            [
                '..KK........KK..',
                '..KY........YK..',
                '.Y..YYYYYYYY....',
                '.O..YYKYYKYY....',
                '..YYYYYYYYRY....',
                '...YYYYYYYYY....',
                '....YYYYYYYY....',
                '...YY......YY...',
                '..YY........YY..',
                '................'
            ],
            [
                '...KK......KK...',
                '..WKYW....WKYW..',
                '..WYYYYYYYYYYW..',
                '..YYKYYKYYKYY...',
                '..YRYYYYYYRY....',
                '...YYYYYYYY.....',
                '..YY......YY....',
                '.YY........YY...',
                '................',
                '................'
            ]
        ]);

        // Playable Charizard Form
        this.drawFrames(scene, ['poke_charizard', 'poke_charizard_walk', 'poke_charizard_jump'], 16, 16, {
            'O': '#FF7043', 'Y': '#FFE082', 'T': '#00838F', 'R': '#FF1744', 'F': '#FFEA00', 'W': '#FFFFFF', 'K': '#111111'
        }, [
            [
                '..TT......OO....',
                '.TTT.....OOOO...',
                '.TTTO...OOWKO...',
                '....OOOO.OOOO...',
                '.RF..OOOOOOO....',
                '.OO..OOYYYOO....',
                '..OOOOOOOOOO....',
                '....OOYYYYOO....',
                '....OO....OO....',
                '....OO....OO....'
            ],
            [
                '.TTT......OO....',
                'TTTTT....OOOO...',
                '.TTTOO..OOWKO...',
                '....OOOOOOOO....',
                '.RF..OOYYYOO....',
                '..OOOOOOOOOO....',
                '...OO....OO.....',
                '..OO......OO....',
                '................',
                '................'
            ],
            [
                'TTTT......OO....',
                'TTTTT....OOOO...',
                '.TTTTO..OOWKO...',
                '..OOOOOOOOOOO...',
                '.RF.OOOYYYOO....',
                '..OOOOOOOOOO....',
                '...OO......OO...',
                '..OO........OO..',
                '................',
                '................'
            ]
        ]);

        // Playable Blastoise Form
        this.drawFrames(scene, ['poke_blastoise', 'poke_blastoise_walk', 'poke_blastoise_jump'], 16, 16, {
            'B': '#1E88E5', 'L': '#64B5F6', 'C': '#CFD8DC', 'S': '#795548', 'Y': '#FFE082', 'W': '#FFFFFF', 'K': '#111111'
        }, [
            [
                '..CC......CC....',
                '..CC.BBBB.CC....',
                '...SSBBBBBB.....',
                '..SSSBBWBKB.....',
                '..SSSBBBBBB.....',
                '..SSSYYYYYYBB...',
                '..SSSYYYYYY.....',
                '...SSBBBBBB.....',
                '....BB....BB....',
                '....LL....LL....'
            ],
            [
                '..CC......CC....',
                '..CC.BBBB.CC....',
                '..SSSBBBBBB.....',
                '.SSSSBBWBKB.....',
                '..SSSBBBBBB.....',
                '..SSSYYYYYYBB...',
                '...SSBBBBBB.....',
                '...BB......BB...',
                '..LL........LL..',
                '................'
            ],
            [
                '.CC........CC...',
                '..CC.BBBB.CC....',
                '...SSSSSSSS.....',
                '..SSYYYYYYSS....',
                '..SSBBBBBBSS....',
                '...SSSSSSSS.....',
                '...BB....BB.....',
                '..LL......LL....',
                '................',
                '................'
            ]
        ]);

        // Playable Mewtwo Form
        this.drawFrames(scene, ['poke_mewtwo', 'poke_mewtwo_walk', 'poke_mewtwo_jump'], 16, 16, {
            'W': '#EDE7F6', 'P': '#9C27B0', 'C': '#E040FB', 'K': '#111111'
        }, [
            [
                '...WW....WW.....',
                '...WWWWWWWW.....',
                '....WWPKPW......',
                '....WWWWWW......',
                '...WWWWWWWW.....',
                '..WW.PPPP.WW....',
                '.PP..PPPP.......',
                '.PP.WWWWWW......',
                '....WW..WW......',
                '....WW..WW......'
            ],
            [
                '..CWW....WWC....',
                '.CCWWWWWWWWCC...',
                '....WWPKPW......',
                '....WWWWWW......',
                '..WWWWWWWWWW....',
                '.PP..PPPP..WW...',
                '..PPWWWWWW......',
                '...WW....WW.....',
                '..WW......WW....',
                '................'
            ],
            [
                '.CCWW....WWCC...',
                'CCCWWWWWWWWCCC..',
                '.C..WWPKPW..C...',
                '....WWWWWW......',
                '..WWWWWWWWWW....',
                '.PP.PPPPPP.WW...',
                '..PPWWWWWW......',
                '...WW....WW.....',
                '................',
                '................'
            ]
        ]);
    },

    // ==================== 5. FOUR PLAYABLE JOJO STANDS (16x20) ====================
    genPlayableStands(scene) {
        // Star Platinum (stand_star)
        this.drawFrames(scene, ['stand_star_0', 'stand_star_1', 'stand_star_2'], 16, 20, {
            'P': '#AB47BC', 'L': '#EA80FC', 'G': '#FFD54F', 'K': '#111111', 'W': '#FFFFFF', 'B': '#3F51B5'
        }, [
            [
                '.....KKK.KKK....',
                '....PPPPPPPP....',
                '....PPWKPWKP....',
                '....PPPPPPPP....',
                '..GGPPPPPPPPGG..',
                '.PPPPGGGGGGPPPP.',
                '.PP.PPPPPPPP.PP.',
                '....BBBBBBBB....',
                '....BB....BB....',
                '....GG....GG....'
            ],
            [
                '.....KKK.KKK....',
                '....PPPPPPPP....',
                '....PPWKPWKP....',
                '....PPPPPPPP....',
                '.GGGPPPPPPPPGGG.',
                'PPP..GGGGGG..PPP',
                '....PPPPPPPP....',
                '....BBBBBBBB....',
                '...BB......BB...',
                '...GG......GG...'
            ],
            [
                '.....KKK.KKK....',
                '....PPPPPPPP....',
                '....PPWKPWKP....',
                '....PPPPPPPP....',
                '..GGPPPPPPPPPPPP',
                '..PPGGGGGGGGLLLL',
                '....PPPPPPPP....',
                '....BBBBBBBB....',
                '....BB....BB....',
                '....GG....GG....'
            ]
        ]);

        // The World (stand_world)
        this.drawFrames(scene, ['stand_world_0', 'stand_world_1', 'stand_world_2'], 16, 20, {
            'G': '#FFD54F', 'Y': '#FFEE58', 'O': '#FFA000', 'g': '#76FF03', 'W': '#FFFFFF', 'K': '#111111'
        }, [
            [
                '....GGGGGG......',
                '...GGGGGGGG.....',
                '...GGWKKWGG.....',
                '....GGGGGG......',
                '..OOYYYYYYOO....',
                '.GGgYYYYYYgGG...',
                '.GG.GGGGGG.GG...',
                '....OOggOO......',
                '....GG..GG......',
                '....OO..OO......'
            ],
            [
                '...YGGGGGGY.....',
                '..YGGGGGGGGY....',
                '...GGWKKWGG.....',
                '....GGGGGG......',
                '.OOOYYYYYYOOO...',
                'GG.gYYYYYYg.GG..',
                '....GGGGGG......',
                '....OOggOO......',
                '...GG....GG.....',
                '...OO....OO.....'
            ],
            [
                '..YYGGGGGGYY....',
                '.YYGGGGGGGGYY...',
                '...GGWKKWGG.....',
                '....GGGGGG......',
                '.OOOYYYYYYYYGGG.',
                'GGGgYYYYYYYYgWW.',
                '....GGGGGG......',
                '....OOggOO......',
                '....GG..GG......',
                '....OO..OO......'
            ]
        ]);

        // Killer Queen (stand_kira)
        this.drawFrames(scene, ['stand_kira_0', 'stand_kira_1', 'stand_kira_2'], 16, 20, {
            'P': '#F48FB1', 'B': '#4FC3F7', 'Y': '#FFEE58', 'K': '#111111', 'G': '#FFD54F'
        }, [
            [
                '...PP....PP.....',
                '...PPPPPPPP.....',
                '...PPBPPBPP.....',
                '....PPPPPP......',
                '..PPPPPPPPPP....',
                '.PP.PPGGPP.PP...',
                '.PP.PPPPPP.PP...',
                '....KKKKKK......',
                '....PP..PP......',
                '....PP..PP......'
            ],
            [
                '...PP....PP.....',
                '...PPPPPPPP.....',
                '...PPBPPBPP.....',
                '....PPPPPP..G...',
                '..PPPPPPPPPPPG..',
                '.PP.PPGGPP..P...',
                '....PPPPPP......',
                '....KKKKKK......',
                '....PP..PP......',
                '....PP..PP......'
            ],
            [
                '..YPP....PPY....',
                '.YYPPPPPPPPYY...',
                '...PPBPPBPP.....',
                '....PPPPPP.YYG..',
                '..PPPPPPPPPPYY..',
                '.PP.PPGGPP......',
                '....PPPPPP......',
                '....KKKKKK......',
                '...PP....PP.....',
                '................'
            ]
        ]);

        // Gold Experience (stand_giorno)
        this.drawFrames(scene, ['stand_giorno_0', 'stand_giorno_1', 'stand_giorno_2'], 16, 20, {
            'G': '#FFD54F', 'Y': '#FFEE58', 'O': '#FFA000', 'P': '#EC407A', 'W': '#FFFFFF', 'K': '#111111', 'B': '#4FC3F7'
        }, [
            [
                '...GGGGGGGG.....',
                '..GGYYYYYYGG....',
                '...GYWKYWKYG....',
                '....GGGGGG......',
                '..GGPPPPPPGG....',
                '.GG.GGGGGG.GG...',
                '.GG.GGYYGG.GG...',
                '....GGGGGG......',
                '....GG..GG......',
                '....OO..OO......'
            ],
            [
                '..YGGGGGGGGY....',
                '.YYGYYYYYYGYY...',
                '...GYWKYWKYG....',
                '....GGGGGG...BB.',
                '.GGGPPPPPPGGGBB.',
                'GG..GGGGGG..GG..',
                '....GGYYGG......',
                '....GGGGGG......',
                '...GG....GG.....',
                '...OO....OO.....'
            ],
            [
                '.YYGGGGGGGGYY...',
                'YYY.YYYYYY.YYY..',
                '...GYWKYWKYG....',
                '....GGGGGG..YY..',
                '..GGPPPPPPGGYY..',
                '..GG.GGGG.GG....',
                '....GGYYGG......',
                '....GGGGGG......',
                '....GG..GG......',
                '................'
            ]
        ]);
    },

    // ==================== 6. PLAYER POWER PROJECTILES ====================
    genPowerProjectiles(scene) {
        // Player Snowball (cyan glow)
        {
            const c = scene.textures.createCanvas('player_snowball', 8, 8);
            const ctx = c.getContext();
            this.r(ctx, 2, 0, 4, 8, '#81D4FA');
            this.r(ctx, 0, 2, 8, 4, '#81D4FA');
            this.r(ctx, 1, 1, 6, 6, '#FFFFFF');
            this.r(ctx, 2, 2, 2, 2, '#E1F5FE');
            c.refresh();
        }
        // Player Pink Donut projectile (Simpson power!)
        {
            const c = scene.textures.createCanvas('player_donut', 10, 10);
            const ctx = c.getContext();
            this.r(ctx, 2, 0, 6, 10, '#E6A14A');
            this.r(ctx, 0, 2, 10, 6, '#E6A14A');
            this.r(ctx, 2, 1, 6, 4, '#FF69B4');
            this.r(ctx, 1, 2, 8, 3, '#FF69B4');
            ctx.clearRect(4, 4, 2, 2);
            this.r(ctx, 3, 2, 1, 1, '#FFFFFF');
            this.r(ctx, 6, 2, 1, 1, '#FFEE58');
            this.r(ctx, 2, 3, 1, 1, '#4FC3F7');
            c.refresh();
        }
        // Pokemon Player projectiles
        {
            const c = scene.textures.createCanvas('player_thunder', 12, 6);
            const ctx = c.getContext();
            this.r(ctx, 0, 2, 5, 2, '#FFEE58');
            this.r(ctx, 4, 0, 4, 4, '#FFF59D');
            this.r(ctx, 7, 2, 5, 2, '#FFFFFF');
            c.refresh();
        }
        {
            const c = scene.textures.createCanvas('player_flame', 10, 8);
            const ctx = c.getContext();
            this.r(ctx, 0, 2, 4, 4, '#FF5722');
            this.r(ctx, 3, 1, 5, 6, '#FF9800');
            this.r(ctx, 7, 2, 3, 4, '#FFEB3B');
            c.refresh();
        }
        {
            const c = scene.textures.createCanvas('player_hydro', 12, 8);
            const ctx = c.getContext();
            this.r(ctx, 0, 2, 6, 4, '#0288D1');
            this.r(ctx, 4, 1, 6, 6, '#4FC3F7');
            this.r(ctx, 8, 2, 4, 4, '#E1F5FE');
            c.refresh();
        }
        {
            const c = scene.textures.createCanvas('player_aura', 10, 10);
            const ctx = c.getContext();
            this.r(ctx, 2, 0, 6, 10, '#E040FB');
            this.r(ctx, 0, 2, 10, 6, '#00E5FF');
            this.r(ctx, 3, 3, 4, 4, '#FFFFFF');
            c.refresh();
        }
        // Stand Projectiles
        {
            const c = scene.textures.createCanvas('player_knife', 10, 4);
            const ctx = c.getContext();
            this.r(ctx, 0, 1, 3, 2, '#FFA000');
            this.r(ctx, 3, 1, 6, 2, '#FFD54F');
            this.r(ctx, 8, 1, 2, 1, '#FFFFFF');
            c.refresh();
        }
        {
            const c = scene.textures.createCanvas('player_bomb', 10, 10);
            const ctx = c.getContext();
            this.r(ctx, 2, 0, 6, 10, '#EC407A');
            this.r(ctx, 0, 2, 10, 6, '#F48FB1');
            this.r(ctx, 3, 3, 4, 4, '#FFD54F');
            this.r(ctx, 4, 4, 2, 2, '#FFFFFF');
            c.refresh();
        }
        {
            const c = scene.textures.createCanvas('player_butterfly', 10, 8);
            const ctx = c.getContext();
            this.r(ctx, 1, 1, 3, 5, '#FFEE58');
            this.r(ctx, 6, 1, 3, 5, '#FFEE58');
            this.r(ctx, 4, 2, 2, 5, '#FF80AB');
            this.r(ctx, 2, 2, 1, 2, '#FFFFFF');
            this.r(ctx, 7, 2, 1, 2, '#FFFFFF');
            c.refresh();
        }
    }
};

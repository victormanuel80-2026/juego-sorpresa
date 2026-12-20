// ==================== WORLD 8: MARIO UNIVERSE (TILES, 5 POWER-UPS, 15 ENEMIES & PROJECTILES) ====================
const MarioSprites = {
    generateAll(scene) {
        this.genWorld(scene);
        this.genPowerForms(scene);
        this.genEnemies(scene);
        this.genProjectiles(scene);
    },

    r(ctx, x, y, w, h, col) {
        ctx.fillStyle = col;
        ctx.fillRect(x, y, w, h);
    },

    makeTriple(scene, keys, w, h, pal, f0, f1, f2) {
        const frames = Array.isArray(f0[0]) ? f0 : [f0, f1, f2];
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

    makeEnemy(scene, name, w, h, pal, r0, r1, r2) {
        this.makeTriple(scene, [name, `${name}_walk`, `${name}_attack`], w, h, pal, [r0, r1, r2]);
    },

    // ==================== WORLD 8 TILES & PROPS ====================
    genWorld(scene) {
        // Classic Mario brick & lush green grass ground
        {
            const c = scene.textures.createCanvas('ground_mario', 16, 16);
            const ctx = c.getContext();
            this.r(ctx, 0, 0, 16, 3, '#43A047');
            this.r(ctx, 0, 0, 16, 1, '#76FF03');
            this.r(ctx, 0, 3, 16, 1, '#2E7D32');
            this.r(ctx, 0, 4, 16, 12, '#B85D19');
            this.r(ctx, 1, 5, 6, 4, '#D97B29');
            this.r(ctx, 9, 5, 6, 4, '#D97B29');
            this.r(ctx, 0, 10, 3, 5, '#D97B29');
            this.r(ctx, 5, 10, 6, 5, '#D97B29');
            this.r(ctx, 13, 10, 3, 5, '#D97B29');
            this.r(ctx, 0, 9, 16, 1, '#6D3208');
            this.r(ctx, 7, 4, 1, 5, '#6D3208');
            this.r(ctx, 4, 10, 1, 6, '#6D3208');
            this.r(ctx, 11, 10, 1, 6, '#6D3208');
            c.refresh();
        }
        // Classic brick floating platform
        {
            const c = scene.textures.createCanvas('plat_mario', 16, 8);
            const ctx = c.getContext();
            this.r(ctx, 0, 0, 16, 8, '#6D3208');
            this.r(ctx, 1, 1, 6, 2, '#E07A2F');
            this.r(ctx, 9, 1, 6, 2, '#E07A2F');
            this.r(ctx, 0, 4, 3, 3, '#E07A2F');
            this.r(ctx, 5, 4, 6, 3, '#E07A2F');
            this.r(ctx, 13, 4, 3, 3, '#E07A2F');
            this.r(ctx, 1, 0, 14, 1, '#FFA726');
            c.refresh();
        }
        // Warp Pipe prop (16x22)
        {
            const c = scene.textures.createCanvas('mario_pipe', 16, 22);
            const ctx = c.getContext();
            this.r(ctx, 0, 0, 16, 6, '#2E7D32');
            this.r(ctx, 1, 1, 14, 4, '#43A047');
            this.r(ctx, 3, 1, 3, 4, '#76FF03');
            this.r(ctx, 11, 1, 3, 4, '#1B5E20');
            this.r(ctx, 2, 6, 12, 16, '#2E7D32');
            this.r(ctx, 3, 6, 9, 16, '#43A047');
            this.r(ctx, 4, 6, 2, 16, '#76FF03');
            this.r(ctx, 10, 6, 2, 16, '#1B5E20');
            c.refresh();
        }
        // Smiling Mario Bush prop (20x12)
        {
            const c = scene.textures.createCanvas('mario_bush', 20, 12);
            const ctx = c.getContext();
            this.r(ctx, 6, 0, 8, 12, '#43A047');
            this.r(ctx, 2, 3, 16, 9, '#43A047');
            this.r(ctx, 0, 6, 20, 6, '#2E7D32');
            this.r(ctx, 7, 2, 6, 3, '#76FF03');
            this.r(ctx, 4, 5, 3, 2, '#76FF03');
            this.r(ctx, 12, 6, 3, 2, '#76FF03');
            c.refresh();
        }
        // Mushroom Decor Prop (12x12)
        {
            const c = scene.textures.createCanvas('mario_shroom_prop', 12, 12);
            const ctx = c.getContext();
            this.r(ctx, 2, 0, 8, 6, '#E53935');
            this.r(ctx, 0, 2, 12, 4, '#E53935');
            this.r(ctx, 3, 1, 2, 2, '#FFFFFF');
            this.r(ctx, 7, 2, 2, 2, '#FFFFFF');
            this.r(ctx, 3, 6, 6, 6, '#FFE0B2');
            this.r(ctx, 4, 8, 1, 2, '#111111');
            this.r(ctx, 7, 8, 1, 2, '#111111');
            c.refresh();
        }
        // Mini Mario Castle prop (22x24)
        {
            const c = scene.textures.createCanvas('mario_castle_prop', 22, 24);
            const ctx = c.getContext();
            this.r(ctx, 6, 0, 2, 2, '#B0BEC5');
            this.r(ctx, 10, 0, 2, 2, '#B0BEC5');
            this.r(ctx, 14, 0, 2, 2, '#B0BEC5');
            this.r(ctx, 6, 2, 10, 8, '#CFD8DC');
            this.r(ctx, 9, 4, 4, 4, '#212121');
            this.r(ctx, 0, 8, 22, 2, '#B0BEC5');
            this.r(ctx, 1, 10, 20, 14, '#CFD8DC');
            this.r(ctx, 8, 15, 6, 9, '#212121');
            this.r(ctx, 9, 14, 4, 2, '#212121');
            this.r(ctx, 3, 12, 3, 3, '#546E7A');
            this.r(ctx, 16, 12, 3, 3, '#546E7A');
            this.r(ctx, 10, 1, 2, 1, '#E53935');
            c.refresh();
        }
    },

    // ==================== 5 MARIO PLAYER POWER-UP FORMS (16x24) ====================
    genPowerForms(scene) {
        // 1. Super Mushroom Form (bigger red/blue cap hero)
        this.makeTriple(scene, ['mario_mushroom', 'mario_mushroom_walk', 'mario_mushroom_jump'], 16, 24, {
            'R': '#E53935', 'W': '#FFFFFF', 'S': '#FFDAB9', 'K': '#111111',
            'B': '#1E88E5', 'Y': '#FFD54F', 'H': '#5C3317', 'P': '#FF80AB'
        }, [
            '....RRRRRRRR....',
            '..RRWWWRRWWWRR..',
            '.RRRRRRRRRRRRRR.',
            '...HHHHHHHHHH...',
            '...HSSSSSSSSSS..',
            '...SSKSSSSKSPS..',
            '....SSSSSSSSS...',
            '...RRRRRRRRRR...',
            '..SSBBBBBBBBSS..',
            '..SSBBYBBYBBSS..',
            '....BBBBBBBB....',
            '....BBB..BBB....',
            '...HHH....HHH...'
        ], [
            '....RRRRRRRR....',
            '..RRWWWRRWWWRR..',
            '.RRRRRRRRRRRRRR.',
            '...HHHHHHHHHH...',
            '...HSSSSSSSSSS..',
            '...SSKSSSSKSPS..',
            '....SSSSSSSSS...',
            '...RRRRRRRRRR...',
            '.SSSBBBBBBBBSS..',
            '...BBYBBYBBSS...',
            '....BBBBBBBB....',
            '...BBB....BBB...',
            '..HHH......HHH..'
        ], [
            '..RRRRRRRRRRRR..',
            '.RRWWWRRRRWWWRR.',
            '..RRRRRRRRRRRR..',
            '...HHHHHHHHHH...',
            '...HSSSSSSSSSS..',
            '...SSKSSSSKSPS..',
            '....SSSSSSSSS...',
            '.SSRRRRRRRRRRSS.',
            '.SS.BBBBBBBB.SS.',
            '....BBYBBYBB....',
            '...BBB....BBB...',
            '..HHH......HHH..',
            '................'
        ]);

        // 2. Fire Flower Form (white & crimson outfit)
        this.makeTriple(scene, ['mario_fire', 'mario_fire_walk', 'mario_fire_jump'], 16, 24, {
            'W': '#FFFFFF', 'R': '#FF1744', 'O': '#FF9100', 'S': '#FFDAB9', 'K': '#111111', 'H': '#5C3317', 'Y': '#FFEE58'
        }, [
            '....WWWWWWWW....',
            '..WWWRRRRRRWWW..',
            '.WWWWWWWWWWWWWW.',
            '...HHHHHHHHHH...',
            '...SSKSSSSKS....',
            '....SSSSSSSS....',
            '...WWWWWWWWWW...',
            '..SSRRRRRRRRSS..',
            '..SSRRORRORRSS..',
            '....RRRRRRRR....',
            '....RRR..RRR....',
            '...HHH....HHH...'
        ], [
            '....WWWWWWWW....',
            '..WWWRRRRRRWWW..',
            '.WWWWWWWWWWWWWW.',
            '...HHHHHHHHHH...',
            '...SSKSSSSKS....',
            '....SSSSSSSS....',
            '...WWWWWWWWWW...',
            '.SSSRRRRRRRRSS..',
            '...RRORRORR.....',
            '....RRRRRRRR....',
            '...RRR....RRR...',
            '..HHH......HHH..'
        ], [
            '..WWWWWWWWWWWW..',
            '.WWWRRRRRRRRWWW.',
            '..WWWWWWWWWWWW..',
            '...HHHHHHHHHH...',
            '...SSKSSSSKS....',
            '....SSSSSSSS.OY.',
            '.SSWWWWWWWWWWYO.',
            '....RRRRRRRR....',
            '...RRR....RRR...',
            '..HHH......HHH..',
            '................',
            '................'
        ]);

        // 3. Super Star Form (golden shimmering rainbow hero!)
        this.makeTriple(scene, ['mario_star', 'mario_star_walk', 'mario_star_jump'], 16, 24, {
            'Y': '#FFEE58', 'G': '#FFD54F', 'C': '#00E5FF', 'P': '#FF80AB',
            'W': '#FFFFFF', 'K': '#111111', 'S': '#FFDAB9', 'H': '#5C3317'
        }, [
            '....YYYYYYYY....',
            '..YYGGGGGGGGYY..',
            '.CYPPPPPPPPPPYC.',
            '...HHHHHHHHHH...',
            '...SSKSSSSKS....',
            '....SSSSSSSS....',
            '..YYCCCCCCCCYY..',
            '..SSGGGGGGGGSS..',
            '..SSGGWGGWGGSS..',
            '....PPPPPPPP....',
            '....YYY..YYY....',
            '...CCC....CCC...'
        ], [
            '....YYYYYYYY....',
            '..CCGGGGGGGGCC..',
            '.PYWWWWWWWWWWYP.',
            '...HHHHHHHHHH...',
            '...SSKSSSSKS....',
            '....SSSSSSSS....',
            '..CCYYYYYYYYCC..',
            '...SGGGGGGGGS...',
            '....PPPPPPPP....',
            '...YYY....YYY...',
            '..CCC......CCC..',
            '................'
        ], [
            '.Y..YYYYYYYY..Y.',
            '..GGPPPPPPPPGG..',
            '.C.YYYYYYYYYY.C.',
            '...HHHHHHHHHH...',
            '...SSKSSSSKS....',
            '.YY.SSSSSSSS.YY.',
            '..CCGGGGGGGGCC..',
            '....PPPPPPPP....',
            '...YYY....YYY...',
            '..GGG......GGG..',
            '................',
            '................'
        ]);

        // 4. Tanooki Leaf Form (cute brown ears & fluffy tail!)
        this.makeTriple(scene, ['mario_tanooki', 'mario_tanooki_walk', 'mario_tanooki_jump'], 16, 24, {
            'B': '#8D5524', 'b': '#C68B59', 'T': '#FFE082', 'S': '#FFDAB9', 'K': '#111111', 'H': '#5C3317', 'W': '#FFFFFF'
        }, [
            '..BB........BB..',
            '..BbBBBBBBBBbB..',
            '..BBBBBBBBBBBB..',
            '...SSKSSSSKS....',
            '....SSSSSSSS....',
            '...BBBBBBBBBB...',
            '..BBBBTTTTBBBBb.',
            '..SSBBTTTTBBbBB.',
            '....BBBBBBBBbB..',
            '....BBB..BBB....',
            '...bbb....bbb...'
        ], [
            '..BB........BB..',
            '..BbBBBBBBBBbB..',
            '..BBBBBBBBBBBB..',
            '...SSKSSSSKS....',
            '....SSSSSSSS....',
            '..BBBBBBBBBBbB..',
            '.BBB.BTTTTBBbB..',
            '....BBBBBBBBb...',
            '...BBB....BBB...',
            '..bbb......bbb..',
            '................'
        ], [
            '.BB..........BB.',
            '.BbBBBBBBBBBBbB.',
            '..BBBBBBBBBBBB..',
            '...SSKSSSSKS....',
            '.BBBBBBBBBBBBBB.',
            'bBB.BBTTTTBB.bBB',
            'bB..BBBBBBBB..bB',
            '...BBB....BBB...',
            '..bbb......bbb..',
            '................',
            '................'
        ]);

        // 5. Ice Flower Form (icy cyan & crisp white outfit)
        this.makeTriple(scene, ['mario_ice', 'mario_ice_walk', 'mario_ice_jump'], 16, 24, {
            'C': '#4FC3F7', 'L': '#E1F5FE', 'W': '#FFFFFF', 'B': '#0288D1', 'S': '#FFDAB9', 'K': '#111111', 'H': '#5C3317'
        }, [
            '....LLLLLLLL....',
            '..LLCCCCCCCCLL..',
            '.WWWWWWWWWWWWWW.',
            '...HHHHHHHHHH...',
            '...SSKSSSSKS....',
            '....SSSSSSSS....',
            '...CCCCCCCCCC...',
            '..SSLLLLLLLLSS..',
            '..SSLLBLLBLLSS..',
            '....BBBBBBBB....',
            '....CCC..CCC....',
            '...LLL....LLL...'
        ], [
            '....LLLLLLLL....',
            '..LLCCCCCCCCLL..',
            '.WWWWWWWWWWWWWW.',
            '...HHHHHHHHHH...',
            '...SSKSSSSKS....',
            '....SSSSSSSS....',
            '...CCCCCCCCCC...',
            '.SSSLLLLLLLLSS..',
            '...LLBLLBLL.....',
            '....BBBBBBBB....',
            '...CCC....CCC...',
            '..LLL......LLL..'
        ], [
            '..LLLLLLLLLLLL..',
            '.LLCCCCCCCCCCLL.',
            '..WWWWWWWWWWWW..',
            '...HHHHHHHHHH...',
            '...SSKSSSSKS....',
            '....SSSSSSSS.LC.',
            '.SSCCCCCCCCCCWL.',
            '....BBBBBBBB....',
            '...CCC....CCC...',
            '..LLL......LLL..',
            '................',
            '................'
        ]);
    },

    // ==================== 15 MARIO ENEMIES (UNIQUE PIXEL ART & 3 FRAMES) ====================
    genEnemies(scene) {
        // 1. GOOMBA (14x14)
        this.makeEnemy(scene, 'goomba', 14, 14, {
            'B': '#8D5524', 'D': '#5D3315', 'S': '#FFE0B2', 'W': '#FFFFFF', 'K': '#111111'
        },
            ['.....BBBB.....','...BBBBBBBB...','..BBBBBBBBBB..','.BBWKBBBBWKBB.','.BBBBKBBKBBBB.','BBBBBBBBBBBBBB','..DDDDDDDDDD..','...SSSSSSSS...','..KKKSSSSKKK..','..KKK....KKK..'],
            ['.....BBBB.....','...BBBBBBBB...','..BBBBBBBBBB..','.BBWKBBBBWKBB.','.BBBBKBBKBBBB.','BBBBBBBBBBBBBB','..DDDDDDDDDD..','...SSSSSSSS...','.KKK.SSSS.KKK.','.KK........KK.'],
            ['.....BBBB.....','...BBBBBBBB...','..BBBBBBBBBB..','.BBKKBBBBKKBB.','.BBWKBBBBWKBB.','BBBBBBBBBBBBBB','..DDDDDDDDDD..','...SSSSSSSS...','..KKKSSSSKKK..','...KK....KK...']
        );

        // 2. KOOPA TROOPA (14x18)
        this.makeEnemy(scene, 'koopa', 14, 18, {
            'G': '#43A047', 'L': '#76FF03', 'Y': '#FFEE58', 'W': '#FFFFFF', 'K': '#111111', 'O': '#FF9800'
        },
            ['......YYYY....','.....YYWKY....','.....YYYYYY...','....YYGGGGGG..','...YYGLLGLGG..','...YYGGGGGGG..','....YYYYGGGG..','....YY..GG....','...OO....OO...'],
            ['......YYYY....','.....YYWKY....','.....YYYYYY...','....YYGGGGGG..','...YYGLLGLGG..','...YYGGGGGGG..','....YYYYGGGG..','...YY....GG...','..OO......OO..'],
            ['..............','...GGGGGGGG...','..GGLLGGLLGG..','.GGGGGGGGGGGG.','.GGWWWWWWWWGG.','..GGGGGGGGGG..','...OOOOOOOO...','..............','..............']
        );

        // 3. PIRANHA PLANT (16x18)
        this.makeEnemy(scene, 'piranha', 16, 18, {
            'R': '#E53935', 'W': '#FFFFFF', 'G': '#43A047', 'L': '#76FF03', 'K': '#111111'
        },
            ['...RRRRRRRRRR...','..RRWRRKKRRWRR..','.RRRRRWWWWWRRRR.','.RRRRRRRRRRRRRR.','..RRWRRRRRRWRR..','...RRRRRRRRRR...','..LL..GGGG..LL..','.LLLL.GGGG.LLLL.','..LL..GGGG..LL..','......GGGG......'],
            ['...RRRRRRRRRR...','..RRWRRWWWRRWRR.','.RRRRWWKKWWRRRR.','.RRRRRWWWWWRRRR.','..RRWRRRRRRWRR..','...RRRRRRRRRR...','.LLL..GGGG..LLL.','..LL..GGGG..LL..','......GGGG......','......GGGG......'],
            ['...RR.RRRR.RR...','..RWW.WWWW.WWR..','.RRRR.KKKK.RRRR.','.RRRRRRRRRRRRRR.','..RRWRRRRRRWRR..','...RRRRRRRRRR...','..LL..GGGG..LL..','......GGGG......','......GGGG......','......GGGG......']
        );

        // 4. SHY GUY (14x16)
        this.makeEnemy(scene, 'shyguy', 14, 16, {
            'R': '#E53935', 'r': '#B71C1C', 'W': '#FFFFFF', 'K': '#111111', 'B': '#1E88E5', 'O': '#8D5524'
        },
            ['....RRRRRR....','...RRRRRRRR...','..RRWWWWWWWR..','..RRWKWKWWWR..','..RRWWKWWWWR..','..RRRRRRRRRR..','..rrRRRRRRrr..','...RRRRRRRR...','...BB....BB...','...OO....OO...'],
            ['....RRRRRR....','...RRRRRRRR...','..RRWWWWWWWR..','..RRWKWKWWWR..','..RRWWKWWWWR..','..RRRRRRRRRR..','.rrRRRRRRRRrr.','...RRRRRRRR...','..BB......BB..','..OO......OO..'],
            ['....RRRRRR....','...RRRRRRRR...','..RRWWWWWWWR..','..RRWKWKWWWR..','..RRWWKWWWWR..','..RRRRRRRRRRW.','...RRRRRRRRWWW','...RRRRRRRR...','...BB....BB...','...OO....OO...']
        );

        // 5. HAMMER BRO (16x18)
        this.makeEnemy(scene, 'hammerbro', 16, 18, {
            'G': '#2E7D32', 'L': '#76FF03', 'W': '#FFFFFF', 'Y': '#FFEE58', 'K': '#111111', 'H': '#5D4037', 'S': '#90A4AE'
        },
            ['...GGGGGGGG.....','..GGGWWGGGG.....','...YYWKWKYY.....','...YYYYYYYY.....','..GGGGGGGGGGSS..','..GGWWGGGGGGHH..','..GGWWWWGGGGH...','...GGGGGGGG.....','...YY....YY.....','...GG....GG.....'],
            ['...GGGGGGGG.....','..GGGWWGGGG.....','...YYWKWKYY.....','...YYYYYYYY.....','..GGGGGGGGGG....','..GGWWGGGGGGSS..','..GGWWWWGGGGHH..','...GGGGGGGG.....','..YY......YY....','..GG......GG....'],
            ['...GGGGGGGG.SS..','..GGGWWGGGG.SSH.','...YYWKWKYY..H..','...YYYYYYYY.H...','..GGGGGGGGGG....','..GGWWGGGGGG....','...GGGGGGGG.....','...YY....YY.....','...GG....GG.....','................']
        );

        // 6. KING BOO (16x16)
        this.makeEnemy(scene, 'booboss', 16, 16, {
            'W': '#FFFFFF', 'L': '#ECEFF1', 'G': '#FFD54F', 'R': '#E53935', 'K': '#111111', 'P': '#FF80AB'
        },
            ['....GG.GG.GG....','....GGGGGGGG....','...WWWWWWWWWW...','.WWWWWKKWWKKWW..','WWWWWWWWWWWWWWW.','WWWWWWKRKRKWWWW.','WWWWWWPPPPPWWWW.','.WWWWWWWWWWWWW..','..LLWWWWWWWLL...','....LLLLLLL.....'],
            ['....GG.GG.GG....','....GGGGGGGG....','...WWWWWWWWWW...','.WWWWWKKWWKKWW..','WWWWWWWWWWWWWWW.','WWWWWKKRRRKKWWW.','.WWWWWWPPPWWWW..','.LLWWWWWWWWWLL..','...LLLLLLLLLL...', '................'],
            ['...PGG.GG.GGP...','....GGGGGGGG....','..WWWWWWWWWWWW..','.WWWWWKKWWKKWW..','WWWWWWWRRRWWWWW.','WWWWWWWRRRWWWWW.','.WWWWWWWWWWWWW..','...LLWWWWWWLL...','................','................']
        );

        // 7. LAKITU (16x18)
        this.makeEnemy(scene, 'lakitu', 16, 18, {
            'Y': '#FFEE58', 'G': '#43A047', 'W': '#FFFFFF', 'K': '#111111', 'C': '#B3E5FC', 'R': '#E53935'
        },
            ['.....YYYYYY.....','....YYWKWWKY....','....YYYYYYYY....','...GGGYYYYGGG...','..WWWWWWWWWWWW..','.WWWWWWWWWWWWWW.','.WWWCCWWWWWCCWW.','..WWWWWWWWWWWW..','...CCCWWWWCCC...','................'],
            ['.....YYYYYY.....','....YYWKWWKY....','....YYYYYYYY....','...GGGYYYYGGG...','.WWWWWWWWWWWWWW.','WWWWWWWWWWWWWWWW','.WWWCCWWWWWCCWW.','..WWWWWWWWWWWW..','...CCCWWWWCCC...','................'],
            ['.....YYYYYY..RR.','....YYWKWWKYRRRR','....YYYYYYYY.RR.','...GGGYYYYGGG...','..WWWWWWWWWWWW..','.WWWWWWWWWWWWWW.','.WWWCCWWWWWCCWW.','..WWWWWWWWWWWW..','...CCCWWWWCCC...','................']
        );

        // 8. BULLET BILL (16x12)
        this.makeEnemy(scene, 'bulletbill', 16, 12, {
            'K': '#212121', 'D': '#111111', 'G': '#546E7A', 'W': '#FFFFFF', 'O': '#FF7043', 'Y': '#FFEE58'
        },
            ['..KKKKKKKKKKKK..','.KKGGGGGGGGGGKK.','KKWWKWKKKKKKKKKK','KKWWWWKKKKKKKKDD','KKKKKKKKKKKKKKDD','.KKGGGGGGGGGGKK.','..KKKKKKKKKKKK..','................'],
            ['..KKKKKKKKKKKK..','.KKGGGGGGGGGGKK.','KKWWKWKKKKKKKKKO','KKWWWWKKKKKKKKYO','KKKKKKKKKKKKKKOO','.KKGGGGGGGGGGKK.','..KKKKKKKKKKKK..','................'],
            ['..KKKKKKKKKKKK..','.KKGGGGGGGGGGKK.','KKWWKWKKKKKKKKYO','KKWWWWKKKKKKKKYY','KKKKKKKKKKKKKKOY','.KKGGGGGGGGGGKK.','..KKKKKKKKKKKK..','................']
        );

        // 9. MAGIKOOPA / KAMEK (16x18)
        this.makeEnemy(scene, 'magikoopa', 16, 18, {
            'B': '#1E88E5', 'L': '#64B5F6', 'W': '#FFFFFF', 'Y': '#FFEE58', 'K': '#111111', 'R': '#FF1744', 'C': '#00E5FF'
        },
            ['.....BBBB.......','....BBBBBB......','...BBWWBWWB.....','...BBWKBWKB.....','...BBBBBBBB.....','..BBBBBBBBBB.C..','.BBBLLLLLLBBB...','..BBBBBBBBBB....','...BB....BB.....','...YY....YY.....'],
            ['....BBBB........','...BBBBBB.......','...BBWWBWWB.....','...BBWKBWKB.....','...BBBBBBBB.....','.BBBLLLLLLBBBC..','..BBBBBBBBBBB...','...BBBBBBBB.....','..BB......BB....','..YY......YY....'],
            ['.....BBBB...RR..','....BBBBBB.RCCR.','...BBWWBWWB.RR..','...BBWKBWKB.....','..BBBBBBBBBB....','.BBBLLLLLLBBB...','..BBBBBBBBBB....','...BB....BB.....','...YY....YY.....','................']
        );

        // 10. BOB-OMB (14x15)
        this.makeEnemy(scene, 'bobomb', 14, 15, {
            'K': '#212121', 'G': '#546E7A', 'W': '#FFFFFF', 'Y': '#FFD54F', 'O': '#FF7043', 'R': '#FF1744'
        },
            ['......YY......','.....GGG......','...KKKKKKKK...','..KKGGKKKKKK..','.KKKWKWWKWWWW.','.KKKKKKKKKKKK.','..KKKKKKKKKK..','...YY....YY...','..YYY....YYY..','..............'],
            ['.....YOY......','.....GGG......','...KKKKKKKK...','..KKGGKKKKKK..','.KKKWKWWKWWWW.','.KKKKKKKKKKKK.','..KKKKKKKKKK..','..YY......YY..','.YYY......YYY.','..............'],
            ['....ROYR......','...RRRRRR.....','..RRRRRRRRR...','.RRRWWWWWRRR..','.RRRRRRRRRRR..','..RRRRRRRRR...','...YY....YY...','..YYY....YYY..','..............','..............']
        );

        // 11. CHAIN CHOMP (16x16)
        this.makeEnemy(scene, 'chainchomp', 16, 16, {
            'K': '#212121', 'G': '#78909C', 'W': '#FFFFFF', 'R': '#E53935'
        },
            ['...KKKKKKKK.....','..KKGGKKKKKK....','.KKKWKWWKKKKK...','KKKKWWWWKKKKKK..','KKKKWRRRKKKKKK..','KKKKWWWWKKKKKK..','.KKKKKKKKKKKK...','GG.KKKKKKKKK....','GGGG..KKKK......','................'],
            ['...KKKKKKKK.....','..KKGGKKKKKK....','.KKKWKWWKKKKK...','KKKKKKWWKKKKKK..','KKKKWWKKWWKKKK..','KKKKKKWWKKKKKK..','.KKKKKKKKKKKK...','GGG.KKKKKKKK....','GGGG..KKKK......','................'],
            ['...KKKKKKKK.....','..KKGGKKKKKKKK..','.KKKKWKKWKKKKKK.','KKKKWWWWWWWWWWK.','KKKKRRRRRRRRRRK.','KKKKWWWWWWWWWWK.','.KKKKKKKKKKKKK..','GGG..KKKKKKKK...','................','................']
        );

        // 12. THWOMP (16x16)
        this.makeEnemy(scene, 'thwomp', 16, 16, {
            'G': '#607D8B', 'D': '#37474F', 'L': '#B0BEC5', 'W': '#FFFFFF', 'R': '#E53935', 'K': '#111111'
        },
            ['.L.LL.LL.LL.L...','.GGGGGGGGGGGG...','LGGWWWWWWWWGGL..','.GGRKKGGRKKGG...','LGGGGGGGGGGGGL..','.GGWKWKWKWKGG...','LGGGGGGGGGGGGL..','.DDDDDDDDDDDD...','.D.DD.DD.DD.D...','................'],
            ['.L.LL.LL.LL.L...','.GGGGGGGGGGGG...','LGGWWWWWWWWGGL..','.GGKKRGGRKKGG...','LGGGGGGGGGGGGL..','.GGKWWKWWKWGG...','LGGGGGGGGGGGGL..','.DDDDDDDDDDDD...','.D.DD.DD.DD.D...','................'],
            ['.R.RR.RR.RR.R...','.GGGGGGGGGGGG...','RGGWWWWWWWWGGR..','.GGRRKGGRRKGG...','RGGKKKKKKKKGGR..','.GGWWWWWWWWGG...','RGGGGGGGGGGGGR..','.DDDDDDDDDDDD...','.R.DD.DD.DD.R...','................']
        );

        // 13. DRY BONES (14x18)
        this.makeEnemy(scene, 'drybones', 14, 18, {
            'W': '#ECEFF1', 'G': '#90A4AE', 'D': '#455A64', 'Y': '#FFEE58', 'K': '#111111'
        },
            ['.....WWWW.....','....WWKWWW....','....WWWWWW....','...WWDDDDWW...','..WWGDGGDGWW..','..WWDDDDDDWW..','...GGGGGGGG...','...WW....WW...','..GGG....GGG..','..............'],
            ['.....WWWW.....','....WWKWWW....','....WWWWWW....','...WWDDDDWW...','..WWGDGGDGWW..','..WWDDDDDDWW..','...GGGGGGGG...','..WW......WW..','.GGG......GGG.','..............'],
            ['.....WWWW..WW.','....WWYWWW.WW.','....WWWWWW..W.','...WWDDDDWW...','..WWGDGGDGWW..','..WWDDDDDDWW..','...GGGGGGGG...','...WW....WW...','..GGG....GGG..','..............']
        );

        // 14. SPINY (14x12)
        this.makeEnemy(scene, 'spiny', 14, 12, {
            'R': '#D50000', 'W': '#FFFFFF', 'Y': '#FFEE58', 'K': '#111111', 'G': '#FF8A80'
        },
            ['..W...W...W...','.WRW.WRW.WRW..','.RRRRRRRRRRR..','RRRRGRRRRGRRR.','RRWWWWWWWWWWR.','.YKWKYYYKWKY..','..YY.....YY...','..............'],
            ['...W...W...W..','..WRW.WRW.WRW.','.RRRRRRRRRRR..','RRRRGRRRRGRRR.','RRWWWWWWWWWWR.','.YKWKYYYKWKY..','.YY.......YY..','..............'],
            ['.W..W...W..W..','.WRWWRWWRWWRW.','.RRRRRRRRRRR..','RRRRGRRRRGRRR.','RRWWWWWWWWWWR.','.YKKYYYYYKKY..','..YY.....YY...','..............']
        );

        // 15. BOWSER BOSS (20x20)
        this.makeEnemy(scene, 'bowser', 20, 20, {
            'G': '#2E7D32', 'L': '#76FF03', 'Y': '#FFEE58', 'O': '#FF7043', 'R': '#E53935',
            'W': '#FFFFFF', 'K': '#111111', 'B': '#5D4037'
        },
            ['..WW...RRRR...WW....','..WWOORRRRRROOWW....','...OOYYWKWKYYOO.....','...OOYYYYYYYYOO.....','..WWOGGGGGGGGOWW....','.GGGGGGYYYYGGGGGG...','.GGGGGGYYYYGGGGGG...','..GGGGGGGGGGGGGG....','..YYY..YYYY..YYY....','..GGG........GGG....'],
            ['..WW...RRRR...WW....','..WWOORRRRRROOWW....','...OOYYWKWKYYOO.....','...OOYYYYYYYYOO.....','.WWWOGGGGGGGGOWWW...','GGGGGGGYYYYGGGGGGG..','.GGGGGGYYYYGGGGGG...','..GGGGGGGGGGGGGG....','.YYY...YYYY...YYY...','.GGG..........GGG...'],
            ['..WW...RRRR...WW....','..WWOORRRRRROOWW....','...OOYYWKWKYYOORR...','...OOYYYYYYOORROOY..','..WWOGGGGGGGGRROYY..','.GGGGGGYYYYGGGGGG...','.GGGGGGYYYYGGGGGG...','..GGGGGGGGGGGGGG....','..YYY..YYYY..YYY....','..GGG........GGG....']
        );
    },

    genProjectiles(scene) {
        const make = (key, w, h, fn) => {
            const c = scene.textures.createCanvas(key, w, h);
            fn(c.getContext());
            c.refresh();
        };
        // Player Mario Power Projectiles
        make('player_fireball', 10, 10, (ctx) => {
            this.r(ctx, 2, 0, 6, 10, '#FF5722'); this.r(ctx, 0, 2, 10, 6, '#FF9800');
            this.r(ctx, 2, 2, 6, 6, '#FFEB3B'); this.r(ctx, 4, 4, 2, 2, '#FFFFFF');
        });
        make('player_iceball', 10, 10, (ctx) => {
            this.r(ctx, 2, 0, 6, 10, '#0288D1'); this.r(ctx, 0, 2, 10, 6, '#4FC3F7');
            this.r(ctx, 2, 2, 6, 6, '#B3E5FC'); this.r(ctx, 4, 4, 2, 2, '#FFFFFF');
        });
        make('player_tanooki_spin', 14, 8, (ctx) => {
            this.r(ctx, 0, 2, 14, 4, '#C68B59'); this.r(ctx, 2, 1, 10, 6, '#8D5524');
            this.r(ctx, 4, 2, 6, 4, '#FFE082'); this.r(ctx, 1, 3, 2, 2, '#FFFFFF');
        });
        // Enemy Mario Projectiles
        make('koopa_shell', 12, 10, (ctx) => {
            this.r(ctx, 1, 1, 10, 7, '#43A047'); this.r(ctx, 3, 0, 6, 3, '#76FF03');
            this.r(ctx, 0, 7, 12, 3, '#FFFFFF'); this.r(ctx, 4, 3, 4, 3, '#1B5E20');
        });
        make('piranha_fire', 8, 8, (ctx) => {
            this.r(ctx, 1, 1, 6, 6, '#FF5722'); this.r(ctx, 2, 2, 4, 4, '#FFEB3B');
        });
        make('shyguy_turnip', 10, 10, (ctx) => {
            this.r(ctx, 4, 0, 2, 3, '#43A047'); this.r(ctx, 2, 3, 6, 6, '#FFFFFF');
            this.r(ctx, 3, 4, 4, 4, '#E1BEE7');
        });
        make('hammer_proj', 10, 10, (ctx) => {
            this.r(ctx, 4, 4, 2, 6, '#8D5524'); this.r(ctx, 1, 0, 8, 5, '#455A64');
            this.r(ctx, 2, 1, 6, 2, '#CFD8DC');
        });
        make('boo_orb', 10, 10, (ctx) => {
            this.r(ctx, 2, 0, 6, 10, '#E1BEE7'); this.r(ctx, 0, 2, 10, 6, '#FFFFFF');
            this.r(ctx, 3, 3, 4, 4, '#BA68C8');
        });
        make('spiny_egg', 10, 10, (ctx) => {
            this.r(ctx, 2, 2, 6, 6, '#D50000'); this.r(ctx, 4, 0, 2, 2, '#FFFFFF');
            this.r(ctx, 0, 4, 2, 2, '#FFFFFF'); this.r(ctx, 8, 4, 2, 2, '#FFFFFF');
            this.r(ctx, 4, 8, 2, 2, '#FFFFFF');
        });
        make('magic_spell', 12, 10, (ctx) => {
            this.r(ctx, 1, 1, 4, 4, '#00E5FF'); this.r(ctx, 6, 1, 4, 4, '#FFEE58');
            this.r(ctx, 3, 5, 5, 4, '#FF1744'); this.r(ctx, 5, 3, 2, 2, '#FFFFFF');
        });
        make('bone_proj', 12, 6, (ctx) => {
            this.r(ctx, 0, 0, 3, 6, '#FFFFFF'); this.r(ctx, 9, 0, 3, 6, '#FFFFFF');
            this.r(ctx, 2, 2, 8, 2, '#ECEFF1');
        });
        make('spike_needle', 10, 5, (ctx) => {
            this.r(ctx, 0, 1, 5, 3, '#D50000'); this.r(ctx, 4, 1, 4, 3, '#CFD8DC');
            this.r(ctx, 8, 2, 2, 1, '#FFFFFF');
        });
        make('bowser_fire', 14, 8, (ctx) => {
            this.r(ctx, 0, 2, 6, 4, '#D50000'); this.r(ctx, 4, 1, 7, 6, '#FF7043');
            this.r(ctx, 9, 2, 5, 4, '#FFEB3B');
        });
    }
};

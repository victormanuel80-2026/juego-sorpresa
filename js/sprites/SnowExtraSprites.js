// ==================== SNOW WORLD EXTRA ENEMIES (5 NEW ENEMIES) ====================
const SnowExtraSprites = {
    generateAll(scene) {
        this.genSnowmanEvil(scene);
        this.genArcticFox(scene);
        this.genWalrus(scene);
        this.genIceGolem(scene);
        this.genYeti(scene);
        this.genProjectiles(scene);
    },

    r(ctx, x, y, w, h, col) {
        ctx.fillStyle = col;
        ctx.fillRect(x, y, w, h);
    },

    makeTriple(scene, baseKey, w, h, pal, r0, r1, r2) {
        const suffixes = ['', '_walk', '_attack'];
        [r0, r1, r2].forEach((rows, idx) => {
            const c = scene.textures.createCanvas(baseKey + suffixes[idx], w, h);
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

    // 1. Snowman Evil (Muñeco de Nieve Malvado - 16x18)
    genSnowmanEvil(scene) {
        this.makeTriple(scene, 'snowman_evil', 16, 18, {
            'W': '#FFFFFF', 'S': '#CFD8DC', 'B': '#1A237E', 'R': '#E53935',
            'O': '#FF6F00', 'K': '#111111', 'C': '#4FC3F7', 'H': '#5D4037'
        }, [
            '.....BBBBBB.....',
            '....BBBBBBBB....',
            '...RRRRRRRRRR...',
            '....WWWWWWWW....',
            '...WWKWKWKWKW...',
            '...WWWWOOOWWW...',
            '....RRRRRRRR....',
            '..HHWWWWWWWWWW..',
            '.H..WWWKWWWW..H.',
            '...WWWWWWWWWW...',
            '...SWWWKWWWSW...',
            '..SWWWWWWWWWWS..',
            '..SWWWWWWWWWWS..',
            '...SSSWWWWSSS...',
            '....SSSSSSSS....'
        ], [
            '.....BBBBBB.....',
            '....BBBBBBBB....',
            '...RRRRRRRRRR...',
            '....WWWWWWWW....',
            '...WWKWKWKWKW...',
            '...WWWWOOOWWW...',
            '....RRRRRRRR....',
            '.H..WWWWWWWW..H.',
            '..HHWWWKWWWW.H..',
            '...WWWWWWWWWW...',
            '..SWWWWKWWWWWS..',
            '..SWWWWWWWWWWS..',
            '...WWWWWWWWWW...',
            '...SSSSSSSSSS...',
            '....SS....SS....'
        ], [
            '.....BBBBBB.....',
            '....BBBBBBBB....',
            '...RRRRRRRRRR...',
            '....WWWWWWWW....',
            '...WWRWWRWWWW...',
            '...WWWWOOOOWW...',
            '....RRRRRRRR..CC',
            '...WWWWWWWWWWCCC',
            '..H.WWWKWWWW.H..',
            '...WWWWWWWWWW...',
            '..SWWWWKWWWWWS..',
            '..SWWWWWWWWWWS..',
            '...SSSWWWWSSS...',
            '....SSSSSSSS....',
            '................'
        ]);
    },

    // 2. Arctic Fox (Zorro Ártico Veloz - 18x14)
    genArcticFox(scene) {
        this.makeTriple(scene, 'arctic_fox', 18, 14, {
            'W': '#FFFFFF', 'L': '#E1F5FE', 'B': '#81D4FA', 'K': '#111111', 'C': '#0288D1', 'S': '#B0BEC5'
        }, [
            '.........WW...WW..',
            '.........WLW.WLW..',
            '..........WWWWWW..',
            '.........WWWCWKW..',
            '..LL.....WWWWWWW..',
            '.LLLWWWWWWWWWWKK..',
            'WWLLWWWWWWWWWWW...',
            '.WW.WWWWWWWWWW....',
            '....WW..WW..WW....',
            '....LL..LL..LL....',
            '....SS..SS..SS....'
        ], [
            '.........WW...WW..',
            '.........WLW.WLW..',
            '..........WWWWWW..',
            '.........WWWCWKW..',
            '.LLL.....WWWWWWW..',
            'WWLLWWWWWWWWWWKK..',
            '.WW.WWWWWWWWWWW...',
            '....WWWWWWWWWW....',
            '...WW..WW...WW....',
            '..SS...SS....SS...',
            '..................'
        ], [
            '..................',
            '..........WW..WW..',
            '.........WWWWWWWW.',
            '........WWWCWKWW..',
            '.LLL...WWWWWWWWKK.',
            'WWWWWWWWWWWWWWW...',
            '.LL.WWWWWWWWWW....',
            '...WW........WW...',
            '..SS..........SS..',
            '..................',
            '..................'
        ]);
    },

    // 3. Walrus Glacial (Morsa Glacial - 20x14)
    genWalrus(scene) {
        this.makeTriple(scene, 'walrus', 20, 14, {
            'B': '#5C6BC0', 'D': '#3949AB', 'L': '#9FA8DA', 'W': '#FFFFFF',
            'K': '#111111', 'C': '#80DEEA', 'S': '#CFD8DC'
        }, [
            '............BBBBB...',
            '...........BBBBBBB..',
            '..........BBBWKBWKB.',
            '...........BBLLLLB..',
            '..DDD...BBBBBW..W...',
            '.BBBBBBBBBBBBW..W...',
            'BBBBBBBBBBBBBBBBBB..',
            'DDBBBBBBBBBBBBBBB...',
            '.DDD.BBBBBBBB.DDD...',
            '.....DD....DD.......',
            '....................'
        ], [
            '............BBBBB...',
            '...........BBBBBBB..',
            '..........BBBWKBWKB.',
            '...........BBLLLLB..',
            '.DDD...BBBBBBW..W...',
            'BBBBBBBBBBBBBW..W...',
            'DDBBBBBBBBBBBBBBBB..',
            '.DDD.BBBBBBBBBBBB...',
            '....DDD..DD...DDD...',
            '....................',
            '....................'
        ], [
            '............BBBBB...',
            '...........BBBBBBB..',
            '..........BBBKWWKWB.',
            '...........BBLLLLB..',
            '.CCCBBBBBBBBBW..WCCC',
            'CCBBBBBBBBBBBB..W.CC',
            '.DDBBBBBBBBBBBBBB...',
            '..DDD..DDDD..DDD....',
            '....................',
            '....................',
            '....................'
        ]);
    },

    // 4. Ice Golem (Gólem de Hielo - 18x19)
    genIceGolem(scene) {
        this.makeTriple(scene, 'ice_golem', 18, 19, {
            'C': '#4FC3F7', 'L': '#E1F5FE', 'D': '#0288D1', 'B': '#01579B', 'W': '#FFFFFF', 'K': '#111111'
        }, [
            '.....CLCCLC.......',
            '....CCCCCCCC......',
            '...CCWWCCWWCC.....',
            '...CCLLCCLLCC.....',
            '..DDCCCCCCCCDD....',
            '.CCLLCCCCCCLLCC...',
            '.CC.CCCCCCCC.CC...',
            'DD..DDCCCCDD..DD..',
            '....CCCCCCCC......',
            '....CC....CC......',
            '....DD....DD......',
            '...BB......BB.....'
        ], [
            '.....CLCCLC.......',
            '....CCCCCCCC......',
            '...CCWWCCWWCC.....',
            '...CCLLCCLLCC.....',
            '.DDDCCCCCCCCDDD...',
            'CC.LLCCCCCCLL.CC..',
            '....CCCCCCCC......',
            '....DDCCCCDD......',
            '...CC......CC.....',
            '...DD......DD.....',
            '..BB........BB....',
            '..................'
        ], [
            '.....CLCCLC.......',
            '....CCCCCCCC......',
            '...CCWWCCWWCC.....',
            '...CCLLCCLLCC.....',
            '..DDCCCCCCCCCCLLLL',
            '..CCLLCCCCCCLLWWW.',
            '....CCCCCCCC..CC..',
            '....DDCCCCDD......',
            '....CC....CC......',
            '....DD....DD......',
            '...BB......BB.....',
            '..................'
        ]);
    },

    // 5. Yeti (Abominable Hombre de las Nieves - 20x20)
    genYeti(scene) {
        this.makeTriple(scene, 'yeti', 20, 20, {
            'W': '#FFFFFF', 'L': '#E1F5FE', 'S': '#90CAF9', 'B': '#1E88E5',
            'K': '#111111', 'R': '#FF5252', 'C': '#4FC3F7'
        }, [
            '....WW..WWWW..WW....',
            '...WWWWWWWWWWWWWW...',
            '..WWWSBWWWWWWSBWWW..',
            '...WWWWKKKKKKWWWW...',
            '...WWWWWWWRWWWWWW...',
            '..WWWWWWWWWWWWWWWW..',
            '.WWWWLLLLLLLLLLWWWW.',
            'WW.WWLLLLLLLLLLWW.WW',
            'WW..WWWWWWWWWWWW..WW',
            'SS...WWW....WWW...SS',
            '.....WWW....WWW.....',
            '....SSS......SSS....'
        ], [
            '....WW..WWWW..WW....',
            '...WWWWWWWWWWWWWW...',
            '..WWWSBWWWWWWSBWWW..',
            '...WWWWKKKKKKWWWW...',
            '...WWWWWWWRWWWWWW...',
            '.WWWWWWWWWWWWWWWWWW.',
            'WW.WWLLLLLLLLLLWW.WW',
            'SS..WWWWWWWWWWWW..SS',
            '.....WWW....WWW.....',
            '....WWW......WWW....',
            '...SSS........SSS...',
            '....................'
        ], [
            '....WW..WWWW..WW....',
            '...WWWWWWWWWWWWWW...',
            '..WWWRRWWWWWWRRWWW..',
            '...WWWKKKKKKKKWWW...',
            '..WWWWKRWWWWWRKWWW..',
            'CWWWWWWWWWWWWWWWWWWC',
            'CW.WWLLLLLLLLLLWW.WC',
            'C...WWWWWWWWWWWW...C',
            '.....WWW....WWW.....',
            '....SSS......SSS....',
            '....................',
            '....................'
        ]);
    },

    genProjectiles(scene) {
        // Carrot Dart (Snowman)
        {
            const c = scene.textures.createCanvas('carrot_dart', 10, 5);
            const ctx = c.getContext();
            this.r(ctx, 0, 1, 2, 3, '#43A047');
            this.r(ctx, 2, 1, 6, 3, '#FF6F00');
            this.r(ctx, 8, 2, 2, 1, '#FFB74D');
            c.refresh();
        }
        // Icicle Projectile (Ice Golem)
        {
            const c = scene.textures.createCanvas('icicle_proj', 12, 6);
            const ctx = c.getContext();
            this.r(ctx, 0, 1, 5, 4, '#0288D1');
            this.r(ctx, 4, 1, 5, 4, '#4FC3F7');
            this.r(ctx, 8, 2, 4, 2, '#FFFFFF');
            c.refresh();
        }
        // Ice Boulder (Yeti)
        {
            const c = scene.textures.createCanvas('ice_boulder', 12, 12);
            const ctx = c.getContext();
            this.r(ctx, 2, 0, 8, 12, '#0288D1');
            this.r(ctx, 0, 2, 12, 8, '#4FC3F7');
            this.r(ctx, 2, 2, 7, 7, '#B3E5FC');
            this.r(ctx, 3, 3, 3, 3, '#FFFFFF');
            c.refresh();
        }
    }
};

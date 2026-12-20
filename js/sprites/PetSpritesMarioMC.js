// ==================== 40 EXTRA PET SPRITES & ANIMATIONS: MARIO (47-66) + MINECRAFT CUBES (67-86) ====================
const PetSpritesMarioMC = {
    generateAll(scene) {
        this.genMarioPets(scene);
        this.genMinecraftCubePets(scene);
    },

    drawMario(scene, id, pal, f0, f1, f2) {
        PetSprites.drawFrames(scene, id, 16, 16, pal, [f0, f1, f2]);
    },

    cube(ctx, x, y, w, h, d, topCol, frontCol, sideCol) {
        MinecraftSprites.cube(ctx, x, y, w, h, d, topCol, frontCol, sideCol);
    },

    r(ctx, x, y, w, h, col) {
        ctx.fillStyle = col;
        ctx.fillRect(x, y, w, h);
    },

    drawCubePet(scene, id, drawFn) {
        [0, 1, 2].forEach(i => {
            const c = scene.textures.createCanvas(`${id}_${i}`, 22, 22);
            drawFn(c.getContext(), i);
            c.refresh();
        });
    },

    // ==================== 20 MARIO PIXEL PETS ====================
    genMarioPets(scene) {
        const simple = (id, pal, a, b, c) => this.drawMario(scene, id, pal, a, b, c);
        simple('yoshi_pet', { G:'#66BB6A', L:'#B2FF59', W:'#FFFFFF', R:'#E53935', K:'#111111', O:'#FF9800' },
            ['....GGGG....','...GGWKGG...','...GGGGGGG..','..RGGGGWW...','..GGGGWWW...','...GGGGW....','...GG..GG...','...OO..OO...'],
            ['....GGGG....','...GGWKGG...','...GGGGGGGR.','..RGGGGWWRRR','..GGGGWWW...','...GGGGW....','..GG....GG..','..OO....OO..'],
            ['....GGGG....','...GGWKGG...','..LGGGGGGG..','..RGGGGWW...','...GGGWWW...','..OO...OO...','............','............']);
        simple('toad_pet', { W:'#FFFFFF', R:'#E53935', S:'#FFE0B2', B:'#1E88E5', K:'#111111', O:'#795548', Y:'#FFD54F' },
            ['..WRRRRWW...','.WWRWWRRWW..','.RRRRWRRRR..','..SSKSSKSS..','...SSSSSS...','..BBWWWWBB..','...WW..WW...','...OO..OO...'],
            ['.WWRRRRWWW..','WWRWWRRWRWW.','.RRRRWRRRR..','..SSKSSKSS..','..YSSSSSS...','..BBWWWWBB..','..WW....WW..','..OO....OO..'],
            ['..WRRRRWW...','.WWRWWRRWW..','.RRRRWRRRR..','..SSKSSKSS..','.SSWWWWWWSS.','..BBWWWWBB..','...OO..OO...','............']);
        simple('mario_pet', { R:'#E53935', B:'#1E88E5', S:'#FFDAB9', Y:'#FFD54F', W:'#FFFFFF', K:'#111111', H:'#5D4037' },
            ['...RRRRRR...','..RRRRRRRR..','..HHSSKSKS..','..HSSSSKK...','..RRRRRRRR..','.WWBBYBBYWW.','...BBBBBB...','..HH....HH..'],
            ['...RRRRRR...','..RRRRRRRR..','..HHSSKSKS..','..HSSSSKK...','.WWRRRRRR...','...BBYBBYWW.','..BB....BB..','.HH......HH.'],
            ['...RRRRRWW..','..RRRRRRWW..','..HHSSKSKS..','..HSSSSKK...','..RRRRRRRR..','..BBYBBYBB..','...BBBBBB...','..HH....HH..']);
        simple('luigi_pet', { G:'#43A047', B:'#1E88E5', S:'#FFDAB9', Y:'#FFD54F', W:'#FFFFFF', K:'#111111', H:'#5D4037' },
            ['...GGGGGG...','..GGGGGGGG..','..HHSSKSKS..','..HSSSSKK...','..GGGGGGGG..','.WWBBYBBYWW.','...BBBBBB...','..HH....HH..'],
            ['...GGGGGG...','..GGGGGGGG..','..HHSSKSKS..','..HSSSSKK...','.WWGGGGGG...','...BBYBBYWW.','..BB....BB..','.HH......HH.'],
            ['...GGGGGG...','..GGGGGGGG..','..HHSSKSKS..','..HSSSSKK...','.WWGGGGGGWW.','...BBYBBY...','..HH....HH..','............']);
        simple('peach_pet', { P:'#FF80AB', p:'#EC407A', Y:'#FFEE58', G:'#FFD54F', S:'#FFDAB9', K:'#111111', B:'#4FC3F7' },
            ['...GGGGGG...','..YYYYYYYY..','..YYSSKSKY..','..YSSSSSSY..','..PPPPPPPP..','.PPpPPBPpPP.','.PPPPPPPPPP.','..pPPPPPPp..'],
            ['..PPGGGGPP..','..YYYYYYYY..','..YYSSKSKY..','..YSSSSSSY..','..PPPPPPPP..','.PPpPPBPpPP.','.PPPPPPPPPP.','..pPPPPPPp..'],
            ['.PPPPPPPPPP.','..YYGGGGYY..','..YYSSKSKY..','..YSSSSSSY..','..PPPPPPPP..','..PpPPBPpP..','.PPPPPPPPPP.','..pPPPPPPp..']);
        simple('daisy_pet', { O:'#FFA726', Y:'#FFEE58', H:'#8D5524', S:'#FFDAB9', K:'#111111', C:'#4FC3F7', G:'#FFD54F' },
            ['...GGGGGG...','..HHHHHHHH..','..HHSSKSKH..','..HSSSSSSH..','..OOOOOOOO..','.OOYOOCOYOO.','.OOOOOOOOOO.','..YOOOOOOY..'],
            ['...GGGGGG...','..HHHHHHHH..','..HHSSKSKH..','..HSSSSSSH..','.YYOOOOOOYY.','..OOYOCOYOO.','.OOOOOOOOOO.','..YOOOOOOY..'],
            ['...YYGGYY...','..HHHHHHHH..','..HHSSKSKH..','..HSSSSSSH..','..OOOOOOOO..','.OOYOCOYOOO.','..OOOOOOOO..','..YOOOOOOY..']);
        simple('rosalina_pet', { C:'#80DEEA', Y:'#FFF59D', G:'#FFD54F', S:'#FFDAB9', K:'#111111', W:'#FFFFFF' },
            ['...GGGGGG...','..YYYYYYYY..','..YYSSKSKY..','..YSSSSSSY..','..CCCCCCCC..','.CCWCCCCWCC.','.CCCCCCCCCC.','..CCCCCCCC..'],
            ['..WGGGGGGW..','..YYYYYYYY..','..YYSSKSKY..','..YSSSSSSY..','..CCCCCCCC..','.CCWCCCCWCC.','..CCCCCCCC..','...WCCCCW...'],
            ['.WWGGGGGGWW.','..YYYYYYYY..','..YYSSKSKY..','..YSSSSSSY..','.WCCCCCCCCW.','.CCCCCCCCCC.','..CCCCCCCC..','...WW..WW...']);
        simple('luma_pet', { Y:'#FFEE58', G:'#FFD54F', W:'#FFFFFF', K:'#111111' },
            ['.....YY.....','...YYYYYY...','..YYWKWWKY..','.YYYYYYYYYY.','...YYYYYY...','..GG....GG..','............','............'],
            ['.....YY.....','..GGYYYYGG..','..YYWKWWKY..','YYYYYYYYYYYY','...YYYYYY...','..YY....YY..','............','............'],
            ['..W..YY..W..','...YYYYYY...','..YYWKWKWY..','.GGGGGGGGGG.','...YYYYYY...','....YYYY....','............','............']);
        simple('toadette_pet', { P:'#F48FB1', W:'#FFFFFF', S:'#FFE0B2', R:'#EC407A', K:'#111111', O:'#795548' },
            ['..WPPPPWW...','PPWPPWPPWPP.','.PPPPWPPPP..','..SSKSSKSS..','...SSSSSS...','..RRPPPPRR..','...WW..WW...','...OO..OO...'],
            ['PPWPPPPWPP..','.WPPWPPWPP..','.PPPPWPPPP..','..SSKSSKSS..','..SSSSSSS...','..RRPPPPRR..','..WW....WW..','..OO....OO..'],
            ['..WPPPPWW...','PPWPPWPPWPP.','.PPPPWPPPP..','..SSKSSKSS..','.SSPPPPPPSS.','..RRPPPPRR..','...OO..OO...','............']);
        simple('cappy_pet', { W:'#FFFFFF', R:'#E53935', B:'#4FC3F7', K:'#111111', C:'#CFD8DC' },
            ['...WWWWWW...','..WWWWWWWW..','.WBBWWBBWWW.','.WWKWWKWWWW.','RRRRRRRRRRRR','..CCCCCCCC..','............','............'],
            ['..WWWWWWWW..','.WWWWWWWWWW.','.WBBWWBBWWW.','.WWKWWKWWWW.','RRRRRRRRRRRR','...CCCCCC...','............','............'],
            ['...WWWWWW...','.WWWWWWWWWW.','.WKWBBWKBWW.','RRRRRRRRRRRR','.WWCCCCCCWW.','............','............','............']);
        simple('wario_pet', { Y:'#FDD835', P:'#8E24AA', S:'#FFDAB9', W:'#FFFFFF', K:'#111111', G:'#43A047', H:'#5D4037' },
            ['...YYYYYY...','..YYYYYYYY..','..HHSSKSKS..','..HSSPPKK...','..YYYYYYYY..','.WWPPYPPYWW.','...PPPPPP...','..GG....GG..'],
            ['...YYYYYY...','..YYYYYYYY..','..HHSSKSKS..','..HSSPPKK...','.WWYYYYYYYY.','...PPYPPYWW.','..PP....PP..','.GG......GG.'],
            ['..YYYYYYYY..','.YYYYYYYYYY.','..HHSSKSKS..','..HSSPPKK...','.WWYYYYYYWW.','..PPYPPYPP..','...GGGGGG...','............']);
        simple('waluigi_pet', { P:'#7E57C2', D:'#212121', S:'#FFDAB9', W:'#FFFFFF', K:'#111111', O:'#FF9800', R:'#E53935' },
            ['...PPPPPP...','..PPPPPPPP..','...SSKSKS...','...SSRRKK...','...PPPPPP...','.WWDDPDDPWW.','...DD..DD...','...OO..OO...'],
            ['...PPPPPP...','..PPPPPPPP..','...SSKSKS...','...SSRRKK...','.WWPPPPPP...','...DD..DDWW.','..DD....DD..','..OO....OO..'],
            ['...PPPPPP...','..PPPPPPPP..','...SSKSKS...','...SSRRKK...','.WWPPPPPPWW.','...DD..DD...','..OO....OO..','............']);
        simple('bowser_jr_pet', { G:'#66BB6A', W:'#FFFFFF', R:'#E53935', Y:'#FFEE58', C:'#CFD8DC', K:'#111111', O:'#FF7043' },
            ['....GGOO....','...GGWKGG...','...GGGGGG...','..WWWWWWWW..','.CCCRRRRCCC.','.CCCCWWCCCC.','..CCCCCCCC..','...YY..YY...'],
            ['....GGOO....','...GGWKGG...','...GGGGGG...','..WWWWWWWW..','CCCCRRRRCCCC','.CCCCWWCCCC.','..CCCCCCCC..','..YY....YY..'],
            ['..Y.GGOO.Y..','...GGWKGG...','...GGGGGG...','..WWWWWWWW..','.CCCRRRRCCC.','..CCCWWCCC..','...CCCCCC...','...YY..YY...']);
        simple('baby_yoshi_pet', { B:'#4FC3F7', L:'#E1F5FE', W:'#FFFFFF', K:'#111111', O:'#FF9800' },
            ['....BBBB....','...BBWKBB...','...BBBBBB...','...BBLBBB...','...BB..BB...','...OO..OO...','............','............'],
            ['...BBBBBB...','..BBBWKBBB..','..BBBBBBBB..','..BBLLLLBB..','...BB..BB...','...OO..OO...','............','............'],
            ['..BBBBBBBB..','.BBBWKKWBBB.','.BBBBBBBBBB.','.BBLLLLLLBB.','..BBBBBBBB..','...OO..OO...','............','............']);
        simple('poochy_pet', { O:'#FFB74D', W:'#FFFFFF', R:'#E53935', K:'#111111', P:'#FF80AB', B:'#795548' },
            ['..OO...OO...','.OOOOOOOO...','.OWKOWKOO...','..OOPPOOO...','..WWWWWWW...','..BB...BB...','..BB...BB...','............'],
            ['..OO...OO...','.OOOOOOOO...','.OWKOWKOO...','..OOPPOOO...','.WWWWWWWWW..','.BB.....BB..','............','............'],
            ['...OO.OO....','.OOOOOOOO...','.OWKOWKOO...','..OOPPPPO...','..WWWWWWW...','..BB...BB...','...B...B....','............']);
        simple('boo_pet', { W:'#FFFFFF', L:'#CFD8DC', K:'#111111', P:'#FF80AB', R:'#E53935' },
            ['...WWWWWW...','..WWWWWWWW..','.WWWKWWKWWW.','.WWWPPPPWWW.','.WWWWWWWWWW.','..LLWWWWLL..','...LLLLLL...','............'],
            ['...WWWWWW...','..WWWWWWWW..','.WWLLWWLLWW.','.WWLLLLLLWW.','.WWWWWWWWWW.','..LLWWWWLL..','...LLLLLL...','............'],
            ['...WWWWWW...','..WWWWWWWW..','.WWWKWWKWWW.','.WWWRRPRWWW.','.WWWWWWWWWW.','..LLWWWWLL..','............','............']);
        simple('shyguy_pet', { R:'#E53935', W:'#FFFFFF', K:'#111111', B:'#1E88E5', O:'#795548' },
            ['...RRRRRR...','..RWWWWWW...','..RWKWWKW...','..RWWKWWW...','..RRRRRRR...','..BB...BB...','..OO...OO...','............'],
            ['...RRRRRR...','..RWWWWWW...','..RWKWWKW...','..RWWKWWW...','.RRRRRRRRR..','.BB.....BB..','.OO.....OO..','............'],
            ['...RRRRRR...','..RWWWWWW...','..RWKWWKW...','..RWWKWWW...','..RRRRRRR...','...BB.BB....','...OO.OO....','............']);
        simple('koopa_pet', { G:'#43A047', L:'#76FF03', Y:'#FFEE58', W:'#FFFFFF', K:'#111111', O:'#FF9800' },
            ['.....YYYY...','....YYWKY...','...YYGGGG...','..YYGLLGG...','..YYGGGGG...','...YY..GG...','..OO...OO...','............'],
            ['.....YYYY...','....YYWKY...','...YYGGGG...','..YYGLLGG...','..YYGGGGG...','..YY...GG...','.OO.....OO..','............'],
            ['............','..GGGGGGG...','.GGLLGLLGG..','.GGGGGGGGG..','.WWWWWWWWW..','..GGGGGGG...','............','............']);
        simple('lakitu_pet', { Y:'#FFEE58', G:'#43A047', W:'#FFFFFF', K:'#111111', C:'#B3E5FC' },
            ['....YYYYY...','...YYWKWY...','...YYYYYY...','..GGYYYYGG..','.WWWWWWWWWW.','WWCCWWWWCCWW','.WWWWWWWWWW.','..CCCCCCCC..'],
            ['....YYYYY...','...YYWKWY...','...YYYYYY...','..GGYYYYGG..','WWWWWWWWWWWW','.WCCWWWWCCW.','..WWWWWWWW..','...CCCCCC...'],
            ['..Y.YYYYY.Y.','...YYWKWY...','...YYYYYY...','..GGYYYYGG..','.WWWWWWWWWW.','WWCCWWWWCCWW','.WWWWWWWWWW.','..CCCCCCCC..']);
        simple('golden_star_pet', { Y:'#FFEE58', G:'#FFD54F', W:'#FFFFFF', K:'#111111', C:'#00E5FF', P:'#FF80AB' },
            ['.....YY.....','....YYYY....','.YYYYYYYYYY.','..YYKYYKYY..','..YYYYYYYY..','..YYY..YYY..','.GG......GG.','............'],
            ['.....CC.....','....CCCC....','.CCCCCCCCCC.','..CCKCCKCC..','..CCCCCCCC..','..CCC..CCC..','.YY......YY.','............'],
            ['.....PP.....','....PPPP....','.PPPPPPPPPP.','..PPKPPKPP..','..PPPPPPPP..','..PPP..PPP..','.WW......WW.','............']);
    },

    // ==================== 20 MINECRAFT 3D-SHADED VOXEL CUBE PETS ====================
    genMinecraftCubePets(scene) {
        const face = (ctx, x, y, col, w, h) => this.r(ctx, x, y, w || 2, h || 2, col);

        this.drawCubePet(scene, 'mc_wolf_pet', (ctx, i) => {
            this.cube(ctx, 4, 10 - (i === 1 ? 1 : 0), 12, 7, 3, '#ECEFF1', '#CFD8DC', '#90A4AE');
            this.cube(ctx, 5, 5, 10, 7, 2, '#FFFFFF', '#ECEFF1', '#B0BEC5');
            this.r(ctx, 6, 11, 8, 2, '#E53935'); // red collar
            face(ctx, 7, 7, '#111111'); face(ctx, 11, 7, '#111111');
            face(ctx, 9, 9, '#212121');
            this.cube(ctx, i === 1 ? 16 : 15, 11 - (i === 2 ? 2 : 0), 4, 3, 1, '#FFFFFF', '#CFD8DC', '#90A4AE');
        });
        this.drawCubePet(scene, 'mc_cat_pet', (ctx, i) => {
            this.cube(ctx, 5, 11, 10, 6, 3, '#FFB74D', '#FF9800', '#E65100');
            this.cube(ctx, 5, 5, 10, 7, 2, '#FFE0B2', '#FFA726', '#EF6C00');
            face(ctx, 7, 7, '#64DD17'); face(ctx, 11, 7, '#64DD17');
            face(ctx, 9, 9, '#F48FB1', 2, 1);
            this.cube(ctx, 15, i === 2 ? 7 : 10, 3, 6, 1, '#FFCC80', '#FF9800', '#E65100');
        });
        this.drawCubePet(scene, 'mc_axolotl_pet', (ctx, i) => {
            this.cube(ctx, 4, 10, 12, 6, 3, '#FF80AB', '#F48FB1', '#EC407A');
            this.cube(ctx, 5, 5, 10, 7, 2, '#FFB6C1', '#FF80AB', '#D81B60');
            this.r(ctx, 2, i === 1 ? 6 : 7, 3, 3, '#EC407A');
            this.r(ctx, 15, i === 1 ? 6 : 7, 3, 3, '#EC407A');
            face(ctx, 7, 8, '#111111', 2, 1); face(ctx, 12, 8, '#111111', 2, 1);
        });
        this.drawCubePet(scene, 'mc_bee_pet', (ctx, i) => {
            this.cube(ctx, 5, 8, 12, 9, 3, '#FFEE58', '#FFD54F', '#FFA000');
            this.r(ctx, 9, 8, 2, 9, '#212121'); this.r(ctx, 13, 8, 2, 9, '#212121');
            this.cube(ctx, 5, i === 1 ? 4 : 5, 6, 3, 1, '#FFFFFF', '#E1F5FE', '#B3E5FC');
            face(ctx, 6, 11, '#00E5FF', 2, 2);
        });
        this.drawCubePet(scene, 'mc_pig_pet', (ctx, i) => {
            this.cube(ctx, 4, 10, 12, 7, 3, '#FFB6C1', '#F48FB1', '#EC407A');
            this.cube(ctx, 5, 5, 10, 7, 2, '#FFC1E3', '#F48FB1', '#D81B60');
            face(ctx, 8, 9, '#EC407A', 4, 2);
            face(ctx, 6, 7, '#111111', 2, 1); face(ctx, 12, 7, '#111111', 2, 1);
            if (i === 1) this.cube(ctx, 15, 12, 3, 3, 1, '#76FF03', '#FF7043', '#E65100');
        });
        this.drawCubePet(scene, 'mc_sheep_pet', (ctx, i) => {
            const cols = [
                ['#FFFFFF', '#ECEFF1', '#B0BEC5'],
                ['#80DEEA', '#29B6F6', '#0288D1'],
                ['#FF80AB', '#AB47BC', '#6A1B9A']
            ][i];
            this.cube(ctx, 4, 9, 13, 9, 3, cols[0], cols[1], cols[2]);
            this.cube(ctx, 6, 6, 8, 7, 2, '#FFE0B2', '#F5CBA7', '#BA8D68');
            face(ctx, 7, 8, '#111111', 1, 2); face(ctx, 11, 8, '#111111', 1, 2);
        });
        this.drawCubePet(scene, 'mc_cow_pet', (ctx, i) => {
            this.cube(ctx, 4, 10, 12, 8, 3, '#8D6E63', '#6D4C41', '#4E342E');
            this.r(ctx, 6, 12, 4, 3, '#ECEFF1'); this.r(ctx, 12, 13, 3, 3, '#ECEFF1');
            this.cube(ctx, 5, i === 1 ? 6 : 5, 10, 7, 2, '#A1887F', '#795548', '#4E342E');
            face(ctx, 7, 8, '#111111', 2, 1); face(ctx, 12, 8, '#111111', 2, 1);
            face(ctx, 8, 10, '#CFD8DC', 4, 2);
        });
        this.drawCubePet(scene, 'mc_chicken_pet', (ctx, i) => {
            this.cube(ctx, 6, 9, 9, 8, 3, '#FFFFFF', '#ECEFF1', '#B0BEC5');
            this.cube(ctx, 7, 5, 7, 6, 2, '#FFFFFF', '#ECEFF1', '#CFD8DC');
            this.r(ctx, 9, 8, 3, 2, '#FFB300'); this.r(ctx, 9, 10, 2, 2, '#E53935');
            face(ctx, 8, 6, '#111111', 1, 1); face(ctx, 12, 6, '#111111', 1, 1);
            if (i > 0) this.cube(ctx, 2, 9, 4, 5, 1, '#FFFFFF', '#CFD8DC', '#90A4AE');
        });
        this.drawCubePet(scene, 'mc_fox_pet', (ctx, i) => {
            this.cube(ctx, 4, 10, 12, 7, 3, '#FF8A65', '#FF5722', '#BF360C');
            this.cube(ctx, 5, i === 2 ? 7 : 5, 10, 7, 2, '#FFA726', '#F4511E', '#BF360C');
            face(ctx, 6, 9, '#FFFFFF', 8, 2);
            face(ctx, 7, 7, '#111111', 2, 1); face(ctx, 12, 7, '#111111', 2, 1);
            this.cube(ctx, 16, 11, 4, 4, 1, '#FFFFFF', '#FF7043', '#D84315');
        });
        this.drawCubePet(scene, 'mc_panda_pet', (ctx, i) => {
            this.cube(ctx, 4, 10, 12, 8, 3, '#FFFFFF', '#ECEFF1', '#90A4AE');
            this.r(ctx, 4, 10, 12, 3, '#212121');
            this.cube(ctx, 5, 4, 10, 8, 2, '#FFFFFF', '#ECEFF1', '#B0BEC5');
            face(ctx, 6, 7, '#212121', 3, 2); face(ctx, 11, 7, '#212121', 3, 2);
            if (i === 1) this.cube(ctx, 15, 12, 2, 6, 1, '#B2FF59', '#66BB6A', '#2E7D32');
        });
        this.drawCubePet(scene, 'mc_iron_golem_pet', (ctx, i) => {
            this.cube(ctx, 5, 10, 11, 9, 3, '#ECEFF1', '#B0BEC5', '#607D8B');
            this.cube(ctx, 6, 4, 9, 7, 2, '#FFFFFF', '#CFD8DC', '#78909C');
            face(ctx, 7, 7, '#E53935', 2, 1); face(ctx, 11, 7, '#E53935', 2, 1);
            if (i === 2) {
                this.r(ctx, 16, 11, 2, 5, '#43A047');
                this.cube(ctx, 15, 8, 4, 3, 1, '#FF8A80', '#E53935', '#B71C1C');
            }
        });
        this.drawCubePet(scene, 'mc_parrot_pet', (ctx, i) => {
            this.cube(ctx, 7, 9, 8, 9, 2, '#4FC3F7', '#0288D1', '#01579B');
            this.cube(ctx, 7, 4, 8, 6, 2, '#00E5FF', '#03A9F4', '#0277BD');
            this.r(ctx, 9, 7, 3, 2, '#FFEE58');
            this.cube(ctx, 3, i === 1 ? 8 : 10, 4, 6, 1, '#FF5252', '#E53935', '#B71C1C');
        });
        this.drawCubePet(scene, 'mc_dolphin_pet', (ctx) => {
            this.cube(ctx, 4, 9, 13, 6, 3, '#81D4FA', '#4FC3F7', '#0288D1');
            this.cube(ctx, 16, 11, 4, 3, 1, '#B3E5FC', '#81D4FA', '#0277BD');
            this.r(ctx, 5, 13, 11, 2, '#E1F5FE');
            face(ctx, 7, 11, '#111111', 2, 1);
        });
        this.drawCubePet(scene, 'mc_turtle_pet', (ctx) => {
            this.cube(ctx, 3, 10, 14, 7, 3, '#81C784', '#43A047', '#1B5E20');
            this.cube(ctx, 15, 11, 5, 5, 2, '#A5D6A7', '#66BB6A', '#2E7D32');
            face(ctx, 17, 12, '#111111', 1, 1);
        });
        this.drawCubePet(scene, 'mc_llama_pet', (ctx) => {
            this.cube(ctx, 4, 11, 12, 7, 3, '#FFF3E0', '#FFE0B2', '#D7A561');
            this.r(ctx, 7, 11, 6, 7, '#29B6F6'); this.r(ctx, 9, 11, 2, 7, '#FFEE58');
            this.cube(ctx, 11, 4, 6, 8, 2, '#FFF8E1', '#FFE0B2', '#C89B6E');
            face(ctx, 12, 6, '#111111', 1, 1); face(ctx, 15, 6, '#111111', 1, 1);
        });
        this.drawCubePet(scene, 'mc_allay_pet', (ctx, i) => {
            this.cube(ctx, 7, 10, 7, 7, 2, '#80D8FF', '#00B0FF', '#0081CB');
            this.cube(ctx, 6, 4, 9, 7, 2, '#B3E5FC', '#40C4FF', '#0091EA');
            face(ctx, 8, 7, '#FFFFFF', 2, 2); face(ctx, 12, 7, '#FFFFFF', 2, 2);
            this.cube(ctx, 1, i === 1 ? 7 : 9, 5, 4, 1, '#E1F5FE', '#4FC3F7', '#0288D1');
            this.cube(ctx, 15, i === 1 ? 7 : 9, 5, 4, 1, '#E1F5FE', '#4FC3F7', '#0288D1');
        });
        this.drawCubePet(scene, 'mc_sniffer_pet', (ctx) => {
            this.cube(ctx, 3, 9, 14, 9, 3, '#43A047', '#2E7D32', '#1B5E20');
            this.cube(ctx, 5, 11, 10, 6, 2, '#FF8A80', '#D32F2F', '#9A0007');
            this.cube(ctx, 14, 10, 5, 5, 2, '#FFD54F', '#FFA000', '#E65100');
        });
        this.drawCubePet(scene, 'mc_creeper_pet', (ctx, i) => {
            const cTop = i === 2 ? '#FFFFFF' : '#76FF03';
            const cFront = i === 2 ? '#ECEFF1' : '#43A047';
            const cSide = i === 2 ? '#B0BEC5' : '#1B5E20';
            this.cube(ctx, 6, 11, 8, 8, 2, cTop, cFront, cSide);
            this.cube(ctx, 5, 4, 10, 8, 2, cTop, cFront, cSide);
            face(ctx, 7, 6, '#111111'); face(ctx, 11, 6, '#111111');
            face(ctx, 8, 8, '#111111', 4, 2);
        });
        this.drawCubePet(scene, 'mc_enderman_pet', (ctx, i) => {
            this.cube(ctx, 8, 12, 4, 8, 1, '#424242', '#111111', '#000000');
            this.cube(ctx, 6, 5, 9, 8, 2, '#424242', '#111111', '#000000');
            face(ctx, 7, 8, i === 2 ? '#FFFFFF' : '#E040FB', 2, 1);
            face(ctx, 12, 8, i === 2 ? '#FFFFFF' : '#E040FB', 2, 1);
        });
        this.drawCubePet(scene, 'mc_ender_dragon_pet', (ctx, i) => {
            this.cube(ctx, 6, 9, 10, 7, 3, '#424242', '#212121', '#000000');
            this.cube(ctx, 7, 4, 8, 6, 2, '#546E7A', '#212121', '#000000');
            face(ctx, 9, 6, '#E040FB', 2, 1); face(ctx, 12, 6, '#E040FB', 2, 1);
            this.cube(ctx, 1, i === 1 ? 5 : 8, 5, 4, 1, '#6A1B9A', '#311B92', '#000000');
            this.cube(ctx, 16, i === 1 ? 5 : 8, 5, 4, 1, '#6A1B9A', '#311B92', '#000000');
        });
    },

    // ==================== 40 DISTINCT ANIMATION BEHAVIORS ====================
    stepMarioMCBehavior(scene, sprite, pet, state, delta, ax, ay, isPreview) {
        const t = state.timer * 0.001;
        const s = state.baseScale;
        const id = pet.id;
        sprite.setAlpha(1);
        sprite.setAngle(0);
        sprite.clearTint();

        if (!pet.animType.startsWith('m_') && !pet.animType.startsWith('mc_')) return false;

        const isMC = pet.animType.startsWith('mc_');
        const drawScale = isMC ? s * 0.85 : s;
        const f = Math.floor(t * (isMC ? 5 : 6)) % 3;
        sprite.setTexture(`${id}_${f}`);

        // Group unique motions per pet ID!
        switch (pet.animType) {
            case 'm_yoshi_hop':
            case 'm_toad_bounce':
            case 'm_mario_fist':
            case 'm_luigi_flutter':
                sprite.y = ay - Math.abs(Math.sin(t * (id === 'luigi_pet' ? 4.2 : 6.0))) * (id === 'luigi_pet' ? 22 : 14);
                sprite.x = ax + (isPreview ? Math.sin(t * 2.5) * 10 : 0);
                if (state.particleTimer > 420) {
                    state.particleTimer = 0;
                    const col = id === 'mario_pet' ? 0xFFD700 : (id === 'yoshi_pet' ? 0x76FF03 : 0xFFFFFF);
                    PetAnimator.spawnSpark(scene, sprite.x, sprite.y - 14, col, Phaser.Math.Between(-12, 12), -20, 350);
                }
                break;
            case 'm_peach_parasol':
            case 'm_rosalina_orbit':
            case 'm_luma_spin':
            case 'm_lakitu_cloud':
                sprite.y = ay - 12 + Math.sin(t * 3.0) * 9;
                sprite.x = ax + Math.sin(t * 2.0) * (isPreview ? 16 : 8);
                sprite.setAngle(id === 'luma_pet' ? t * 180 : Math.sin(t * 3) * 8);
                if (state.particleTimer > 280) {
                    state.particleTimer = 0;
                    PetAnimator.spawnSpark(scene, sprite.x, sprite.y + 8, id === 'peach_pet' ? 0xFF80AB : 0xFFEE58, Phaser.Math.Between(-10, 10), 10, 380);
                }
                break;
            case 'm_daisy_twirl':
            case 'm_toadette_dance':
            case 'm_cappy_boomerang':
            case 'm_koopa_shell':
                sprite.y = ay - Math.abs(Math.sin(t * 6)) * 6;
                sprite.x = ax + Math.sin(t * 4) * (isPreview ? 18 : 10);
                sprite.setAngle((id === 'cappy_pet' || id === 'koopa_pet') ? t * 420 : Math.sin(t * 8) * 12);
                break;
            case 'm_wario_charge':
            case 'm_waluigi_strut':
            case 'm_poochy_zoom':
            case 'm_shy_hover':
                sprite.x = ax + Math.sin(t * 5.5) * (isPreview ? 18 : 12);
                sprite.y = ay - Math.abs(Math.sin(t * 8)) * 8;
                break;
            case 'm_bjr_copter':
            case 'm_babyy_bubble':
                sprite.y = ay - 10 + Math.sin(t * 3.8) * 8;
                sprite.x = ax + Math.cos(t * 2.2) * (isPreview ? 12 : 6);
                if (state.particleTimer > 320) {
                    state.particleTimer = 0;
                    PetAnimator.spawnSpark(scene, sprite.x + 8, sprite.y - 6, 0x80DEEA, 10, -20, 420);
                }
                break;
            case 'm_boo_shy':
                sprite.setAlpha(0.45 + Math.abs(Math.sin(t * 2.8)) * 0.55);
                sprite.y = ay - 10 + Math.sin(t * 3.5) * 7;
                sprite.x = ax + Math.sin(t * 1.8) * 8;
                break;
            case 'm_star_rainbow': {
                const rCols = [0xFFEE58, 0x00E5FF, 0xFF80AB, 0x76FF03];
                sprite.setTint(rCols[Math.floor(t * 8) % 4]);
                sprite.setAngle(t * 240);
                sprite.y = ay - 12 + Math.sin(t * 4) * 8;
                sprite.x = ax;
                if (state.particleTimer > 180) {
                    state.particleTimer = 0;
                    PetAnimator.spawnSpark(scene, sprite.x + Phaser.Math.Between(-12, 12), sprite.y, rCols[Math.floor(t * 10) % 4], 0, -18, 350);
                }
                break;
            }
            // Minecraft Cube Pet Animations
            case 'mc_bee_buzz':
            case 'mc_allay_float':
            case 'mc_parrot_bob':
            case 'mc_dragon_fly':
                sprite.x = ax + Math.sin(t * 3.2) * (isPreview ? 18 : 10);
                sprite.y = ay - 14 + Math.sin(t * 6.4) * 8;
                if (state.particleTimer > 260) {
                    state.particleTimer = 0;
                    const c = id === 'mc_ender_dragon_pet' ? 0xE040FB : (id === 'mc_bee_pet' ? 0xFFD54F : 0x4FC3F7);
                    PetAnimator.spawnSpark(scene, sprite.x, sprite.y + 8, c, -10, -14, 380);
                }
                break;
            case 'mc_axo_swim':
            case 'mc_dolphin_arc':
                sprite.y = ay - 10 - Math.abs(Math.sin(t * 3.8)) * (id === 'mc_dolphin_arc' ? 18 : 6);
                sprite.x = ax + Math.cos(t * 2.5) * (isPreview ? 14 : 8);
                sprite.setAngle(Math.sin(t * 4) * 12);
                break;
            case 'mc_sheep_rainbow': {
                const jCols = [0xFF5252, 0xFFEE58, 0x76FF03, 0x00E5FF, 0xE040FB];
                sprite.setTint(jCols[Math.floor(t * 5) % 5]);
                sprite.y = ay - Math.abs(Math.sin(t * 5)) * 6;
                sprite.x = ax;
                break;
            }
            case 'mc_ender_blink':
                sprite.setAlpha(Math.sin(t * 4) > 0.65 ? 0.3 : 1);
                sprite.x = ax + (Math.sin(t * 4) > 0.65 ? (isPreview ? 18 : 14) : 0);
                sprite.y = ay - 10 + Math.sin(t * 3) * 6;
                if (state.particleTimer > 240) {
                    state.particleTimer = 0;
                    PetAnimator.spawnSpark(scene, sprite.x, sprite.y, 0xE040FB, Phaser.Math.Between(-16, 16), -16, 360);
                }
                break;
            case 'mc_creeper_puff':
                sprite.y = ay - Math.abs(Math.sin(t * 5)) * 6;
                sprite.setScale(drawScale * (1 + (f === 2 ? 0.14 : 0)));
                if (f === 2 && state.particleTimer > 280) {
                    state.particleTimer = 0;
                    PetAnimator.spawnSpark(scene, sprite.x, sprite.y - 12, 0x76FF03, Phaser.Math.Between(-18, 18), -18, 350);
                }
                return true;
            case 'mc_panda_roll':
            case 'mc_fox_dive':
                sprite.y = ay - Math.abs(Math.sin(t * 4)) * 16;
                sprite.setAngle(id === 'mc_panda_pet' ? t * 240 : Math.sin(t * 4) * 20);
                sprite.x = ax + Math.sin(t * 2.5) * 10;
                break;
            case 'mc_wolf_shake':
                sprite.x = ax + Math.sin(t * 14) * 3;
                sprite.y = ay - Math.abs(Math.sin(t * 6)) * 7;
                break;
            case 'mc_cat_paw':
                sprite.y = ay - Math.abs(Math.sin(t * 4)) * 4;
                sprite.x = ax + Math.sin(t * 1.8) * (isPreview ? 10 : 5);
                sprite.setAngle(Math.sin(t * 4) * 5);
                break;
            case 'mc_pig_trot':
                sprite.x = ax + Math.sin(t * 3.8) * (isPreview ? 14 : 8);
                sprite.y = ay - Math.abs(Math.sin(t * 9)) * 6;
                break;
            case 'mc_cow_nod':
                sprite.y = ay - Math.abs(Math.sin(t * 3)) * 3;
                sprite.setAngle(Math.sin(t * 2.5) * 9);
                sprite.x = ax;
                break;
            case 'mc_chicken_flap':
                sprite.y = ay - 8 - Math.abs(Math.sin(t * 7)) * 10;
                sprite.x = ax + Math.sin(t * 2.5) * 10;
                break;
            case 'mc_golem_flower':
                sprite.y = ay - Math.abs(Math.sin(t * 2.8)) * 4;
                sprite.x = ax;
                if (f === 2 && state.particleTimer > 380) {
                    state.particleTimer = 0;
                    PetAnimator.spawnSpark(scene, sprite.x + 14, sprite.y - 8, 0xFF5252, 8, -18, 420);
                }
                break;
            case 'mc_turtle_glide':
                sprite.x = ax + Math.sin(t * 1.4) * (isPreview ? 14 : 8);
                sprite.y = ay + 2 - Math.abs(Math.sin(t * 2.4)) * 3;
                break;
            case 'mc_llama_hop':
                sprite.y = ay - Math.abs(Math.sin(t * 4.5)) * 12;
                sprite.x = ax + Math.sin(t * 2) * 8;
                break;
            case 'mc_sniffer_sniff':
                sprite.y = ay + 2;
                sprite.x = ax + Math.sin(t * 2) * 10;
                if (state.particleTimer > 360) {
                    state.particleTimer = 0;
                    PetAnimator.spawnSpark(scene, sprite.x + 10, sprite.y + 4, 0x76FF03, 6, -16, 400);
                }
                break;
            default:
                sprite.y = ay - Math.abs(Math.sin(t * 5.2)) * 8;
                sprite.x = ax + (isPreview ? Math.sin(t * 2.2) * 10 : 0);
                break;
        }
        sprite.setScale(drawScale);
        return true;
    }
};

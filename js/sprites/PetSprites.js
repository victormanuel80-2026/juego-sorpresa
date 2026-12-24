// ==================== 20 COLLECTIBLE PETS SPRITE FRAMES & UNIQUE ANIMATORS ====================
const PetSprites = {
    generateAll(scene) {
        this.genGolden(scene);
        this.genShihTzu(scene);
        this.genGoldCat(scene);
        this.genFox(scene);
        this.genSquirrelPet(scene);
        this.genCupcakePet(scene);
        this.genSpongeBob(scene);
        this.genPatrick(scene);
        this.genGary(scene);
        this.genTungTung(scene);
        this.genPenguinPet(scene);
        this.genPolarBearPet(scene);
        this.genAxolotl(scene);
        this.genJigglypuff(scene);
        this.genCapybara(scene);
        this.genCamelPet(scene);
        this.genEevee(scene);
        this.genCharmander(scene);
        this.genTralalero(scene);
        this.genPikachu(scene);
        if (typeof SimpsonCartoonSprites === 'undefined') {
            this.genSantasLittleHelper(scene);
            this.genSnowball2(scene);
            this.genSpiderPig(scene);
            this.genBlinky(scene);
            this.genHomerPet(scene);
        }
    },

    drawFrames(scene, baseKey, w, h, pal, frames) {
        frames.forEach((rows, idx) => {
            const c = scene.textures.createCanvas(`${baseKey}_${idx}`, w, h);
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

    // 1. Perro Golden (16x16)
    genGolden(scene) {
        const pal = {
            'G': '#F4A261', 'L': '#FFD166', 'D': '#C97B38', 'K': '#1A1A1A',
            'P': '#FF4D6D', 'W': '#FFFFFF', 'R': '#FF758F'
        };
        this.drawFrames(scene, 'golden', 16, 16, pal, [
            [
                '................',
                '.........DDDD...',
                '........DGLLGD..',
                '........DGKGLK..',
                '........DLLLLL..',
                '.GG......DDDD...',
                '..GG....GGGGG...',
                '...GGGGGGGGGG...',
                '...GLLLLLLLLG...',
                '...GGGGGGGGGG...',
                '....GG....GG....',
                '....GG....GG....',
                '....LL....LL....',
                '................',
                '................',
                '................'
            ],
            [
                '................',
                '...GG....DDDD...',
                '..GG....DGLLGD..',
                '........DGKGLK..',
                '........DLLLRR..',
                '........GDDDD...',
                '..GGGGGGGGGGG...',
                '...GGGGGGGGGG...',
                '...GLLLLLLLLG...',
                '....GGGGGGGG....',
                '...GG......GG...',
                '..LL........LL..',
                '................',
                '................',
                '................',
                '................'
            ],
            [
                '..GG.....DDDD...',
                '.GG.....DGLLGD..',
                '........DGKGLK..',
                '........DLLWRR..',
                '........GDDDR...',
                '...GGGGGGGGGG...',
                '...GLLLLLLLLG...',
                '....GGGGGGGG....',
                '..GG........GG..',
                '.LL..........LL.',
                '................',
                '................',
                '................',
                '................',
                '................',
                '................'
            ]
        ]);
    },

    // 2. Perro Shih Tzu (16x16)
    genShihTzu(scene) {
        const pal = {
            'W': '#FFF8F0', 'C': '#D7A86E', 'B': '#8D5B4C', 'K': '#1A1A1A',
            'P': '#FF1493', 'p': '#FF85A1', 'R': '#FF6B6B'
        };
        this.drawFrames(scene, 'shihtzu', 16, 16, pal, [
            [
                '......P.P.......',
                '.....PPpPP......',
                '....CCWWWCC.....',
                '...BBWWWWWWBB...',
                '...BBWKWWKWBB...',
                '...BBWWKKWWBB...',
                '....WWWWWWWW....',
                '...CCWWWWWWCC...',
                '..WWWWWWWWWWWW..',
                '..WWCCWWWWCCWW..',
                '...WWWWWWWWWW...',
                '....WW....WW....',
                '....CC....CC....',
                '................',
                '................',
                '................'
            ],
            [
                '.......P.P......',
                '......PPpPP.....',
                '.....CCWWWCC....',
                '....BBWWWWWWBB..',
                '....BBWKWWKWBB..',
                '....BBWWKKWWBB..',
                '.....WWWRWWWW...',
                '...CCWWWWWWCC...',
                '..WWWWWWWWWWWW..',
                '..WWCCWWWWCCWW..',
                '...WW......WW...',
                '..CC........CC..',
                '................',
                '................',
                '................',
                '................'
            ],
            [
                '......PPpPP.....',
                '.....P.PPP.P....',
                '....CWWWWWWC....',
                '...BBWWWWWWBB...',
                '...BBWKWWKWBB...',
                '...BBWWKKWWBB...',
                '....WWWRWWWW....',
                '...WWWWWWWWWW...',
                '..WWCCWWWWCCWW..',
                '..WWWWWWWWWWWW..',
                '...WWWWWWWWWW...',
                '....CC....CC....',
                '................',
                '................',
                '................',
                '................'
            ]
        ]);
    },

    // 3. Gato Dorado (16x16)
    genGoldCat(scene) {
        const pal = {
            'G': '#FFD700', 'Y': '#FFF176', 'O': '#FFA000', 'K': '#1A1A1A',
            'R': '#E53935', 'P': '#FF80AB', 'W': '#FFFFFF'
        };
        this.drawFrames(scene, 'goldcat', 16, 16, pal, [
            [
                '........GG..GG..',
                '........GPGGPG..',
                '.......GGGGGGGG.',
                '.......GGKGGKGG.',
                '.......GGGYPYGG.',
                '.GG.....RRRRRR..',
                '..GG...GGGGGGG..',
                '...GGGGYYYYYYG..',
                '...GGGGGGGGGGG..',
                '....GG....GG....',
                '....GG....GG....',
                '....YY....YY....',
                '................',
                '................',
                '................',
                '................'
            ],
            [
                '..GG....GG..GG..',
                '.GG.....GPGGPG..',
                '.GG....GGGGGGGG.',
                '.......GGKGGKGG.',
                '.......GGGYPYGG.',
                '..GG....RRRRRR..',
                '...GGGGGGGGGGG..',
                '....GGGYYYYYYG..',
                '....GGGGGGGGGG..',
                '...GG......GG...',
                '..YY........YY..',
                '................',
                '................',
                '................',
                '................',
                '................'
            ],
            [
                '.....GG..GG.....',
                '.....GPGGPG.....',
                '....GGGGGGGG....',
                '....GGKGGKGG..YY',
                '....GGGYPYGG..GG',
                '.....RRRRRR...GG',
                '....GGGGGGGGGGG.',
                '...GGGGYYYYYYG..',
                '...GGGGGGGGGG...',
                '...GGGGGGGGGG...',
                '....YY....YY....',
                '................',
                '................',
                '................',
                '................',
                '................'
            ]
        ]);
    },

    // 4. Zorro (16x16)
    genFox(scene) {
        const pal = {
            'O': '#FF6D00', 'L': '#FF9E40', 'W': '#FFFFFF', 'K': '#1A1A1A', 'B': '#4E342E'
        };
        this.drawFrames(scene, 'fox', 16, 16, pal, [
            [
                '........OO..OO..',
                '........OKWWKO..',
                '.......OOOOOOO..',
                '.......OOKOWKO..',
                '.WW.....WWWWW...',
                '.WWO....OOOOO...',
                '..OOO..OOOOOO...',
                '...OOOOOOOOOO...',
                '...OOOWWWWWOO...',
                '....OO....OO....',
                '....BB....BB....',
                '....BB....BB....',
                '................',
                '................',
                '................',
                '................'
            ],
            [
                '................',
                '................',
                '.........OO..OO.',
                '.WW......OKWWKO.',
                '.WWO....OOOOOOO.',
                '..OOOO..OOKOWKO.',
                '...OOOOOOOOOOOO.',
                '....OOOWWWWWOO..',
                '....BB......BB..',
                '...BB........BB.',
                '................',
                '................',
                '................',
                '................',
                '................',
                '................'
            ],
            [
                '..........OO..OO',
                '.WW.......OKWWKO',
                '.WWOO....OOOOOOO',
                '...OOO...OOKOWKO',
                '....OOOOOOOOOWW.',
                '.....OOOWWWWWO..',
                '....BB......BB..',
                '...BB........BB.',
                '................',
                '................',
                '................',
                '................',
                '................',
                '................',
                '................',
                '................'
            ]
        ]);
    },

    // 5. Ardilla Mágica (16x16)
    genSquirrelPet(scene) {
        const pal = {
            'B': '#8B4513', 'L': '#C0724D', 'C': '#FFE0B2', 'K': '#1A1A1A',
            'A': '#D2691E', 'G': '#FFD54F'
        };
        this.drawFrames(scene, 'squirrel_pet', 16, 16, pal, [
            [
                '..BBB....BB.BB..',
                '.BBLBB...BLLLB..',
                '.BLLB...BBBBBBB.',
                '.BLLB...BBKBBKB.',
                '..BBB...BCCCCCB.',
                '..BLLBBBBBBBBB..',
                '...BBBBCCCBG....',
                '....BBBCCCBB....',
                '....BBBBBBBB....',
                '.....BB..BB.....',
                '....BB....BB....',
                '................',
                '................',
                '................',
                '................',
                '................'
            ],
            [
                '.BBB.....BB.BB..',
                'BBLBB....BLLLB..',
                'BLLB....BBBBBBB.',
                'BLLB....BBKBBKB.',
                '.BBB....BCCCCCB.',
                '..BLLLBBBBBBBB..',
                '...BBBBCCCBG....',
                '....BBBCCCBB....',
                '...BB......BB...',
                '..BB........BB..',
                '................',
                '................',
                '................',
                '................',
                '................',
                '................'
            ],
            [
                'BBB......BB.BB..',
                'LLBB.....BLLLB..',
                'LLBB...BBBBBBBBB',
                '.BBBB..BBKBBBBKB',
                '..BBBBBBBBCCCCCB',
                '...BBBBBBBBBBBB.',
                '....BBBBCCCBG...',
                '...BB......BB...',
                '..BB........BB..',
                '................',
                '................',
                '................',
                '................',
                '................',
                '................',
                '................'
            ]
        ]);
    },

    // 6. Cupcake con Ojos (16x16)
    genCupcakePet(scene) {
        const pal = {
            'Y': '#FFD700', 'O': '#FF6D00', 'C': '#4FC3F7', 'P': '#FF69B4',
            'L': '#FFB6C1', 'W': '#FFFFFF', 'K': '#111111', 'B': '#8D5524', 'b': '#C68642'
        };
        this.drawFrames(scene, 'cupcake_pet', 16, 16, pal, [
            [
                '.......YY.......',
                '......YOOY......',
                '.......CC.......',
                '.......CC.......',
                '.....PPPPPP.....',
                '...PPPLLLPPPP...',
                '..PPKKKPPKKKPP..',
                '..PPKWKPPKWKPP..',
                '..PPKKKPPKKKPP..',
                '..PPPPPPPPPPPP..',
                '...BBBBbBBBBb...',
                '...BbBBbBBbBB...',
                '....BBBBBBBB....',
                '.....BBBBBB.....',
                '................',
                '................'
            ],
            [
                '.......OO.......',
                '......YYYY......',
                '.......CC.......',
                '....PPPPPPPP....',
                '..PPPLLLLLLPPP..',
                '.PPPKPPPKPPPKPP.',
                '.PPKPKPPPKPKPPP.',
                '.PPPPPPPPPPPPPP.',
                '..BBBBbBBBBbBB..',
                '..BbBBbBBbBBbB..',
                '...BBBBBBBBBB...',
                '................',
                '................',
                '................',
                '................',
                '................'
            ],
            [
                '.......YY.......',
                '.......OY.......',
                '.......CC.......',
                '.......CC.......',
                '.....PPPPPP.....',
                '....PPLLLLPP....',
                '...PPKKPPKKPP...',
                '...PWKKPPWKKP...',
                '...PPKKPPKKPP...',
                '...PPPPPPPPPP...',
                '....BBBBbBBB....',
                '....BbBBbBBB....',
                '....BBBBBBBB....',
                '.....BBBBBB.....',
                '......BBBB......',
                '................'
            ]
        ]);
    },

    // 7. Bob Esponja (16x16)
    genSpongeBob(scene) {
        const pal = {
            'Y': '#FFEB3B', 'y': '#FBC02D', 'W': '#FFFFFF', 'B': '#29B6F6',
            'K': '#111111', 'R': '#E53935', 'M': '#795548'
        };
        this.drawFrames(scene, 'spongebob', 16, 16, pal, [
            [
                '...YYYYYYYYYY...',
                '..YyYYYYYYYYyY..',
                '..YWWWWYYWWWWY..',
                '..YWKBWYYWKBWY..',
                '..YWWWWYYWWWWY..',
                '..YYYYYYYYYYYY..',
                '..YYKKWWKKWWYY..',
                '..YyYYYYYYYYyY..',
                '.Y.WWWWWWWWWW.Y.',
                '.Y.WWWWRRWWWW.Y.',
                '...MMMMRRMMMM...',
                '...MMMMMMMMMM...',
                '....YY....YY....',
                '....KK....KK....',
                '................',
                '................'
            ],
            [
                '.Y.YYYYYYYYYY.Y.',
                '.YYyYYYYYYYYyYY.',
                '..YWWWWYYWWWWY..',
                '..YWKBWYYWKBWY..',
                '..YWWWWYYWWWWY..',
                '..YYYYYYYYYYYY..',
                '..YYKKWWWWKKYY..',
                '...YWWWWWWWWY...',
                '...WWWWRRWWWW...',
                '...MMMMRRMMMM...',
                '...MMMMMMMMMM...',
                '...YY......YY...',
                '..KK........KK..',
                '................',
                '................',
                '................'
            ],
            [
                '...YYYYYYYYYY...',
                '..YyYYYYYYYYyY..',
                '..YWWWWYYWWWWY..',
                '..YWKBWYYWKBWY..',
                '..YWWWWYYWWWWY..',
                '..YYYYYYYYYYYYB.',
                '..YYYYyKKyYYYBB.',
                '..YyYYYYYYYYyYB.',
                '...WWWWWWWWWW...',
                '...WWWWRRWWWW...',
                '...MMMMRRMMMM...',
                '...MMMMMMMMMM...',
                '....YY....YY....',
                '....KK....KK....',
                '................',
                '................'
            ]
        ]);
    },

    // 8. Patricio (16x16)
    genPatrick(scene) {
        const pal = {
            'P': '#FF8A80', 'p': '#FF5252', 'W': '#FFFFFF', 'K': '#111111',
            'G': '#76FF03', 'V': '#9C27B0'
        };
        this.drawFrames(scene, 'patrick', 16, 16, pal, [
            [
                '.......PP.......',
                '......PPPP......',
                '.....PPPPPP.....',
                '.....PWKPWK.....',
                '.....PWWPWW.....',
                '....PPPPPPPP....',
                '.PPPPPPPPPPPPPP.',
                '.PPPpPPPPPPpPPP.',
                '....PPPPPPPP....',
                '....GGGGGGGG....',
                '....GGVGGGVG....',
                '....GGGGGGGG....',
                '....PP....PP....',
                '....PP....PP....',
                '................',
                '................'
            ],
            [
                '.......PP.......',
                '.PP...PPPP...PP.',
                '.PPP.PPPPPP.PPP.',
                '..PPPPWKPWKPPPP.',
                '...PPPWWPWWPPP..',
                '....PPPPPPPP....',
                '....PPPpPPPP....',
                '....PPPPPPPP....',
                '....GGGGGGGG....',
                '....GGVGGGVG....',
                '...PP......PP...',
                '..PP........PP..',
                '................',
                '................',
                '................',
                '................'
            ],
            [
                '................',
                '................',
                '................',
                '......PPPP......',
                '...PPPPWKPWKP...',
                '.PPPPPPPPPPPPPP.',
                'PPGGGGGGGGGGGPPP',
                '.PPGGVGGGVVGGPP.',
                '....PPPPPPPP....',
                '...PP......PP...',
                '................',
                '................',
                '................',
                '................',
                '................',
                '................'
            ]
        ]);
    },

    // 9. Gary el Caracol (16x16)
    genGary(scene) {
        const pal = {
            'P': '#F48FB1', 'M': '#EC407A', 'B': '#4DD0E1', 'L': '#B2EBF2',
            'W': '#FFFFFF', 'K': '#111111', 'R': '#D81B60'
        };
        this.drawFrames(scene, 'gary', 16, 16, pal, [
            [
                '...........W..W.',
                '..........WK.WK.',
                '...........B..B.',
                '..PPPPPP...B..B.',
                '.PPPMMMMP..B..B.',
                'PPMMPPPMPP.BBBB.',
                'PMPPBPPMPBBBBBB.',
                'PPMMPMMPBBBBBBB.',
                '.PPPPPPBBBBBBB..',
                'LLLLLLLLLLLLLL..',
                '................',
                '................',
                '................',
                '................',
                '................',
                '................'
            ],
            [
                '..........W...W.',
                '..........WK..WK',
                '..........B...B.',
                '..PPPPPP..B..B..',
                '.PPPMMMMP.B..B..',
                'PPMMPPPMPPB..B..',
                'PMPPBPPMPBBBBBB.',
                'PPMMPMMPBBBBBBB.',
                '.PPPPPPBBBBBBB..',
                'LLLLLLLLLLLLLL..',
                '................',
                '................',
                '................',
                '................',
                '................',
                '................'
            ],
            [
                '................',
                '................',
                '................',
                '....PPPPPP......',
                '...PPPMMMMP.....',
                '..PPMMPPPMPP....',
                '..PMPPBPPMPP.WK.',
                '..PPMMPMMPPPBBB.',
                '...PPPPPPBBBBBB.',
                '..LLLLLLLLLLLL..',
                '................',
                '................',
                '................',
                '................',
                '................',
                '................'
            ]
        ]);
    },

    // 10. Tung Tung Tung Sahur (16x16)
    genTungTung(scene) {
        const pal = {
            'B': '#C68B59', 'D': '#8D5524', 'L': '#E6B88A', 'W': '#FFFFFF',
            'K': '#1A1A1A', 'T': '#A0522D', 'R': '#5D3A1A'
        };
        this.drawFrames(scene, 'tungtung', 16, 16, pal, [
            [
                '.....BBBBBB.....',
                '....BDDDDDDB....',
                '....BWWWWWWB....',
                '....BWKWWKWB....',
                '....BBBBBBBB....',
                '....BBBLLBBB....',
                '....BBKKKKBB..T.',
                '...BBBBBBBB..TT.',
                '...B.BBBB.B.TT..',
                '..BB.BBBB.BBT...',
                '.....BBBB.......',
                '.....BBBB.......',
                '.....B..B.......',
                '.....B..B.......',
                '....DD..DD......',
                '................'
            ],
            [
                '.....BBBBBB..TT.',
                '....BDDDDDDB.TT.',
                '....BWWWWWWB.T..',
                '....BWKWWKWB.T..',
                '....BBBBBBBBBB..',
                '....BBBLLBBB....',
                '....BBKKKKBB....',
                '..BBBBBBBBBB....',
                '..B..BBBB.......',
                '.....BBBB.......',
                '.....BBBB.......',
                '....BB..BB......',
                '...BB....BB.....',
                '...DD....DD.....',
                '................',
                '................'
            ],
            [
                '.....BBBBBB.....',
                '....BDDDDDDB....',
                '....BWWWWWWB....',
                '....BWKWWKWB....',
                '....BBBBBBBB....',
                '....BBBLLBBB....',
                '....BBKKKKBB....',
                '....BBBBBBBBTTTT',
                '...BBBBBBBB.RRRR',
                '.....BBBB.......',
                '.....BBBB.......',
                '....BB..BB......',
                '....BB..BB......',
                '....DD..DD......',
                '................',
                '................'
            ]
        ]);
    },

    // 11. Pingüinito (16x16)
    genPenguinPet(scene) {
        const pal = {
            'B': '#37474F', 'b': '#546E7A', 'W': '#FFFFFF', 'K': '#111111',
            'O': '#FF9100', 'C': '#81D4FA'
        };
        this.drawFrames(scene, 'penguin_pet', 16, 16, pal, [
            [
                '.....BBBBBB.....',
                '....BBBBBBBB....',
                '...BBWWWWWWBB...',
                '...BWKWWWWKWB...',
                '...BWWOOOOWWB...',
                '....CCCCCCCC....',
                '...BBWWWWWWBB...',
                '..BBBWWWWWWBBB..',
                '..BBWWWWWWWWBB..',
                '...BBWWWWWWBB...',
                '....BBBBBBBB....',
                '....OO....OO....',
                '................',
                '................',
                '................',
                '................'
            ],
            [
                '.....BBBBBB.....',
                '....BBBBBBBB....',
                '...BBWWWWWWBB...',
                '...BWKWWWWKWB...',
                '...BWWOOOOWWB...',
                '.BBBCCCCCCCCBBB.',
                'BBB..WWWWWW..BBB',
                '....BWWWWWWB....',
                '....BWWWWWWB....',
                '.....BBBBBB.....',
                '...OO......OO...',
                '................',
                '................',
                '................',
                '................',
                '................'
            ],
            [
                '................',
                '................',
                '................',
                '.........BBBB...',
                '........BBWWWB..',
                '.OO....BBWKWWOO.',
                '..BBBBBBWWWWWB..',
                '...BBBBWWWWWW...',
                '....WWWWWWWW....',
                '....CCCCCCCC....',
                '................',
                '................',
                '................',
                '................',
                '................',
                '................'
            ]
        ]);
    },

    // 12. Osito Polar (16x16)
    genPolarBearPet(scene) {
        const pal = {
            'W': '#FFFFFF', 'L': '#E1F5FE', 'S': '#B3E5FC', 'K': '#111111', 'C': '#29B6F6'
        };
        this.drawFrames(scene, 'polarbear_pet', 16, 16, pal, [
            [
                '........WW..WW..',
                '........WSWWWS..',
                '.......WWWWWWWW.',
                '.......WWKWWKWK.',
                '.......WWWWWWKK.',
                '..WW....CCCCCC..',
                '..WWWWWWWWWWW...',
                '...WWWWLLLLWW...',
                '...WWWWWWWWWW...',
                '....WW....WW....',
                '....SS....SS....',
                '................',
                '................',
                '................',
                '................',
                '................'
            ],
            [
                '................',
                '.....WWWWWW.....',
                '...WWWWLLWWWW...',
                '..WWWLWWWWWWLW..',
                '..WWWWKWWKWWWW..',
                '..WWCCCCCCCCWW..',
                '...WWWWLLWWWW...',
                '....WWWWWWWW....',
                '.....SSSSSS.....',
                '................',
                '................',
                '................',
                '................',
                '................',
                '................',
                '................'
            ],
            [
                '.....WW..WW.....',
                '.....WSWWWS.....',
                '....WWWWWWWW....',
                '....WWKWWKWW....',
                '....WWWKKWWW....',
                '.WW..CCCCCC..WW.',
                '.WWWWWWWWWWWWWW.',
                '..WW.WWWWWW.WW..',
                '....WWWWWWWW....',
                '....WWWWWWWW....',
                '.....WW..WW.....',
                '.....SS..SS.....',
                '................',
                '................',
                '................',
                '................'
            ]
        ]);
    },

    // 13. Ajolote Místico (16x16)
    genAxolotl(scene) {
        const pal = {
            'P': '#F8BBD0', 'L': '#FCE4EC', 'M': '#E040FB', 'C': '#00E5FF',
            'K': '#1A1A1A', 'S': '#EA80FC'
        };
        this.drawFrames(scene, 'axolotl', 16, 16, pal, [
            [
                '..M..........M..',
                '.MC..PPPPPP..CM.',
                '..M.PPPPPPPP.M..',
                '.MC.PKPPPPKP.CM.',
                '....PPPPPPPP....',
                '.....PPLLLP.....',
                '....PPPPPPPP....',
                '..SSPPPPPPPPSS..',
                '.SS..PP..PP..SS.',
                '.....SS..SS.....',
                '................',
                '................',
                '................',
                '................',
                '................',
                '................'
            ],
            [
                '.CM..........MC.',
                'M.C..PPPPPP..C.M',
                '.MC.PPPPPPPP.CM.',
                '....PKPPPPKP....',
                '....PPPPPPPP....',
                '..SS.PPLLLP.SS..',
                '.SS.PPPPPPPP.SS.',
                '....PPPPPPPP....',
                '....SS....SS....',
                '................',
                '................',
                '................',
                '................',
                '................',
                '................',
                '................'
            ],
            [
                '................',
                '..M..PPPPPP..M..',
                '.MC.PPPPPPPP.CM.',
                '.MC.PKPPPPKP.CM.',
                '..M.PPPPPPPP.M..',
                '.....PPLLLP.....',
                '....PPPPPPPP....',
                '...SSPPPPPPSS...',
                '..SS..PP..PP.SS.',
                '................',
                '................',
                '................',
                '................',
                '................',
                '................',
                '................'
            ]
        ]);
    },

    // 14. Jigglypuff (16x16)
    genJigglypuff(scene) {
        const pal = {
            'P': '#F8BBD0', 'p': '#F48FB1', 'T': '#009688', 'W': '#FFFFFF',
            'K': '#111111', 'R': '#E91E63'
        };
        this.drawFrames(scene, 'jigglypuff', 16, 16, pal, [
            [
                '..PP........PP..',
                '..PKP..PP..PKP..',
                '..PPPPPPPPPPPP..',
                '...PPPPPPpPPP...',
                '..PPWWTPPPWWTP..',
                '..PPWTWPPPWTWP..',
                '..PPPPPRRPPPPP..',
                '..PPPPPPPPPPPP..',
                '...PPPPPPPPPP...',
                '....PPPPPPPP....',
                '....PP....PP....',
                '................',
                '................',
                '................',
                '................',
                '................'
            ],
            [
                '..PP........PP..',
                '..PKP..PP..PKP..',
                '..PPPPPPPPPPPP..',
                '...PPPPPPpPPP...',
                '..PPWWTPPPWWTP..',
                '..PPWTWPPPWTWP..',
                '..PPPPPRRPPPPP..',
                '..PPPPPRRPPPPP..',
                '...PPPPPPPPPP...',
                '....PPPPPPPP....',
                '...PP......PP...',
                '................',
                '................',
                '................',
                '................',
                '................'
            ],
            [
                '.PP..........PP.',
                '.PKP...PP...PKP.',
                '.PPPPPPPPPPPPPP.',
                '.PPPPPPPPpPPPPP.',
                'PPPWWTPPPPWWTPPP',
                'PPPWTWPPPPWTWPPP',
                'PPPPPPPRRPPPPPPP',
                'PPPPPPPPPPPPPPPP',
                '.PPPPPPPPPPPPPP.',
                '..PPPPPPPPPPPP..',
                '...PP......PP...',
                '................',
                '................',
                '................',
                '................',
                '................'
            ]
        ]);
    },

    // 15. Capibara Zen (16x16)
    genCapybara(scene) {
        const pal = {
            'G': '#4CAF50', 'O': '#FF9800', 'Y': '#FFB74D',
            'B': '#8D6E63', 'D': '#5D4037', 'K': '#1A1A1A'
        };
        this.drawFrames(scene, 'capybara', 16, 16, pal, [
            [
                '..........G.....',
                '.........OOO....',
                '.........OYO....',
                '.......DDBBBB...',
                '......BBBBBBBB..',
                '......BBKBBBBK..',
                '......BBBBBBDD..',
                '..BBBBBBBBBBB...',
                '.BBBBBBBBBBB....',
                '.BBBBBBBBBBB....',
                '..BB......BB....',
                '..DD......DD....',
                '................',
                '................',
                '................',
                '................'
            ],
            [
                '..........G.....',
                '.........OOO....',
                '.........OYO....',
                '.......DDBBBB...',
                '......BBBBBBBB..',
                '......BBKKBBKK..',
                '......BBBBBBDD..',
                '..BBBBBBBBBBB...',
                '.BBBBBBBBBBB....',
                '.BBBBBBBBBBB....',
                '...BB....BB.....',
                '...DD....DD.....',
                '................',
                '................',
                '................',
                '................'
            ],
            [
                '..........G.....',
                '.........OOO....',
                '.........OYO....',
                '.......DDBBBB...',
                '......BBBBBBBB..',
                '......BBKKBBKK..',
                '......BBBBBBDD..',
                '.BBBBBBBBBBBB...',
                'BBBBBBBBBBBBB...',
                'DDDDDDDDDDDD....',
                '................',
                '................',
                '................',
                '................',
                '................',
                '................'
            ]
        ]);
    },

    // 16. Camellito (16x16)
    genCamelPet(scene) {
        const pal = {
            'T': '#E6B86A', 't': '#C68B3A', 'R': '#E53935', 'C': '#00ACC1', 'K': '#1A1A1A'
        };
        this.drawFrames(scene, 'camel_pet', 16, 16, pal, [
            [
                '............TTT.',
                '...........TTKT.',
                '..........TTTT..',
                '.....TTT..TT....',
                '....TRRRT.TT....',
                '...TTRCRTTTT....',
                '..TTTTTTTTTT....',
                '..tTTTTTTTT.....',
                '...TT....TT.....',
                '...TT....TT.....',
                '...KK....KK.....',
                '................',
                '................',
                '................',
                '................',
                '................'
            ],
            [
                '.............TTT',
                '............TTKT',
                '...........TTTT.',
                '.....TTT...TT...',
                '....TRRRT.TT....',
                '...TTRCRTTTT....',
                '..TTTTTTTTTT....',
                '..tTTTTTTTT.....',
                '..TT......TT....',
                '.TT........TT...',
                '.KK........KK...',
                '................',
                '................',
                '................',
                '................',
                '................'
            ],
            [
                '...........TTT..',
                '..........TTKT..',
                '..........TTT...',
                '.....TTT..TT....',
                '....TRRRT.TT....',
                '...TTRCRTTTT....',
                '..TTTTTTTTTT....',
                '..tTTTTTTTT.....',
                '...TT....TT.....',
                '....TT..TT......',
                '....KK..KK......',
                '................',
                '................',
                '................',
                '................',
                '................'
            ]
        ]);
    },

    // 17. Eevee (16x16)
    genEevee(scene) {
        const pal = {
            'B': '#A16E44', 'D': '#5D4037', 'C': '#FFF3E0', 'K': '#1A1A1A', 'W': '#FFFFFF'
        };
        this.drawFrames(scene, 'eevee', 16, 16, pal, [
            [
                '......BB....BB..',
                '......BDB..BDB..',
                '......BBBBBBBB..',
                '......BBKBBKBB..',
                '..CC...BBBBBB...',
                '.CCBB..CCCCCC...',
                '.BBBB.CCCCCCCC..',
                '..BBBBBBBBBBB...',
                '...BBBBBBBBB....',
                '....BB....BB....',
                '....BB....BB....',
                '................',
                '................',
                '................',
                '................',
                '................'
            ],
            [
                '.....BB......BB.',
                '.....BDB....BDB.',
                '.CC...BBBBBBBB..',
                'CCBB..BBKBBKBB..',
                'BBBB...BBBBBB...',
                '.BBBB..CCCCCC...',
                '..BBBBCCCCCCCC..',
                '...BBBBBBBBB....',
                '...BB......BB...',
                '..BB........BB..',
                '................',
                '................',
                '................',
                '................',
                '................',
                '................'
            ],
            [
                '.CC....BB..BB...',
                'CCBB...BDBBDB...',
                '.BBBB.BBBBBBBB..',
                '..BBBBBBKBBKBB..',
                '...BBBBCCCCCC...',
                '....CCCCCCCC....',
                '....BBBBBBBB....',
                '...BB......BB...',
                '..BB........BB..',
                '................',
                '................',
                '................',
                '................',
                '................',
                '................',
                '................'
            ]
        ]);
    },

    // 18. Charmander (16x16)
    genCharmander(scene) {
        const pal = {
            'O': '#FF7043', 'C': '#FFE082', 'R': '#FF1744', 'Y': '#FFEA00',
            'K': '#1A1A1A', 'W': '#FFFFFF'
        };
        this.drawFrames(scene, 'charmander', 16, 16, pal, [
            [
                '.......OOOOO....',
                '......OOOOOOO...',
                '......OOOKWOO...',
                '......OOOOOOO...',
                '.RY....OOOOO....',
                '.RO...OOOOOOO...',
                '..OO..OOCCCOO...',
                '...OOOOOOOOOO...',
                '....OOOOCCOO....',
                '.....OO..OO.....',
                '.....OO..OO.....',
                '................',
                '................',
                '................',
                '................',
                '................'
            ],
            [
                'R......OOOOO....',
                'YY....OOOOOOO...',
                'RO....OOOKWOO...',
                '.O....OOOOOOO...',
                '.OO....OOOOO....',
                '..OO..OOOOOOO...',
                '...OOOOOCCCOO...',
                '....OOOOOOOOO...',
                '....OO....OO....',
                '...OO......OO...',
                '................',
                '................',
                '................',
                '................',
                '................',
                '................'
            ],
            [
                '.Y.....OOOOO....',
                'RY....OOOOOOO...',
                '.O....OOOKWOO..Y',
                '.OO...OOOOOOO.RY',
                '..OO...OOOOO....',
                '...OOOOOOOOO....',
                '....OOCCCOOO....',
                '....OOOOCCOO....',
                '.....OO..OO.....',
                '.....OO..OO.....',
                '................',
                '................',
                '................',
                '................',
                '................',
                '................'
            ]
        ]);
    },

    // 19. Tralalero Tralala (16x16)
    genTralalero(scene) {
        const pal = {
            'S': '#1E88E5', 'L': '#64B5F6', 'W': '#FFFFFF', 'K': '#111111',
            'N': '#0D47A1', 'B': '#2979FF'
        };
        this.drawFrames(scene, 'tralalero', 16, 16, pal, [
            [
                '......SS........',
                '.....SSSS.......',
                '....SSSSSSSS....',
                '.SS.SSSSSSSSSS..',
                '.SSSSSSSSSSKWSS.',
                '..SSSSSSSSSSSS..',
                '...WWWWWWWWWW...',
                '....SS..SS..SS..',
                '....SS..SS..SS..',
                '...BBB.BBB.BBB..',
                '...WWW.WWW.WWW..',
                '................',
                '................',
                '................',
                '................',
                '................'
            ],
            [
                '......SS........',
                '.....SSSS.......',
                '.SS.SSSSSSSS....',
                '.SSSSSSSSSSSSS..',
                '..SSSSSSSSSKWSS.',
                '...SSSSSSSSSSS..',
                '...WWWWWWWWWW...',
                '...SS...SS...SS.',
                '..SS....SS....SS',
                '.BBB...BBB...BBB',
                '.WWW...WWW...WWW',
                '................',
                '................',
                '................',
                '................',
                '................'
            ],
            [
                '.......SS.......',
                '......SSSS......',
                '.....SSSSSSSS...',
                '.SS.SSSSSSSSSS..',
                '.SSSSSSSSSSKWSS.',
                '..SSSSSSSSSSSS..',
                '...WWWWWWWWWW...',
                '....SS..SS..SS..',
                '....BB..BB..BB..',
                '....WW..WW..WW..',
                '................',
                '................',
                '................',
                '................',
                '................',
                '................'
            ]
        ]);
    },

    // 20. Pikachu (16x16)
    genPikachu(scene) {
        const pal = {
            'Y': '#FFEE58', 'O': '#FBC02D', 'K': '#1A1A1A', 'R': '#FF1744', 'W': '#FFFFFF'
        };
        this.drawFrames(scene, 'pikachu', 16, 16, pal, [
            [
                '......KK....KK..',
                '......KY....YK..',
                '......YYYYYYYY..',
                '..YY..YYKYYKYY..',
                '...Y..YRYYYYRY..',
                '..OO...YYYYYY...',
                '..YY..YYYYYYYY..',
                '...YYYYYYYYYYY..',
                '....YYYYYYYYY...',
                '.....YY...YY....',
                '.....YY...YY....',
                '................',
                '................',
                '................',
                '................',
                '................'
            ],
            [
                '.....KK......KK.',
                '.....KY......YK.',
                '.YY...YYYYYYYY..',
                '.OY...YYKYYKYY..',
                '..YY..YRYYYYRY..',
                '..OO...YYYYYY...',
                '...YYYYYYYYYYY..',
                '....YYYYYYYYY...',
                '...YY......YY...',
                '..YY........YY..',
                '................',
                '................',
                '................',
                '................',
                '................',
                '................'
            ],
            [
                '......KK....KK..',
                '......KY....YK..',
                '.....WYYYYYYYYW.',
                '.YY..WYYKYYKYYW.',
                '..Y..WRRYYYYRRW.',
                '..OO...YYYYYY...',
                '...YYYYYYYYYYY..',
                '....YYYYYYYYY...',
                '.....YY...YY....',
                '.....YY...YY....',
                '................',
                '................',
                '................',
                '................',
                '................',
                '................'
            ]
        ]);
    },

    // 21. Ayudante de Santa (16x16)
    genSantasLittleHelper(scene) {
        const pal = {
            'B': '#A16E44', 'L': '#C68B59', 'D': '#5D4037', 'W': '#FFFFFF',
            'K': '#111111', 'R': '#E53935'
        };
        this.drawFrames(scene, 'santashlittlehelper', 16, 16, pal, [
            [
                '.........BB.....',
                '........BBBB....',
                '........BWKBBB..',
                '........BBBBBK..',
                '.B......RRRR....',
                '..BB...BBBBBB...',
                '...BBBBBBBBBB...',
                '...BLLLLLLLLB...',
                '....BB....BB....',
                '....BB....BB....',
                '....DD....DD....',
                '................',
                '................',
                '................',
                '................',
                '................'
            ],
            [
                '..........BB....',
                '.........BBBB...',
                '.........BWKBBB.',
                '.B.......BBBBBK.',
                '..BB....RRRR....',
                '...BBBBBBBBBB...',
                '....BLLLLLLB....',
                '...BB......BB...',
                '..BB........BB..',
                '.DD..........DD.',
                '................',
                '................',
                '................',
                '................',
                '................',
                '................'
            ],
            [
                '.........BB..WW.',
                '........BBBB.WW.',
                '........BWKBBB..',
                '..B.....BBBBBK..',
                '...B....RRRR....',
                '...BBBBBBBBBB...',
                '....BLLLLLLB....',
                '..BB........BB..',
                '.DD..........DD.',
                '................',
                '................',
                '................',
                '................',
                '................',
                '................',
                '................'
            ]
        ]);
    },

    // 22. Bola de Nieve II (16x16)
    genSnowball2(scene) {
        const pal = {
            'B': '#212121', 'G': '#424242', 'Y': '#FFEE58', 'P': '#FF4081', 'W': '#FFFFFF'
        };
        this.drawFrames(scene, 'snowball2', 16, 16, pal, [
            [
                '........BB..BB..',
                '........BPBBPB..',
                '.......BBBBBBBB.',
                '.......BBYBBYBB.',
                '.BB.....BBBBBB..',
                '.BB.....PPPPPP..',
                '..BB...BBBBBBB..',
                '...BBBBGGGGGGGB.',
                '...BBBBBBBBBBB..',
                '....BB....BB....',
                '....BB....BB....',
                '................',
                '................',
                '................',
                '................',
                '................'
            ],
            [
                '..BB............',
                '.BB.....BB..BB..',
                '.BB.....BPBBPB..',
                '..BB...BBBBBBBB.',
                '...BB..BBYBBYBB.',
                '...BBBB..PPPP...',
                '..BBBBBBBBBB....',
                '..BBGGGGGGGG....',
                '..BB......BB....',
                '..BB......BB....',
                '................',
                '................',
                '................',
                '................',
                '................',
                '................'
            ],
            [
                '.....BB..BB.....',
                '.....BPBBPB.....',
                '....BBBBBBBB....',
                '....BBYBBYBB..WW',
                '.....PPPPPP..BBB',
                '....BBBBBBB..BB.',
                '...BBBBGGGGBBB..',
                '...BBBBBBBBBB...',
                '....BB....BB....',
                '....BB....BB....',
                '................',
                '................',
                '................',
                '................',
                '................',
                '................'
            ]
        ]);
    },

    // 23. Puerco Araña / Spider-Pig (16x16)
    genSpiderPig(scene) {
        const pal = {
            'P': '#FF80AB', 'L': '#FFB6C1', 'R': '#E53935', 'B': '#1E88E5',
            'W': '#FFFFFF', 'K': '#111111'
        };
        this.drawFrames(scene, 'spiderpig', 16, 16, pal, [
            [
                '........PP..PP..',
                '........RRRRRR..',
                '.......RRWKWRR..',
                '.......PPPLLLL..',
                '..PP...PPPPPPP..',
                '...PP.RRRRBBBB..',
                '....PPPPBBBBBB..',
                '....PPPPPPPPPP..',
                '.....PP....PP...',
                '.....KK....KK...',
                '................',
                '................',
                '................',
                '................',
                '................',
                '................'
            ],
            [
                '........PP..PP..',
                '........RRRRRR..',
                '.......RRWKWRR..',
                '...RRRRPPPLLLL..',
                '..RRRRPPPPPPPP..',
                '....PPPPBBBBBB..',
                '....PPPPPPPPPP..',
                '....PP......PP..',
                '...KK........KK.',
                '................',
                '................',
                '................',
                '................',
                '................',
                '................',
                '................'
            ],
            [
                '......W.........',
                '......W.PP..PP..',
                '......W.RRRRRR..',
                '.......RRWKWRR..',
                '.......PPPLLLL..',
                '..PP..RRRRBBBB..',
                '...PPPPPPPPPPP..',
                '....PPPPPPPPPP..',
                '.....PP....PP...',
                '.....KK....KK...',
                '................',
                '................',
                '................',
                '................',
                '................',
                '................'
            ]
        ]);
    },

    // 24. Blinky el Pez de 3 Ojos (16x16)
    genBlinky(scene) {
        const pal = {
            'O': '#FF7043', 'Y': '#FFB74D', 'W': '#FFFFFF', 'K': '#111111', 'G': '#76FF03'
        };
        this.drawFrames(scene, 'blinky', 16, 16, pal, [
            [
                '.......WW.......',
                '......WKW.......',
                '.....OOOOO......',
                '..O.OOOWKWO.....',
                '.OO.OOWKWOYOO...',
                '.OOOOOOYYOOOOO..',
                '.OO.OOOOOYYOOO..',
                '..O..OOOOOOO....',
                '.......OO.......',
                '................',
                '................',
                '................',
                '................',
                '................',
                '................',
                '................'
            ],
            [
                '.......OO.......',
                '......OOOO......',
                '..OO.OOOOO......',
                '.OO.OOOWKWO.....',
                'OO..OOWKWOYOO...',
                '.OOOOOOYYOOOOO..',
                '..OO.OOOOYYOOO..',
                '.....OOOOOOO....',
                '.......OO.......',
                '................',
                '................',
                '................',
                '................',
                '................',
                '................',
                '................'
            ],
            [
                '.......WW.......',
                '......WKW.......',
                '.....OOOOO......',
                '.OO.OOOOKOO.....',
                'OO..OOOKOOYOO...',
                'OOOOOOOYYOOOOO..',
                '.OO.OOOOOYYOOO..',
                '.....OOOOOOO....',
                '.......OO.......',
                '................',
                '................',
                '................',
                '................',
                '................',
                '................',
                '................'
            ]
        ]);
    },

    // 25. Mini Homero con Dona (16x16)
    genHomerPet(scene) {
        const pal = {
            'Y': '#FDD835', 'W': '#FFFFFF', 'K': '#111111', 'B': '#1E88E5',
            'T': '#C68B59', 'P': '#FF69B4', 'D': '#E6A14A'
        };
        this.drawFrames(scene, 'homer_pet', 16, 16, pal, [
            [
                '.....YYYY.......',
                '....YYYYYY......',
                '....YWKYWK......',
                '....YYYYYY......',
                '....TTTTTT..PP..',
                '....TTKKTT.PDDP.',
                '...WWWWWWWW.PP..',
                '...WWWWWYY......',
                '....BBBBBB......',
                '....BB..BB......',
                '....KK..KK......',
                '................',
                '................',
                '................',
                '................',
                '................'
            ],
            [
                '.....YYYY...PP..',
                '....YYYYYY.PDDP.',
                '....YWKYWK..PP..',
                '....YYYYYY......',
                '....TTTTTT.YY...',
                '....TTKKTTYY....',
                '...WWWWWWWW.....',
                '....BBBBBB......',
                '...BB....BB.....',
                '..KK......KK....',
                '................',
                '................',
                '................',
                '................',
                '................',
                '................'
            ],
            [
                '.....YYYY.......',
                '....YYYYYY......',
                '....YWKYWK......',
                '....YYYYYY......',
                '....TTTTPP......',
                '....TTKPPDP.....',
                '...WWWWWWWW.....',
                '...WWWWWYY......',
                '....BBBBBB......',
                '....BB..BB......',
                '....KK..KK......',
                '................',
                '................',
                '................',
                '................',
                '................'
            ]
        ]);
    }
};

// ==================== UNIQUE PER-PET ANIMATION CONTROLLER ====================
// Drives both GameScene followers AND PetScene / CardScene previews with 20 distinct animations!
const PetAnimator = {
    createPreviewBehavior(scene, sprite, pet, originX, originY, baseScale) {
        const scaledBase = (baseScale || 3.5) * ((pet.world === 'Springfield' || pet.world === "JoJo's" || pet.world === 'Dragon Ball') ? 0.36 : 1);
        const state = {
            timer: 0,
            phase: 0,
            particleTimer: 0,
            baseScale: scaledBase,
            originX,
            originY
        };
        sprite.setTexture(`${pet.id}_0`);
        sprite.setScale(state.baseScale);
        sprite.setAngle(0);

        return (delta) => {
            this.stepBehavior(scene, sprite, pet, state, delta, originX, originY, true);
        };
    },

    stepBehavior(scene, sprite, pet, state, delta, anchorX, anchorY, isPreview) {
        state.timer += delta;
        state.particleTimer += delta;
        const t = state.timer * 0.001;
        const s = state.baseScale;
        sprite.setFlipY(false);

        switch (pet.animType) {
            case 'tail_wag_hop': { // 1. Golden: rapid tail wag + cheerful double hop
                const f = Math.floor(t * 9) % 3;
                sprite.setTexture(`golden_${f}`);
                const hopCycle = (t * 2.2) % 1;
                const hop = hopCycle < 0.45 ? Math.abs(Math.sin(hopCycle / 0.45 * Math.PI * 2)) * 12 : 0;
                sprite.y = anchorY - hop;
                sprite.x = anchorX + (isPreview ? Math.sin(t * 2) * 8 : 0);
                sprite.setScale(s);
                if (state.particleTimer > 900 && hop > 6) {
                    state.particleTimer = 0;
                    this.spawnSpark(scene, sprite.x, sprite.y - 18, 0xFFD166, 0, -18, 350);
                }
                break;
            }
            case 'bow_spin': { // 2. Shih Tzu: trot + periodic 360 pirouette spin
                const spinPhase = t % 3.0;
                if (spinPhase > 2.2) {
                    sprite.setTexture('shihtzu_2');
                    const p = (spinPhase - 2.2) / 0.8;
                    sprite.setScale(s * Math.cos(p * Math.PI * 2), s);
                    sprite.y = anchorY - Math.sin(p * Math.PI) * 10;
                } else {
                    sprite.setTexture(`shihtzu_${Math.floor(t * 5) % 2}`);
                    sprite.setScale(s);
                    sprite.y = anchorY - Math.abs(Math.sin(t * 7)) * 4;
                }
                sprite.x = anchorX + (isPreview ? Math.sin(t * 1.5) * 10 : 0);
                if (state.particleTimer > 750 && spinPhase > 2.2) {
                    state.particleTimer = 0;
                    this.spawnSpark(scene, sprite.x, sprite.y - 16, 0xFF85A1, Phaser.Math.Between(-15, 15), -20, 450);
                }
                break;
            }
            case 'catwalk_wave': { // 3. Gato Dorado: catwalk strut + lucky paw wave
                const cycle = t % 3.2;
                if (cycle > 2.0) {
                    sprite.setTexture('goldcat_2');
                    sprite.y = anchorY;
                    sprite.setScale(s, s + Math.sin(t * 10) * 0.12);
                    if (state.particleTimer > 350) {
                        state.particleTimer = 0;
                        this.spawnSpark(scene, sprite.x + Phaser.Math.Between(-14, 14), sprite.y - 14, 0xFFD700, 0, -14, 500);
                    }
                } else {
                    sprite.setTexture(`goldcat_${Math.floor(t * 6) % 2}`);
                    sprite.y = anchorY - Math.abs(Math.sin(t * 6)) * 3;
                    sprite.setScale(s);
                }
                sprite.x = anchorX + (isPreview ? Math.sin(t * 1.4) * 12 : 0);
                break;
            }
            case 'stalk_pounce': { // 4. Zorro: sneaky crouch-stalk then graceful arc pounce
                const cycle = t % 2.8;
                if (cycle < 1.3) {
                    sprite.setTexture('fox_1'); // crouching stalk
                    sprite.y = anchorY + 3;
                    sprite.x = anchorX + (isPreview ? -10 + cycle * 6 : 0);
                    sprite.setAngle(0);
                } else if (cycle < 2.1) {
                    sprite.setTexture('fox_2'); // high arc pounce!
                    const p = (cycle - 1.3) / 0.8;
                    sprite.y = anchorY - Math.sin(p * Math.PI) * 24;
                    sprite.x = anchorX + (isPreview ? -2 + p * 16 : 0);
                    sprite.setAngle((p - 0.5) * -18);
                } else {
                    sprite.setTexture('fox_0');
                    sprite.y = anchorY;
                    sprite.x = anchorX + (isPreview ? 10 : 0);
                    sprite.setAngle(0);
                }
                sprite.setScale(s);
                break;
            }
            case 'scamper_glide': { // 5. Ardilla: fast scamper + spiral climb + parachute glide
                const cycle = t % 3.0;
                if (cycle < 1.4) {
                    sprite.setTexture(`squirrel_pet_${Math.floor(t * 12) % 2}`);
                    sprite.x = anchorX + (isPreview ? Math.sin(t * 9) * 14 : 0);
                    sprite.y = anchorY - Math.abs(Math.sin(t * 12)) * 5;
                    sprite.setAngle(0);
                } else {
                    const p = (cycle - 1.4) / 1.6;
                    sprite.setTexture('squirrel_pet_2');
                    sprite.y = anchorY - Math.sin(p * Math.PI) * 26;
                    sprite.x = anchorX + Math.sin(p * Math.PI * 3) * 14;
                    sprite.setAngle(Math.cos(p * Math.PI * 3) * 10);
                }
                sprite.setScale(s);
                break;
            }
            case 'jelly_squash': { // 6. Cupcake con Ojos: bouncy jelly squash-and-stretch + candle sparks
                const f = Math.floor(t * 5) % 3;
                sprite.setTexture(`cupcake_pet_${f}`);
                const bounce = Math.abs(Math.sin(t * 5));
                sprite.y = anchorY - bounce * 14;
                sprite.x = anchorX;
                const squash = bounce < 0.2 ? 1.2 : 0.92;
                const stretch = bounce < 0.2 ? 0.82 : 1.1;
                sprite.setScale(s * squash, s * stretch);
                if (state.particleTimer > 280) {
                    state.particleTimer = 0;
                    const cols = [0xFFD700, 0xFF69B4, 0x4FC3F7];
                    this.spawnSpark(scene, sprite.x + Phaser.Math.Between(-6, 6), sprite.y - 22, cols[Math.floor(t * 10) % 3], Phaser.Math.Between(-10, 10), -25, 420);
                }
                break;
            }
            case 'sponge_bubbles': { // 7. Bob Esponja: sponge squish + blows floating soap bubbles!
                const cycle = t % 2.6;
                if (cycle > 1.7) {
                    sprite.setTexture('spongebob_2');
                    sprite.setScale(s * 0.95, s * 1.06);
                    if (state.particleTimer > 300) {
                        state.particleTimer = 0;
                        const b = scene.add.circle(sprite.x + 12, sprite.y - 4, Phaser.Math.Between(3, 5), 0x80DEEA, 0.55);
                        b.setStrokeStyle(1, 0xFFFFFF, 0.9);
                        b.setDepth(sprite.depth + 1);
                        scene.tweens.add({
                            targets: b,
                            x: b.x + Phaser.Math.Between(12, 30),
                            y: b.y - Phaser.Math.Between(28, 48),
                            alpha: 0,
                            scale: 1.4,
                            duration: 900,
                            onComplete: () => b.destroy()
                        });
                    }
                } else {
                    sprite.setTexture(`spongebob_${Math.floor(t * 6) % 2}`);
                    sprite.setScale(s * (1 + Math.sin(t * 8) * 0.08), s * (1 - Math.sin(t * 8) * 0.08));
                }
                sprite.x = anchorX + (isPreview ? Math.sin(t * 2.5) * 8 : 0);
                sprite.y = anchorY - Math.abs(Math.sin(t * 4)) * 5;
                break;
            }
            case 'starfish_somersault': { // 8. Patricio: waddle -> flips somersault -> belly flop!
                const cycle = t % 3.2;
                if (cycle < 1.5) {
                    sprite.setTexture(`patrick_${Math.floor(t * 4) % 2}`);
                    sprite.y = anchorY - Math.abs(Math.sin(t * 4)) * 4;
                    sprite.setAngle(0);
                } else if (cycle < 2.3) {
                    const p = (cycle - 1.5) / 0.8;
                    sprite.setTexture('patrick_1');
                    sprite.y = anchorY - Math.sin(p * Math.PI) * 24;
                    sprite.setAngle(p * 360);
                } else {
                    sprite.setTexture('patrick_2');
                    sprite.y = anchorY + 5;
                    sprite.setAngle(0);
                }
                sprite.x = anchorX + (isPreview ? Math.sin(t * 1.4) * 10 : 0);
                sprite.setScale(s);
                break;
            }
            case 'snail_slime_peek': { // 9. Gary: smooth glide + shell peek + glowing slime trail
                const cycle = t % 3.4;
                if (cycle > 2.3) {
                    sprite.setTexture('gary_2');
                    sprite.y = anchorY + 2;
                    sprite.setScale(s);
                } else {
                    sprite.setTexture(`gary_${Math.floor(t * 3) % 2}`);
                    sprite.y = anchorY;
                    sprite.setScale(s * (1 + Math.sin(t * 5) * 0.06), s);
                    if (state.particleTimer > 220) {
                        state.particleTimer = 0;
                        this.spawnSpark(scene, sprite.x - 10, sprite.y + 10, 0x4DD0E1, -8, -4, 550);
                    }
                }
                sprite.x = anchorX + (isPreview ? Math.sin(t * 1.1) * 14 : 0);
                break;
            }
            case 'drum_march_swing': { // 10. Tung Tung Tung Sahur: stiff rhythmic march + bat swing + shockwave!
                const beat = t % 1.8;
                if (beat > 1.25) {
                    sprite.setTexture('tungtung_2');
                    sprite.setAngle(12);
                    sprite.y = anchorY - 4;
                    if (state.particleTimer > 500) {
                        state.particleTimer = 0;
                        const ring = scene.add.circle(sprite.x + 12, sprite.y, 4, 0xFFB74D, 0);
                        ring.setStrokeStyle(2, 0xFFD54F, 0.9);
                        ring.setDepth(sprite.depth + 1);
                        scene.tweens.add({
                            targets: ring, radius: 24, scale: 3, alpha: 0, duration: 400,
                            onComplete: () => ring.destroy()
                        });
                    }
                } else {
                    const step = Math.floor(t * 5) % 2;
                    sprite.setTexture(`tungtung_${step}`);
                    sprite.setAngle(step === 0 ? -5 : 5);
                    sprite.y = anchorY - (step === 0 ? 3 : 0);
                }
                sprite.x = anchorX;
                sprite.setScale(s);
                break;
            }
            case 'waddle_belly_slide': { // 11. Pingüinito: flipper waddle -> belly slide!
                const cycle = t % 3.0;
                if (cycle > 1.7) {
                    sprite.setTexture('penguin_pet_2');
                    sprite.y = anchorY + 4;
                    sprite.x = anchorX + (isPreview ? ((cycle - 1.7) / 1.3 - 0.5) * 28 : 0);
                    sprite.setAngle(0);
                    if (state.particleTimer > 160) {
                        state.particleTimer = 0;
                        this.spawnSpark(scene, sprite.x - 12, sprite.y + 6, 0xE1F5FE, -15, -10, 350);
                    }
                } else {
                    sprite.setTexture(`penguin_pet_${Math.floor(t * 7) % 2}`);
                    sprite.y = anchorY - Math.abs(Math.sin(t * 7)) * 3;
                    sprite.x = anchorX + (isPreview ? Math.sin(t * 2) * 8 : 0);
                    sprite.setAngle(Math.sin(t * 10) * 8);
                }
                sprite.setScale(s);
                break;
            }
            case 'cub_tumble_wave': { // 12. Osito Polar: trots -> tumbles -> stands waving!
                const cycle = t % 3.4;
                if (cycle < 1.3) {
                    sprite.setTexture('polarbear_pet_0');
                    sprite.setAngle(0);
                    sprite.y = anchorY - Math.abs(Math.sin(t * 6)) * 3;
                } else if (cycle < 2.2) {
                    const p = (cycle - 1.3) / 0.9;
                    sprite.setTexture('polarbear_pet_1');
                    sprite.setAngle(p * 360);
                    sprite.y = anchorY - Math.sin(p * Math.PI) * 12;
                } else {
                    sprite.setTexture('polarbear_pet_2');
                    sprite.setAngle(Math.sin(t * 10) * 6);
                    sprite.y = anchorY - 4;
                    if (state.particleTimer > 350) {
                        state.particleTimer = 0;
                        this.spawnSpark(scene, sprite.x + Phaser.Math.Between(-10, 10), sprite.y - 14, 0xB3E5FC, 0, -15, 450);
                    }
                }
                sprite.x = anchorX;
                sprite.setScale(s);
                break;
            }
            case 'mystic_levitate': { // 13. Ajolote Místico: continuous cosmic levitation figure-8 + stardust!
                const f = Math.floor(t * 5) % 3;
                sprite.setTexture(`axolotl_${f}`);
                sprite.y = anchorY - 12 + Math.sin(t * 3.2) * 10;
                sprite.x = anchorX + Math.sin(t * 1.6) * (isPreview ? 18 : 10);
                sprite.setAngle(Math.cos(t * 3.2) * 8);
                sprite.setScale(s);
                if (state.particleTimer > 150) {
                    state.particleTimer = 0;
                    const col = (Math.floor(t * 10) % 2 === 0) ? 0xE040FB : 0x00E5FF;
                    this.spawnSpark(scene, sprite.x + Phaser.Math.Between(-10, 10), sprite.y + Phaser.Math.Between(-6, 8), col, -10, 10, 500);
                }
                break;
            }
            case 'puff_sing': { // 14. Jigglypuff: floats & puffs up singing musical notes!
                const cycle = t % 3.0;
                const puff = cycle > 1.8 ? 1 + Math.sin(((cycle - 1.8) / 1.2) * Math.PI) * 0.35 : 1;
                sprite.setTexture(cycle > 1.8 ? 'jigglypuff_2' : (cycle > 0.9 ? 'jigglypuff_1' : 'jigglypuff_0'));
                sprite.y = anchorY - 10 + Math.sin(t * 3) * 8;
                sprite.x = anchorX;
                sprite.setScale(s * puff);
                sprite.setAngle(Math.sin(t * 2.5) * 6);
                if (cycle > 0.9 && state.particleTimer > 420) {
                    state.particleTimer = 0;
                    const note = scene.add.text(sprite.x + Phaser.Math.Between(-8, 12), sprite.y - 16, Math.random() > 0.5 ? '🎵' : '♪', {
                        fontSize: '13px', fill: '#F48FB1'
                    }).setOrigin(0.5).setDepth(sprite.depth + 2);
                    scene.tweens.add({
                        targets: note, y: note.y - 28, x: note.x + Phaser.Math.Between(-12, 12), alpha: 0, duration: 750,
                        onComplete: () => note.destroy()
                    });
                }
                break;
            }
            case 'zen_tangerine_chill': { // 15. Capibara Zen: steady head-level walk -> peaceful zen sit with steam!
                const cycle = t % 3.6;
                if (cycle > 2.0) {
                    sprite.setTexture('capybara_2');
                    sprite.y = anchorY + 3;
                    if (state.particleTimer > 380) {
                        state.particleTimer = 0;
                        this.spawnSpark(scene, sprite.x + Phaser.Math.Between(-10, 10), sprite.y - 16, 0xFFCC80, 0, -22, 600);
                    }
                } else {
                    sprite.setTexture(`capybara_${Math.floor(t * 3.5) % 2}`);
                    sprite.y = anchorY;
                }
                sprite.x = anchorX + (isPreview ? Math.sin(t * 1.1) * 10 : 0);
                sprite.setAngle(0); // Never tilts head so the tangerine stays balanced!
                sprite.setScale(s);
                break;
            }
            case 'camel_lope': { // 16. Camellito: asymmetric desert lope + sand puffs
                const f = Math.floor(t * 5.5) % 3;
                sprite.setTexture(`camel_pet_${f}`);
                sprite.y = anchorY - Math.abs(Math.sin(t * 5.5)) * 5;
                sprite.x = anchorX + (isPreview ? Math.sin(t * 1.6) * 12 : 0);
                sprite.setAngle(Math.sin(t * 5.5) * 4);
                sprite.setScale(s);
                if (state.particleTimer > 280) {
                    state.particleTimer = 0;
                    this.spawnSpark(scene, sprite.x - 10, sprite.y + 12, 0xFFD54F, -14, -8, 350);
                }
                break;
            }
            case 'zigzag_prance': { // 17. Eevee: joyful figure-8 zigzag prance
                const f = Math.floor(t * 7) % 3;
                sprite.setTexture(`eevee_${f}`);
                sprite.x = anchorX + Math.sin(t * 4) * (isPreview ? 16 : 8);
                sprite.y = anchorY - Math.abs(Math.sin(t * 6)) * 10;
                sprite.setAngle(Math.cos(t * 4) * 7);
                sprite.setScale(s);
                if (state.particleTimer > 320) {
                    state.particleTimer = 0;
                    this.spawnSpark(scene, sprite.x, sprite.y - 12, 0xFFF3E0, Phaser.Math.Between(-12, 12), -16, 400);
                }
                break;
            }
            case 'flame_dance': { // 18. Charmander: energetic hop + continuous flickering flame embers!
                const f = Math.floor(t * 8) % 3;
                sprite.setTexture(`charmander_${f}`);
                sprite.y = anchorY - Math.abs(Math.sin(t * 6.5)) * 9;
                sprite.x = anchorX;
                sprite.setScale(s);
                if (state.particleTimer > 170) {
                    state.particleTimer = 0;
                    const col = Math.random() > 0.4 ? 0xFF7043 : 0xFFEA00;
                    this.spawnSpark(scene, sprite.x - 14, sprite.y - 4, col, -8, -24, 420);
                }
                break;
            }
            case 'sneaker_moonwalk': { // 19. Tralalero Tralala: rapid sneaker moonwalk + water splashes
                const f = Math.floor(t * 9) % 3;
                sprite.setTexture(`tralalero_${f}`);
                sprite.x = anchorX + Math.sin(t * 3.5) * (isPreview ? 18 : 10);
                sprite.y = anchorY - Math.abs(Math.sin(t * 9)) * 4;
                sprite.setAngle(Math.sin(t * 4.5) * 9);
                sprite.setScale(s);
                if (state.particleTimer > 240) {
                    state.particleTimer = 0;
                    this.spawnSpark(scene, sprite.x, sprite.y + 12, 0x29B6F6, Phaser.Math.Between(-15, 15), -18, 360);
                }
                break;
            }
            case 'electric_dash': { // 20. Pikachu: quick electric dash + cheek spark charge!
                const cycle = t % 2.4;
                if (cycle > 1.5) {
                    sprite.setTexture('pikachu_2');
                    sprite.x = anchorX + Math.sin(t * 35) * 2; // subtle electric vibrate
                    sprite.y = anchorY;
                    sprite.setScale(s * 1.06);
                    if (state.particleTimer > 150) {
                        state.particleTimer = 0;
                        this.spawnSpark(scene, sprite.x + Phaser.Math.Between(-14, 14), sprite.y - Phaser.Math.Between(-4, 16), 0xFFEE58, Phaser.Math.Between(-22, 22), Phaser.Math.Between(-22, 10), 300);
                    }
                } else {
                    sprite.setTexture(`pikachu_${Math.floor(t * 10) % 2}`);
                    sprite.x = anchorX + Math.sin(t * 6) * (isPreview ? 18 : 12);
                    sprite.y = anchorY - Math.abs(Math.sin(t * 10)) * 7;
                    sprite.setScale(s);
                }
                sprite.setAngle(0);
                break;
            }
            case 'greyhound_zoom': { // 21. Ayudante de Santa: ultra-fast greyhound gallop + bone leap
                const cycle = t % 2.4;
                if (cycle > 1.6) {
                    sprite.setTexture('santashlittlehelper_2');
                    const p = (cycle - 1.6) / 0.8;
                    sprite.y = anchorY - Math.sin(p * Math.PI) * 20;
                    sprite.x = anchorX + (isPreview ? 12 : 6);
                    sprite.setAngle(-10);
                    if (state.particleTimer > 350) {
                        state.particleTimer = 0;
                        this.spawnSpark(scene, sprite.x + 12, sprite.y - 14, 0xFFFFFF, 8, -16, 350);
                    }
                } else {
                    sprite.setTexture(`santashlittlehelper_${Math.floor(t * 10) % 2}`);
                    sprite.x = anchorX + Math.sin(t * 7) * (isPreview ? 18 : 10);
                    sprite.y = anchorY - Math.abs(Math.sin(t * 10)) * 5;
                    sprite.setAngle(0);
                }
                sprite.setScale(s);
                break;
            }
            case 'blackcat_pounce_arch': { // 22. Bola de Nieve II: Halloween back-arch + cat swipe
                const cycle = t % 3.0;
                if (cycle < 1.3) {
                    sprite.setTexture('snowball2_0');
                    sprite.y = anchorY;
                    sprite.x = anchorX + (isPreview ? Math.sin(t * 2) * 12 : 0);
                    sprite.setScale(s);
                } else if (cycle < 2.2) {
                    sprite.setTexture('snowball2_1');
                    sprite.y = anchorY - 4;
                    sprite.x = anchorX;
                    sprite.setScale(s * 0.94, s * 1.12);
                } else {
                    sprite.setTexture('snowball2_2');
                    sprite.y = anchorY - 8;
                    sprite.x = anchorX + (isPreview ? 10 : 0);
                    sprite.setScale(s);
                    if (state.particleTimer > 350) {
                        state.particleTimer = 0;
                        this.spawnSpark(scene, sprite.x + 14, sprite.y - 6, 0xFFEE58, 12, -12, 350);
                    }
                }
                sprite.setAngle(0);
                break;
            }
            case 'spiderpig_ceiling_walk': { // 23. Puerco Araña: shoots web and walks upside down!
                const cycle = t % 3.6;
                if (cycle > 1.3 && cycle < 2.8) {
                    sprite.setTexture('spiderpig_1');
                    sprite.setFlipY(true);
                    sprite.y = anchorY - 26;
                    sprite.x = anchorX + Math.sin(t * 4) * (isPreview ? 18 : 10);
                    if (state.particleTimer > 250) {
                        state.particleTimer = 0;
                        this.spawnSpark(scene, sprite.x, sprite.y - 16, 0xFFFFFF, 0, -18, 300);
                    }
                } else if (cycle >= 2.8) {
                    sprite.setTexture('spiderpig_2');
                    sprite.setFlipY(false);
                    const p = (cycle - 2.8) / 0.8;
                    sprite.y = anchorY - (1 - p) * 24;
                    sprite.x = anchorX;
                } else {
                    sprite.setTexture('spiderpig_0');
                    sprite.setFlipY(false);
                    sprite.y = anchorY - Math.abs(Math.sin(t * 6)) * 4;
                    sprite.x = anchorX + (isPreview ? Math.sin(t * 2) * 10 : 0);
                }
                sprite.setScale(s);
                sprite.setAngle(0);
                break;
            }
            case 'three_eye_swim': { // 24. Blinky: radioactive wave swim + 3-eye blink + green bubbles
                const f = Math.floor(t * 5) % 3;
                sprite.setTexture(`blinky_${f}`);
                sprite.y = anchorY - 10 + Math.sin(t * 4) * 9;
                sprite.x = anchorX + Math.cos(t * 2.5) * (isPreview ? 14 : 8);
                sprite.setAngle(Math.sin(t * 4) * 10);
                sprite.setScale(s);
                if (state.particleTimer > 220) {
                    state.particleTimer = 0;
                    this.spawnSpark(scene, sprite.x - 10, sprite.y - 6, 0x76FF03, -8, -20, 480);
                }
                break;
            }
            case 'homer_donut_chase': { // 25. Mini Homero: chases hovering pink donut then big CHOMP!
                const cycle = t % 2.6;
                if (cycle < 1.0) {
                    sprite.setTexture('homer_pet_0');
                    sprite.y = anchorY - Math.abs(Math.sin(t * 7)) * 4;
                } else if (cycle < 1.9) {
                    sprite.setTexture('homer_pet_1');
                    sprite.y = anchorY - 10;
                    sprite.setScale(s * 0.96, s * 1.08);
                } else {
                    sprite.setTexture('homer_pet_2');
                    sprite.y = anchorY - 3;
                    sprite.setScale(s * 1.12, s * 0.94);
                    if (state.particleTimer > 260) {
                        state.particleTimer = 0;
                        const sprinkleCols = [0xFF69B4, 0xFFEE58, 0x4FC3F7];
                        this.spawnSpark(scene, sprite.x + 12, sprite.y - 10, sprinkleCols[Math.floor(t * 10) % 3], Phaser.Math.Between(-10, 14), -22, 420);
                    }
                }
                sprite.x = anchorX + (isPreview ? Math.sin(t * 2.2) * 10 : 0);
                sprite.setAngle(0);
                break;
            }
            default: {
                if (typeof PetSpritesExtra !== 'undefined' &&
                    PetSpritesExtra.stepExtraBehavior(scene, sprite, pet, state, delta, anchorX, anchorY, isPreview)) {
                    return;
                }
                sprite.setTexture(`${pet.id}_0`);
                sprite.y = anchorY;
            }
        }
    },

    spawnSpark(scene, x, y, color, vx, vy, duration) {
        if (!scene || !scene.add) return;
        const p = scene.add.rectangle(x, y, 4, 4, color);
        p.setDepth(50);
        scene.tweens.add({
            targets: p,
            x: x + vx,
            y: y + vy,
            alpha: 0,
            scale: 0.4,
            duration: duration || 400,
            onComplete: () => p.destroy()
        });
    }
};

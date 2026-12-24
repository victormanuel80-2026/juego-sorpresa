// ==================== EXTRA PETS SPRITES & UNIQUE ANIMATIONS (SIMPSON 26-28, POKEMON 29-38, JOJO STANDS 39-46) ====================
const PetSpritesExtra = {
    generateAll(scene) {
        if (typeof SimpsonCartoonSprites === 'undefined') {
            this.genExtraSimpsonPets(scene);
        }
        this.genPokemonPets(scene);
        if (typeof JoJoAnimeSprites === 'undefined') {
            this.genJoJoStandPets(scene);
        }
    },

    drawFrames(scene, baseKey, pal, frames) {
        PetSprites.drawFrames(scene, baseKey, 16, 16, pal, frames);
    },

    genExtraSimpsonPets(scene) {
        // 26. Mini Ralph Wiggum
        this.drawFrames(scene, 'ralph_pet', {
            'Y': '#FDD835', 'B': '#1E88E5', 'L': '#4FC3F7', 'W': '#FFFFFF', 'K': '#111111', 'R': '#E53935'
        }, [
            [
                '.....KKKK.......',
                '....YYYYYY......',
                '....YWKYWK......',
                '....YYYYYY......',
                '...LLLLLLLL.....',
                '..YYLLLLLLYY....',
                '....BBBBBB......',
                '....BB..BB......',
                '....KK..KK......',
                '................'
            ],
            [
                '.....KKKK.......',
                '....YYYYYY...R..',
                '....YWKYWK..RR..',
                '....YYYYYY.YY...',
                '...LLLLLLLLY....',
                '..YYLLLLLL......',
                '....BBBBBB......',
                '...BB....BB.....',
                '...KK....KK.....',
                '................'
            ],
            [
                '.....KKKK.......',
                '....YYYYYY..W...',
                '....YWKYWK.WWW..',
                '....YYYYYY.YY...',
                '...LLLLLLLLR....',
                '..YYLLLLLLRR....',
                '....BBBBBB......',
                '....BB..BB......',
                '....KK..KK......',
                '................'
            ]
        ]);

        // 27. Itchy (Tomy)
        this.drawFrames(scene, 'itchy_pet', {
            'B': '#29B6F6', 'L': '#81D4FA', 'W': '#FFFFFF', 'K': '#111111', 'M': '#FF9800', 'H': '#8D6E63', 'P': '#FF80AB'
        }, [
            [
                '..BB......BB....',
                '..BLB....BLB....',
                '...BBBBBBBB.....',
                '...BBWKBWKB.....',
                '...BBBBPBBB.....',
                '....BBBBBB......',
                '...BB.BB.BB.....',
                '....MM..MM......',
                '....MM..MM......',
                '................'
            ],
            [
                '..BB......BB....',
                '..BLB....BLB.HH.',
                '...BBBBBBBB.HHH.',
                '...BBWKBWKB..H..',
                '...BBBBPBBB.BB..',
                '....BBBBBB..B...',
                '....MM..MM......',
                '...MM....MM.....',
                '................',
                '................'
            ],
            [
                '..BB......BB....',
                '..BLB....BLB....',
                '...BBBBBBBB.....',
                '...BBWKBWKB..HH.',
                '...BBBBPBBB..HHH',
                '....BBBBBB...HH.',
                '...BB....BB.....',
                '..MM......MM....',
                '................',
                '................'
            ]
        ]);

        // 28. Mini Bart Skate
        this.drawFrames(scene, 'bart_pet', {
            'Y': '#FDD835', 'W': '#FFFFFF', 'K': '#111111', 'R': '#FF5722', 'B': '#1E88E5', 'G': '#76FF03', 'D': '#455A64'
        }, [
            [
                '..YY.YY.YY.YY...',
                '..YYYYYYYYYYYY..',
                '..YYWWYWWYYYY...',
                '..YYWKYWKYYYY...',
                '...YYYYYYYYYY...',
                '...RRRRRRRRRR...',
                '..YYRRRRRRRRYY..',
                '....BBBBBBBB....',
                '..GGGGGGGGGGGG..',
                '..D..D....D..D..'
            ],
            [
                '..YY.YY.YY.YY...',
                '..YYYYYYYYYYYY..',
                '..YYWWYWWYYYY...',
                '..YYWKYWKYYYY...',
                '...YYYYYYYYYY...',
                '.YY.RRRRRRRR.YY.',
                '....BBBBBBBB....',
                '...BB......BB...',
                '..GGGGGGGGGGGG..',
                '...D........D...'
            ],
            [
                '.YY..YY..YY..YY.',
                '..YYYYYYYYYYYY..',
                '..YYWWYWWYYYY...',
                '..YYWKYWKYYYY...',
                '...RRRRRRRRRR...',
                '..YYRRRRRRRRYY..',
                '....BBBBBBBB....',
                '.GGGGGGGGGGGGGG.',
                '.D............D.',
                '................'
            ]
        ]);
    },

    genPokemonPets(scene) {
        // 26. Bulbasaur Pet
        this.drawFrames(scene, 'bulbasaur_pet', {
            'G': '#2E7D32', 'g': '#66BB6A', 'T': '#4DD0E1', 't': '#0097A7',
            'R': '#E53935', 'W': '#FFFFFF', 'L': '#76FF03'
        }, [
            [
                '................',
                '....GGGG........',
                '...GGGGGG.......',
                '..GGgGGGgG..TT..',
                '..GGGGGGGG.TTTT.',
                '..TTTTTTTTTTWRT.',
                '..TTtTTTTtTTTTT.',
                '...TTTTTTTTTTT..',
                '...TT..TT..TT...',
                '...tt..tt..tt...'
            ],
            [
                '....GGGG........',
                '...GLLLLG.......',
                '..GGgGGGgG...TT.',
                '..GGGGGGGG..TTTT',
                '..TTTTTTTTTTWRT.',
                '..TTTTTTTTTTTTL.',
                '...TTTTTTTTTTLL.',
                '..TT...TT...TT..',
                '..tt...tt...tt..',
                '................'
            ],
            [
                '....GGGG........',
                '...GGGGGG..LLLL.',
                '..GGgGGGgGL.TT..',
                '..GGGGGGGG.TTTT.',
                '..TTTTTTTTTTWRT.',
                '..TTtTTTTtTTTTT.',
                '...TTTTTTTTTTT..',
                '...TT..TT..TT...',
                '...tt..tt..tt...',
                '................'
            ]
        ]);

        // 27. Squirtle Pet
        this.drawFrames(scene, 'squirtle_pet', {
            'B': '#4FC3F7', 'b': '#0288D1', 'S': '#8D5524', 'Y': '#FFE082',
            'W': '#FFFFFF', 'K': '#111111'
        }, [
            [
                '......BBBB......',
                '.....BBBBBB.....',
                '.....BBWBKB.....',
                '.....BBBBBB.....',
                '...SSBBBBBB.....',
                '..SSSYYYYYYBB...',
                '..SSSYYYYYY.....',
                '...SSBBBBBB.....',
                '....BB....BB....',
                '....bb....bb....'
            ],
            [
                '......BBBB......',
                '.....BBBBBB.....',
                '.....BBKKKK.....',
                '.....BBBBBB.....',
                '..SSSBBBBBB.....',
                '.SSSSYYYYYYBB...',
                '..SSSYYYYYY.....',
                '...SSBBBBBB.....',
                '...BB......BB...',
                '...bb......bb...'
            ],
            [
                '................',
                '....SSSSSSSS....',
                '..SSSYYYYYYSSS..',
                '..SSYYYYYYYYSS..',
                '..SSSYYYYYYSSS..',
                '....SSSSSSSS....',
                '....bb....bb....',
                '................',
                '................',
                '................'
            ]
        ]);

        // 28. Rattata Pet
        this.drawFrames(scene, 'rattata_pet', {
            'P': '#9C27B0', 'C': '#FFF8E1', 'R': '#FF1744', 'W': '#FFFFFF'
        }, [
            [
                '..PP......PP....',
                '.PP.......PP....',
                '.P.......PPPP...',
                '.P......PPPRPP..',
                '..PP...PPPPWWP..',
                '...PPPPPPPPCC...',
                '...PPCCCCCCPP...',
                '....PP....PP....',
                '....CC....CC....'
            ],
            [
                '.PP.......PP....',
                'PP.......PP.....',
                '.P......PPPP....',
                '..PP...PPPRPP...',
                '...PPPPPPPWWPP..',
                '....PPCCCCCC....',
                '...CC......CC...',
                '..CC........CC..',
                '................'
            ],
            [
                '..........PP....',
                '..PP.....PPPP...',
                '.PPPPPPPPPPRPP..',
                '..PPPPPPPPPWWP..',
                '...PPCCCCCCCC...',
                '...CC......CC...',
                '................',
                '................',
                '................'
            ]
        ]);

        // 29. Koffing Pet
        this.drawFrames(scene, 'koffing_pet', {
            'P': '#BA68C8', 'p': '#8E24AA', 'W': '#FFFFFF', 'K': '#111111', 'C': '#FFE082', 'G': '#E1BEE7'
        }, [
            [
                '.....PPPP.......',
                '...PPPPPPPP.....',
                '..PPPWKPWKP.....',
                '.PPPPPPPPPPPP...',
                '.PPpPPWWWWPPP...',
                '..PPPPPPPPPPP...',
                '..PPPCCPPCCPP...',
                '...PPCCCCCCPP...',
                '....PPPPPPPP....'
            ],
            [
                '....PP..PPPP....',
                '..PPPPPPPPPP....',
                '.PPPWKPWKP..P...',
                '.PPPPPPPPPPPP...',
                '.PPpPPWWWWPPP...',
                '..PPPPPPPPPP....',
                '..PPPCCPPCCPP...',
                '...PPCCCCCCPP...',
                '......PPPP......'
            ],
            [
                '..G..PPPP..G....',
                '.GGPPPPPPPPGG...',
                '..PPPWKPWKP.....',
                '.PPPPPPPPPPPP...',
                '..PPPWWWWWWPP...',
                '..PPPPPPPPPPP...',
                '..PPPCCPPCCPP...',
                '...PPCCCCCCPP...',
                '.....GGGGGG.....'
            ]
        ]);

        // 30. Geodude Pet
        this.drawFrames(scene, 'geodude_pet', {
            'R': '#8D6E63', 'r': '#5D4037', 'L': '#BCAAA4', 'W': '#FFFFFF', 'K': '#111111'
        }, [
            [
                '.....RRRRRR.....',
                '....RLLLLLLR....',
                '...RRWKRRWKRR...',
                '.RRRRRRRRRRRRRR.',
                'RR..RRRRRRRR..RR',
                'R...RrrrrrrR...R',
                '.....RRRRRR.....',
                '................',
                '................'
            ],
            [
                '.RR..RRRRRR..RR.',
                'RRR.RLLLLLLR.RRR',
                '....RRWKRRWKRR..',
                '....RRRRRRRRRR..',
                '....RRRRRRRRRR..',
                '.....RrrrrrrR...',
                '......RRRRRR....',
                '................',
                '................'
            ],
            [
                '.....RRRRRR.....',
                '....RLLLLLLR....',
                '...RRWKRRWKRR...',
                '...RRRRRRRRRR...',
                '..RRRRRRRRRRRR..',
                '.RRR.RrrrrrR.RRR',
                'RR....RRRRR...RR',
                '................',
                '................'
            ]
        ]);

        // 31. Voltorb Pet
        this.drawFrames(scene, 'voltorb_pet', {
            'R': '#EF5350', 'r': '#FF8A80', 'W': '#FFFFFF', 'w': '#CFD8DC', 'K': '#111111', 'Y': '#FFEE58'
        }, [
            [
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
            ],
            [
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
            ],
            [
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
            ]
        ]);

        // 32. Gastly Pet
        this.drawFrames(scene, 'gastly_pet', {
            'P': '#7E57C2', 'p': '#CE93D8', 'D': '#212121', 'W': '#FFFFFF', 'K': '#111111', 'R': '#FF80AB'
        }, [
            [
                '..P...PPPP...P..',
                '.PP.PPPPPPPP.PP.',
                '..PPDDDDDDDDPP..',
                '..PDDWWDDWWDDP..',
                '.PPDDWKDDKWDDPP.',
                '.PPDDDDDDDDDDPP.',
                '..PDDDRRRRDRDP..',
                '...PPDDDDDDPP...',
                '....PPPPPPPP....'
            ],
            [
                '.P...PPPPPP...P.',
                '..PPPPPPPPPPPPP.',
                '..PPDDDDDDDDPP..',
                '..PDDWWDDWWDDP..',
                '.PPDDWKDDKWDDPP.',
                '.PPDDDDDDDDDDPP.',
                '..PDDDRRRRDRDP..',
                '...PPDDDDDDPP...',
                '..PP..PPPP..PP..'
            ],
            [
                '..p..PPPPPP..p..',
                '.ppPPPPPPPPPPpp.',
                '..PPDDDDDDDDPP..',
                '..PDDWWDDWWDDP..',
                '.PPDDWKDDKWDDPP.',
                '.PPDDDDWWDDDDPP.',
                '..PDDDRRRRDRDP..',
                '...PPDDDDDDPP...',
                '.....pp..pp.....'
            ]
        ]);

        // 33. Machop Pet
        this.drawFrames(scene, 'machop_pet', {
            'G': '#90A4AE', 'g': '#607D8B', 'Y': '#FFEE58', 'W': '#FFFFFF', 'K': '#111111'
        }, [
            [
                '.....YYY........',
                '....GGGGG.......',
                '...GGGGGGG......',
                '...GGWKWG.......',
                '....GGGGGG......',
                '..GGGGGGGGGG....',
                '.GG.GGGGGG.GG...',
                '....gGGGGg......',
                '....GG..GG......',
                '...gGG..GGg.....'
            ],
            [
                '.....YYY........',
                '....GGGGG.......',
                '...GGGGGGG......',
                '...GGWKWG.......',
                '....GGGGGG......',
                '...GGGGGGGGGGGG.',
                '..GG.GGGGGG.....',
                '....gGGGGg......',
                '....GG..GG......',
                '...gGG..GGg.....'
            ],
            [
                '.....YYY........',
                '....GGGGG.......',
                '...GGGGGGG......',
                '...GGWKWG.......',
                '..GGGGGGGG......',
                '.GG.GGGGGG.GGGG.',
                '....gGGGGg......',
                '...GG....GG.....',
                '..gGG....GGg....',
                '................'
            ]
        ]);

        // 34. Magmar Pet
        this.drawFrames(scene, 'magmar_pet', {
            'R': '#E53935', 'O': '#FF7043', 'Y': '#FFEE58', 'W': '#FFFFFF'
        }, [
            [
                '....YY..YY......',
                '....RRRRRR......',
                '...RRRRRRRR.....',
                '...RWRRRRWR.....',
                '...ROOOOOOR.....',
                '..YRRRRRRRRY....',
                '.YYROOOOOORY....',
                '...YYYYYYYY.....',
                '..RRYYYYYYRR....',
                '....RR..RR......'
            ],
            [
                '....Y....Y......',
                '...YRRRRRRY.....',
                '...RRRRRRRR.....',
                '...RWRRRRWR.....',
                '...ROOOOOOR.....',
                '..RRRRRRRRRR....',
                '.YYROOOOOORR....',
                '....YYYYYYYY....',
                '...RR......RR...',
                '................'
            ],
            [
                '....YY..YY......',
                '....RRRRRR......',
                '...RRRRRRRR.....',
                '...RWRRRRWR.....',
                '...ROOOOOOR.YY..',
                '..YRRRRRRRRYYO..',
                '...ROOOOOOR.....',
                '...YYYYYYYY.....',
                '..RRYYYYYYRR....',
                '....RR..RR......'
            ]
        ]);

        // 35. Mewtwo Pet
        this.drawFrames(scene, 'mewtwo_pet', {
            'W': '#EDE7F6', 'P': '#9C27B0', 'K': '#111111', 'C': '#E040FB'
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
                '.PP..PPPP.......',
                '..PPWWWWWW......',
                '....WW..WW......',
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
                '...PWW..WW......',
                '....WW..WW......',
                '................'
            ]
        ]);
    },

    genJoJoStandPets(scene) {
        // 36. Stand: The World (ZA WARUDO)
        this.drawFrames(scene, 'the_world_pet', {
            'G': '#FFD54F', 'Y': '#FFEE58', 'O': '#FFA000', 'G2': '#43A047',
            'g': '#76FF03', 'W': '#FFFFFF', 'K': '#111111'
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

        // 37. Stand: Star Platinum
        this.drawFrames(scene, 'star_platinum_pet', {
            'P': '#AB47BC', 'L': '#EA80FC', 'K': '#111111', 'G': '#FFD54F', 'W': '#FFFFFF', 'B': '#3F51B5'
        }, [
            [
                '....KKK.KKK.....',
                '...PPPPPPPPP....',
                '...PPWKPWKPP....',
                '....PPPPPPP.....',
                '..GGPPPPPPPGG...',
                '.PPPPGGGGPPPP...',
                '.PP.PPPPPP.PP...',
                '....BBBBBB......',
                '....BB..BB......',
                '....GG..GG......'
            ],
            [
                '....KKK.KKK.....',
                '...PPPPPPPPP....',
                '...PPWKPWKPP....',
                '....PPPPPPP.....',
                '..GGPPPPPPPPPPLL',
                '..PPGGGGPPPPPWWL',
                '....PPPPPP......',
                '....BBBBBB......',
                '....BB..BB......',
                '....GG..GG......'
            ],
            [
                '....KKK.KKK.....',
                '...PPPPPPPPP....',
                '...PPWKPWKPP....',
                '....PPPPPPP.....',
                '.LLLPPPPPPPPPPLL',
                '.WWLPPPPGGGGPPWW',
                '....PPPPPP......',
                '....BBBBBB......',
                '...BB....BB.....',
                '...GG....GG.....'
            ]
        ]);

        // 38. Stand: Killer Queen
        this.drawFrames(scene, 'killer_queen_pet', {
            'P': '#F48FB1', 'p': '#EC407A', 'B': '#4FC3F7', 'Y': '#FFEE58',
            'K': '#111111', 'W': '#FFFFFF', 'G': '#FFD54F'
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

        // 39. Stand: Gold Experience
        this.drawFrames(scene, 'gold_experience_pet', {
            'G': '#FFD54F', 'Y': '#FFEE58', 'O': '#FFA000', 'P': '#EC407A',
            'W': '#FFFFFF', 'K': '#111111', 'B': '#4FC3F7'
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

        // 40. Stand: King Crimson
        this.drawFrames(scene, 'king_crimson_pet', {
            'R': '#E53935', 'D': '#B71C1C', 'W': '#FFFFFF', 'K': '#111111', 'G': '#76FF03', 'P': '#FF80AB'
        }, [
            [
                '.....RRRRR......',
                '....RRWGWRR.....',
                '...RRRRRRRRR....',
                '...RRWKRWKRR....',
                '....RRRRRRR.....',
                '..RRWRWRWRWRR...',
                '.RR.RWRWRWR.RR..',
                '.RR.RRRRRRR.RR..',
                '....WW...WW.....',
                '....RR...RR.....'
            ],
            [
                '....PRRRRRP.....',
                '...PRRWGWRRP....',
                '...RRRRRRRRR....',
                '...RRWKRWKRR....',
                '....RRRRRRR.....',
                '..RRWRWRWRWRRR..',
                '.RR.RWRWRWR..RR.',
                '....RRRRRRR.....',
                '...WW.....WW....',
                '...RR.....RR....'
            ],
            [
                '..PP.RRRRR.PP...',
                '.P..RRWGWRR..P..',
                '...RRRRRRRRR....',
                '...RRWKRWKRR....',
                '....RRRRRRR.....',
                '.RRRWRWRWRWRRRR.',
                '....RWRWRWR.....',
                '....RRRRRRR.....',
                '....WW...WW.....',
                '................'
            ]
        ]);

        // 44. Stand: Silver Chariot
        this.drawFrames(scene, 'silver_chariot_pet', {
            'S': '#CFD8DC', 'L': '#ECEFF1', 'D': '#78909C', 'C': '#00E5FF', 'K': '#111111', 'G': '#FFD54F'
        }, [
            [
                '......LLLL......',
                '.....SSSSSS.....',
                '....SSCKCKSS....',
                '.....SSSSSS.....',
                '...DDSSSSSSDD...',
                '..SS.SSSSSS.SS..',
                '.....SSGGSS.....',
                '.....DDDDDD.....',
                '....SS....SS....',
                '....DD....DD....'
            ],
            [
                '......LLLL......',
                '.....SSSSSS.....',
                '....SSCKCKSS....',
                '.....SSSSSS.....',
                '..DDDSSSSSSSSLLL',
                '.....SSSSSS.....',
                '.....SSGGSS.....',
                '...SS......SS...',
                '...DD......DD...',
                '................'
            ],
            [
                '......LLLL......',
                '.....SSSSSS.....',
                '....SSCKCKSS....',
                '.....SSSSSS.....',
                '..DDDSSSSSSSSGGG',
                '.....SSSSSSLLLLL',
                '.....SSGGSS.....',
                '....SS....SS....',
                '................',
                '................'
            ]
        ]);

        // 45. Stand: Crazy Diamond
        this.drawFrames(scene, 'crazy_diamond_pet', {
            'P': '#F48FB1', 'C': '#4FC3F7', 'Y': '#FFEE58', 'W': '#FFFFFF', 'K': '#111111', 'D': '#EC407A'
        }, [
            [
                '....CCCCCC......',
                '...CCCCCCCC.....',
                '...PPWKPWKP.....',
                '....PPPPPP......',
                '..CCPPPPPPCC....',
                '.PP.PPDDPP.PP...',
                '....CCCCCC......',
                '....PP..PP......',
                '....CC..CC......',
                '................'
            ],
            [
                '....CCCCCC......',
                '...CCCCCCCC.....',
                '...PPWKPWKP.....',
                '....PPPPPP......',
                '..CCPPPPPPPPPP..',
                '..PP.PPDDPP.PP..',
                '....CCCCCC......',
                '...PP....PP.....',
                '...CC....CC.....',
                '................'
            ],
            [
                '..YYCCCCCCYY....',
                '..YCCCCCCCCY....',
                '...PPWKPWKP.....',
                '....PPPPPP......',
                '.CCCPPPPPPPPDDW.',
                '.PPP.PPDDPP.YY..',
                '....CCCCCC......',
                '....PP..PP......',
                '................',
                '................'
            ]
        ]);

        // 46. Stand: Sticky Fingers
        this.drawFrames(scene, 'sticky_fingers_pet', {
            'B': '#1E88E5', 'W': '#FFFFFF', 'G': '#FFD54F', 'K': '#111111', 'C': '#4FC3F7'
        }, [
            [
                '....WWWWWW......',
                '...WWBBBBWW.....',
                '...BBWKKWBB.....',
                '....BBBBBB......',
                '..GGBBBBBBGG....',
                '.BB.BBGGBB.BB...',
                '....GGGGGG......',
                '....BB..BB......',
                '....WW..WW......',
                '................'
            ],
            [
                '....WWWWWW......',
                '...WWBBBBWW.....',
                '...BBWKKWBB.....',
                '....BBBBBB......',
                '.GGGBBBBBBBBCCC.',
                '.BB..BBGGBB.GGG.',
                '....GGGGGG......',
                '...BB....BB.....',
                '...WW....WW.....',
                '................'
            ],
            [
                '...CWWWWWWC.....',
                '..CWWBBBBWWC....',
                '...BBWKKWBB.....',
                '....BBBBBB......',
                '.GGGBBBBBBBBGWW.',
                '.BB..BBGGBB.CCC.',
                '....GGGGGG......',
                '....BB..BB......',
                '................',
                '................'
            ]
        ]);
    },

    stepExtraBehavior(scene, sprite, pet, state, delta, anchorX, anchorY, isPreview) {
        const t = state.timer * 0.001;
        const s = state.baseScale;
        sprite.setAlpha(1);

        switch (pet.animType) {
            case 'vine_whip_bloom': { // 26. Bulbasaur
                const f = Math.floor(t * 5) % 3;
                sprite.setTexture(`bulbasaur_pet_${f}`);
                sprite.x = anchorX + (isPreview ? Math.sin(t * 2) * 10 : 0);
                sprite.y = anchorY - Math.abs(Math.sin(t * 5)) * 5;
                sprite.setScale(s);
                if (state.particleTimer > 280) {
                    state.particleTimer = 0;
                    PetAnimator.spawnSpark(scene, sprite.x, sprite.y - 16, 0x76FF03, Phaser.Math.Between(-15, 15), -20, 400);
                }
                return true;
            }
            case 'shell_spin_splash': { // 27. Squirtle
                const cycle = t % 3.0;
                if (cycle > 1.7) {
                    sprite.setTexture('squirtle_pet_2');
                    sprite.setAngle((cycle - 1.7) * 540);
                    sprite.x = anchorX + Math.sin(t * 7) * (isPreview ? 18 : 10);
                    sprite.y = anchorY + 2;
                    if (state.particleTimer > 170) {
                        state.particleTimer = 0;
                        PetAnimator.spawnSpark(scene, sprite.x, sprite.y, 0x4FC3F7, Phaser.Math.Between(-24, 24), -18, 350);
                    }
                } else {
                    sprite.setTexture(`squirtle_pet_${Math.floor(t * 4) % 2}`);
                    sprite.setAngle(0);
                    sprite.x = anchorX + (isPreview ? Math.sin(t * 2) * 10 : 0);
                    sprite.y = anchorY - Math.abs(Math.sin(t * 5)) * 4;
                }
                sprite.setScale(s);
                return true;
            }
            case 'hyper_fang_dash': { // 28. Rattata
                const f = Math.floor(t * 10) % 3;
                sprite.setTexture(`rattata_pet_${f}`);
                sprite.x = anchorX + Math.sin(t * 8) * (isPreview ? 18 : 12);
                sprite.y = anchorY - Math.abs(Math.sin(t * 10)) * 7;
                sprite.setScale(s);
                sprite.setAngle(0);
                return true;
            }
            case 'toxic_puff_float': { // 29. Koffing
                const f = Math.floor(t * 4.5) % 3;
                sprite.setTexture(`koffing_pet_${f}`);
                sprite.y = anchorY - 12 + Math.sin(t * 3.5) * 8;
                sprite.x = anchorX + (isPreview ? Math.cos(t * 2) * 10 : 0);
                sprite.setAngle(Math.sin(t * 2.5) * 8);
                sprite.setScale(s);
                if (state.particleTimer > 260) {
                    state.particleTimer = 0;
                    PetAnimator.spawnSpark(scene, sprite.x, sprite.y - 10, 0xCE93D8, Phaser.Math.Between(-14, 14), -22, 480);
                }
                return true;
            }
            case 'boulder_flex_hover': { // 30. Geodude
                const f = Math.floor(t * 4) % 3;
                sprite.setTexture(`geodude_pet_${f}`);
                sprite.y = anchorY - 10 + Math.sin(t * 4) * 6;
                sprite.x = anchorX;
                sprite.setScale(s * (f === 2 ? 1.1 : 1));
                sprite.setAngle(0);
                if (f === 2 && state.particleTimer > 350) {
                    state.particleTimer = 0;
                    PetAnimator.spawnSpark(scene, sprite.x, sprite.y + 8, 0xBCAAA4, Phaser.Math.Between(-18, 18), -12, 320);
                }
                return true;
            }
            case 'pokeball_roll_zap': { // 31. Voltorb
                const cycle = t % 2.6;
                if (cycle > 1.7) {
                    sprite.setTexture('voltorb_pet_2');
                    sprite.setAngle(0);
                    sprite.y = anchorY - 8;
                    if (state.particleTimer > 160) {
                        state.particleTimer = 0;
                        PetAnimator.spawnSpark(scene, sprite.x + Phaser.Math.Between(-14, 14), sprite.y - Phaser.Math.Between(-6, 14), 0xFFEE58, Phaser.Math.Between(-20, 20), Phaser.Math.Between(-20, 10), 300);
                    }
                } else {
                    sprite.setTexture('voltorb_pet_0');
                    sprite.setAngle(t * 360);
                    sprite.y = anchorY;
                }
                sprite.x = anchorX + (isPreview ? Math.sin(t * 3) * 16 : 0);
                sprite.setScale(s);
                return true;
            }
            case 'ghost_phase_orbit': { // 32. Gastly
                const f = Math.floor(t * 5) % 3;
                sprite.setTexture(`gastly_pet_${f}`);
                sprite.setAlpha(0.45 + Math.abs(Math.sin(t * 3)) * 0.55);
                sprite.x = anchorX + Math.sin(t * 2.8) * (isPreview ? 18 : 12);
                sprite.y = anchorY - 12 + Math.cos(t * 2.8) * 10;
                sprite.setScale(s);
                if (state.particleTimer > 200) {
                    state.particleTimer = 0;
                    PetAnimator.spawnSpark(scene, sprite.x, sprite.y, 0x9C27B0, -10, -12, 420);
                }
                return true;
            }
            case 'karate_chop_train': { // 33. Machop
                const f = Math.floor(t * 8) % 3;
                sprite.setTexture(`machop_pet_${f}`);
                sprite.y = anchorY - (f === 2 ? 10 : Math.abs(Math.sin(t * 7)) * 4);
                sprite.x = anchorX + (f === 1 ? 4 : 0);
                sprite.setScale(s);
                if (f === 2 && state.particleTimer > 280) {
                    state.particleTimer = 0;
                    PetAnimator.spawnSpark(scene, sprite.x + 14, sprite.y - 4, 0xFF9100, 18, -10, 280);
                }
                return true;
            }
            case 'ember_flare_dance': { // 34. Magmar
                const f = Math.floor(t * 7) % 3;
                sprite.setTexture(`magmar_pet_${f}`);
                sprite.y = anchorY - Math.abs(Math.sin(t * 6)) * 8;
                sprite.x = anchorX + Math.sin(t * 3) * (isPreview ? 10 : 4);
                sprite.setScale(s);
                if (state.particleTimer > 170) {
                    state.particleTimer = 0;
                    PetAnimator.spawnSpark(scene, sprite.x + Phaser.Math.Between(-8, 12), sprite.y - 14, Math.random() > 0.5 ? 0xFF5722 : 0xFFEB3B, Phaser.Math.Between(-10, 10), -26, 400);
                }
                return true;
            }
            case 'telekinetic_aura': { // 35. Mewtwo
                const f = Math.floor(t * 4) % 3;
                sprite.setTexture(`mewtwo_pet_${f}`);
                sprite.y = anchorY - 14 + Math.sin(t * 3) * 8;
                sprite.x = anchorX;
                sprite.setScale(s);
                if (state.particleTimer > 240) {
                    state.particleTimer = 0;
                    PetAnimator.spawnSpark(scene, sprite.x + Math.cos(t * 8) * 18, sprite.y + Math.sin(t * 8) * 14, 0xE040FB, 0, -10, 380);
                }
                return true;
            }
            case 'time_stop_aura': { // 36. Stand: The World
                const cycle = t % 2.8;
                if (cycle > 1.8) {
                    sprite.setTexture('the_world_pet_2');
                    sprite.y = anchorY - 14;
                    if (state.particleTimer > 550) {
                        state.particleTimer = 0;
                        const ring = scene.add.circle(sprite.x, sprite.y, 6, 0xFFD54F, 0).setStrokeStyle(2, 0xFFD54F, 0.9).setDepth(sprite.depth + 1);
                        scene.tweens.add({ targets: ring, scale: 4.5, alpha: 0, duration: 480, onComplete: () => ring.destroy() });
                    }
                } else {
                    sprite.setTexture(`the_world_pet_${Math.floor(t * 4) % 2}`);
                    sprite.y = anchorY - 12 + Math.sin(t * 4) * 6;
                }
                sprite.x = anchorX;
                sprite.setScale(s);
                return true;
            }
            case 'ora_punch_flurry': { // 37. Stand: Star Platinum
                const f = Math.floor(t * 11) % 3;
                sprite.setTexture(`star_platinum_pet_${f}`);
                sprite.x = anchorX + (f > 0 ? Math.sin(t * 30) * 6 : 0);
                sprite.y = anchorY - 12 + Math.sin(t * 4) * 5;
                sprite.setScale(s);
                if (state.particleTimer > 160) {
                    state.particleTimer = 0;
                    PetAnimator.spawnSpark(scene, sprite.x + 16, sprite.y + Phaser.Math.Between(-10, 8), 0xEA80FC, 24, 0, 220);
                }
                return true;
            }
            case 'bomb_click_detonate': { // 38. Stand: Killer Queen
                const cycle = t % 2.8;
                if (cycle > 1.8) {
                    sprite.setTexture('killer_queen_pet_2');
                    sprite.y = anchorY - 12;
                    if (state.particleTimer > 350) {
                        state.particleTimer = 0;
                        PetAnimator.spawnSpark(scene, sprite.x + 14, sprite.y - 10, 0xF48FB1, Phaser.Math.Between(-18, 18), Phaser.Math.Between(-24, -6), 360);
                        PetAnimator.spawnSpark(scene, sprite.x + 14, sprite.y - 10, 0xFFD54F, Phaser.Math.Between(-18, 18), Phaser.Math.Between(-24, -6), 360);
                    }
                } else {
                    sprite.setTexture(`killer_queen_pet_${Math.floor(t * 4) % 2}`);
                    sprite.y = anchorY - 10 + Math.sin(t * 3.5) * 6;
                }
                sprite.x = anchorX;
                sprite.setScale(s);
                return true;
            }
            case 'life_bloom_float': { // 39. Stand: Gold Experience
                const f = Math.floor(t * 5) % 3;
                sprite.setTexture(`gold_experience_pet_${f}`);
                sprite.y = anchorY - 14 + Math.sin(t * 3.2) * 8;
                sprite.x = anchorX + Math.sin(t * 2) * (isPreview ? 10 : 5);
                sprite.setScale(s);
                if (state.particleTimer > 280) {
                    state.particleTimer = 0;
                    const bf = scene.add.text(sprite.x + Phaser.Math.Between(-12, 14), sprite.y - 10, '🦋', { fontSize: '12px' }).setOrigin(0.5).setDepth(sprite.depth + 2);
                    scene.tweens.add({ targets: bf, x: bf.x + Phaser.Math.Between(-16, 16), y: bf.y - 26, alpha: 0, duration: 700, onComplete: () => bf.destroy() });
                }
                return true;
            }
            case 'time_erase_glitch': { // 40. Stand: King Crimson
                const cycle = t % 2.4;
                if (cycle > 1.7) {
                    sprite.setTexture('king_crimson_pet_2');
                    sprite.setAlpha(0.35);
                    sprite.x = anchorX + (isPreview ? 18 : 14);
                    sprite.y = anchorY - 14;
                    if (state.particleTimer > 220) {
                        state.particleTimer = 0;
                        PetAnimator.spawnSpark(scene, sprite.x - 14, sprite.y, 0xFF1744, -22, Phaser.Math.Between(-12, 12), 260);
                    }
                } else {
                    sprite.setTexture(`king_crimson_pet_${Math.floor(t * 4) % 2}`);
                    sprite.setAlpha(1);
                    sprite.x = anchorX;
                    sprite.y = anchorY - 12 + Math.sin(t * 4) * 6;
                }
                sprite.setScale(s);
                return true;
            }
            case 'ralph_crayon_dance': { // 26. Mini Ralph Wiggum
                const f = Math.floor(t * 5) % 3;
                sprite.setTexture(`ralph_pet_${f}`);
                sprite.y = anchorY - Math.abs(Math.sin(t * 4.5)) * 7;
                sprite.x = anchorX + Math.sin(t * 2) * (isPreview ? 10 : 5);
                sprite.setAngle(Math.sin(t * 6) * 10);
                sprite.setScale(s);
                if (state.particleTimer > 280) {
                    state.particleTimer = 0;
                    const cols = [0xFF5252, 0xFFEB3B, 0x4FC3F7];
                    PetAnimator.spawnSpark(scene, sprite.x + 12, sprite.y - 10, cols[Math.floor(t * 5) % 3], Phaser.Math.Between(-12, 12), -20, 380);
                }
                return true;
            }
            case 'itchy_mallet_dance': { // 27. Itchy
                const cycle = t % 2.4;
                if (cycle > 1.5) {
                    sprite.setTexture('itchy_pet_2');
                    sprite.y = anchorY - 10;
                    sprite.setAngle(Math.sin(t * 16) * 18);
                    if (state.particleTimer > 260) {
                        state.particleTimer = 0;
                        PetAnimator.spawnSpark(scene, sprite.x + 14, sprite.y - 6, 0xFFD54F, 14, -14, 300);
                    }
                } else {
                    sprite.setTexture(`itchy_pet_${Math.floor(t * 8) % 2}`);
                    sprite.y = anchorY - Math.abs(Math.sin(t * 8)) * 6;
                    sprite.setAngle(0);
                }
                sprite.x = anchorX + (isPreview ? Math.sin(t * 3) * 12 : 0);
                sprite.setScale(s);
                return true;
            }
            case 'bart_kickflip': { // 28. Mini Bart Skate
                const cycle = t % 2.8;
                if (cycle > 1.7) {
                    const p = (cycle - 1.7) / 1.1;
                    sprite.setTexture('bart_pet_2');
                    sprite.y = anchorY - Math.sin(p * Math.PI) * 24;
                    sprite.setAngle(p * 360);
                    if (state.particleTimer > 220) {
                        state.particleTimer = 0;
                        PetAnimator.spawnSpark(scene, sprite.x, sprite.y + 12, 0x76FF03, -16, -6, 320);
                    }
                } else {
                    sprite.setTexture(`bart_pet_${Math.floor(t * 8) % 2}`);
                    sprite.y = anchorY - Math.abs(Math.sin(t * 7)) * 3;
                    sprite.setAngle(0);
                }
                sprite.x = anchorX + Math.sin(t * 3.5) * (isPreview ? 18 : 10);
                sprite.setScale(s);
                return true;
            }
            case 'chariot_rapier_dash': { // 44. Stand: Silver Chariot
                const cycle = t % 2.2;
                if (cycle > 1.3) {
                    sprite.setTexture('silver_chariot_pet_2');
                    sprite.x = anchorX + Math.sin(t * 28) * (isPreview ? 16 : 10);
                    sprite.y = anchorY - 12;
                    if (state.particleTimer > 150) {
                        state.particleTimer = 0;
                        PetAnimator.spawnSpark(scene, sprite.x + 16, sprite.y, 0x00E5FF, 28, Phaser.Math.Between(-8, 8), 240);
                    }
                } else {
                    sprite.setTexture(`silver_chariot_pet_${Math.floor(t * 6) % 2}`);
                    sprite.x = anchorX;
                    sprite.y = anchorY - 12 + Math.sin(t * 4) * 6;
                }
                sprite.setScale(s);
                sprite.setAngle(0);
                return true;
            }
            case 'crazy_dora_heal': { // 45. Stand: Crazy Diamond
                const f = Math.floor(t * 10) % 3;
                sprite.setTexture(`crazy_diamond_pet_${f}`);
                sprite.x = anchorX + (f > 0 ? Math.sin(t * 26) * 5 : 0);
                sprite.y = anchorY - 12 + Math.sin(t * 3.8) * 6;
                sprite.setScale(s);
                if (state.particleTimer > 240) {
                    state.particleTimer = 0;
                    const heart = scene.add.text(sprite.x + Phaser.Math.Between(-10, 14), sprite.y - 8, '💎', { fontSize: '12px' }).setOrigin(0.5).setDepth(sprite.depth + 2);
                    scene.tweens.add({ targets: heart, y: heart.y - 24, alpha: 0, duration: 550, onComplete: () => heart.destroy() });
                }
                return true;
            }
            case 'sticky_zipper_portal': { // 46. Stand: Sticky Fingers
                const cycle = t % 2.8;
                if (cycle > 1.8) {
                    sprite.setTexture('sticky_fingers_pet_2');
                    sprite.setAlpha(0.45 + Math.abs(Math.sin(t * 12)) * 0.5);
                    sprite.x = anchorX + (isPreview ? 18 : 14);
                    sprite.y = anchorY - 14;
                    if (state.particleTimer > 240) {
                        state.particleTimer = 0;
                        PetAnimator.spawnSpark(scene, sprite.x - 14, sprite.y, 0x4FC3F7, -18, 0, 320);
                        PetAnimator.spawnSpark(scene, sprite.x - 14, sprite.y, 0xFFD54F, -10, -10, 320);
                    }
                } else {
                    sprite.setTexture(`sticky_fingers_pet_${Math.floor(t * 5) % 2}`);
                    sprite.setAlpha(1);
                    sprite.x = anchorX;
                    sprite.y = anchorY - 12 + Math.sin(t * 4) * 6;
                }
                sprite.setScale(s);
                return true;
            }
            default:
                if (typeof PetSpritesMarioMC !== 'undefined' &&
                    PetSpritesMarioMC.stepMarioMCBehavior(scene, sprite, pet, state, delta, anchorX, anchorY, isPreview)) {
                    return true;
                }
                if (typeof DragonBallSprites !== 'undefined' &&
                    DragonBallSprites.stepDragonBallBehavior(scene, sprite, pet, state, delta, anchorX, anchorY, isPreview)) {
                    return true;
                }
                return false;
        }
    }
};

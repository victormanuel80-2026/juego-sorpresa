// ==================== LEVEL DATA (46 NIVELES - 7 MUNDOS) ====================
const WORLD_INFO = {
    1: { name: 'Primavera', icon: '🌸', themeColor: '#FF69B4' },
    2: { name: 'Parque', icon: '🌳', themeColor: '#FFB703' },
    3: { name: 'Nieve', icon: '❄️', themeColor: '#4FC3F7' },
    4: { name: 'Desierto', icon: '🏜️', themeColor: '#FFA726' },
    5: { name: 'Springfield', icon: '🍩', themeColor: '#FDD835' },
    6: { name: 'Pokémon', icon: '🔴', themeColor: '#EF5350' },
    7: { name: "JoJo's Bizarre", icon: '⭐', themeColor: '#AB47BC' }
};

const LEVEL_DATA = [
    // ==================== WORLD 1 - PRIMAVERA (Levels 1-5) ====================
    { world: 1, name: 'Primavera - Amanecer',
      platforms: [[200,420,3],[400,340,2],[600,260,2],[850,340,3],[1100,420,2],[1300,300,3],[1600,380,2],[1900,280,2],[2200,350,3],[2500,420,2]],
      enemies: [{type:'balloonboy',x:500,patrol:150},{type:'balloonboy',x:1400,patrol:100}],
      hearts: [[250,380],[450,300],[900,300],[1350,260],[2000,240],[2250,310]],
      qblocks: [[460, 260], [1350, 228], [800, 440], [1800, 440]],
      checkpoints: [980, 1960],
      goalX: 2800
    },
    { world: 1, name: 'Primavera - Jardín Secreto',
      platforms: [[250,400,2],[450,320,2],[650,400,3],[900,280,2],[1150,380,2],[1350,260,3],[1600,350,2],[1850,420,2],[2100,300,3],[2400,380,2],[2600,260,2]],
      enemies: [{type:'balloonboy',x:700,patrol:120},{type:'chica',x:1400,patrol:100},{type:'balloonboy',x:2150,patrol:80}],
      hearts: [[300,360],[500,280],[700,360],[950,240],[1400,220],[1650,310],[2150,260],[2450,340]],
      qblocks: [[920, 204], [1600, 268], [550, 440], [2000, 440]],
      checkpoints: [1020, 1980],
      goalX: 2900
    },
    { world: 1, name: 'Primavera - Bosque Encantado',
      platforms: [[200,380,2],[400,300,2],[600,420,3],[800,260,2],[1050,350,2],[1300,280,3],[1550,400,2],[1800,320,2],[2050,250,2],[2300,380,3],[2550,300,2]],
      enemies: [{type:'chica',x:650,patrol:130},{type:'bonnie',x:1100,patrol:100},{type:'chica',x:1850,patrol:90},{type:'balloonboy',x:2350,patrol:80}],
      hearts: [[250,340],[450,260],[850,220],[1100,310],[1350,240],[1600,360],[2100,210],[2350,340],[2600,260]],
      qblocks: [[820, 180], [1820, 244], [700, 440], [1500, 440]],
      checkpoints: [960, 2020],
      goalX: 2900
    },
    { world: 1, name: 'Primavera - Cascada de Flores',
      platforms: [[180,400,2],[380,320,2],[580,250,2],[780,380,3],[1000,280,2],[1250,400,2],[1450,300,3],[1700,220,2],[1950,350,2],[2200,280,2],[2450,400,3],[2650,300,2]],
      enemies: [{type:'bonnie',x:400,patrol:100},{type:'freddy',x:830,patrol:120},{type:'chica',x:1300,patrol:90},{type:'bonnie',x:2000,patrol:110},{type:'balloonboy',x:2500,patrol:80}],
      hearts: [[230,360],[430,280],[630,210],[1050,240],[1500,260],[1750,180],[2250,240],[2500,360],[2700,260]],
      qblocks: [[600, 172], [1470, 220], [900, 440], [2200, 440]],
      checkpoints: [1040, 2100],
      goalX: 2950
    },
    { world: 1, name: 'Primavera - El Gran Cerezo',
      platforms: [[200,420,3],[400,340,2],[550,260,2],[750,380,3],[950,280,2],[1200,400,2],[1400,300,2],[1600,220,2],[1850,350,3],[2100,260,2],[2350,380,2],[2550,280,3],[2750,200,2]],
      enemies: [{type:'freddy',x:300,patrol:130},{type:'bonnie',x:800,patrol:100},{type:'chica',x:1250,patrol:110},{type:'freddy',x:1900,patrol:90},{type:'balloonboy',x:2400,patrol:80},{type:'bonnie',x:2600,patrol:100}],
      hearts: [[250,380],[450,300],[600,220],[1000,240],[1450,260],[1650,180],[2150,220],[2400,340],[2600,240],[2800,160]],
      qblocks: [[570, 180], [1420, 220], [2570, 200], [750, 440], [2100, 440]],
      checkpoints: [1080, 2140],
      goalX: 3000
    },

    // ==================== WORLD 2 - PARQUE (Levels 6-10) ====================
    { world: 2, name: 'Parque - Atardecer',
      platforms: [[220,400,2],[420,320,3],[670,420,2],[870,280,2],[1120,380,3],[1350,260,2],[1600,400,2],[1850,300,2],[2100,380,3],[2350,260,2],[2600,400,2]],
      enemies: [{type:'foxy',x:470,patrol:140},{type:'freddy',x:920,patrol:100},{type:'foxy',x:1650,patrol:120}],
      hearts: [[270,360],[470,280],[720,380],[920,240],[1170,340],[1400,220],[1900,260],[2150,340],[2400,220],[2650,360]],
      qblocks: [[890, 200], [1870, 220], [600, 440], [1500, 440]],
      checkpoints: [1040, 1980],
      goalX: 2900
    },
    { world: 2, name: 'Parque - Fuente de los Deseos',
      platforms: [[200,380,2],[400,300,2],[650,420,3],[850,260,2],[1100,380,2],[1300,280,3],[1550,400,2],[1800,300,2],[2050,220,2],[2300,380,3],[2550,280,2]],
      enemies: [{type:'foxy',x:700,patrol:120},{type:'freddy',x:1150,patrol:100},{type:'bonnie',x:1850,patrol:110},{type:'foxy',x:2350,patrol:90}],
      hearts: [[250,340],[450,260],[700,380],[900,220],[1150,340],[1350,240],[1600,360],[1850,260],[2100,180],[2350,340],[2600,240]],
      qblocks: [[870, 180], [2070, 140], [400, 440], [1800, 440]],
      checkpoints: [1020, 2040],
      goalX: 2950
    },
    { world: 2, name: 'Parque - Luces de la Noche',
      platforms: [[180,400,2],[380,300,2],[600,420,3],[800,250,2],[1050,380,2],[1250,260,2],[1500,400,3],[1700,280,2],[1950,380,2],[2200,240,2],[2450,380,3],[2650,280,2]],
      enemies: [{type:'freddy',x:430,patrol:100},{type:'foxy',x:850,patrol:130},{type:'chica',x:1300,patrol:90},{type:'bonnie',x:1750,patrol:110},{type:'foxy',x:2250,patrol:100}],
      hearts: [[230,360],[430,260],[650,380],[850,210],[1100,340],[1300,220],[1550,360],[1750,240],[2000,340],[2250,200],[2500,340],[2700,240]],
      qblocks: [[820, 172], [1270, 180], [2220, 160], [500, 440], [1700, 440]],
      checkpoints: [1020, 2080],
      goalX: 3000
    },
    { world: 2, name: 'Parque - Jardín de las Estrellas',
      platforms: [[200,380,2],[370,280,2],[550,400,3],[750,240,2],[1000,380,2],[1200,260,2],[1400,400,3],[1650,280,2],[1850,200,2],[2100,380,2],[2300,260,3],[2550,380,2],[2750,240,2]],
      enemies: [{type:'freddy',x:600,patrol:120},{type:'foxy',x:800,patrol:100},{type:'bonnie',x:1250,patrol:110},{type:'chica',x:1700,patrol:90},{type:'foxy',x:2150,patrol:130},{type:'freddy',x:2600,patrol:100}],
      hearts: [[250,340],[420,240],[600,360],[800,200],[1050,340],[1250,220],[1450,360],[1700,240],[1900,160],[2150,340],[2350,220],[2600,340],[2800,200]],
      qblocks: [[770, 160], [1870, 120], [600, 440], [2300, 440]],
      checkpoints: [1050, 2040],
      goalX: 3050
    },
    { world: 2, name: 'Parque - Nuestro Lugar Especial',
      platforms: [[200,420,3],[380,320,2],[530,240,2],[730,400,3],[930,280,2],[1130,200,2],[1380,380,2],[1580,260,2],[1780,400,3],[1980,280,2],[2180,200,2],[2430,380,2],[2630,260,3],[2830,180,2]],
      enemies: [{type:'freddy',x:280,patrol:120},{type:'foxy',x:780,patrol:130},{type:'bonnie',x:980,patrol:100},{type:'chica',x:1430,patrol:90},{type:'foxy',x:1830,patrol:110},{type:'freddy',x:2030,patrol:100},{type:'balloonboy',x:2480,patrol:80},{type:'foxy',x:2680,patrol:120}],
      hearts: [[250,380],[430,280],[580,200],[780,360],[980,240],[1180,160],[1430,340],[1630,220],[1830,360],[2030,240],[2230,160],[2480,340],[2680,220],[2880,140]],
      qblocks: [[550, 160], [1600, 180], [2650, 180], [380, 440], [1980, 440]],
      checkpoints: [1100, 2150],
      goalX: 3100
    },

    // ==================== WORLD 3 - NIEVE (Levels 11-15) ====================
    { world: 3, name: 'Nieve - Villa Copo',
      platforms: [[220,420,3],[440,340,2],[660,260,2],[880,380,3],[1180,420,2],[1380,310,3],[1660,390,2],[1900,290,2],[2220,360,3],[2520,420,2]],
      enemies: [
          {type:'penguin',x:480,patrol:120},
          {type:'polarbear',x:900,patrol:140},
          {type:'penguin',x:1430,patrol:110},
          {type:'polarbear',x:2300,patrol:140}
      ],
      hearts: [[260,380],[480,300],[700,220],[930,340],[1430,270],[1700,350],[1940,250],[2280,320],[2560,380]],
      qblocks: [[680, 180], [1400, 228], [1820, 440]],
      checkpoints: [1080, 2080],
      goalX: 2950
    },
    { world: 3, name: 'Nieve - Glaciar Brillante',
      platforms: [[200,400,2],[420,310,3],[700,410,2],[920,280,2],[1200,380,3],[1460,270,2],[1740,390,2],[1980,290,3],[2280,380,2],[2520,270,2],[2740,380,2]],
      enemies: [
          {type:'penguin',x:460,patrol:110},
          {type:'polarbear',x:760,patrol:140},
          {type:'penguin',x:1260,patrol:120},
          {type:'polarbear',x:1780,patrol:150},
          {type:'penguin',x:2340,patrol:110}
      ],
      hearts: [[240,360],[460,270],[740,370],[960,240],[1260,340],[1500,230],[1780,350],[2040,250],[2320,340],[2560,230]],
      qblocks: [[940, 200], [2000, 210], [600, 440], [1640, 440]],
      checkpoints: [1060, 2140],
      goalX: 3000
    },
    { world: 3, name: 'Nieve - Bosque Nevado',
      platforms: [[180,410,2],[380,320,2],[600,420,3],[820,270,2],[1100,370,2],[1340,260,3],[1620,400,2],[1860,300,2],[2140,240,2],[2380,380,3],[2640,280,2]],
      enemies: [
          {type:'polarbear',x:520,patrol:140},
          {type:'penguin',x:860,patrol:100},
          {type:'penguin',x:1380,patrol:120},
          {type:'polarbear',x:1700,patrol:150},
          {type:'penguin',x:2440,patrol:110},
          {type:'polarbear',x:2720,patrol:130}
      ],
      hearts: [[220,370],[420,280],[650,380],[860,230],[1140,330],[1400,220],[1660,360],[1900,260],[2180,200],[2440,340],[2680,240]],
      qblocks: [[840, 190], [1880, 220], [720, 440], [2000, 440]],
      checkpoints: [1000, 2040],
      goalX: 3050
    },
    { world: 3, name: 'Nieve - Aurora Polar',
      platforms: [[200,390,2],[400,290,2],[620,410,3],[860,250,2],[1120,370,2],[1360,260,2],[1620,400,3],[1860,280,2],[2140,210,2],[2380,370,2],[2600,260,3],[2840,360,2]],
      enemies: [
          {type:'penguin',x:440,patrol:110},
          {type:'polarbear',x:680,patrol:150},
          {type:'penguin',x:1160,patrol:120},
          {type:'polarbear',x:1480,patrol:150},
          {type:'penguin',x:1900,patrol:110},
          {type:'polarbear',x:2460,patrol:140},
          {type:'penguin',x:2660,patrol:110}
      ],
      hearts: [[240,350],[440,250],[670,370],[900,210],[1160,330],[1400,220],[1670,360],[1900,240],[2180,170],[2420,330],[2660,220],[2880,320]],
      qblocks: [[880, 170], [2160, 130], [520, 440], [1760, 440]],
      checkpoints: [1040, 2240],
      goalX: 3100
    },
    { world: 3, name: 'Nieve - Cumbre Helada',
      platforms: [[200,420,3],[420,320,2],[620,230,2],[840,390,3],[1080,270,2],[1340,400,2],[1560,280,3],[1820,200,2],[2060,380,2],[2300,270,2],[2540,390,3],[2760,270,2],[2940,190,2]],
      enemies: [
          {type:'polarbear',x:380,patrol:150},
          {type:'penguin',x:660,patrol:100},
          {type:'polarbear',x:920,patrol:140},
          {type:'penguin',x:1380,patrol:120},
          {type:'penguin',x:1620,patrol:110},
          {type:'polarbear',x:2120,patrol:150},
          {type:'penguin',x:2600,patrol:120},
          {type:'polarbear',x:2820,patrol:130}
      ],
      hearts: [[250,380],[460,280],[660,190],[900,350],[1120,230],[1380,360],[1620,240],[1860,160],[2100,340],[2340,230],[2600,350],[2800,230],[2980,150]],
      qblocks: [[640, 150], [1840, 120], [2780, 190], [740, 440], [1980, 440]],
      checkpoints: [1200, 2200],
      goalX: 3200
    },

    // ==================== WORLD 4 - DESIERTO (Levels 16-20) ====================
    { world: 4, name: 'Desierto - Dunas Doradas',
      platforms: [[240,420,3],[480,340,2],[720,270,2],[960,390,3],[1260,410,2],[1480,300,3],[1780,390,2],[2020,290,2],[2300,370,3],[2580,410,2]],
      enemies: [
          {type:'camel',x:360,patrol:120},
          {type:'snake',x:620,patrol:110},
          {type:'scorpion',x:1140,patrol:120},
          {type:'camel',x:1640,patrol:120},
          {type:'snake',x:1960,patrol:120},
          {type:'scorpion',x:2460,patrol:120}
      ],
      hearts: [[280,380],[520,300],[760,230],[1020,350],[1300,370],[1540,260],[1820,350],[2060,250],[2360,330],[2620,370]],
      qblocks: [[740, 190], [1500, 220], [1880, 440]],
      checkpoints: [1060, 2120],
      goalX: 3000
    },
    { world: 4, name: 'Desierto - Oasis Escondido',
      platforms: [[220,400,2],[440,310,3],[720,410,2],[940,280,2],[1220,390,3],[1480,270,2],[1760,390,2],[2000,290,3],[2300,380,2],[2540,270,2],[2760,380,2]],
      enemies: [
          {type:'camel',x:320,patrol:110},
          {type:'scorpion',x:580,patrol:130},
          {type:'snake',x:880,patrol:120},
          {type:'scorpion',x:1380,patrol:130},
          {type:'camel',x:1640,patrol:120},
          {type:'snake',x:1920,patrol:120},
          {type:'scorpion',x:2420,patrol:130}
      ],
      hearts: [[260,360],[480,270],[760,370],[980,240],[1280,350],[1520,230],[1800,350],[2060,250],[2340,340],[2580,230],[2800,340]],
      qblocks: [[960, 200], [2020, 210], [640, 440], [2180, 440]],
      checkpoints: [1100, 2180],
      goalX: 3050
    },
    { world: 4, name: 'Desierto - Cañón Escorpión',
      platforms: [[200,410,2],[400,320,2],[620,420,3],[860,270,2],[1120,380,2],[1360,260,3],[1640,400,2],[1880,300,2],[2140,230,2],[2400,380,3],[2660,280,2]],
      enemies: [
          {type:'scorpion',x:480,patrol:120},
          {type:'camel',x:740,patrol:110},
          {type:'snake',x:1000,patrol:120},
          {type:'scorpion',x:1440,patrol:130},
          {type:'snake',x:1780,patrol:120},
          {type:'camel',x:2000,patrol:110},
          {type:'scorpion',x:2460,patrol:130},
          {type:'snake',x:2760,patrol:110}
      ],
      hearts: [[240,370],[440,280],[670,380],[900,230],[1160,340],[1420,220],[1680,360],[1920,260],[2180,190],[2460,340],[2700,240]],
      qblocks: [[880, 190], [2160, 150], [560, 440], [1820, 440]],
      checkpoints: [1180, 2240],
      goalX: 3100
    },
    { world: 4, name: 'Desierto - Pirámides del Sol',
      platforms: [[200,400,2],[400,300,2],[620,410,3],[860,260,2],[1120,380,2],[1360,270,2],[1620,400,3],[1860,280,2],[2140,210,2],[2380,370,2],[2620,260,3],[2860,360,2]],
      enemies: [
          {type:'camel',x:320,patrol:110},
          {type:'snake',x:560,patrol:120},
          {type:'scorpion',x:920,patrol:130},
          {type:'snake',x:1300,patrol:120},
          {type:'camel',x:1520,patrol:110},
          {type:'scorpion',x:1920,patrol:130},
          {type:'snake',x:2300,patrol:120},
          {type:'scorpion',x:2680,patrol:130},
          {type:'snake',x:2920,patrol:110}
      ],
      hearts: [[240,360],[440,260],[670,370],[900,220],[1160,340],[1400,230],[1670,360],[1900,240],[2180,170],[2420,330],[2680,220],[2900,320]],
      qblocks: [[880, 180], [2160, 130], [720, 440], [2020, 440]],
      checkpoints: [1120, 2220],
      goalX: 3150
    },
    { world: 4, name: 'Desierto - Tesoro del Amor',
      platforms: [[200,420,3],[420,320,2],[620,230,2],[840,390,3],[1080,270,2],[1340,400,2],[1580,280,3],[1840,200,2],[2080,380,2],[2320,270,2],[2560,390,3],[2780,270,2],[2980,190,2]],
      enemies: [
          {type:'camel',x:340,patrol:110},
          {type:'snake',x:640,patrol:120},
          {type:'scorpion',x:920,patrol:130},
          {type:'snake',x:1260,patrol:120},
          {type:'camel',x:1500,patrol:110},
          {type:'scorpion',x:1760,patrol:130},
          {type:'snake',x:2140,patrol:120},
          {type:'scorpion',x:2460,patrol:130},
          {type:'snake',x:2740,patrol:120},
          {type:'scorpion',x:2980,patrol:120}
      ],
      hearts: [[250,380],[460,280],[660,190],[900,350],[1120,230],[1380,360],[1640,240],[1880,160],[2120,340],[2360,230],[2620,350],[2820,230],[3020,150]],
      qblocks: [[640, 150], [1860, 120], [2800, 190], [760, 440], [2200, 440]],
      checkpoints: [1200, 2280],
      goalX: 3250
    },

    // ==================== WORLD 5 - LOS SIMPSON / SPRINGFIELD (Levels 21-28, ESCENARIO AMPLIADO) ====================
    { world: 5, name: 'Springfield - Avenida Evergreen',
      platforms: [[220,420,3],[440,340,2],[680,260,2],[920,390,3],[1200,410,2],[1440,300,3],[1720,390,2],[1960,290,2],[2260,370,3],[2540,410,2],[2800,320,3],[3060,390,2]],
      enemies: [
          {type:'nelson',x:520,patrol:120},
          {type:'krusty',x:980,patrol:120},
          {type:'sideshowbob',x:1500,patrol:130},
          {type:'wiggum',x:2040,patrol:120},
          {type:'mrburns',x:2600,patrol:120},
          {type:'frink',x:3020,patrol:120}
      ],
      hearts: [[260,380],[480,300],[720,220],[980,350],[1240,370],[1500,260],[1760,350],[2000,250],[2320,330],[2580,370],[2860,280],[3100,350]],
      qblocks: [[700, 180], [1460, 220], [1860, 440], [2840, 240]],
      checkpoints: [1150, 2320],
      goalX: 3400
    },
    { world: 5, name: 'Springfield - Kwik-E-Mart y Taberna',
      platforms: [[200,400,2],[420,310,3],[700,410,2],[940,280,2],[1220,390,3],[1480,270,2],[1760,390,2],[2000,280,3],[2300,380,2],[2540,270,2],[2800,380,3],[3080,290,2],[3340,390,2]],
      enemies: [
          {type:'krusty',x:480,patrol:120},
          {type:'sideshowbob',x:840,patrol:130},
          {type:'wiggum',x:1280,patrol:120},
          {type:'mrburns',x:1640,patrol:120},
          {type:'kang',x:2040,patrol:130},
          {type:'frink',x:2460,patrol:120},
          {type:'willie',x:2940,patrol:140},
          {type:'krusty',x:3320,patrol:120}
      ],
      hearts: [[240,360],[460,270],[740,370],[980,240],[1280,350],[1520,230],[1800,350],[2060,240],[2340,340],[2580,230],[2860,340],[3120,250],[3380,350]],
      qblocks: [[960, 200], [2020, 200], [600, 440], [1880, 440], [3100, 210]],
      checkpoints: [1180, 2420],
      goalX: 3600
    },
    { world: 5, name: 'Springfield - Krustylandia',
      platforms: [[180,410,2],[400,310,2],[620,420,3],[860,270,2],[1120,380,2],[1360,260,3],[1640,400,2],[1880,300,2],[2140,230,2],[2400,380,3],[2680,280,2],[2960,390,3],[3240,280,2]],
      enemies: [
          {type:'krusty',x:520,patrol:120},
          {type:'sideshowbob',x:920,patrol:130},
          {type:'kang',x:1420,patrol:130},
          {type:'nelson',x:1760,patrol:120},
          {type:'wiggum',x:2180,patrol:120},
          {type:'krusty',x:2500,patrol:120},
          {type:'willie',x:2940,patrol:140},
          {type:'sideshowbob',x:3300,patrol:130}
      ],
      hearts: [[220,370],[440,270],[670,380],[900,230],[1160,340],[1420,220],[1680,360],[1920,260],[2180,190],[2460,340],[2720,240],[3020,350],[3280,240]],
      qblocks: [[880, 190], [2160, 150], [720, 440], [1980, 440], [2980, 310]],
      checkpoints: [1220, 2480],
      goalX: 3650
    },
    { world: 5, name: 'Springfield - Planta Nuclear',
      platforms: [[200,400,2],[400,300,2],[620,410,3],[860,260,2],[1120,380,2],[1360,270,2],[1620,400,3],[1860,280,2],[2140,210,2],[2380,370,2],[2640,260,3],[2920,380,2],[3180,280,3],[3440,380,2]],
      enemies: [
          {type:'mrburns',x:480,patrol:120},
          {type:'frink',x:880,patrol:120},
          {type:'kang',x:1260,patrol:130},
          {type:'mrburns',x:1660,patrol:120},
          {type:'willie',x:2000,patrol:140},
          {type:'kang',x:2440,patrol:130},
          {type:'frink',x:2880,patrol:120},
          {type:'mrburns',x:3340,patrol:120}
      ],
      hearts: [[240,360],[440,260],[670,370],[900,220],[1160,340],[1400,230],[1670,360],[1900,240],[2180,170],[2420,330],[2700,220],[2960,340],[3240,240],[3480,340]],
      qblocks: [[880, 180], [2160, 130], [540, 440], [2020, 440], [3220, 200]],
      checkpoints: [1220, 2540],
      goalX: 3750
    },
    { world: 5, name: 'Springfield - Escuela Primaria',
      platforms: [[200,410,3],[440,320,2],[680,240,2],[940,390,3],[1200,290,2],[1460,400,2],[1720,280,3],[1980,210,2],[2240,380,2],[2500,270,3],[2780,390,2],[3040,280,2],[3320,380,3],[3560,290,2]],
      enemies: [
          {type:'nelson',x:440,patrol:130},
          {type:'willie',x:860,patrol:140},
          {type:'nelson',x:1260,patrol:130},
          {type:'wiggum',x:1660,patrol:120},
          {type:'frink',x:2080,patrol:120},
          {type:'willie',x:2520,patrol:140},
          {type:'sideshowbob',x:2940,patrol:130},
          {type:'nelson',x:3380,patrol:130}
      ],
      hearts: [[250,370],[480,280],[720,200],[990,350],[1240,250],[1500,360],[1780,240],[2020,170],[2280,340],[2560,230],[2820,350],[3080,240],[3380,340],[3600,250]],
      qblocks: [[700, 160], [1740, 200], [2820, 440], [1100, 440], [3340, 300]],
      checkpoints: [1260, 2600],
      goalX: 3850
    },
    { world: 5, name: 'Springfield - Comisaría y Laboratorio',
      platforms: [[200,400,2],[420,310,3],[680,230,2],[920,380,3],[1180,280,2],[1440,400,2],[1700,290,3],[1960,200,2],[2220,370,2],[2480,270,3],[2760,390,2],[3020,280,2],[3300,370,3],[3580,260,2]],
      enemies: [
          {type:'wiggum',x:440,patrol:120},
          {type:'frink',x:860,patrol:120},
          {type:'wiggum',x:1260,patrol:120},
          {type:'mrburns',x:1660,patrol:120},
          {type:'frink',x:2080,patrol:120},
          {type:'kang',x:2480,patrol:130},
          {type:'wiggum',x:2900,patrol:120},
          {type:'willie',x:3340,patrol:140},
          {type:'frink',x:3680,patrol:120}
      ],
      hearts: [[240,360],[460,270],[720,190],[980,340],[1220,240],[1480,360],[1760,250],[2000,160],[2260,330],[2540,230],[2800,350],[3060,240],[3360,330],[3620,220]],
      qblocks: [[700, 150], [1980, 120], [540, 440], [1860, 440], [3320, 290]],
      checkpoints: [1300, 2660],
      goalX: 3950
    },
    { world: 5, name: 'Springfield - Estadio de Isótopos',
      platforms: [[200,420,3],[440,320,2],[660,230,2],[900,390,3],[1140,270,2],[1400,400,2],[1660,280,3],[1920,200,2],[2180,380,2],[2440,270,2],[2700,390,3],[2960,270,2],[3220,380,2],[3480,270,3],[3740,360,2]],
      enemies: [
          {type:'krusty',x:420,patrol:120},
          {type:'willie',x:820,patrol:140},
          {type:'sideshowbob',x:1200,patrol:130},
          {type:'wiggum',x:1620,patrol:120},
          {type:'frink',x:2020,patrol:120},
          {type:'kang',x:2440,patrol:130},
          {type:'nelson',x:2860,patrol:130},
          {type:'mrburns',x:3260,patrol:120},
          {type:'willie',x:3680,patrol:140}
      ],
      hearts: [[250,380],[480,280],[700,190],[960,350],[1180,230],[1440,360],[1720,240],[1960,160],[2220,340],[2480,230],[2760,350],[3000,230],[3260,340],[3540,230],[3780,320]],
      qblocks: [[680, 150], [1940, 120], [3500, 190], [820, 440], [2340, 440]],
      checkpoints: [1340, 2760],
      goalX: 4050
    },
    { world: 5, name: 'Springfield - Gran Final Monorriel',
      platforms: [[200,420,3],[440,320,2],[660,230,2],[900,390,3],[1160,270,2],[1420,400,2],[1680,280,3],[1940,200,2],[2200,380,2],[2460,270,2],[2720,390,3],[2980,270,2],[3240,380,2],[3500,260,3],[3760,370,2],[3960,240,2]],
      enemies: [
          {type:'nelson',x:380,patrol:120},
          {type:'sideshowbob',x:740,patrol:130},
          {type:'wiggum',x:1120,patrol:120},
          {type:'mrburns',x:1500,patrol:120},
          {type:'frink',x:1900,patrol:120},
          {type:'kang',x:2300,patrol:130},
          {type:'willie',x:2700,patrol:140},
          {type:'krusty',x:3100,patrol:120},
          {type:'sideshowbob',x:3500,patrol:130},
          {type:'mrburns',x:3880,patrol:120}
      ],
      hearts: [[250,380],[480,280],[700,190],[960,350],[1200,230],[1460,360],[1740,240],[1980,160],[2240,340],[2500,230],[2780,350],[3020,230],[3280,340],[3560,220],[3800,330],[4000,200]],
      qblocks: [[680, 150], [1960, 120], [3520, 180], [740, 440], [1800, 440], [2920, 440]],
      checkpoints: [1380, 2820],
      goalX: 4200
    },

    // ==================== WORLD 6 - POKÉMON (Levels 29-38, 10 Different Pokemon Enemies!) ====================
    { world: 6, name: 'Pokémon - Bosque Verde (Bulbasaur)',
      platforms: [[220,420,3],[440,340,2],[680,260,2],[920,390,3],[1200,410,2],[1440,300,3],[1720,390,2],[1960,290,2],[2260,370,3],[2540,410,2]],
      enemies: [
          {type:'bulbasaur',x:520,patrol:120},
          {type:'rattata',x:980,patrol:130},
          {type:'bulbasaur',x:1520,patrol:120},
          {type:'bulbasaur',x:2360,patrol:120}
      ],
      hearts: [[260,380],[480,300],[720,220],[980,350],[1240,370],[1500,260],[1760,350],[2000,250],[2320,330],[2580,370]],
      qblocks: [[700, 180], [1460, 220], [1860, 440]],
      checkpoints: [1080, 2120],
      goalX: 3000
    },
    { world: 6, name: 'Pokémon - Lago Celeste (Squirtle)',
      platforms: [[200,400,2],[420,310,3],[700,410,2],[940,280,2],[1220,390,3],[1480,270,2],[1760,390,2],[2000,280,3],[2300,380,2],[2540,270,2]],
      enemies: [
          {type:'squirtle',x:480,patrol:120},
          {type:'bulbasaur',x:920,patrol:120},
          {type:'squirtle',x:1480,patrol:120},
          {type:'rattata',x:2000,patrol:130},
          {type:'squirtle',x:2460,patrol:120}
      ],
      hearts: [[240,360],[460,270],[740,370],[980,240],[1280,350],[1520,230],[1800,350],[2060,240],[2340,340],[2580,230]],
      qblocks: [[960, 200], [2020, 200], [600, 440]],
      checkpoints: [1060, 2140],
      goalX: 3000
    },
    { world: 6, name: 'Pokémon - Ruta Veloz (Rattata)',
      platforms: [[180,410,2],[400,310,2],[620,420,3],[860,270,2],[1120,380,2],[1360,260,3],[1640,400,2],[1880,300,2],[2140,230,2],[2400,380,3]],
      enemies: [
          {type:'rattata',x:520,patrol:140},
          {type:'squirtle',x:920,patrol:120},
          {type:'rattata',x:1420,patrol:140},
          {type:'bulbasaur',x:1780,patrol:120},
          {type:'rattata',x:2460,patrol:140}
      ],
      hearts: [[220,370],[440,270],[670,380],[900,230],[1160,340],[1420,220],[1680,360],[1920,260],[2180,190],[2460,340]],
      qblocks: [[880, 190], [2160, 150], [720, 440]],
      checkpoints: [1040, 2080],
      goalX: 3000
    },
    { world: 6, name: 'Pokémon - Cueva Humo (Koffing)',
      platforms: [[200,400,2],[420,300,2],[640,410,3],[880,260,2],[1140,380,2],[1380,270,2],[1640,400,3],[1880,280,2],[2140,210,2],[2400,370,2],[2640,270,2]],
      enemies: [
          {type:'koffing',x:480,patrol:120},
          {type:'rattata',x:880,patrol:130},
          {type:'koffing',x:1380,patrol:120},
          {type:'squirtle',x:1820,patrol:120},
          {type:'koffing',x:2440,patrol:120}
      ],
      hearts: [[240,360],[460,260],[690,370],[920,220],[1180,340],[1420,230],[1690,360],[1920,240],[2180,170],[2440,330],[2680,230]],
      qblocks: [[900, 180], [2160, 130], [560, 440], [1980, 440]],
      checkpoints: [1100, 2180],
      goalX: 3050
    },
    { world: 6, name: 'Pokémon - Túnel Roca (Geodude)',
      platforms: [[200,410,3],[440,320,2],[660,240,2],[900,390,3],[1180,280,2],[1420,400,2],[1660,290,3],[1920,210,2],[2160,380,2],[2400,280,2],[2640,390,2]],
      enemies: [
          {type:'geodude',x:520,patrol:120},
          {type:'koffing',x:920,patrol:120},
          {type:'geodude',x:1440,patrol:120},
          {type:'bulbasaur',x:1860,patrol:120},
          {type:'geodude',x:2440,patrol:120}
      ],
      hearts: [[250,370],[480,280],[700,200],[960,350],[1220,240],[1460,360],[1720,250],[1960,170],[2200,340],[2440,240],[2680,350]],
      qblocks: [[680, 160], [1940, 130], [740, 440], [2020, 440]],
      checkpoints: [1120, 2180],
      goalX: 3050
    },
    { world: 6, name: 'Pokémon - Central Energía (Voltorb)',
      platforms: [[200,400,2],[420,310,3],[700,410,2],[940,270,2],[1220,380,3],[1480,270,2],[1760,390,2],[2000,280,3],[2300,380,2],[2540,270,2],[2760,380,2]],
      enemies: [
          {type:'voltorb',x:500,patrol:140},
          {type:'geodude',x:960,patrol:120},
          {type:'voltorb',x:1480,patrol:140},
          {type:'koffing',x:1920,patrol:120},
          {type:'voltorb',x:2460,patrol:140}
      ],
      hearts: [[240,360],[460,270],[740,370],[980,230],[1280,340],[1520,230],[1800,350],[2060,240],[2340,340],[2580,230],[2800,340]],
      qblocks: [[960, 190], [2020, 200], [600, 440], [2180, 440]],
      checkpoints: [1140, 2220],
      goalX: 3100
    },
    { world: 6, name: 'Pokémon - Torre Lavanda (Gastly)',
      platforms: [[180,410,2],[400,310,2],[620,420,3],[860,260,2],[1120,380,2],[1360,260,3],[1640,400,2],[1880,300,2],[2140,220,2],[2400,380,3],[2660,280,2]],
      enemies: [
          {type:'gastly',x:480,patrol:130},
          {type:'voltorb',x:920,patrol:130},
          {type:'gastly',x:1420,patrol:130},
          {type:'koffing',x:1820,patrol:120},
          {type:'gastly',x:2360,patrol:130},
          {type:'rattata',x:2740,patrol:120}
      ],
      hearts: [[220,370],[440,270],[670,380],[900,220],[1160,340],[1420,220],[1680,360],[1920,260],[2180,180],[2460,340],[2700,240]],
      qblocks: [[880, 180], [2160, 140], [720, 440], [1980, 440]],
      checkpoints: [1160, 2240],
      goalX: 3100
    },
    { world: 6, name: 'Pokémon - Dojo Azafrán (Machop)',
      platforms: [[200,400,2],[420,300,2],[640,410,3],[880,260,2],[1140,380,2],[1380,270,2],[1640,400,3],[1880,280,2],[2140,210,2],[2400,370,2],[2640,260,3],[2860,360,2]],
      enemies: [
          {type:'machop',x:520,patrol:120},
          {type:'gastly',x:900,patrol:130},
          {type:'machop',x:1380,patrol:120},
          {type:'geodude',x:1780,patrol:120},
          {type:'machop',x:2360,patrol:120},
          {type:'squirtle',x:2760,patrol:120}
      ],
      hearts: [[240,360],[460,260],[690,370],[920,220],[1180,340],[1420,230],[1690,360],[1920,240],[2180,170],[2440,330],[2700,220],[2900,320]],
      qblocks: [[900, 180], [2160, 130], [600, 440], [2020, 440]],
      checkpoints: [1120, 2220],
      goalX: 3150
    },
    { world: 6, name: 'Pokémon - Volcán Canela (Magmar)',
      platforms: [[200,420,3],[440,320,2],[660,240,2],[900,390,3],[1160,270,2],[1420,400,2],[1660,280,3],[1920,200,2],[2160,380,2],[2400,270,2],[2640,390,3],[2860,270,2]],
      enemies: [
          {type:'magmar',x:500,patrol:120},
          {type:'machop',x:940,patrol:120},
          {type:'magmar',x:1440,patrol:120},
          {type:'voltorb',x:1840,patrol:130},
          {type:'magmar',x:2360,patrol:120},
          {type:'gastly',x:2760,patrol:130}
      ],
      hearts: [[250,380],[480,280],[700,200],[960,350],[1200,230],[1460,360],[1720,240],[1960,160],[2200,340],[2440,230],[2700,350],[2900,230]],
      qblocks: [[680, 160], [1940, 120], [740, 440], [2200, 440]],
      checkpoints: [1180, 2260],
      goalX: 3200
    },
    { world: 6, name: 'Pokémon - Liga Campeón (Mewtwo)',
      platforms: [[200,420,3],[420,320,2],[620,230,2],[840,390,3],[1080,270,2],[1340,400,2],[1580,280,3],[1840,200,2],[2080,380,2],[2320,270,2],[2560,390,3],[2780,270,2],[2980,190,2]],
      enemies: [
          {type:'bulbasaur',x:380,patrol:110},
          {type:'squirtle',x:700,patrol:110},
          {type:'magmar',x:1020,patrol:120},
          {type:'mewtwo',x:1440,patrol:130},
          {type:'machop',x:1840,patrol:120},
          {type:'gastly',x:2180,patrol:130},
          {type:'voltorb',x:2520,patrol:130},
          {type:'mewtwo',x:2940,patrol:130}
      ],
      hearts: [[250,380],[460,280],[660,190],[900,350],[1120,230],[1380,360],[1640,240],[1880,160],[2120,340],[2360,230],[2620,350],[2820,230],[3020,150]],
      qblocks: [[640, 150], [1860, 120], [2800, 190], [740, 440], [2200, 440]],
      checkpoints: [1200, 2280],
      goalX: 3250
    },

    // ==================== WORLD 7 - JOJO'S BIZARRE ADVENTURE (Levels 39-46, 8 Stands!) ====================
    { world: 7, name: "JoJo's - Calles de El Cairo (DIO)",
      platforms: [[220,420,3],[440,340,2],[680,260,2],[920,390,3],[1200,410,2],[1440,300,3],[1720,390,2],[1960,290,2],[2260,370,3],[2540,410,2],[2820,310,2]],
      enemies: [
          {type:'dio',x:520,patrol:120},
          {type:'jotaro',x:980,patrol:120},
          {type:'dio',x:1500,patrol:120},
          {type:'polnareff',x:2100,patrol:130},
          {type:'dio',x:2680,patrol:120}
      ],
      hearts: [[260,380],[480,300],[720,220],[980,350],[1240,370],[1500,260],[1760,350],[2000,250],[2320,330],[2580,370],[2860,270]],
      qblocks: [[460, 260], [1460, 220], [820, 440], [1880, 440], [2680, 440]],
      checkpoints: [1080, 2120],
      goalX: 3150
    },
    { world: 7, name: "JoJo's - Morioh Duelo Estelar (Jotaro)",
      platforms: [[200,400,2],[420,310,3],[700,410,2],[940,280,2],[1220,390,3],[1480,270,2],[1760,390,2],[2000,280,3],[2300,380,2],[2540,270,2],[2800,380,2]],
      enemies: [
          {type:'jotaro',x:480,patrol:120},
          {type:'dio',x:920,patrol:120},
          {type:'polnareff',x:1420,patrol:130},
          {type:'kira',x:1960,patrol:120},
          {type:'jotaro',x:2520,patrol:120}
      ],
      hearts: [[240,360],[460,270],[740,370],[980,240],[1280,350],[1520,230],[1800,350],[2060,240],[2340,340],[2580,230],[2840,340]],
      qblocks: [[960, 200], [2020, 200], [600, 440], [1880, 440]],
      checkpoints: [1100, 2180],
      goalX: 3150
    },
    { world: 7, name: "JoJo's - Explosión Silenciosa (Kira)",
      platforms: [[180,410,2],[400,310,2],[620,420,3],[860,270,2],[1120,380,2],[1360,260,3],[1640,400,2],[1880,300,2],[2140,230,2],[2400,380,3],[2680,280,2],[2940,380,2]],
      enemies: [
          {type:'kira',x:520,patrol:120},
          {type:'jotaro',x:920,patrol:120},
          {type:'kira',x:1420,patrol:120},
          {type:'bucciarati',x:1860,patrol:130},
          {type:'kira',x:2460,patrol:120},
          {type:'dio',x:2860,patrol:120}
      ],
      hearts: [[220,370],[440,270],[670,380],[900,230],[1160,340],[1420,220],[1680,360],[1920,260],[2180,190],[2460,340],[2720,240],[2980,340]],
      qblocks: [[880, 190], [2160, 150], [720, 440], [1980, 440], [2780, 440]],
      checkpoints: [1160, 2240],
      goalX: 3250
    },
    { world: 7, name: "JoJo's - Viento Dorado (Giorno)",
      platforms: [[200,400,2],[400,300,2],[620,410,3],[860,260,2],[1120,380,2],[1360,270,2],[1620,400,3],[1860,280,2],[2140,210,2],[2380,370,2],[2640,260,3],[2920,370,2]],
      enemies: [
          {type:'giorno',x:480,patrol:120},
          {type:'bucciarati',x:920,patrol:130},
          {type:'giorno',x:1420,patrol:120},
          {type:'diavolo',x:1920,patrol:130},
          {type:'polnareff',x:2360,patrol:130},
          {type:'giorno',x:2820,patrol:120}
      ],
      hearts: [[240,360],[440,260],[670,370],[900,220],[1160,340],[1400,230],[1670,360],[1900,240],[2180,170],[2420,330],[2700,220],[2960,330]],
      qblocks: [[880, 180], [2160, 130], [540, 440], [2020, 440]],
      checkpoints: [1120, 2220],
      goalX: 3250
    },
    { world: 7, name: "JoJo's - Tren de Nápoles (Bucciarati)",
      platforms: [[200,410,3],[440,320,2],[680,240,2],[940,390,3],[1200,280,2],[1460,400,2],[1720,280,3],[1980,200,2],[2260,380,2],[2520,270,3],[2800,380,2],[3080,280,2]],
      enemies: [
          {type:'bucciarati',x:460,patrol:130},
          {type:'giorno',x:900,patrol:120},
          {type:'bucciarati',x:1380,patrol:130},
          {type:'polnareff',x:1860,patrol:130},
          {type:'kira',x:2320,patrol:120},
          {type:'bucciarati',x:2780,patrol:130},
          {type:'diavolo',x:3160,patrol:130}
      ],
      hearts: [[250,370],[480,280],[720,200],[990,350],[1240,240],[1500,360],[1780,240],[2020,160],[2300,340],[2580,230],[2840,340],[3120,240]],
      qblocks: [[700, 160], [2000, 120], [560, 440], [1860, 440], [2920, 440]],
      checkpoints: [1200, 2360],
      goalX: 3450
    },
    { world: 7, name: "JoJo's - Duelo en Venecia (Polnareff)",
      platforms: [[200,400,2],[420,300,3],[680,220,2],[920,380,3],[1180,270,2],[1440,400,2],[1700,280,3],[1960,200,2],[2220,380,2],[2480,270,3],[2760,380,2],[3040,270,2],[3300,360,2]],
      enemies: [
          {type:'polnareff',x:480,patrol:130},
          {type:'jotaro',x:900,patrol:120},
          {type:'polnareff',x:1380,patrol:130},
          {type:'dio',x:1840,patrol:120},
          {type:'bucciarati',x:2300,patrol:130},
          {type:'polnareff',x:2760,patrol:130},
          {type:'pucci',x:3240,patrol:130}
      ],
      hearts: [[240,360],[460,260],[720,180],[980,340],[1220,230],[1480,360],[1760,240],[2000,160],[2260,340],[2540,230],[2800,340],[3080,230],[3340,320]],
      qblocks: [[700, 140], [1980, 120], [520, 440], [1820, 440], [3060, 190]],
      checkpoints: [1240, 2480],
      goalX: 3600
    },
    { world: 7, name: "JoJo's - Cabo Cañaveral (Pucci)",
      platforms: [[200,420,3],[440,320,2],[660,230,2],[900,390,3],[1160,270,2],[1420,400,2],[1680,280,3],[1940,200,2],[2200,380,2],[2460,270,2],[2720,390,3],[2980,270,2],[3260,370,2],[3520,260,2]],
      enemies: [
          {type:'pucci',x:440,patrol:130},
          {type:'dio',x:860,patrol:120},
          {type:'pucci',x:1320,patrol:130},
          {type:'bucciarati',x:1780,patrol:130},
          {type:'kira',x:2220,patrol:120},
          {type:'pucci',x:2680,patrol:130},
          {type:'jotaro',x:3120,patrol:120},
          {type:'pucci',x:3540,patrol:130}
      ],
      hearts: [[250,380],[480,280],[700,190],[960,350],[1200,230],[1460,360],[1740,240],[1980,160],[2240,340],[2500,230],[2780,350],[3020,230],[3300,330],[3560,220]],
      qblocks: [[680, 150], [1960, 120], [580, 440], [1860, 440], [2980, 190]],
      checkpoints: [1280, 2600],
      goalX: 3800
    },
    { world: 7, name: "JoJo's - Coliseo del Tiempo Final",
      platforms: [[200,420,3],[420,320,2],[620,230,2],[840,390,3],[1100,270,2],[1360,400,2],[1620,280,3],[1880,200,2],[2140,380,2],[2400,270,2],[2660,390,3],[2920,270,2],[3180,380,2],[3440,260,3],[3700,360,2],[3920,220,2]],
      enemies: [
          {type:'dio',x:400,patrol:120},
          {type:'jotaro',x:760,patrol:120},
          {type:'polnareff',x:1140,patrol:130},
          {type:'kira',x:1520,patrol:120},
          {type:'bucciarati',x:1900,patrol:130},
          {type:'giorno',x:2300,patrol:120},
          {type:'pucci',x:2720,patrol:130},
          {type:'diavolo',x:3160,patrol:130},
          {type:'pucci',x:3520,patrol:130},
          {type:'diavolo',x:3880,patrol:130}
      ],
      hearts: [[250,380],[460,280],[660,190],[900,350],[1140,230],[1400,360],[1680,240],[1920,160],[2180,340],[2440,230],[2720,350],[2960,230],[3220,340],[3500,220],[3740,320],[3960,180]],
      qblocks: [[640, 150], [1900, 120], [3460, 180], [480, 440], [1480, 440], [2600, 440]],
      checkpoints: [1360, 2760],
      goalX: 4150
    }
];

// ==================== INFINITE MODE PROCEDURAL LEVEL GENERATOR ====================
function generateInfiniteLevel(stageNum, prevWorld) {
    const worlds = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    const candidates = prevWorld ? worlds.filter(w => w !== prevWorld) : worlds;
    const world = candidates[Math.floor(Math.random() * candidates.length)];
    const wInfo = WORLD_INFO[world];

    const goalX = 2850 + Math.min(stageNum * 40, 500);
    const platforms = [];
    const hearts = [];
    const qblocks = [];
    const enemies = [];

    // Generate reachable stepped platforms across the level
    let px = 220;
    let prevY = 410;
    while (px < goalX - 350) {
        const nextY = Phaser.Math.Clamp(prevY + Phaser.Math.Between(-90, 90), 210, 420);
        const widthTiles = Phaser.Math.Between(2, 3);
        platforms.push([px, nextY, widthTiles]);
        hearts.push([px + 32, nextY - 40]);
        if (Math.random() < 0.32 && qblocks.length < 4) {
            qblocks.push([px + 20, nextY - 82]);
        }
        prevY = nextY;
        px += Phaser.Math.Between(215, 255);
    }
    // Always add at least 2 ground qblocks so Power-ups (Ardilla / Stand / Mario / Minecraft) are accessible!
    qblocks.push([560, 440], [1760, 440]);

    const enemyPools = {
        1: ['balloonboy', 'chica', 'bonnie', 'freddy'],
        2: ['foxy', 'freddy', 'bonnie', 'chica', 'balloonboy'],
        3: ['penguin', 'polarbear', 'snowman_evil', 'arctic_fox', 'walrus', 'ice_golem', 'yeti'],
        4: ['camel', 'snake', 'scorpion'],
        5: ['sideshowbob', 'mrburns', 'krusty', 'nelson', 'kang', 'wiggum', 'frink', 'willie'],
        6: ['bulbasaur', 'squirtle', 'rattata', 'koffing', 'geodude', 'voltorb', 'gastly', 'machop', 'magmar', 'mewtwo'],
        7: ['dio', 'jotaro', 'kira', 'giorno', 'diavolo', 'polnareff', 'bucciarati', 'pucci'],
        8: ['goomba', 'koopa', 'piranha', 'shyguy', 'hammerbro', 'booboss', 'lakitu', 'bulletbill', 'magikoopa', 'bobomb', 'chainchomp', 'thwomp', 'drybones', 'spiny', 'bowser'],
        9: ['mc_zombie', 'mc_skeleton', 'mc_creeper', 'mc_spider', 'mc_enderman', 'mc_slime', 'mc_ghast', 'mc_blaze', 'mc_witch', 'mc_pillager', 'mc_phantom', 'mc_magma_cube', 'mc_guardian', 'mc_piglin', 'mc_wither'],
        10: ['db_saibaman', 'db_raditz', 'db_vegeta', 'db_frieza', 'db_ginyu', 'db_android18', 'db_cell', 'db_buu', 'db_broly', 'db_beerus']
    };
    const pool = enemyPools[world];
    const numEnemies = Math.min(4 + Math.floor(stageNum / 2), 10);

    for (let i = 0; i < numEnemies; i++) {
        const ex = Math.round(360 + (i * (goalX - 560) / numEnemies));
        let etype = pool[Math.floor(Math.random() * pool.length)];
        if (world === 4 && (i === 0 || i === Math.floor(numEnemies / 2))) {
            etype = 'camel'; // Guarantee mountable camels in Desert stages
        }
        enemies.push({ type: etype, x: ex, patrol: 120 });
    }

    return {
        world,
        dbStage: world === 10 ? (((stageNum - 1) % 20) + 1) : undefined,
        dbBiome: world === 10 ? ((((stageNum - 1) % 20) < 10) ? 'earth' : 'namek') : undefined,
        name: `Infinito Fase ${stageNum} (${wInfo.name})`,
        platforms,
        enemies,
        hearts,
        qblocks,
        checkpoints: [Math.round(goalX * 0.34), Math.round(goalX * 0.68)],
        goalX
    };
}

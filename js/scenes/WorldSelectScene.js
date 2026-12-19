class WorldSelectScene extends Phaser.Scene {
    constructor() {
        super('WorldSelectScene');
    }

    init(data) {
        this.returnTo = (data && data.returnTo) ? data.returnTo : 'GameScene';
        if (data && typeof data.page === 'number') {
            this.page = data.page;
        } else {
            const cur = this.registry.get('currentLevel') || 1;
            this.page = cur > 20 ? 1 : 0;
        }
    }

    create() {
        const currentLevel = this.registry.get('currentLevel') || 1;
        const unlockedPets = this.registry.get('unlockedPets') || [];

        this.add.rectangle(400, 300, 800, 600, 0x0b0b18, 0.94);
        const frame = this.add.rectangle(400, 300, 760, 560, 0x16162d, 0.92);
        frame.setStrokeStyle(3, 0x4FC3F7, 0.8);

        this.add.text(34, 28, '🗺️ Mundos y Niveles', {
            fontSize: '20px', fill: '#FFD700', fontFamily: 'Arial', fontStyle: 'bold'
        });

        const tab1 = this.add.text(260, 29, '🌸 Mundos 1–4 (Nv.1–20)', {
            fontSize: '12px', fill: '#FFFFFF', fontFamily: 'Arial', fontStyle: 'bold',
            backgroundColor: this.page === 0 ? '#1565c0' : '#2c2c4e', padding: { x: 8, y: 5 }
        }).setInteractive({ useHandCursor: true });
        tab1.on('pointerdown', () => this.scene.restart({ returnTo: this.returnTo, page: 0 }));

        const tab2 = this.add.text(440, 29, '⚡ Mundos 5–7 (Nv.21–40)', {
            fontSize: '12px', fill: '#FFFFFF', fontFamily: 'Arial', fontStyle: 'bold',
            backgroundColor: this.page === 1 ? '#1565c0' : '#2c2c4e', padding: { x: 8, y: 5 }
        }).setInteractive({ useHandCursor: true });
        tab2.on('pointerdown', () => this.scene.restart({ returnTo: this.returnTo, page: 1 }));

        const closeBtn = this.add.text(762, 28, '✖ Volver', {
            fontSize: '14px', fill: '#FFFFFF', fontFamily: 'Arial', fontStyle: 'bold',
            backgroundColor: '#d90429', padding: { x: 10, y: 5 }
        }).setOrigin(1, 0).setInteractive({ useHandCursor: true });
        closeBtn.on('pointerdown', () => this.closeScene());

        const rows = this.page === 0 ? [
            { title: '🌸 Mundo 1: Primavera (Niveles 1–5)', color: 0xFF69B4, startLvl: 1, y: 112 },
            { title: '🌳 Mundo 2: Parque (Niveles 6–10)', color: 0xFFB703, startLvl: 6, y: 224 },
            { title: '❄️ Mundo 3: Nieve (Niveles 11–15) — Pingüinos y Osos Polares', color: 0x4FC3F7, startLvl: 11, y: 336 },
            { title: '🏜️ Mundo 4: Desierto (Niveles 16–20) — Camellos, Serpientes y Escorpiones', color: 0xFFA726, startLvl: 16, y: 448 }
        ] : [
            { title: '🍩 Mundo 5: Los Simpson (Niveles 21–25) — Bob, Burns, Krusty, Nelson y Kang', color: 0xFDD835, startLvl: 21, y: 112 },
            { title: '🔴 Mundo 6: Pokémon — Parte 1 (Niveles 26–30)', color: 0xEF5350, startLvl: 26, y: 224 },
            { title: '🔴 Mundo 6: Pokémon — Parte 2 (Niveles 31–35)', color: 0xEF5350, startLvl: 31, y: 336 },
            { title: "⭐ Mundo 7: JoJo's Bizarre Adventure (Niveles 36–40) — ¡Poder Stand!", color: 0xAB47BC, startLvl: 36, y: 448 }
        ];

        rows.forEach(w => {
            this.add.text(46, w.y - 24, w.title, {
                fontSize: '14px', fill: '#FFFFFF', fontFamily: 'Arial', fontStyle: 'bold'
            });

            for (let i = 0; i < 5; i++) {
                const lvlNum = w.startLvl + i;
                const lvlData = LEVEL_DATA[lvlNum - 1];
                if (!lvlData) continue;
                const pet = PETS_DATA.find(p => p.level === lvlNum);
                const hasPet = pet && unlockedPets.includes(pet.id);
                const isCurrent = lvlNum === currentLevel;

                const bx = 112 + i * 144;
                const by = w.y + 24;

                const btn = this.add.rectangle(bx, by, 132, 58, isCurrent ? 0x2b3a67 : 0x1e2240, 1)
                    .setInteractive({ useHandCursor: true });
                btn.setStrokeStyle(2, isCurrent ? 0xFFD700 : w.color);

                this.add.text(bx, by - 14, `Nivel ${lvlNum} ${hasPet ? '🐾' : ''}`, {
                    fontSize: '14px', fill: '#FFD700', fontFamily: 'Arial', fontStyle: 'bold'
                }).setOrigin(0.5);

                const shortTitle = lvlData.name.split(' - ')[1] || lvlData.name;
                this.add.text(bx, by + 9, shortTitle, {
                    fontSize: '10px', fill: '#E0E0E0', fontFamily: 'Arial', align: 'center', wordWrap: { width: 120 }
                }).setOrigin(0.5);

                btn.on('pointerdown', () => {
                    this.registry.set('gameMode', 'story');
                    this.registry.set('currentLevel', lvlNum);
                    this.registry.set('checkpointData', null);
                    this.scene.stop('WorldSelectScene');
                    if (this.returnTo === 'MenuScene') {
                        this.scene.stop('MenuScene');
                        this.scene.start('GameScene');
                    } else {
                        const gs = this.scene.get('GameScene');
                        if (gs) gs.scene.restart();
                    }
                });
            }
        });

        this.input.keyboard.on('keydown-ESC', () => this.closeScene());
    }

    closeScene() {
        this.scene.stop('WorldSelectScene');
        this.scene.resume(this.returnTo || 'GameScene');
    }
}

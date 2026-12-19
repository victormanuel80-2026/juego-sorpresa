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
            this.page = cur <= 20 ? 0 : (cur <= 38 ? 1 : 2);
        }
    }

    create() {
        const currentLevel = this.registry.get('currentLevel') || 1;
        const unlockedPets = this.registry.get('unlockedPets') || [];

        this.add.rectangle(400, 300, 800, 600, 0x0b0b18, 0.94);
        const frame = this.add.rectangle(400, 300, 760, 560, 0x16162d, 0.92);
        frame.setStrokeStyle(3, 0x4FC3F7, 0.8);

        this.add.text(30, 28, '🗺️ Mundos', {
            fontSize: '18px', fill: '#FFD700', fontFamily: 'Arial', fontStyle: 'bold'
        });

        const tab0 = this.add.text(145, 29, '🌸 Mundos 1–4 (1–20)', {
            fontSize: '11px', fill: '#FFFFFF', fontFamily: 'Arial', fontStyle: 'bold',
            backgroundColor: this.page === 0 ? '#1565c0' : '#2c2c4e', padding: { x: 8, y: 5 }
        }).setInteractive({ useHandCursor: true });
        tab0.on('pointerdown', () => this.scene.restart({ returnTo: this.returnTo, page: 0 }));

        const tab1 = this.add.text(312, 29, '🍩 Simp/Poké (21–38)', {
            fontSize: '11px', fill: '#FFFFFF', fontFamily: 'Arial', fontStyle: 'bold',
            backgroundColor: this.page === 1 ? '#1565c0' : '#2c2c4e', padding: { x: 8, y: 5 }
        }).setInteractive({ useHandCursor: true });
        tab1.on('pointerdown', () => this.scene.restart({ returnTo: this.returnTo, page: 1 }));

        const tab2 = this.add.text(476, 29, "⭐ JoJo's (39–46)", {
            fontSize: '11px', fill: '#FFFFFF', fontFamily: 'Arial', fontStyle: 'bold',
            backgroundColor: this.page === 2 ? '#1565c0' : '#2c2c4e', padding: { x: 8, y: 5 }
        }).setInteractive({ useHandCursor: true });
        tab2.on('pointerdown', () => this.scene.restart({ returnTo: this.returnTo, page: 2 }));

        const closeBtn = this.add.text(766, 28, '✖ Volver', {
            fontSize: '14px', fill: '#FFFFFF', fontFamily: 'Arial', fontStyle: 'bold',
            backgroundColor: '#d90429', padding: { x: 10, y: 5 }
        }).setOrigin(1, 0).setInteractive({ useHandCursor: true });
        closeBtn.on('pointerdown', () => this.closeScene());

        let rows = [];
        if (this.page === 0) {
            rows = [
                { title: '🌸 Mundo 1: Primavera (Niveles 1–5)', color: 0xFF69B4, startLvl: 1, count: 5, y: 112 },
                { title: '🌳 Mundo 2: Parque (Niveles 6–10)', color: 0xFFB703, startLvl: 6, count: 5, y: 224 },
                { title: '❄️ Mundo 3: Nieve (Niveles 11–15) — Poderes Pingüino y Oso Polar', color: 0x4FC3F7, startLvl: 11, count: 5, y: 336 },
                { title: '🏜️ Mundo 4: Desierto (Niveles 16–20) — Camellos, Serpientes y Escorpiones', color: 0xFFA726, startLvl: 16, count: 5, y: 448 }
            ];
        } else if (this.page === 1) {
            rows = [
                { title: '🍩 Mundo 5: Springfield Pt. 1 (Niveles 21–24) — 4 Poderes Simpson', color: 0xFDD835, startLvl: 21, count: 4, y: 112 },
                { title: '🏫 Mundo 5: Springfield Pt. 2 (Niveles 25–28) — Monorriel, Gorgory, Frink y Willy', color: 0xFDD835, startLvl: 25, count: 4, y: 224 },
                { title: '🔴 Mundo 6: Pokémon Pt. 1 (Niveles 29–33) — Transformaciones Pokémon', color: 0xEF5350, startLvl: 29, count: 5, y: 336 },
                { title: '🔴 Mundo 6: Pokémon Pt. 2 (Niveles 34–38) — ¡Hasta Mewtwo!', color: 0xEF5350, startLvl: 34, count: 5, y: 448 }
            ];
        } else {
            rows = [
                { title: "⭐ Mundo 7: JoJo's Pt. 1 (Niveles 39–42) — El Cairo, Morioh, Kira y Giorno", color: 0xAB47BC, startLvl: 39, count: 4, y: 130 },
                { title: "🌟 Mundo 7: JoJo's Pt. 2 (Niveles 43–46) — Bucciarati, Polnareff, Pucci y Diavolo", color: 0xEA80FC, startLvl: 43, count: 4, y: 270 }
            ];

            // Helpful Multi-Stand showcase card on Page 2
            const infoBox = this.add.rectangle(400, 445, 690, 145, 0x1b1138, 0.92);
            infoBox.setStrokeStyle(2, 0xFFD54F, 0.75);
            this.add.text(400, 396, '⭐ 8 PODERES STAND EN BLOQUES "?" (MUNDO 7 & MODO INFINITO)', {
                fontSize: '13px', fill: '#FFD54F', fontFamily: 'Arial', fontStyle: 'bold'
            }).setOrigin(0.5);
            this.add.text(400, 448,
                '💜 Star Platinum (Puños ORA)  •  💛 The World (ZA WARUDO detiene el tiempo)  •  🩷 Killer Queen (Bombas)\n' +
                '✨ Gold Experience (+1 Vida & Mariposas)  •  💎 Crazy Diamond (+1 Vida & Ráfaga Dora)\n' +
                '⚔️ Silver Chariot (Velocidad & Estocadas)  •  🤐 Sticky Fingers (Dash Cierre)  •  👁️ King Crimson (Salto Temporal)',
                { fontSize: '11px', fill: '#E1BEE7', fontFamily: 'Arial', align: 'center', lineSpacing: 7 }
            ).setOrigin(0.5);
        }

        rows.forEach(w => {
            this.add.text(46, w.y - 24, w.title, {
                fontSize: '13px', fill: '#FFFFFF', fontFamily: 'Arial', fontStyle: 'bold'
            });

            const stepX = w.count === 4 ? 172 : 144;
            const startX = w.count === 4 ? 142 : 112;
            const btnW = w.count === 4 ? 156 : 132;

            for (let i = 0; i < w.count; i++) {
                const lvlNum = w.startLvl + i;
                const lvlData = LEVEL_DATA[lvlNum - 1];
                if (!lvlData) continue;
                const pet = PETS_DATA.find(p => p.level === lvlNum);
                const hasPet = pet && unlockedPets.includes(pet.id);
                const isCurrent = lvlNum === currentLevel;

                const bx = startX + i * stepX;
                const by = w.y + 24;

                const btn = this.add.rectangle(bx, by, btnW, 58, isCurrent ? 0x2b3a67 : 0x1e2240, 1)
                    .setInteractive({ useHandCursor: true });
                btn.setStrokeStyle(2, isCurrent ? 0xFFD700 : w.color);

                this.add.text(bx, by - 14, `Nivel ${lvlNum} ${hasPet ? '🐾' : ''}`, {
                    fontSize: '14px', fill: '#FFD700', fontFamily: 'Arial', fontStyle: 'bold'
                }).setOrigin(0.5);

                const shortTitle = lvlData.name.split(' - ')[1] || lvlData.name;
                this.add.text(bx, by + 9, shortTitle, {
                    fontSize: '10px', fill: '#E0E0E0', fontFamily: 'Arial', align: 'center', wordWrap: { width: btnW - 12 }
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

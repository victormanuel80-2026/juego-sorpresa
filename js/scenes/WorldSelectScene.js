class WorldSelectScene extends Phaser.Scene {
    constructor() {
        super('WorldSelectScene');
    }

    create() {
        const currentLevel = this.registry.get('currentLevel') || 1;
        const unlockedPets = this.registry.get('unlockedPets') || [];

        this.add.rectangle(400, 300, 800, 600, 0x0b0b18, 0.94);
        const frame = this.add.rectangle(400, 300, 760, 560, 0x16162d, 0.9);
        frame.setStrokeStyle(3, 0x4FC3F7, 0.8);

        this.add.text(36, 32, '🗺️ Selector de Mundos y Niveles', {
            fontSize: '22px', fill: '#FFD700', fontFamily: 'Arial', fontStyle: 'bold'
        });

        const closeBtn = this.add.text(758, 32, '✖ Volver', {
            fontSize: '15px', fill: '#FFFFFF', fontFamily: 'Arial', fontStyle: 'bold',
            backgroundColor: '#d90429', padding: { x: 10, y: 6 }
        }).setOrigin(1, 0).setInteractive({ useHandCursor: true });
        closeBtn.on('pointerdown', () => this.closeScene());

        const worlds = [
            { world: 1, title: '🌸 Mundo 1: Primavera (Niveles 1-5)', color: 0xFF69B4, y: 112 },
            { world: 2, title: '🌳 Mundo 2: Parque (Niveles 6-10)', color: 0xFFB703, y: 224 },
            { world: 3, title: '❄️ Mundo 3: Nieve (Niveles 11-15) — Pingüinos y Osos Polares', color: 0x4FC3F7, y: 336 },
            { world: 4, title: '🏜️ Mundo 4: Desierto (Niveles 16-20) — Camellos, Serpientes y Escorpiones', color: 0xFFA726, y: 448 }
        ];

        worlds.forEach(w => {
            this.add.text(46, w.y - 24, w.title, {
                fontSize: '15px', fill: '#FFFFFF', fontFamily: 'Arial', fontStyle: 'bold'
            });

            for (let i = 0; i < 5; i++) {
                const lvlNum = (w.world - 1) * 5 + i + 1;
                const lvlData = LEVEL_DATA[lvlNum - 1];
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
                    this.registry.set('currentLevel', lvlNum);
                    this.registry.set('checkpointData', null);
                    this.scene.stop('WorldSelectScene');
                    const gs = this.scene.get('GameScene');
                    if (gs) gs.scene.restart();
                });
            }
        });

        this.input.keyboard.on('keydown-ESC', () => this.closeScene());
    }

    closeScene() {
        this.scene.stop('WorldSelectScene');
        this.scene.resume('GameScene');
    }
}

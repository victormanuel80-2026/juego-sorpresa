class MenuScene extends Phaser.Scene {
    constructor() {
        super('MenuScene');
    }

    create() {
        this.petUpdater = null;
        const unlocked = this.registry.get('unlockedPets') || [];
        const totalPets = typeof PETS_DATA !== 'undefined' ? PETS_DATA.length : 86;
        const infBest = this.registry.get('infiniteBest') || 0;

        this.cameras.main.setBackgroundColor('#0b0c1e');

        // Twinkling starry background
        for (let i = 0; i < 65; i++) {
            const s = this.add.circle(
                Phaser.Math.Between(10, 790),
                Phaser.Math.Between(10, 590),
                Phaser.Math.Between(1, 2),
                0xFFFFFF, Phaser.Math.FloatBetween(0.25, 0.9)
            );
            this.tweens.add({ targets: s, alpha: 0.1, duration: Phaser.Math.Between(900, 2400), yoyo: true, repeat: -1 });
        }

        // Border frame
        const frame = this.add.rectangle(400, 300, 750, 550, 0x131632, 0.72);
        frame.setStrokeStyle(3, 0xFF69B4, 0.75);

        // Title
        this.add.text(400, 68, '❤️ PARA TI: AVENTURA MULTIMUNDO ❤️', {
            fontSize: '25px', fill: '#FFD700', fontFamily: 'Georgia, serif', fontStyle: 'bold',
            stroke: '#000', strokeThickness: 4
        }).setOrigin(0.5);

        this.add.text(400, 102, '9 Mundos • 86 Niveles • 86 Mascotas Únicas • Modo Infinito', {
            fontSize: '12px', fill: '#81D4FA', fontFamily: 'Arial', fontStyle: 'bold'
        }).setOrigin(0.5);

        // Showcase sprite: Player + Equipped Pet (if any)
        const playerHero = this.add.sprite(380, 168, 'player').setScale(2.8);
        this.tweens.add({ targets: playerHero, y: 162, duration: 700, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });

        this.renderMenuPet();

        // Refresh pet when returning from PetScene
        this.events.on('resume', () => {
            this.refreshMenuCounts();
        });

        // 1. STORY MODE BUTTON
        this.makeMenuButton(400, 250, 460, 54, 0xAD1457, 0xFF69B4,
            '▶ MODO HISTORIA (106 Niveles)',
            'Primavera • Parque • Nieve • Desierto • Simpson • Poké • JoJo • Mario • MC • DBZ',
            () => {
                this.registry.set('gameMode', 'story');
                this.registry.set('currentLevel', 1);
                this.registry.set('score', 0);
                this.registry.set('lives', 5);
                this.registry.set('checkpointData', null);
                this.scene.start('GameScene');
            });

        // 2. INFINITE MODE BUTTON
        this.infSubText = this.makeMenuButton(400, 322, 460, 56, 0x4A148C, 0xEA80FC,
            '♾️ MODO INFINITO (Mundos Aleatorios)',
            `Juega fases aleatorias sin fin en los 10 mundos  •  🏆 Récord: ${infBest}`,
            () => {
                this.registry.set('gameMode', 'infinite');
                this.registry.set('infiniteStage', 1);
                this.registry.set('infiniteLastWorld', null);
                this.registry.set('infiniteLevelData', null);
                this.registry.set('score', 0);
                this.registry.set('lives', 5);
                this.registry.set('checkpointData', null);
                this.scene.start('GameScene');
            });

        // 3. WORLD SELECT BUTTON
        this.makeMenuButton(400, 394, 460, 52, 0x1565C0, 0x4FC3F7,
            '🗺️ ELEGIR MUNDO / NIVEL (10 Mundos)',
            'Salta directo a Simpson, Poké, JoJo’s, Mario, Minecraft o Dragon Ball',
            () => {
                this.scene.pause('MenuScene');
                this.scene.launch('WorldSelectScene', { returnTo: 'MenuScene' });
            });

        // 4. PET COLLECTION BUTTON
        this.petBtnSub = this.makeMenuButton(400, 464, 460, 52, 0x2E7D32, 0x81C784,
            `🐾 COLECCIÓN DE MASCOTAS (${unlocked.length}/${totalPets})`,
            'Mira sus animaciones únicas y equipa a tu compañera',
            () => {
                this.scene.pause('MenuScene');
                this.scene.launch('PetScene', { returnTo: 'MenuScene' });
            });

        // Footer controls
        this.add.text(400, 536, 'Controles: ◀ ▶ Mover  |  ▲ / Espacio / A Saltar  |  F / Shift / B Poder y Stand  |  M Mascotas', {
            fontSize: '11px', fill: '#B0BEC5', fontFamily: 'Arial'
        }).setOrigin(0.5);
    }

    makeMenuButton(x, y, w, h, fillCol, strokeCol, title, subtitle, onClick) {
        const bg = this.add.rectangle(x, y, w, h, fillCol, 0.92).setInteractive({ useHandCursor: true });
        bg.setStrokeStyle(2, strokeCol, 0.9);

        this.add.text(x, y - 10, title, {
            fontSize: '16px', fill: '#FFFFFF', fontFamily: 'Arial', fontStyle: 'bold'
        }).setOrigin(0.5);

        const sub = this.add.text(x, y + 12, subtitle, {
            fontSize: '11px', fill: '#FFE082', fontFamily: 'Arial'
        }).setOrigin(0.5);

        bg.on('pointerover', () => bg.setScale(1.02));
        bg.on('pointerout', () => bg.setScale(1));
        bg.on('pointerdown', onClick);
        return sub;
    }

    renderMenuPet() {
        if (this.menuPetSprite) {
            this.menuPetSprite.destroy();
            this.menuPetSprite = null;
            this.petUpdater = null;
        }
        const eqId = this.registry.get('equippedPet');
        const pet = eqId && typeof PETS_DATA !== 'undefined' ? PETS_DATA.find(p => p.id === eqId) : null;
        if (pet) {
            this.menuPetSprite = this.add.sprite(440, 174, `${pet.id}_0`).setDepth(5);
            this.petUpdater = PetAnimator.createPreviewBehavior(this, this.menuPetSprite, pet, 440, 174, 2.5);
        }
    }

    refreshMenuCounts() {
        this.renderMenuPet();
        const unlocked = this.registry.get('unlockedPets') || [];
        const totalPets = typeof PETS_DATA !== 'undefined' ? PETS_DATA.length : 106;
        const infBest = this.registry.get('infiniteBest') || 0;
        if (this.infSubText) {
            this.infSubText.setText(`Juega fases aleatorias sin fin en los 10 mundos  •  🏆 Récord: ${infBest}`);
        }
        // Reload scene smoothly if pet count/button text changed
        if (this.petBtnSub) {
            this.scene.restart();
        }
    }

    update(time, delta) {
        if (this.petUpdater) this.petUpdater(delta);
    }
}

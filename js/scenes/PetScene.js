class PetScene extends Phaser.Scene {
    constructor() {
        super('PetScene');
    }

    create() {
        this.animUpdaters = [];
        this.spotlightUpdater = null;

        const unlocked = this.registry.get('unlockedPets') || [];
        let equippedId = this.registry.get('equippedPet') || null;

        // Backdrop
        this.add.rectangle(400, 300, 800, 600, 0x0b0b18, 0.94).setDepth(0);
        const frame = this.add.rectangle(400, 300, 772, 572, 0x16162d, 0.85);
        frame.setStrokeStyle(3, 0xFF69B4, 0.8);

        // Header
        this.add.text(30, 24, `🐾 Colección de Mascotas (${unlocked.length}/20)`, {
            fontSize: '22px', fill: '#FFD700', fontFamily: 'Arial', fontStyle: 'bold'
        });

        // Close button
        const closeBtn = this.add.text(765, 24, '✖ Volver', {
            fontSize: '15px', fill: '#FFFFFF', fontFamily: 'Arial', fontStyle: 'bold',
            backgroundColor: '#d90429', padding: { x: 10, y: 6 }
        }).setOrigin(1, 0).setInteractive({ useHandCursor: true });
        closeBtn.on('pointerdown', () => this.closeScene());

        // Grid of 20 pets (5 cols x 4 rows)
        const startX = 76;
        const startY = 114;
        const cellW = 94;
        const cellH = 114;

        this.cellBorders = {};

        PETS_DATA.forEach((pet, idx) => {
            const col = idx % 5;
            const row = Math.floor(idx / 5);
            const cx = startX + col * cellW;
            const cy = startY + row * cellH;
            const isUnlocked = unlocked.includes(pet.id);
            const isEquipped = equippedId === pet.id;

            const bg = this.add.rectangle(cx, cy, 86, 104, isUnlocked ? 0x222244 : 0x141424, 0.95)
                .setInteractive({ useHandCursor: true });
            bg.setStrokeStyle(2, isEquipped ? 0xFFD700 : (isUnlocked ? 0xFF69B4 : 0x3A3A55));
            this.cellBorders[pet.id] = bg;

            // Level badge
            this.add.text(cx - 38, cy - 47, `Nv.${pet.level}`, {
                fontSize: '10px', fill: isUnlocked ? '#81D4FA' : '#666677', fontFamily: 'Arial', fontStyle: 'bold'
            });

            if (isEquipped) {
                this.add.text(cx + 38, cy - 47, '⭐', { fontSize: '11px' }).setOrigin(1, 0);
            }

            // Sprite preview
            const spr = this.add.sprite(cx, cy - 4, `${pet.id}_0`);
            if (isUnlocked) {
                const updater = PetAnimator.createPreviewBehavior(this, spr, pet, cx, cy - 4, 2.2);
                this.animUpdaters.push(updater);
            } else {
                spr.setScale(2.1).setTint(0x05050a).setAlpha(0.65);
                this.add.text(cx, cy + 16, '🔒', { fontSize: '13px' }).setOrigin(0.5);
            }

            // Short label
            const shortName = isUnlocked
                ? (pet.name.length > 11 ? pet.name.slice(0, 10) + '…' : pet.name)
                : '???';
            this.add.text(cx, cy + 38, shortName, {
                fontSize: '10px', fill: isUnlocked ? '#FFFFFF' : '#777799', fontFamily: 'Arial', fontStyle: 'bold'
            }).setOrigin(0.5);

            bg.on('pointerdown', () => this.selectPet(pet));
        });

        // Spotlight Panel (right side)
        const panel = this.add.rectangle(650, 326, 232, 464, 0x1a1a36, 0.95);
        panel.setStrokeStyle(2, 0x4FC3F7, 0.7);

        this.spotSprite = this.add.sprite(650, 195, 'golden_0').setDepth(5);
        this.spotName = this.add.text(650, 275, '', {
            fontSize: '17px', fill: '#FFD700', fontFamily: 'Arial', fontStyle: 'bold', align: 'center', wordWrap: { width: 210 }
        }).setOrigin(0.5);
        this.spotMeta = this.add.text(650, 304, '', {
            fontSize: '12px', fill: '#81D4FA', fontFamily: 'Arial', align: 'center'
        }).setOrigin(0.5);
        this.spotAnim = this.add.text(650, 336, '', {
            fontSize: '11px', fill: '#FF80AB', fontFamily: 'Arial', fontStyle: 'bold', align: 'center', wordWrap: { width: 210 }
        }).setOrigin(0.5);
        this.spotDesc = this.add.text(650, 396, '', {
            fontSize: '12px', fill: '#E0E0E0', fontFamily: 'Arial', align: 'center', wordWrap: { width: 205 }
        }).setOrigin(0.5);

        this.equipBtn = this.add.text(650, 495, '', {
            fontSize: '13px', fill: '#FFFFFF', fontFamily: 'Arial', fontStyle: 'bold',
            backgroundColor: '#2e7d32', padding: { x: 12, y: 8 }, align: 'center'
        }).setOrigin(0.5).setInteractive({ useHandCursor: true });

        this.equipBtn.on('pointerdown', () => {
            if (!this.selectedPet) return;
            const currentUnlocked = this.registry.get('unlockedPets') || [];
            if (!currentUnlocked.includes(this.selectedPet.id)) return;

            const currentEq = this.registry.get('equippedPet');
            const nextEq = (currentEq === this.selectedPet.id) ? null : this.selectedPet.id;
            PetStorage.equip(this.registry, nextEq);
            this.scene.restart();
        });

        // Pick initial spotlight pet
        const initialPet = PETS_DATA.find(p => p.id === equippedId)
            || PETS_DATA.find(p => unlocked.includes(p.id))
            || PETS_DATA[0];
        this.selectPet(initialPet);

        // Keyboard shortcuts to close
        this.input.keyboard.on('keydown-ESC', () => this.closeScene());
        this.input.keyboard.on('keydown-M', () => this.closeScene());
    }

    selectPet(pet) {
        this.selectedPet = pet;
        const unlocked = this.registry.get('unlockedPets') || [];
        const isUnlocked = unlocked.includes(pet.id);
        const isEquipped = this.registry.get('equippedPet') === pet.id;

        Object.entries(this.cellBorders).forEach(([id, rect]) => {
            const eq = this.registry.get('equippedPet') === id;
            const unl = unlocked.includes(id);
            rect.setStrokeStyle(id === pet.id ? 3 : 2, id === pet.id ? 0x00E5FF : (eq ? 0xFFD700 : (unl ? 0xFF69B4 : 0x3A3A55)));
        });

        if (isUnlocked) {
            this.spotSprite.clearTint().setAlpha(1);
            this.spotlightUpdater = PetAnimator.createPreviewBehavior(this, this.spotSprite, pet, 650, 195, 4.4);
            this.spotName.setText(pet.name);
            this.spotMeta.setText(`Nivel ${pet.level} • ${pet.world}`);
            this.spotAnim.setText(`✨ ${pet.animLabel}`);
            this.spotDesc.setText(pet.desc);

            if (isEquipped) {
                this.equipBtn.setText('✅ EQUIPADA (Quitar)');
                this.equipBtn.setStyle({ backgroundColor: '#546e7a' });
            } else {
                this.equipBtn.setText('⭐ EQUIPAR MASCOTA');
                this.equipBtn.setStyle({ backgroundColor: '#2e7d32' });
            }
        } else {
            this.spotlightUpdater = null;
            this.spotSprite.setTexture(`${pet.id}_0`).setScale(4.2).setTint(0x05050a).setAlpha(0.7).setAngle(0);
            this.spotSprite.setPosition(650, 195);
            this.spotName.setText('Mascota Bloqueada');
            this.spotMeta.setText(`Nivel ${pet.level} • ${pet.world}`);
            this.spotAnim.setText('🔒 Animación secreta');
            this.spotDesc.setText(`Completa el Nivel ${pet.level} (${pet.world}) para conseguir esta mascota única.`);
            this.equipBtn.setText(`🔒 Pasa Nivel ${pet.level}`);
            this.equipBtn.setStyle({ backgroundColor: '#37474f' });
        }
    }

    update(time, delta) {
        for (let i = 0; i < this.animUpdaters.length; i++) {
            this.animUpdaters[i](delta);
        }
        if (this.spotlightUpdater) {
            this.spotlightUpdater(delta);
        }
    }

    closeScene() {
        this.scene.stop('PetScene');
        this.scene.resume('GameScene');
    }
}

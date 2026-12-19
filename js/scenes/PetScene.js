class PetScene extends Phaser.Scene {
    constructor() {
        super('PetScene');
    }

    init(data) {
        this.returnTo = (data && data.returnTo) ? data.returnTo : 'GameScene';
        if (data && typeof data.page === 'number') {
            this.page = data.page;
        } else {
            const eqId = this.registry.get('equippedPet');
            const eqPet = eqId ? PETS_DATA.find(p => p.id === eqId) : null;
            if (!eqPet || eqPet.level <= 20) this.page = 0;
            else if (eqPet.level <= 38) this.page = 1;
            else this.page = 2;
        }
    }

    create() {
        this.animUpdaters = [];
        this.spotlightUpdater = null;

        const unlocked = this.registry.get('unlockedPets') || [];
        const equippedId = this.registry.get('equippedPet') || null;
        const totalPets = PETS_DATA.length;

        this.add.rectangle(400, 300, 800, 600, 0x0b0b18, 0.94).setDepth(0);
        const frame = this.add.rectangle(400, 300, 772, 572, 0x16162d, 0.88);
        frame.setStrokeStyle(3, 0xFF69B4, 0.8);

        this.add.text(24, 22, `🐾 (${unlocked.length}/${totalPets})`, {
            fontSize: '18px', fill: '#FFD700', fontFamily: 'Arial', fontStyle: 'bold'
        });

        // Page tabs (Page 0: 1-20, Page 1: 21-38, Page 2: 39-46 Stands)
        const tab1 = this.add.text(138, 23, '📄 Clásicas (1–20)', {
            fontSize: '11px', fill: '#FFFFFF', fontFamily: 'Arial', fontStyle: 'bold',
            backgroundColor: this.page === 0 ? '#ad1457' : '#2c2c4e', padding: { x: 8, y: 5 }
        }).setInteractive({ useHandCursor: true });
        tab1.on('pointerdown', () => this.scene.restart({ returnTo: this.returnTo, page: 0 }));

        const tab2 = this.add.text(274, 23, '🍩 Simp/Poké (21–38)', {
            fontSize: '11px', fill: '#FFFFFF', fontFamily: 'Arial', fontStyle: 'bold',
            backgroundColor: this.page === 1 ? '#ad1457' : '#2c2c4e', padding: { x: 8, y: 5 }
        }).setInteractive({ useHandCursor: true });
        tab2.on('pointerdown', () => this.scene.restart({ returnTo: this.returnTo, page: 1 }));

        const tab3 = this.add.text(426, 23, '⭐ Stands (39–46)', {
            fontSize: '11px', fill: '#FFFFFF', fontFamily: 'Arial', fontStyle: 'bold',
            backgroundColor: this.page === 2 ? '#ad1457' : '#2c2c4e', padding: { x: 8, y: 5 }
        }).setInteractive({ useHandCursor: true });
        tab3.on('pointerdown', () => this.scene.restart({ returnTo: this.returnTo, page: 2 }));

        const closeBtn = this.add.text(768, 22, '✖ Volver', {
            fontSize: '14px', fill: '#FFFFFF', fontFamily: 'Arial', fontStyle: 'bold',
            backgroundColor: '#d90429', padding: { x: 10, y: 5 }
        }).setOrigin(1, 0).setInteractive({ useHandCursor: true });
        closeBtn.on('pointerdown', () => this.closeScene());

        // Grid of up to 20 pets on current page (5 cols x 4 rows)
        const pageRanges = [[0, 20], [20, 38], [38, totalPets]];
        const range = pageRanges[this.page] || [0, 20];
        const pagePets = PETS_DATA.slice(range[0], range[1]);
        const startX = 76;
        const startY = 114;
        const cellW = 94;
        const cellH = 114;

        this.cellBorders = {};

        pagePets.forEach((pet, idx) => {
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

            this.add.text(cx - 38, cy - 47, `Nv.${pet.level}`, {
                fontSize: '10px', fill: isUnlocked ? '#81D4FA' : '#666677', fontFamily: 'Arial', fontStyle: 'bold'
            });
            if (isEquipped) {
                this.add.text(cx + 38, cy - 47, '⭐', { fontSize: '11px' }).setOrigin(1, 0);
            }

            const spr = this.add.sprite(cx, cy - 4, `${pet.id}_0`);
            if (isUnlocked) {
                const updater = PetAnimator.createPreviewBehavior(this, spr, pet, cx, cy - 4, 2.1);
                this.animUpdaters.push(updater);
            } else {
                spr.setScale(2.0).setTint(0x05050a).setAlpha(0.65);
                this.add.text(cx, cy + 16, '🔒', { fontSize: '13px' }).setOrigin(0.5);
            }

            const shortName = isUnlocked
                ? (pet.name.length > 11 ? pet.name.slice(0, 10) + '…' : pet.name)
                : '???';
            this.add.text(cx, cy + 38, shortName, {
                fontSize: '10px', fill: isUnlocked ? '#FFFFFF' : '#777799', fontFamily: 'Arial', fontStyle: 'bold'
            }).setOrigin(0.5);

            bg.on('pointerdown', () => this.selectPet(pet));
        });

        // Spotlight Panel
        const panel = this.add.rectangle(650, 326, 232, 464, 0x1a1a36, 0.95);
        panel.setStrokeStyle(2, 0x4FC3F7, 0.7);

        this.spotSprite = this.add.sprite(650, 195, 'golden_0').setDepth(5);
        this.spotName = this.add.text(650, 275, '', {
            fontSize: '16px', fill: '#FFD700', fontFamily: 'Arial', fontStyle: 'bold', align: 'center', wordWrap: { width: 210 }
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
            this.scene.restart({ returnTo: this.returnTo, page: this.page });
        });

        const initialPet = pagePets.find(p => p.id === equippedId)
            || pagePets.find(p => unlocked.includes(p.id))
            || pagePets[0];
        this.selectPet(initialPet);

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

        this.spotSprite.setFlipY(false).setAngle(0).setAlpha(1);

        if (isUnlocked) {
            this.spotSprite.clearTint();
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
            this.spotSprite.setTexture(`${pet.id}_0`).setScale(4.2).setTint(0x05050a).setAlpha(0.7);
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
        if (this.spotlightUpdater) this.spotlightUpdater(delta);
    }

    closeScene() {
        this.scene.stop('PetScene');
        this.scene.resume(this.returnTo || 'GameScene');
    }
}

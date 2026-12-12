class GameScene extends Phaser.Scene {
    constructor() {
        super('GameScene');
    }

    create() {
        this.levelIdx = (this.registry.get('currentLevel') || 1) - 1;
        this.levelIdx = Phaser.Math.Clamp(this.levelIdx, 0, LEVEL_DATA.length - 1);
        this.levelData = LEVEL_DATA[this.levelIdx];
        this.score = this.registry.get('score') || 0;
        this.lives = this.registry.get('lives');
        if (typeof this.lives !== 'number') {
            this.lives = 5;
            this.registry.set('lives', 5);
        }

        this.world = this.levelData.world; // 1=Primavera, 2=Parque, 3=Nieve, 4=Desierto
        this.isWorld1 = this.world === 1;
        this.isDead = false;

        // Squirrel power state
        this.squirrelPower = false;
        this.flyEnergy = 0;
        this.maxFlyEnergy = 100;
        this.flutterLeft = 0;
        this.prevJump = false;
        this.playerStunned = false;

        // Camel mount state (World 4)
        this.ridingCamel = false;
        this.camelMountSprite = null;
        this.camelWalkTimer = 0;
        this.camelWalkFrame = 0;
        this.camelHintCooldown = 0;

        // Invulnerability window after respawn / shield break
        this.invulnerableTimer = 0;

        const levelW = this.levelData.goalX + 400;

        // ============ SAFE ZONES & GAPS ============
        const cpList = this.levelData.checkpoints || [];
        const isTileProtected = (tileIdx) => {
            if (tileIdx <= 5) return true; // Start zone
            const goalTile = Math.floor(this.levelData.goalX / 32);
            if (Math.abs(tileIdx - goalTile) <= 3) return true;
            for (let c = 0; c < cpList.length; c++) {
                const cpTile = Math.floor(cpList[c] / 32);
                if (Math.abs(tileIdx - cpTile) <= 2) return true;
            }
            return false;
        };

        this.gaps = [];
        if (this.levelIdx >= 2) {
            const numGaps = Math.min(this.levelIdx - 1, 4);
            for (let g = 0; g < numGaps; g++) {
                // Deterministic spread per level so checkpoint respawn stays consistent
                const minTile = 10 + g * 18;
                const maxTile = Math.min(Math.floor(this.levelData.goalX / 32) - 6, minTile + 8);
                if (minTile >= maxTile) continue;
                let cand = Math.floor((minTile + maxTile) / 2) + ((this.levelIdx + g) % 3);
                let tries = 0;
                while ((isTileProtected(cand) || isTileProtected(cand + 1)) && tries < 10) {
                    cand += 1;
                    tries++;
                }
                if (!isTileProtected(cand) && !isTileProtected(cand + 1)) {
                    this.gaps.push(cand);
                }
            }
        }

        // ============ BACKGROUND ============
        this.createBackground(levelW);

        // ============ PLATFORMS ============
        this.platforms = this.physics.add.staticGroup();
        this.createGround(levelW);
        this.createPlatforms();

        // ============ GROUND DECORATIONS ============
        this.createWorldDecor(levelW);

        // ============ QUESTION BLOCKS ============
        this.qblocksGroup = this.physics.add.staticGroup();
        this.createQBlocks();

        // ============ CHECKPOINTS ============
        this.checkpointsGroup = this.physics.add.staticGroup();
        this.createCheckpoints();

        // ============ PLAYER SPAWN (CHECKPOINT AWARE) ============
        const cpData = this.registry.get('checkpointData');
        const currentLevelNum = this.levelIdx + 1;
        let spawnX = 60;
        let spawnY = 400;
        if (cpData && cpData.level === currentLevelNum) {
            spawnX = cpData.x;
            spawnY = cpData.y;
            this.invulnerableTimer = 1500;
        }

        this.player = this.physics.add.sprite(spawnX, spawnY, 'player');
        this.player.setScale(2.5);
        this.player.setBounce(0.05);
        this.player.setCollideWorldBounds(true);
        this.player.body.setSize(10, 22);
        this.player.body.setOffset(3, 2);
        this.player.setDepth(5);

        // ============ PET FOLLOWER ============
        this.createPetFollower();

        // ============ HEARTS ============
        this.heartsGroup = this.physics.add.group();
        this.createHearts();

        // ============ ENEMIES & CAMELS ============
        this.enemiesGroup = this.physics.add.group();
        this.camelsGroup = this.physics.add.group();
        this.createEnemies();

        // ============ PROJECTILES & HAZARDS ============
        this.balloonsGroup = this.physics.add.group();
        this.cupcakesGroup = this.physics.add.group();
        this.snowballsGroup = this.physics.add.group();
        this.venomDropsGroup = this.physics.add.group();
        this.venomPuddlesGroup = this.physics.add.staticGroup();
        this.stingerBoltsGroup = this.physics.add.group();

        // ============ GOAL ============
        this.goal = this.physics.add.sprite(this.levelData.goalX, 440, 'goal');
        this.goal.setScale(3);
        this.goal.body.setAllowGravity(false);
        this.goal.body.setImmovable(true);

        // ============ COLLISIONS ============
        this.physics.add.collider(this.player, this.platforms);
        this.physics.add.collider(this.heartsGroup, this.platforms);
        this.physics.add.collider(this.enemiesGroup, this.platforms);
        this.physics.add.collider(this.camelsGroup, this.platforms);
        this.physics.add.collider(this.player, this.qblocksGroup, this.hitQBlock, null, this);
        this.physics.add.collider(this.cupcakesGroup, this.platforms, this.hitCupcakePlatform, null, this);
        this.physics.add.collider(this.snowballsGroup, this.platforms, this.hitSnowballPlatform, null, this);
        this.physics.add.collider(this.venomDropsGroup, this.platforms, this.hitVenomPlatform, null, this);
        this.physics.add.collider(this.stingerBoltsGroup, this.platforms, (b) => b.destroy(), null, this);

        this.physics.add.overlap(this.player, this.checkpointsGroup, this.activateCheckpoint, null, this);
        this.physics.add.overlap(this.player, this.heartsGroup, this.collectHeart, null, this);
        this.physics.add.overlap(this.player, this.enemiesGroup, this.hitEnemy, null, this);
        this.physics.add.overlap(this.player, this.camelsGroup, this.interactCamel, null, this);
        this.physics.add.overlap(this.player, this.balloonsGroup, this.hitBalloon, null, this);
        this.physics.add.overlap(this.player, this.cupcakesGroup, this.hitCupcake, null, this);
        this.physics.add.overlap(this.player, this.snowballsGroup, this.hitProjectile, null, this);
        this.physics.add.overlap(this.player, this.venomDropsGroup, this.hitProjectile, null, this);
        this.physics.add.overlap(this.player, this.venomPuddlesGroup, this.hitVenomPuddle, null, this);
        this.physics.add.overlap(this.player, this.stingerBoltsGroup, this.hitProjectile, null, this);
        this.physics.add.overlap(this.player, this.goal, this.winLevel, null, this);

        // ============ CAMERA ============
        this.cameras.main.setBounds(0, 0, levelW, 600);
        this.physics.world.setBounds(0, 0, levelW, 600);
        this.cameras.main.startFollow(this.player, true, 0.08, 0.08);
        if (cpData && cpData.level === currentLevelNum) {
            this.cameras.main.centerOn(spawnX, spawnY);
        }

        // ============ UI ============
        this.createUI();

        // ============ CONTROLS ============
        this.cursors = this.input.keyboard.createCursorKeys();
        this.wasd = this.input.keyboard.addKeys({
            up: Phaser.Input.Keyboard.KeyCodes.W,
            left: Phaser.Input.Keyboard.KeyCodes.A,
            down: Phaser.Input.Keyboard.KeyCodes.S,
            right: Phaser.Input.Keyboard.KeyCodes.D,
            space: Phaser.Input.Keyboard.KeyCodes.SPACE,
            pets: Phaser.Input.Keyboard.KeyCodes.M
        });

        this.input.keyboard.on('keydown-M', () => this.openPetAlbum());

        // Refresh pet when returning from PetScene
        this.events.on('resume', () => {
            this.refreshPetAfterAlbum();
        });

        this.heartTimer = 0;
        this.checkpointAnimTimer = 0;
    }

    // ==================== BACKGROUND ====================
    createBackground(levelW) {
        const skyGradient = this.add.graphics();
        skyGradient.setScrollFactor(0);
        skyGradient.setDepth(-10);

        if (this.world === 1) {
            skyGradient.fillGradientStyle(0x87CEEB, 0x87CEEB, 0xB0E0FF, 0xB0E0FF, 1);
            skyGradient.fillRect(0, 0, 800, 600);
            this.createParallaxImages('bg_spring');
            this.createClouds();
            this.createSpringDecor(levelW);
        } else if (this.world === 2) {
            skyGradient.fillGradientStyle(0x1a0533, 0x1a0533, 0xFF6B35, 0xFF8C42, 1);
            skyGradient.fillRect(0, 0, 800, 600);
            this.createParallaxImages('bg_park');
            this.createClouds();
            this.createParkDecor(levelW);
        } else if (this.world === 3) {
            // World 3: NIEVE (Arctic sky + Aurora Borealis + Snowy Mountains + Snowfall)
            skyGradient.fillGradientStyle(0x0B1D3A, 0x0B1D3A, 0x56A3E6, 0xCFEFFF, 1);
            skyGradient.fillRect(0, 0, 800, 600);
            this.createSnowWorldBackdrop(levelW);
        } else {
            // World 4: DESIERTO (Golden sunset + Sun + Pyramids + Dunes + Sandstorm & Tumbleweeds)
            skyGradient.fillGradientStyle(0xE65100, 0xE65100, 0xFFB74D, 0xFFE082, 1);
            skyGradient.fillRect(0, 0, 800, 600);
            this.createDesertWorldBackdrop(levelW);
        }
    }

    createParallaxImages(bgKey) {
        this.bgFar = this.add.tileSprite(0, 0, 800, 600, bgKey)
            .setOrigin(0, 0).setScrollFactor(0).setAlpha(0.6).setDepth(-9);
        this.bgMain = this.add.tileSprite(0, 0, 800, 600, bgKey)
            .setOrigin(0, 0).setScrollFactor(0).setDepth(-8);
    }

    createClouds(tintColor) {
        this.clouds = [];
        for (let i = 0; i < 10; i++) {
            const cx = Phaser.Math.Between(-100, 900);
            const cy = Phaser.Math.Between(35, 180);
            const cloud = this.add.image(cx, cy, 'cloud');
            cloud.setScale(Phaser.Math.FloatBetween(2, 4.8));
            cloud.setAlpha(Phaser.Math.FloatBetween(0.3, 0.7));
            if (tintColor) cloud.setTint(tintColor);
            cloud.setScrollFactor(0);
            cloud.cloudSpeed = Phaser.Math.FloatBetween(0.08, 0.25);
            cloud.setDepth(-5);
            this.clouds.push(cloud);
        }
    }

    createSpringDecor(levelW) {
        const treesG = this.add.graphics().setScrollFactor(0.4).setDepth(-6);
        for (let i = 0; i < Math.floor(levelW / 140); i++) {
            const tx = i * 140 + Phaser.Math.Between(20, 80);
            const ty = Phaser.Math.Between(400, 440);
            treesG.fillStyle(0x1B5E20, 0.25);
            treesG.fillRect(tx, ty - 25, 5, 25);
            treesG.fillStyle(0x2E7D32, 0.2);
            treesG.fillCircle(tx + 2, ty - 35, Phaser.Math.Between(12, 20));
        }

        this.petals = [];
        const colors = [0xFF69B4, 0xFFB6C1, 0xFF1493, 0xFFDAB9, 0xFFC0CB];
        for (let i = 0; i < 25; i++) {
            const petal = this.add.circle(
                Phaser.Math.Between(0, 800),
                Phaser.Math.Between(-50, 600),
                Phaser.Math.Between(1, 3),
                colors[i % 5]
            ).setScrollFactor(0).setAlpha(Phaser.Math.FloatBetween(0.3, 0.7)).setDepth(3);
            petal.petalSpeed = Phaser.Math.FloatBetween(0.2, 0.6);
            petal.petalDrift = Phaser.Math.FloatBetween(-0.3, 0.3);
            this.petals.push(petal);
        }
    }

    createParkDecor(levelW) {
        const silG = this.add.graphics().setScrollFactor(0.3).setDepth(-6);
        for (let i = 0; i < Math.floor(levelW / 150); i++) {
            const tx = i * 150 + Phaser.Math.Between(20, 80);
            const ty = Phaser.Math.Between(390, 430);
            silG.fillStyle(0x1a0e08, 0.3);
            silG.fillRect(tx, ty - 20, 6, 20);
            silG.fillCircle(tx + 3, ty - 30, Phaser.Math.Between(10, 18));
        }

        this.fireflies = [];
        for (let i = 0; i < 20; i++) {
            const ff = this.add.circle(
                Phaser.Math.Between(0, 800),
                Phaser.Math.Between(100, 500),
                Phaser.Math.Between(1, 2),
                0xFFFF88
            ).setScrollFactor(0).setAlpha(0).setDepth(3);
            ff.ffPhase = Phaser.Math.FloatBetween(0, Math.PI * 2);
            ff.ffSpeed = Phaser.Math.FloatBetween(0.01, 0.03);
            ff.ffDriftX = Phaser.Math.FloatBetween(-0.2, 0.2);
            ff.ffDriftY = Phaser.Math.FloatBetween(-0.15, 0.15);
            this.fireflies.push(ff);
        }

        const numTiles = Math.ceil(levelW / 32) + 2;
        for (let i = 0; i < Math.floor(levelW / 400); i++) {
            const targetTileIdx = Math.floor((200 + i * 400) / 32);
            let actualTileIdx = targetTileIdx;
            let offset = 0;
            while (offset < 10) {
                const checkLeft = targetTileIdx - offset;
                const checkRight = targetTileIdx + offset;
                if (checkLeft > 2 && !this.gaps.includes(checkLeft) && !this.gaps.includes(checkLeft - 1) && !this.gaps.includes(checkLeft + 1)) {
                    actualTileIdx = checkLeft;
                    break;
                }
                if (checkRight < numTiles - 2 && !this.gaps.includes(checkRight) && !this.gaps.includes(checkRight - 1) && !this.gaps.includes(checkRight + 1)) {
                    actualTileIdx = checkRight;
                    break;
                }
                offset++;
            }
            const lx = actualTileIdx * 32 + 16;
            this.add.rectangle(lx, 490, 4, 80, 0x555555).setScrollFactor(1).setDepth(-7);
            this.add.circle(lx, 450, 6, 0xFFD700, 0.5).setScrollFactor(1).setDepth(-7);
            this.add.circle(lx, 452, 20, 0xFFD700, 0.1).setScrollFactor(1).setDepth(-7);
        }
    }

    createSnowWorldBackdrop(levelW) {
        // Twinkling arctic stars
        this.snowStars = [];
        for (let i = 0; i < 35; i++) {
            const star = this.add.circle(
                Phaser.Math.Between(10, 790),
                Phaser.Math.Between(55, 220),
                Phaser.Math.FloatBetween(1, 2),
                0xFFFFFF, 0.6
            ).setScrollFactor(0).setDepth(-9);
            star.phase = Phaser.Math.FloatBetween(0, Math.PI * 2);
            this.snowStars.push(star);
        }

        // Animated Aurora Borealis ribbons
        this.auroraG = this.add.graphics().setScrollFactor(0).setDepth(-8);

        // Far snowy mountains (slow parallax)
        const farMt = this.add.graphics().setScrollFactor(0.15).setDepth(-7);
        for (let x = -50; x < levelW * 0.35 + 400; x += 180) {
            const h = Phaser.Math.Between(160, 250);
            farMt.fillStyle(0x5C8BB8, 0.7);
            farMt.fillTriangle(x, 550, x + 110, 550 - h, x + 220, 550);
            // Snow cap
            farMt.fillStyle(0xE1F5FE, 0.85);
            farMt.fillTriangle(x + 70, 550 - h * 0.64, x + 110, 550 - h, x + 150, 550 - h * 0.64);
        }

        // Closer icy hills (medium parallax)
        const midMt = this.add.graphics().setScrollFactor(0.35).setDepth(-6);
        for (let x = 0; x < levelW * 0.55 + 400; x += 140) {
            const h = Phaser.Math.Between(100, 170);
            midMt.fillStyle(0x7FB3D5, 0.8);
            midMt.fillTriangle(x, 550, x + 85, 550 - h, x + 170, 550);
            midMt.fillStyle(0xFFFFFF, 0.9);
            midMt.fillTriangle(x + 52, 550 - h * 0.62, x + 85, 550 - h, x + 118, 550 - h * 0.62);
        }

        this.createClouds(0xE1F5FE);

        // Animated falling snowflakes (foreground & mid)
        this.snowflakes = [];
        for (let i = 0; i < 45; i++) {
            const flake = this.add.image(
                Phaser.Math.Between(0, 800),
                Phaser.Math.Between(-20, 600),
                'snowflake'
            ).setScrollFactor(0).setDepth(i % 3 === 0 ? 4 : -4);
            flake.setScale(Phaser.Math.FloatBetween(0.7, 1.8));
            flake.setAlpha(Phaser.Math.FloatBetween(0.4, 0.9));
            flake.fallSpeed = Phaser.Math.FloatBetween(0.5, 1.5);
            flake.swayPhase = Phaser.Math.FloatBetween(0, Math.PI * 2);
            this.snowflakes.push(flake);
        }
    }

    createDesertWorldBackdrop(levelW) {
        // Animated blazing desert sun + pulsing halo
        this.desertSunHalo = this.add.circle(670, 125, 62, 0xFFE082, 0.28).setScrollFactor(0).setDepth(-9);
        this.desertSun = this.add.circle(670, 125, 38, 0xFFF176, 0.95).setScrollFactor(0).setDepth(-9);

        // Distant pyramids (slow parallax)
        const pyrG = this.add.graphics().setScrollFactor(0.18).setDepth(-7);
        for (let x = 60; x < levelW * 0.4 + 400; x += 320) {
            const h = Phaser.Math.Between(130, 190);
            const w = h * 1.4;
            // Lit side
            pyrG.fillStyle(0xE6A14A, 0.85);
            pyrG.fillTriangle(x, 550, x + w * 0.5, 550 - h, x + w * 0.6, 550);
            // Shadow side
            pyrG.fillStyle(0xB86E22, 0.85);
            pyrG.fillTriangle(x + w * 0.5, 550 - h, x + w, 550, x + w * 0.6, 550);
        }

        // Rolling golden dunes (medium parallax)
        const duneG = this.add.graphics().setScrollFactor(0.35).setDepth(-6);
        for (let x = -80; x < levelW * 0.6 + 400; x += 220) {
            duneG.fillStyle(0xF5B041, 0.75);
            duneG.fillEllipse(x + 110, 540, 280, 110);
            duneG.fillStyle(0xF8C471, 0.5);
            duneG.fillEllipse(x + 80, 525, 160, 65);
        }

        this.createClouds(0xFFE0B2);

        // Blowing sand dust particles
        this.sandDust = [];
        for (let i = 0; i < 32; i++) {
            const dust = this.add.circle(
                Phaser.Math.Between(0, 800),
                Phaser.Math.Between(120, 550),
                Phaser.Math.FloatBetween(1, 2.5),
                0xFFE082
            ).setScrollFactor(0).setAlpha(Phaser.Math.FloatBetween(0.25, 0.55)).setDepth(3);
            dust.dustSpeed = Phaser.Math.FloatBetween(0.9, 2.2);
            dust.wavePhase = Phaser.Math.FloatBetween(0, Math.PI * 2);
            this.sandDust.push(dust);
        }

        // Animated rolling tumbleweeds across screen
        this.tumbleweeds = [];
        for (let i = 0; i < 3; i++) {
            const tw = this.add.image(Phaser.Math.Between(0, 800), 534, 'tumbleweed')
                .setScale(2.2).setScrollFactor(0).setAlpha(0.7).setDepth(-2);
            tw.speedX = Phaser.Math.FloatBetween(0.7, 1.4);
            tw.bouncePhase = Phaser.Math.FloatBetween(0, Math.PI * 2);
            this.tumbleweeds.push(tw);
        }
    }

    // ==================== GROUND DECORATIONS ====================
    createWorldDecor(levelW) {
        const isSafeDecor = (x) => {
            const tileIdx = Math.floor(x / 32);
            return ![tileIdx - 1, tileIdx, tileIdx + 1].some(t => this.gaps.includes(t));
        };

        if (this.world === 1) {
            const flowerTypes = ['flower_daisy', 'flower_tulip', 'flower_sunflower', 'flower_rose'];
            for (let i = 0; i < 60; i++) {
                const fx = Phaser.Math.Between(50, levelW - 50);
                if (!isSafeDecor(fx)) continue;
                const flower = this.add.image(fx, 548, flowerTypes[i % 4]);
                flower.setScale(Phaser.Math.FloatBetween(2, 3.5)).setOrigin(0.5, 1).setDepth(1);
            }
        } else if (this.world === 2) {
            const flowerTypes = ['flower_rose', 'flower_daisy'];
            for (let i = 0; i < 25; i++) {
                const fx = Phaser.Math.Between(50, levelW - 50);
                if (!isSafeDecor(fx)) continue;
                const flower = this.add.image(fx, 548, flowerTypes[i % 2]);
                flower.setScale(Phaser.Math.FloatBetween(1.5, 2.5)).setOrigin(0.5, 1).setDepth(1).setAlpha(0.7);
            }
        } else if (this.world === 3) {
            // Snow trees & snowmen
            for (let i = 0; i < 24; i++) {
                const tx = Phaser.Math.Between(90, levelW - 90);
                if (!isSafeDecor(tx)) continue;
                const key = (i % 4 === 0) ? 'snowman' : 'snow_tree';
                const prop = this.add.image(tx, 548, key);
                prop.setScale(key === 'snowman' ? 2.5 : Phaser.Math.FloatBetween(2.2, 3.2));
                prop.setOrigin(0.5, 1).setDepth(-1);
            }
        } else {
            // Desert cacti & palm trees
            for (let i = 0; i < 26; i++) {
                const dx = Phaser.Math.Between(90, levelW - 90);
                if (!isSafeDecor(dx)) continue;
                const key = (i % 4 === 0) ? 'palm_tree' : 'cactus';
                const prop = this.add.image(dx, 548, key);
                prop.setScale(key === 'palm_tree' ? 2.8 : Phaser.Math.FloatBetween(2.0, 2.8));
                prop.setOrigin(0.5, 1).setDepth(-1);
            }
        }
    }

    // ==================== UPDATE PARALLAX & WORLD ANIMATIONS ====================
    updateParallax(time, delta) {
        const camX = this.cameras.main.scrollX;

        if (this.bgFar) this.bgFar.tilePositionX = camX * 0.1;
        if (this.bgMain) this.bgMain.tilePositionX = camX * 0.3;

        if (this.clouds) {
            this.clouds.forEach(cloud => {
                cloud.x += cloud.cloudSpeed;
                if (cloud.x > 900) cloud.x = -100;
            });
        }

        if (this.petals) {
            this.petals.forEach(petal => {
                petal.y += petal.petalSpeed;
                petal.x += petal.petalDrift + Math.sin(petal.y * 0.02) * 0.3;
                if (petal.y > 620) {
                    petal.y = -10;
                    petal.x = Phaser.Math.Between(0, 800);
                }
            });
        }

        if (this.fireflies) {
            this.fireflies.forEach(ff => {
                ff.ffPhase += ff.ffSpeed;
                ff.setAlpha(Math.abs(Math.sin(ff.ffPhase)) * 0.6);
                ff.x += ff.ffDriftX + Math.sin(ff.ffPhase * 0.7) * 0.2;
                ff.y += ff.ffDriftY + Math.cos(ff.ffPhase * 0.5) * 0.15;
                if (ff.x > 820) ff.x = -20;
                if (ff.x < -20) ff.x = 820;
                if (ff.y > 550) ff.y = 100;
                if (ff.y < 50) ff.y = 500;
            });
        }

        // World 3 Snow animations: Aurora Borealis + Stars + Snowfall
        if (this.world === 3) {
            if (this.snowStars) {
                this.snowStars.forEach(s => {
                    s.phase += delta * 0.003;
                    s.setAlpha(0.3 + Math.abs(Math.sin(s.phase)) * 0.7);
                });
            }
            if (this.auroraG) {
                this.auroraG.clear();
                const t = time * 0.0012;
                const colors = [0x00E5FF, 0x69F0AE, 0xB388FF];
                colors.forEach((col, band) => {
                    this.auroraG.lineStyle(12 - band * 2, col, 0.14);
                    this.auroraG.beginPath();
                    for (let x = 0; x <= 800; x += 40) {
                        const y = 90 + band * 26 + Math.sin(x * 0.012 + t + band) * 18;
                        if (x === 0) this.auroraG.moveTo(x, y);
                        else this.auroraG.lineTo(x, y);
                    }
                    this.auroraG.strokePath();
                });
            }
            if (this.snowflakes) {
                this.snowflakes.forEach(flake => {
                    flake.swayPhase += delta * 0.003;
                    flake.y += flake.fallSpeed * (delta / 16);
                    flake.x += Math.sin(flake.swayPhase) * 0.45;
                    if (flake.y > 610) {
                        flake.y = -10;
                        flake.x = Phaser.Math.Between(0, 800);
                    }
                });
            }
        }

        // World 4 Desert animations: Pulsing Sun + Windblown Dust + Rolling Tumbleweeds
        if (this.world === 4) {
            if (this.desertSunHalo) {
                const pulse = 1 + Math.sin(time * 0.003) * 0.12;
                this.desertSunHalo.setScale(pulse);
            }
            if (this.sandDust) {
                this.sandDust.forEach(dust => {
                    dust.wavePhase += delta * 0.004;
                    dust.x += dust.dustSpeed * (delta / 16);
                    dust.y += Math.sin(dust.wavePhase) * 0.3;
                    if (dust.x > 820) {
                        dust.x = -10;
                        dust.y = Phaser.Math.Between(150, 540);
                    }
                });
            }
            if (this.tumbleweeds) {
                this.tumbleweeds.forEach(tw => {
                    tw.bouncePhase += delta * 0.008;
                    tw.x -= tw.speedX * (delta / 16);
                    tw.angle -= 3.5 * (delta / 16);
                    tw.y = 532 - Math.abs(Math.sin(tw.bouncePhase)) * 16;
                    if (tw.x < -40) tw.x = 840;
                });
            }
        }
    }

    // ==================== GROUND ====================
    createGround(levelW) {
        const tileKeys = {
            1: 'ground_spring',
            2: 'ground_park',
            3: 'ground_snow',
            4: 'ground_desert'
        };
        const dirtColors = {
            1: 0x8D6E3F,
            2: 0x201a30,
            3: 0x37474F,
            4: 0x8D4E15
        };

        const tileKey = tileKeys[this.world] || 'ground_spring';
        const dirtColor = dirtColors[this.world] || 0x8D6E3F;
        const numTiles = Math.ceil(levelW / 32) + 2;

        const dirtFill = this.add.graphics().setScrollFactor(1).setDepth(-5);
        dirtFill.fillStyle(dirtColor, 1);

        for (let i = 0; i < numTiles; i++) {
            const isGap = this.gaps.includes(i) || this.gaps.includes(i - 1);
            if (isGap) {
                const pitG = this.add.graphics().setScrollFactor(1).setDepth(-6);
                pitG.fillStyle(0x000000, 1);
                pitG.fillRect(i * 32, 548, 32, 100);
                continue;
            }

            dirtFill.fillRect(i * 32, 548, 32, 100);
            const tile = this.platforms.create(i * 32, 564, tileKey);
            tile.setScale(2);
            tile.refreshBody();
            tile.body.setSize(32, 32);
            tile.setDepth(0);
        }
    }

    // ==================== PLATFORMS ====================
    createPlatforms() {
        const platKeys = {
            1: 'plat_spring',
            2: 'plat_park',
            3: 'plat_snow',
            4: 'plat_desert'
        };
        const tileKey = platKeys[this.world] || 'plat_spring';
        this.levelData.platforms.forEach(p => {
            for (let i = 0; i < p[2]; i++) {
                const plat = this.platforms.create(p[0] + i * 32, p[1], tileKey);
                plat.setScale(2);
                plat.refreshBody();
                plat.body.setSize(32, 16);
            }
        });
    }

    // ==================== CHECKPOINTS ====================
    createCheckpoints() {
        const cpList = this.levelData.checkpoints || [];
        const cpData = this.registry.get('checkpointData');
        const currentLevelNum = this.levelIdx + 1;

        cpList.forEach((cpX, idx) => {
            const alreadyActive = cpData && cpData.level === currentLevelNum && cpData.x >= cpX;
            const cp = this.checkpointsGroup.create(cpX, 518, alreadyActive ? 'checkpoint_on_0' : 'checkpoint_off');
            cp.setScale(2.5);
            cp.refreshBody();
            cp.body.setSize(28, 56);
            cp.setDepth(2);
            cp.activated = !!alreadyActive;
            cp.cpIndex = idx;
        });
    }

    activateCheckpoint(player, cp) {
        if (cp.activated) return;
        cp.activated = true;
        cp.setTexture('checkpoint_on_0');

        const currentLevelNum = this.levelIdx + 1;
        this.registry.set('checkpointData', {
            level: currentLevelNum,
            x: cp.x,
            y: cp.y - 20
        });

        // Visual celebration
        const cpText = this.add.text(cp.x, cp.y - 55, '🚩 ¡CHECKPOINT!', {
            fontSize: '16px', fill: '#FFD700', fontFamily: 'Arial', fontStyle: 'bold',
            stroke: '#000', strokeThickness: 3
        }).setOrigin(0.5).setDepth(60);

        this.tweens.add({
            targets: cpText,
            y: cpText.y - 45,
            alpha: 0,
            duration: 1200,
            ease: 'Power2',
            onComplete: () => cpText.destroy()
        });

        for (let i = 0; i < 10; i++) {
            const sp = this.add.rectangle(cp.x, cp.y - 10, 5, 5, i % 2 === 0 ? 0xFFD700 : 0xFF69B4).setDepth(55);
            this.tweens.add({
                targets: sp,
                x: cp.x + Phaser.Math.Between(-50, 50),
                y: cp.y - Phaser.Math.Between(20, 70),
                alpha: 0,
                duration: 600,
                onComplete: () => sp.destroy()
            });
        }

        if (this.petFollower && this.petData) {
            this.showPetEmote(this.petData.emote);
        }
    }

    // ==================== HEARTS ====================
    createHearts() {
        this.levelData.hearts.forEach(h => {
            const heart = this.heartsGroup.create(h[0], h[1], 'heart');
            heart.setScale(3);
            heart.body.setAllowGravity(false);
            heart.body.setImmovable(true);
            heart.baseY = h[1];
        });
    }

    // ==================== ENEMIES & CAMELS ====================
    createEnemies() {
        const cpList = this.levelData.checkpoints || [];
        const cpData = this.registry.get('checkpointData');
        const currentLevelNum = this.levelIdx + 1;
        const activeSpawnX = (cpData && cpData.level === currentLevelNum) ? cpData.x : 60;

        this.levelData.enemies.forEach(e => {
            if (e.type === 'camel') {
                const camel = this.camelsGroup.create(e.x, 470, 'camel');
                camel.setScale(2.4);
                camel.setBounce(0);
                camel.setCollideWorldBounds(true);
                camel.patrolStart = Math.max(80, e.x - e.patrol);
                camel.patrolEnd = e.x + e.patrol;
                camel.setVelocityX(55);
                camel.direction = 1;
                camel.walkTimer = 0;
                camel.walkFrame = 0;
                camel.setDepth(4);
                camel.body.setSize(22, 15);
                camel.body.setOffset(2, 2);
                return;
            }

            // Ensure enemy does not spawn right on top of player's checkpoint spawn
            let spawnX = e.x;
            if (Math.abs(spawnX - activeSpawnX) < 110) {
                spawnX += (spawnX >= activeSpawnX ? 120 : -120);
            }
            for (const cpX of cpList) {
                if (Math.abs(spawnX - cpX) < 90) {
                    spawnX = cpX + 110;
                }
            }

            const enemy = this.enemiesGroup.create(spawnX, 430, e.type);
            enemy.setScale(2.5);
            enemy.setBounce(0);
            enemy.setCollideWorldBounds(true);
            enemy.patrolStart = Math.max(100, spawnX - e.patrol);
            enemy.patrolEnd = spawnX + e.patrol;
            const baseSpeed = 60 + Math.min(this.levelIdx, 12) * 4;
            enemy.baseSpeed = baseSpeed;
            enemy.setVelocityX(baseSpeed);
            enemy.direction = 1;
            enemy.enemyType = e.type;
            enemy.walkTimer = 0;
            enemy.walkFrame = 0;
            enemy.setDepth(4);

            // Specific enemy state timers
            if (e.type === 'balloonboy') {
                enemy.balloonTimer = Phaser.Math.Between(1000, 3000);
            } else if (e.type === 'chica') {
                enemy.cupcakeTimer = Phaser.Math.Between(1500, 3000);
            } else if (e.type === 'bonnie') {
                enemy.guitarBlastTimer = 0;
                enemy.isGuitarBlasting = false;
            } else if (e.type === 'penguin') {
                enemy.snowballTimer = Phaser.Math.Between(1500, 2800);
                enemy.isThrowing = false;
            } else if (e.type === 'polarbear') {
                enemy.isCharging = false;
                enemy.roared = false;
                enemy.breathTimer = 0;
                enemy.body.setSize(20, 14);
                enemy.body.setOffset(2, 1);
            } else if (e.type === 'snake') {
                enemy.venomTimer = Phaser.Math.Between(1600, 2800);
                enemy.lungeCooldown = 1200;
                enemy.isSpitting = false;
                enemy.isLunging = false;
                enemy.body.setSize(16, 10);
                enemy.body.setOffset(2, 3);
            } else if (e.type === 'scorpion') {
                enemy.stingTimer = Phaser.Math.Between(1800, 3000);
                enemy.burrowCooldown = Phaser.Math.Between(2500, 4500);
                enemy.isStinging = false;
                enemy.isBurrowed = false;
                enemy.burrowTimer = 0;
                enemy.body.setSize(18, 10);
                enemy.body.setOffset(2, 2);
            }
        });
    }

    // ==================== PET FOLLOWER ====================
    createPetFollower() {
        const equippedId = this.registry.get('equippedPet');
        if (!equippedId || typeof PETS_DATA === 'undefined') {
            this.petFollower = null;
            this.petData = null;
            return;
        }
        const pet = PETS_DATA.find(p => p.id === equippedId);
        if (!pet) return;

        this.petData = pet;
        this.petBaseX = Math.max(20, this.player.x - 46);
        this.petBaseY = this.player.y + 8;

        this.petFollower = this.add.sprite(this.petBaseX, this.petBaseY, `${pet.id}_0`);
        this.petFollower.setDepth(5);
        this.petAnimState = {
            timer: 0,
            phase: 0,
            particleTimer: 0,
            baseScale: 2.3
        };
        this.petFollower.setScale(2.3);
    }

    refreshPetAfterAlbum() {
        const equippedId = this.registry.get('equippedPet');
        if (this.petData && this.petData.id === equippedId) return;
        if (this.petFollower) {
            this.petFollower.destroy();
            this.petFollower = null;
            this.petData = null;
        }
        this.createPetFollower();
        this.updatePetHudText();
    }

    showPetEmote(msg) {
        if (!this.petFollower || this.petEmoteActive) return;
        this.petEmoteActive = true;
        const t = this.add.text(this.petFollower.x, this.petFollower.y - 28, msg, {
            fontSize: '12px', fill: '#FFFFFF', fontFamily: 'Arial', fontStyle: 'bold',
            stroke: '#000000', strokeThickness: 3
        }).setOrigin(0.5).setDepth(60);
        this.tweens.add({
            targets: t,
            y: t.y - 24,
            alpha: 0,
            duration: 900,
            onComplete: () => {
                t.destroy();
                this.petEmoteActive = false;
            }
        });
    }

    // ==================== QUESTION BLOCKS ====================
    createQBlocks() {
        if (!this.levelData.qblocks) return;
        this.levelData.qblocks.forEach(q => {
            const block = this.qblocksGroup.create(q[0], q[1], 'qblock');
            block.setScale(2.5);
            block.refreshBody();
            block.body.setSize(16, 16);
            block.isHit = false;
            this.tweens.add({
                targets: block,
                y: q[1] - 3,
                duration: 900,
                yoyo: true,
                repeat: -1,
                ease: 'Sine.easeInOut'
            });
        });
    }

    hitQBlock(player, block) {
        if (block.isHit) return;
        if (player.body.blocked.up) {
            block.isHit = true;
            this.tweens.killTweensOf(block);
            this.tweens.add({
                targets: block,
                y: block.y - 10,
                duration: 80,
                yoyo: true,
                ease: 'Power2',
                onComplete: () => {
                    block.setTexture('qblock_hit');
                    block.refreshBody();
                }
            });

            for (let i = 0; i < 6; i++) {
                const spark = this.add.rectangle(
                    block.x + Phaser.Math.Between(-16, 16),
                    block.y - 10, 4, 4, 0xFFD700
                );
                this.tweens.add({
                    targets: spark,
                    x: spark.x + Phaser.Math.Between(-40, 40),
                    y: spark.y + Phaser.Math.Between(-50, -10),
                    alpha: 0,
                    duration: 500,
                    ease: 'Power2',
                    onComplete: () => spark.destroy()
                });
            }
            this.activateSquirrelPower();
        }
    }

    activateSquirrelPower() {
        this.squirrelPower = true;
        this.flyEnergy = this.maxFlyEnergy;
        this.flutterLeft = 4;
        this.squirrelHUD.setVisible(true);
        this.updateFlyBar();

        const pwrText = this.add.text(this.player.x, this.player.y - 60, '🐿️ ¡PODER ARDILLA!', {
            fontSize: '18px', fill: '#FF8C00', fontFamily: 'Arial', fontStyle: 'bold',
            stroke: '#000', strokeThickness: 3
        }).setOrigin(0.5).setScrollFactor(1).setDepth(50);

        this.tweens.add({
            targets: pwrText,
            y: pwrText.y - 60,
            alpha: 0,
            duration: 1500,
            ease: 'Power2',
            onComplete: () => pwrText.destroy()
        });
    }

    updateFlyBar() {
        if (!this.squirrelHUD) return;
        const pct = this.flyEnergy / this.maxFlyEnergy;
        this.flyBarFill.scaleX = Math.max(0, pct);
        const col = pct > 0.5 ? 0x44FF44 : pct > 0.25 ? 0xFFCC00 : 0xFF4444;
        this.flyBarFill.setFillStyle(col);
    }

    // ==================== UI ====================
    createUI() {
        const wInfo = WORLD_INFO[this.world] || WORLD_INFO[1];
        const levelNum = this.levelIdx + 1;

        const uiBg = this.add.rectangle(400, 27, 800, 54, 0x000000, 0.45).setScrollFactor(0).setDepth(90);

        this.scoreText = this.add.text(12, 10, '❤️ ' + this.score, {
            fontSize: '20px', fill: '#FFFFFF', fontFamily: 'Arial', fontStyle: 'bold'
        }).setScrollFactor(0).setDepth(91);

        // Pet Album button
        const unlockedCount = (this.registry.get('unlockedPets') || []).length;
        this.petBtn = this.add.text(98, 12, `🐾 ${unlockedCount}/20`, {
            fontSize: '13px', fill: '#FFFFFF', fontFamily: 'Arial', fontStyle: 'bold',
            backgroundColor: '#ad1457', padding: { x: 7, y: 4 }
        }).setScrollFactor(0).setDepth(91).setInteractive({ useHandCursor: true });
        this.petBtn.on('pointerdown', () => this.openPetAlbum());

        // World/Level Selector button
        this.worldBtn = this.add.text(182, 12, '🗺️ Mundos', {
            fontSize: '13px', fill: '#FFFFFF', fontFamily: 'Arial', fontStyle: 'bold',
            backgroundColor: '#1565c0', padding: { x: 7, y: 4 }
        }).setScrollFactor(0).setDepth(91).setInteractive({ useHandCursor: true });
        this.worldBtn.on('pointerdown', () => this.openWorldSelect());

        // Center Title & Subtitle
        this.add.text(445, 7, `${wInfo.icon} ${wInfo.name} - Nivel ${levelNum}`, {
            fontSize: '16px', fill: '#FFD700', fontFamily: 'Arial', fontStyle: 'bold'
        }).setOrigin(0.5, 0).setScrollFactor(0).setDepth(91);

        this.add.text(445, 31, `"${this.levelData.name}"`, {
            fontSize: '11px', fill: '#E0E0E0', fontFamily: 'Arial', fontStyle: 'italic'
        }).setOrigin(0.5, 0).setScrollFactor(0).setAlpha(0.85).setDepth(91);

        // 5 Lives display (top right)
        this.lifeIcons = [];
        for (let i = 0; i < this.lives; i++) {
            const lifeIcon = this.add.image(778 - i * 22, 22, 'heart');
            lifeIcon.setScale(2.2);
            lifeIcon.setScrollFactor(0).setDepth(91);
            this.lifeIcons.push(lifeIcon);
        }

        // Squirrel HUD
        this.squirrelHUD = this.add.container(16, 62).setScrollFactor(0).setVisible(false).setDepth(91);
        const sqIcon = this.add.image(7, 7, 'squirrel_icon').setScale(2);
        const sqLabel = this.add.text(22, 0, '🐿️ ARDILLA', {
            fontSize: '11px', fill: '#FF8C00', fontFamily: 'Arial', fontStyle: 'bold'
        });
        const barBg = this.add.rectangle(22, 16, 80, 8, 0x333333).setOrigin(0, 0.5);
        this.flyBarFill = this.add.rectangle(22, 16, 80, 8, 0x44FF44).setOrigin(0, 0.5);
        this.flutterText = this.add.text(106, 10, '✈x4', {
            fontSize: '11px', fill: '#FFFFFF', fontFamily: 'Arial', fontStyle: 'bold'
        });
        this.squirrelHUD.add([sqIcon, sqLabel, barBg, this.flyBarFill, this.flutterText]);

        // Camel Mount HUD
        this.camelHUD = this.add.text(16, 86, '🐪 MONTURA ACTIVA (↓ bajar)', {
            fontSize: '11px', fill: '#FFE082', fontFamily: 'Arial', fontStyle: 'bold',
            backgroundColor: '#5D4037', padding: { x: 6, y: 3 }
        }).setScrollFactor(0).setVisible(false).setDepth(91);
    }

    updatePetHudText() {
        if (!this.petBtn) return;
        const unlockedCount = (this.registry.get('unlockedPets') || []).length;
        this.petBtn.setText(`🐾 ${unlockedCount}/20`);
    }

    openPetAlbum() {
        if (this.isDead) return;
        this.scene.pause('GameScene');
        this.scene.launch('PetScene');
    }

    openWorldSelect() {
        if (this.isDead) return;
        this.scene.pause('GameScene');
        this.scene.launch('WorldSelectScene');
    }

    // ==================== UPDATE LOOP ====================
    update(time, delta) {
        if (this.isDead) return;

        this.updateParallax(time, delta);

        // Animate active checkpoints
        this.checkpointAnimTimer += delta;
        if (this.checkpointAnimTimer > 280) {
            this.checkpointAnimTimer = 0;
            const frame = Math.floor(time / 280) % 2;
            this.checkpointsGroup.children.iterate(cp => {
                if (cp && cp.activated) {
                    cp.setTexture(`checkpoint_on_${frame}`);
                }
            });
        }

        // Invulnerability flicker
        if (this.invulnerableTimer > 0) {
            this.invulnerableTimer -= delta;
            this.player.setAlpha(Math.floor(time / 80) % 2 === 0 ? 0.45 : 1);
            if (this.invulnerableTimer <= 0) this.player.setAlpha(1);
        }
        if (this.camelHintCooldown > 0) this.camelHintCooldown -= delta;

        const onGround = this.player.body.touching.down || this.player.body.blocked.down;

        const left = this.cursors.left.isDown || this.wasd.left.isDown || (window.mobileControls && window.mobileControls.left);
        const right = this.cursors.right.isDown || this.wasd.right.isDown || (window.mobileControls && window.mobileControls.right);
        const jump = this.cursors.up.isDown || this.wasd.up.isDown || this.wasd.space.isDown || (window.mobileControls && window.mobileControls.up);
        const downJust = Phaser.Input.Keyboard.JustDown(this.cursors.down) || Phaser.Input.Keyboard.JustDown(this.wasd.down);
        const jumpJustPressed = jump && !this.prevJump;
        this.prevJump = jump;

        // Dismount camel with Down key
        if (this.ridingCamel && downJust) {
            this.dismountCamel(true);
        }

        const moveSpeed = this.ridingCamel ? 290 : 220;
        const jumpPower = this.ridingCamel ? -555 : -500;

        if (!this.playerStunned) {
            if (left) {
                this.player.setVelocityX(-moveSpeed);
                this.player.setFlipX(true);
                if (onGround) {
                    this.player.setTexture(this.ridingCamel ? 'player' : (this.squirrelPower ? 'player_squirrel' : 'player_walk'));
                }
            } else if (right) {
                this.player.setVelocityX(moveSpeed);
                this.player.setFlipX(false);
                if (onGround) {
                    this.player.setTexture(this.ridingCamel ? 'player' : (this.squirrelPower ? 'player_squirrel' : 'player_walk'));
                }
            } else {
                this.player.setVelocityX(0);
                if (onGround) {
                    this.player.setTexture(this.squirrelPower && !this.ridingCamel ? 'player_squirrel' : 'player');
                }
            }

            if (jumpJustPressed && onGround) {
                this.player.setVelocityY(jumpPower);
                this.player.setTexture(this.squirrelPower && !this.ridingCamel ? 'player_squirrel_fly' : 'player_jump');
            }
        }

        // Squirrel Power glide & flutter
        if (this.squirrelPower && !this.ridingCamel) {
            if (onGround) {
                this.flyEnergy = Math.min(this.maxFlyEnergy, this.flyEnergy + 18 * (delta / 1000));
                if (this.flutterLeft < 4) this.flutterLeft = 4;
            }
            if (jumpJustPressed && !onGround && this.flutterLeft > 0 && this.flyEnergy > 0) {
                this.flutterLeft--;
                this.flyEnergy = Math.max(0, this.flyEnergy - 22);
                this.player.setVelocityY(-380);
                this.player.setTexture('player_squirrel_fly');

                for (let i = 0; i < 4; i++) {
                    const sp = this.add.rectangle(
                        this.player.x + Phaser.Math.Between(-10, 10),
                        this.player.y + Phaser.Math.Between(0, 10),
                        5, 5, 0xFF8C00
                    );
                    this.tweens.add({
                        targets: sp,
                        x: sp.x + Phaser.Math.Between(-20, 20),
                        y: sp.y + 30,
                        alpha: 0, duration: 300,
                        onComplete: () => sp.destroy()
                    });
                }
                this.flutterText.setText('✈x' + this.flutterLeft);
            }
            if (jump && !onGround && this.flyEnergy > 0) {
                if (this.player.body.velocity.y > 80) {
                    this.player.body.setVelocityY(this.player.body.velocity.y - 12);
                }
                this.flyEnergy = Math.max(0, this.flyEnergy - 6 * (delta / 1000));
            }
            if (this.flyEnergy <= 0 && !onGround) {
                this.squirrelPower = false;
                this.player.clearTint();
                this.player.setTexture('player_jump');
                this.squirrelHUD.setVisible(false);
            }
            this.updateFlyBar();
            if (onGround) this.flutterText.setText('✈x' + this.flutterLeft);
        }

        if (!onGround) {
            this.player.setTexture(this.squirrelPower && !this.ridingCamel ? 'player_squirrel_fly' : 'player_jump');
        }
        this.player.clearTint();

        // Update mounted camel sprite underneath player
        this.updateCamelMount(onGround, left || right, delta);

        // Update Pet Follower with its unique per-pet animation!
        this.updatePetFollower(delta);

        // Hearts floating
        this.heartTimer += delta;
        this.heartsGroup.children.iterate(heart => {
            if (heart && heart.active) {
                heart.y = heart.baseY + Math.sin(this.heartTimer * 0.003 + heart.x) * 5;
            }
        });

        // Wild Camels patrol
        this.updateWildCamels(delta);

        // Enemies AI
        this.updateEnemies(delta);

        // Balloons update
        this.balloonsGroup.children.iterate(balloon => {
            if (balloon && balloon.active) {
                balloon.sineTimer = (balloon.sineTimer || 0) + delta * 0.003;
                balloon.body.setVelocityY(balloon.baseVy + Math.sin(balloon.sineTimer) * 25);
                if (Math.abs(balloon.x - this.player.x) > 800) balloon.destroy();
            }
        });

        // Snowballs snow trail
        this.snowballsGroup.children.iterate(sb => {
            if (sb && sb.active) {
                sb.angle += 8;
                if (Math.random() < 0.3) {
                    const puff = this.add.circle(sb.x, sb.y, 2, 0xFFFFFF, 0.7).setDepth(3);
                    this.tweens.add({ targets: puff, alpha: 0, duration: 200, onComplete: () => puff.destroy() });
                }
                if (sb.y > 600 || Math.abs(sb.x - this.player.x) > 850) sb.destroy();
            }
        });

        // Stinger bolts trail
        this.stingerBoltsGroup.children.iterate(bolt => {
            if (bolt && bolt.active) {
                if (Math.abs(bolt.x - this.player.x) > 850) bolt.destroy();
            }
        });

        // Fall into pit = death
        if (this.player.y > 580) {
            this.playerDie();
        }
    }

    updateCamelMount(onGround, isMoving, delta) {
        if (!this.ridingCamel || !this.camelMountSprite) return;
        this.camelMountSprite.x = this.player.x;
        this.camelMountSprite.y = this.player.y + 18;
        this.camelMountSprite.setFlipX(this.player.flipX);

        if (!onGround) {
            this.camelMountSprite.setTexture('camel_jump');
        } else if (isMoving) {
            this.camelWalkTimer += delta;
            if (this.camelWalkTimer > 150) {
                this.camelWalkTimer = 0;
                this.camelWalkFrame = 1 - this.camelWalkFrame;
                this.camelMountSprite.setTexture(this.camelWalkFrame === 0 ? 'camel' : 'camel_walk');
                if (Math.random() < 0.5) {
                    const sand = this.add.rectangle(this.camelMountSprite.x - (this.player.flipX ? -16 : 16), this.camelMountSprite.y + 16, 4, 4, 0xFFD54F).setDepth(3);
                    this.tweens.add({ targets: sand, y: sand.y - 10, alpha: 0, duration: 250, onComplete: () => sand.destroy() });
                }
            }
        } else {
            this.camelMountSprite.setTexture('camel');
        }
    }

    updatePetFollower(delta) {
        if (!this.petFollower || !this.petData) return;
        const offsetDir = this.player.flipX ? 44 : -44;
        const targetX = Phaser.Math.Clamp(this.player.x + offsetDir, 20, this.physics.world.bounds.width - 20);
        const targetY = this.player.y + 12;

        this.petBaseX += (targetX - this.petBaseX) * 0.09;
        this.petBaseY += (targetY - this.petBaseY) * 0.12;
        this.petFollower.setFlipX(this.player.flipX);

        PetAnimator.stepBehavior(
            this, this.petFollower, this.petData, this.petAnimState,
            delta, this.petBaseX, this.petBaseY, false
        );
    }

    updateWildCamels(delta) {
        this.camelsGroup.children.iterate(camel => {
            if (!camel || !camel.active) return;

            if (camel.y > 490) {
                const nextX = camel.x + camel.direction * 24;
                const tileIdx = Math.floor(nextX / 32);
                if (this.gaps.includes(tileIdx) || this.gaps.includes(tileIdx - 1)) {
                    camel.direction *= -1;
                    camel.setVelocityX(camel.direction * 55);
                    camel.setFlipX(camel.direction === -1);
                }
            }
            if (camel.x >= camel.patrolEnd) {
                camel.direction = -1;
                camel.setVelocityX(-55);
                camel.setFlipX(true);
            } else if (camel.x <= camel.patrolStart) {
                camel.direction = 1;
                camel.setVelocityX(55);
                camel.setFlipX(false);
            }

            camel.walkTimer += delta;
            if (camel.walkTimer > 280) {
                camel.walkTimer = 0;
                camel.walkFrame = 1 - camel.walkFrame;
                camel.setTexture(camel.walkFrame === 0 ? 'camel' : 'camel_walk');
            }
        });
    }

    // ==================== ENEMY AI ====================
    updateEnemies(delta) {
        this.enemiesGroup.children.iterate(enemy => {
            if (!enemy || !enemy.active) return;

            // --- BONNIE ---
            if (enemy.enemyType === 'bonnie') {
                if (enemy.guitarBlastTimer > 0) enemy.guitarBlastTimer -= delta;
                if (enemy.isGuitarBlasting) return;

                if (enemy.guitarBlastTimer <= 0 && !this.isDead) {
                    const distH = Math.abs(this.player.x - enemy.x);
                    const distV = Math.abs(this.player.y - enemy.y);
                    if (distH < 110 && distV < 60) {
                        enemy.isGuitarBlasting = true;
                        enemy.setVelocityX(0);
                        enemy.setTexture('bonnie_guitar');
                        enemy.guitarBlastTimer = 2500;
                        enemy.setFlipX(this.player.x < enemy.x);

                        const wave = this.add.image(enemy.x + (enemy.flipX ? -20 : 20), enemy.y, 'soundwave')
                            .setScale(2.5).setFlipX(enemy.flipX);
                        this.tweens.add({
                            targets: wave, x: wave.x + (enemy.flipX ? -120 : 120),
                            scaleX: 5, scaleY: 5, alpha: 0, duration: 450,
                            onComplete: () => wave.destroy()
                        });

                        const pushDir = this.player.x < enemy.x ? -1 : 1;
                        this.player.setVelocityX(pushDir * 420);
                        this.player.setVelocityY(-220);
                        this.playerStunned = true;
                        this.time.delayedCall(300, () => { this.playerStunned = false; });

                        const shockText = this.add.text(this.player.x, this.player.y - 35, '🎸 BLAST! 🎸', {
                            fontSize: '12px', fill: '#39ff14', fontFamily: 'Arial', fontStyle: 'bold',
                            stroke: '#000000', strokeThickness: 3
                        }).setOrigin(0.5);
                        this.tweens.add({
                            targets: shockText, y: shockText.y - 30, alpha: 0, duration: 600,
                            onComplete: () => shockText.destroy()
                        });

                        this.time.delayedCall(800, () => {
                            if (enemy && enemy.active) {
                                enemy.isGuitarBlasting = false;
                                enemy.setVelocityX(enemy.direction * enemy.baseSpeed);
                            }
                        });
                        return;
                    }
                }
            }

            // --- CHICA ---
            if (enemy.enemyType === 'chica' && !this.isDead) {
                enemy.cupcakeTimer -= delta;
                if (enemy.cupcakeTimer <= 0) {
                    enemy.cupcakeTimer = Phaser.Math.Between(3000, 4500);
                    this.throwCupcake(enemy);
                }
            }

            // --- WORLD 3: PENGUIN (Snowball thrower!) ---
            if (enemy.enemyType === 'penguin') {
                if (enemy.isThrowing) return;
                enemy.snowballTimer -= delta;
                if (enemy.snowballTimer <= 0 && !this.isDead) {
                    const dist = Phaser.Math.Distance.Between(enemy.x, enemy.y, this.player.x, this.player.y);
                    enemy.snowballTimer = Phaser.Math.Between(2200, 3400);
                    if (dist < 480) {
                        enemy.isThrowing = true;
                        enemy.setVelocityX(0);
                        enemy.setFlipX(this.player.x < enemy.x);
                        enemy.setTexture('penguin_throw');

                        this.time.delayedCall(260, () => {
                            if (enemy && enemy.active && !this.isDead) {
                                this.throwSnowball(enemy);
                            }
                        });
                        this.time.delayedCall(560, () => {
                            if (enemy && enemy.active) {
                                enemy.isThrowing = false;
                                enemy.setVelocityX(enemy.direction * enemy.baseSpeed);
                            }
                        });
                        return;
                    }
                }
            }

            // --- WORLD 3: POLAR BEAR (Charges running toward player!) ---
            if (enemy.enemyType === 'polarbear') {
                const dx = this.player.x - enemy.x;
                const dy = Math.abs(this.player.y - enemy.y);
                const shouldCharge = !this.isDead && Math.abs(dx) < 330 && dy < 120;

                if (shouldCharge) {
                    enemy.isCharging = true;
                    const dir = dx < 0 ? -1 : 1;
                    // Check gap ahead before running!
                    const nextX = enemy.x + dir * 28;
                    const tileIdx = Math.floor(nextX / 32);
                    const gapAhead = enemy.y > 490 && (this.gaps.includes(tileIdx) || this.gaps.includes(tileIdx - 1));

                    enemy.direction = dir;
                    enemy.setFlipX(dir === -1);

                    if (gapAhead) {
                        enemy.setVelocityX(0);
                    } else {
                        enemy.setVelocityX(dir * 185);
                    }

                    if (!enemy.roared) {
                        enemy.roared = true;
                        const roar = this.add.text(enemy.x, enemy.y - 34, '❄️ ¡GRRR!', {
                            fontSize: '13px', fill: '#E1F5FE', fontFamily: 'Arial', fontStyle: 'bold',
                            stroke: '#0D47A1', strokeThickness: 3
                        }).setOrigin(0.5).setDepth(50);
                        this.tweens.add({ targets: roar, y: roar.y - 24, alpha: 0, duration: 700, onComplete: () => roar.destroy() });
                    }

                    // Fast gallop animation + snow dust behind paws
                    enemy.walkTimer += delta;
                    if (enemy.walkTimer > 120) {
                        enemy.walkTimer = 0;
                        enemy.walkFrame = 1 - enemy.walkFrame;
                        enemy.setTexture(`polarbear_charge_${enemy.walkFrame}`);
                        if (!gapAhead) {
                            const puff = this.add.rectangle(enemy.x - dir * 18, enemy.y + 14, 5, 5, 0xFFFFFF).setDepth(3);
                            this.tweens.add({ targets: puff, x: puff.x - dir * 14, y: puff.y - 10, alpha: 0, duration: 280, onComplete: () => puff.destroy() });
                        }
                    }
                    return;
                } else {
                    if (enemy.isCharging) {
                        enemy.isCharging = false;
                        enemy.roared = false;
                        enemy.setVelocityX(enemy.direction * enemy.baseSpeed);
                    }
                }
            }

            // --- WORLD 4: SNAKE (Venom Spit + Coiled Strike Lunge!) ---
            if (enemy.enemyType === 'snake') {
                if (enemy.lungeCooldown > 0) enemy.lungeCooldown -= delta;
                if (enemy.isSpitting || enemy.isLunging) return;

                const dx = this.player.x - enemy.x;
                const distH = Math.abs(dx);
                const distV = Math.abs(this.player.y - enemy.y);

                // Attack 1: Close-range Coiled Lunge Strike
                if (!this.isDead && distH < 120 && distV < 60 && enemy.lungeCooldown <= 0) {
                    enemy.isLunging = true;
                    enemy.lungeCooldown = 2800;
                    const dir = dx < 0 ? -1 : 1;
                    enemy.direction = dir;
                    enemy.setFlipX(dir === -1);
                    enemy.setVelocityX(0);
                    enemy.setTexture('snake_hood');

                    this.time.delayedCall(260, () => {
                        if (!enemy || !enemy.active) return;
                        enemy.setTexture('snake_lunge');
                        enemy.setVelocityX(dir * 255);
                        const warn = this.add.text(enemy.x, enemy.y - 26, '🐍 ¡ZAS!', {
                            fontSize: '12px', fill: '#76FF03', fontFamily: 'Arial', fontStyle: 'bold', stroke: '#000', strokeThickness: 3
                        }).setOrigin(0.5).setDepth(50);
                        this.tweens.add({ targets: warn, y: warn.y - 20, alpha: 0, duration: 500, onComplete: () => warn.destroy() });
                    });

                    this.time.delayedCall(680, () => {
                        if (enemy && enemy.active) {
                            enemy.isLunging = false;
                            enemy.setVelocityX(enemy.direction * enemy.baseSpeed);
                        }
                    });
                    return;
                }

                // Attack 2: Spitting Cobra Venom Spit!
                enemy.venomTimer -= delta;
                if (!this.isDead && enemy.venomTimer <= 0) {
                    enemy.venomTimer = Phaser.Math.Between(2800, 4200);
                    if (distH >= 110 && distH < 400 && distV < 140) {
                        enemy.isSpitting = true;
                        enemy.setVelocityX(0);
                        enemy.setFlipX(dx < 0);
                        enemy.setTexture('snake_hood');

                        const hiss = this.add.text(enemy.x, enemy.y - 30, '🐍 ¡SSS!', {
                            fontSize: '12px', fill: '#B2FF59', fontFamily: 'Arial', fontStyle: 'bold', stroke: '#000', strokeThickness: 3
                        }).setOrigin(0.5).setDepth(50);
                        this.tweens.add({ targets: hiss, y: hiss.y - 20, alpha: 0, duration: 500, onComplete: () => hiss.destroy() });

                        this.time.delayedCall(340, () => {
                            if (enemy && enemy.active && !this.isDead) this.spitVenom(enemy);
                        });
                        this.time.delayedCall(720, () => {
                            if (enemy && enemy.active) {
                                enemy.isSpitting = false;
                                enemy.setVelocityX(enemy.direction * enemy.baseSpeed);
                            }
                        });
                        return;
                    }
                }
            }

            // --- WORLD 4: SCORPION (Sand Burrow Ambush + Overhead Tail Stinger!) ---
            if (enemy.enemyType === 'scorpion') {
                if (enemy.isStinging) return;

                if (enemy.isBurrowed) {
                    enemy.burrowTimer -= delta;
                    const dir = this.player.x < enemy.x ? -1 : 1;
                    enemy.direction = dir;
                    enemy.setFlipX(dir === -1);

                    // Move stealthily under sand mound
                    const nextX = enemy.x + dir * 24;
                    const tileIdx = Math.floor(nextX / 32);
                    const gapAhead = enemy.y > 490 && (this.gaps.includes(tileIdx) || this.gaps.includes(tileIdx - 1));
                    enemy.setVelocityX(gapAhead ? 0 : dir * 145);

                    enemy.walkTimer += delta;
                    if (enemy.walkTimer > 120) {
                        enemy.walkTimer = 0;
                        enemy.walkFrame = 1 - enemy.walkFrame;
                        enemy.setTexture(`sand_mound_${enemy.walkFrame}`);
                        const grit = this.add.rectangle(enemy.x + Phaser.Math.Between(-10, 10), enemy.y + 8, 4, 4, 0xFFD54F).setDepth(3);
                        this.tweens.add({ targets: grit, y: grit.y - 12, alpha: 0, duration: 220, onComplete: () => grit.destroy() });
                    }

                    // Surface burst when near player or timer ends!
                    if (enemy.burrowTimer <= 0 || Math.abs(this.player.x - enemy.x) < 65) {
                        enemy.isBurrowed = false;
                        enemy.setVelocityX(0);
                        enemy.setVelocityY(-240);
                        enemy.setTexture('scorpion_sting');
                        enemy.body.setSize(18, 10);
                        enemy.body.setOffset(2, 2);

                        const ambText = this.add.text(enemy.x, enemy.y - 32, '🦂 ¡EMBOSCADA!', {
                            fontSize: '12px', fill: '#E040FB', fontFamily: 'Arial', fontStyle: 'bold', stroke: '#000', strokeThickness: 3
                        }).setOrigin(0.5).setDepth(50);
                        this.tweens.add({ targets: ambText, y: ambText.y - 25, alpha: 0, duration: 700, onComplete: () => ambText.destroy() });

                        for (let i = 0; i < 6; i++) {
                            const s = this.add.rectangle(enemy.x, enemy.y, 5, 5, 0xFFD54F).setDepth(49);
                            this.tweens.add({
                                targets: s,
                                x: enemy.x + Phaser.Math.Between(-35, 35),
                                y: enemy.y - Phaser.Math.Between(10, 45),
                                alpha: 0, duration: 400, onComplete: () => s.destroy()
                            });
                        }

                        enemy.isStinging = true;
                        this.time.delayedCall(350, () => {
                            if (enemy && enemy.active && !this.isDead) this.shootStingerBolt(enemy);
                        });
                        this.time.delayedCall(750, () => {
                            if (enemy && enemy.active) {
                                enemy.isStinging = false;
                                enemy.setVelocityX(enemy.direction * enemy.baseSpeed);
                            }
                        });
                    }
                    return;
                }

                // Trigger Sand Burrow Ambush
                enemy.burrowCooldown -= delta;
                const distH = Math.abs(this.player.x - enemy.x);
                const distV = Math.abs(this.player.y - enemy.y);
                if (!this.isDead && enemy.burrowCooldown <= 0 && distH > 130 && distH < 340 && distV < 90 && enemy.y > 470) {
                    enemy.isBurrowed = true;
                    enemy.burrowTimer = 1500;
                    enemy.burrowCooldown = Phaser.Math.Between(5500, 7500);
                    enemy.setTexture('sand_mound_0');
                    return;
                }

                // Trigger Tail Stinger Bolt
                enemy.stingTimer -= delta;
                if (!this.isDead && enemy.stingTimer <= 0) {
                    enemy.stingTimer = Phaser.Math.Between(2600, 4000);
                    if (distH < 350 && distV < 120) {
                        enemy.isStinging = true;
                        enemy.setVelocityX(0);
                        enemy.setFlipX(this.player.x < enemy.x);
                        enemy.setTexture('scorpion_sting');

                        this.time.delayedCall(260, () => {
                            if (enemy && enemy.active && !this.isDead) this.shootStingerBolt(enemy);
                        });
                        this.time.delayedCall(620, () => {
                            if (enemy && enemy.active) {
                                enemy.isStinging = false;
                                enemy.setVelocityX(enemy.direction * enemy.baseSpeed);
                            }
                        });
                        return;
                    }
                }
            }

            // --- STANDARD PATROL + EDGE DETECTION + WALK FRAMES ---
            if (enemy.y > 490) {
                const nextX = enemy.x + (enemy.direction * 22);
                const tileIdx = Math.floor(nextX / 32);
                if (this.gaps.includes(tileIdx) || this.gaps.includes(tileIdx - 1)) {
                    enemy.direction *= -1;
                    enemy.setVelocityX(enemy.direction * enemy.baseSpeed);
                    enemy.setFlipX(enemy.direction === -1);
                }
            }

            if (enemy.x >= enemy.patrolEnd) {
                enemy.direction = -1;
                enemy.setVelocityX(-enemy.baseSpeed);
                enemy.setFlipX(true);
            } else if (enemy.x <= enemy.patrolStart) {
                enemy.direction = 1;
                enemy.setVelocityX(enemy.baseSpeed);
                enemy.setFlipX(false);
            }

            enemy.walkTimer += delta;
            if (enemy.walkTimer > 280) {
                enemy.walkTimer = 0;
                enemy.walkFrame = enemy.walkFrame === 0 ? 1 : 0;
                const baseTexture = enemy.enemyType;
                enemy.setTexture(enemy.walkFrame === 0 ? baseTexture : baseTexture + '_walk');
            }

            if (enemy.enemyType === 'balloonboy') {
                enemy.balloonTimer -= delta;
                if (enemy.balloonTimer <= 0) {
                    enemy.balloonTimer = Phaser.Math.Between(2500, 4500);
                    this.releaseBalloon(enemy);
                }
            }
        });
    }

    // ==================== INTERACTIONS ====================
    collectHeart(player, heart) {
        for (let i = 0; i < 5; i++) {
            const p = this.add.image(heart.x, heart.y, 'heart').setScale(1.5);
            this.tweens.add({
                targets: p,
                x: heart.x + Phaser.Math.Between(-40, 40),
                y: heart.y + Phaser.Math.Between(-50, -20),
                alpha: 0, scale: 0.5, duration: 400, ease: 'Power2',
                onComplete: () => p.destroy()
            });
        }
        heart.disableBody(true, true);
        this.score += 1;
        this.registry.set('score', this.score);
        this.scoreText.setText('❤️ ' + this.score);
    }

    interactCamel(player, camel) {
        if (this.ridingCamel || !camel.active) return;

        // Mount when landing on top of the camel (generous hitbox)
        if (player.body.velocity.y >= -40 && player.y < camel.y + 12) {
            this.mountCamel(camel);
        } else if (this.camelHintCooldown <= 0) {
            this.camelHintCooldown = 1400;
            // Gentle playful bounce upward to guide onto camel's back
            player.setVelocityY(-300);
            const hint = this.add.text(camel.x, camel.y - 45, '🐪 ¡Salta encima para montarlo!', {
                fontSize: '12px', fill: '#FFE082', fontFamily: 'Arial', fontStyle: 'bold',
                stroke: '#5D4037', strokeThickness: 3
            }).setOrigin(0.5).setDepth(55);
            this.tweens.add({ targets: hint, y: hint.y - 25, alpha: 0, duration: 1000, onComplete: () => hint.destroy() });
        }
    }

    mountCamel(camel) {
        camel.disableBody(true, true);
        this.ridingCamel = true;
        this.player.setVelocityY(-240);

        this.camelMountSprite = this.add.sprite(this.player.x, this.player.y + 18, 'camel');
        this.camelMountSprite.setScale(2.4).setDepth(4);
        this.camelHUD.setVisible(true);

        const txt = this.add.text(this.player.x, this.player.y - 50, '🐪 ¡CAMELLO MONTADO!', {
            fontSize: '15px', fill: '#FFD54F', fontFamily: 'Arial', fontStyle: 'bold',
            stroke: '#5D4037', strokeThickness: 3
        }).setOrigin(0.5).setDepth(60);
        this.tweens.add({ targets: txt, y: txt.y - 35, alpha: 0, duration: 1100, onComplete: () => txt.destroy() });

        if (this.petData) this.showPetEmote('🐪 ¡Arre!');
    }

    dismountCamel(voluntary) {
        if (!this.ridingCamel) return;
        this.ridingCamel = false;
        this.camelHUD.setVisible(false);

        const cx = this.player.x + (this.player.flipX ? 45 : -45);
        const cy = Math.min(this.player.y, 490);
        if (this.camelMountSprite) {
            this.camelMountSprite.destroy();
            this.camelMountSprite = null;
        }

        // Respawn camel nearby so the player can remount if dismounted voluntarily
        if (voluntary) {
            const camel = this.camelsGroup.create(Phaser.Math.Clamp(cx, 50, this.physics.world.bounds.width - 50), cy, 'camel');
            camel.setScale(2.4).setBounce(0).setCollideWorldBounds(true).setDepth(4);
            camel.patrolStart = Math.max(80, camel.x - 100);
            camel.patrolEnd = camel.x + 100;
            camel.setVelocityX(55);
            camel.direction = 1;
            camel.walkTimer = 0;
            camel.walkFrame = 0;
            camel.body.setSize(22, 15);
            camel.body.setOffset(2, 2);
            this.player.setVelocityY(-260);
        }
    }

    hitEnemy(player, enemy) {
        if (!enemy.active) return;

        // Burrowed scorpion is underground: stomping bounces safely upward instead of instant death
        if (enemy.enemyType === 'scorpion' && enemy.isBurrowed) {
            if (player.body.velocity.y > 0 && player.y < enemy.y) {
                player.setVelocityY(-320);
                return;
            }
            this.damagePlayer();
            return;
        }

        // Squirrel slam OR Riding Camel stomp!
        if ((this.squirrelPower && !player.body.blocked.down) || (this.ridingCamel && player.body.velocity.y > -20)) {
            player.setVelocityY(-260);
            this.defeatEnemy(enemy, this.ridingCamel ? '+10 🐪' : '+10 ⚡', 10, '#FF8C00');
            return;
        }

        // Normal stomp
        if (player.body.velocity.y > 0 && player.y < enemy.y - 8) {
            player.setVelocityY(-300);
            this.defeatEnemy(enemy, '+5 ⭐', 5, '#FFD700');
        } else {
            this.damagePlayer();
        }
    }

    defeatEnemy(enemy, label, points, color) {
        enemy.body.enable = false;
        this.tweens.add({
            targets: enemy,
            alpha: 0, scaleX: 3, scaleY: 0.5, duration: 200,
            onComplete: () => enemy.disableBody(true, true)
        });
        this.score += points;
        this.registry.set('score', this.score);
        this.scoreText.setText('❤️ ' + this.score);

        const bonus = this.add.text(enemy.x, enemy.y - 20, label, {
            fontSize: '15px', fill: color, fontFamily: 'Arial', fontStyle: 'bold',
            stroke: '#000', strokeThickness: 2
        }).setOrigin(0.5).setDepth(50);
        this.tweens.add({ targets: bonus, y: bonus.y - 45, alpha: 0, duration: 750, onComplete: () => bonus.destroy() });
    }

    damagePlayer() {
        if (this.isDead || this.invulnerableTimer > 0) return;

        // Buffer 1: Camel mount protects you!
        if (this.ridingCamel) {
            this.dismountCamel(false);
            this.invulnerableTimer = 1800;
            this.player.setVelocityY(-320);
            this.cameras.main.flash(180, 255, 180, 0, true);
            const shieldTxt = this.add.text(this.player.x, this.player.y - 45, '🐪 ¡El camello te protegió!', {
                fontSize: '13px', fill: '#FFE082', fontFamily: 'Arial', fontStyle: 'bold', stroke: '#000', strokeThickness: 3
            }).setOrigin(0.5).setDepth(60);
            this.tweens.add({ targets: shieldTxt, y: shieldTxt.y - 35, alpha: 0, duration: 1000, onComplete: () => shieldTxt.destroy() });
            return;
        }

        // Buffer 2: Squirrel power protects you!
        if (this.squirrelPower) {
            this.squirrelPower = false;
            this.flyEnergy = 0;
            this.flutterLeft = 0;
            this.player.clearTint();
            this.player.setTexture('player');
            this.squirrelHUD.setVisible(false);
            this.invulnerableTimer = 1500;
            this.player.setVelocityY(-300);
            this.cameras.main.flash(150, 255, 100, 0, true);
            return;
        }

        this.playerDie();
    }

    // ==================== PROJECTILES ====================
    releaseBalloon(enemy) {
        const colors = ['red', 'blue', 'yellow', 'green'];
        const color = Phaser.Utils.Array.GetRandom(colors);
        const bx = enemy.x + (enemy.flipX ? -10 : 10);
        const by = enemy.y - 10;

        const balloon = this.balloonsGroup.create(bx, by, 'balloon_' + color);
        balloon.setScale(2.5);
        balloon.body.setAllowGravity(false);
        balloon.body.setSize(10, 14);
        balloon.body.setOffset(1, 1);

        const speedX = enemy.flipX ? -90 : 90;
        balloon.setVelocity(speedX, -15);
        balloon.baseVy = -15;
        balloon.sineTimer = Phaser.Math.FloatBetween(0, Math.PI * 2);
    }

    hitBalloon(player, balloon) {
        balloon.destroy();
        this.damagePlayer();
    }

    throwCupcake(chica) {
        if (!chica.active || this.isDead) return;
        const dist = Phaser.Math.Distance.Between(chica.x, chica.y, this.player.x, this.player.y);
        if (dist > 500) return;

        const cupcake = this.cupcakesGroup.create(chica.x, chica.y - 15, 'cupcake');
        cupcake.setScale(2.5);
        cupcake.body.setAllowGravity(true);
        cupcake.body.setSize(10, 10);
        cupcake.body.setOffset(1, 1);

        const dir = this.player.x < chica.x ? -1 : 1;
        cupcake.setVelocity(dir * 180, -320);
        cupcake.setAngularVelocity(dir * 180);
    }

    hitCupcakePlatform(cupcake) {
        cupcake.destroy();
    }

    hitCupcake(player, cupcake) {
        cupcake.destroy();
        this.damagePlayer();
    }

    throwSnowball(penguin) {
        if (!penguin.active || this.isDead) return;
        const sb = this.snowballsGroup.create(penguin.x + (penguin.flipX ? -14 : 14), penguin.y - 12, 'snowball');
        sb.setScale(2.3).setDepth(6);
        sb.body.setAllowGravity(true);
        sb.body.setSize(6, 6);
        sb.body.setOffset(1, 1);

        const dir = this.player.x < penguin.x ? -1 : 1;
        const distH = Phaser.Math.Clamp(Math.abs(this.player.x - penguin.x), 80, 400);
        sb.setVelocity(dir * (140 + distH * 0.35), -270);
    }

    hitSnowballPlatform(sb) {
        for (let i = 0; i < 4; i++) {
            const p = this.add.circle(sb.x, sb.y, 3, 0xFFFFFF).setDepth(6);
            this.tweens.add({
                targets: p,
                x: sb.x + Phaser.Math.Between(-20, 20),
                y: sb.y - Phaser.Math.Between(5, 22),
                alpha: 0, duration: 250, onComplete: () => p.destroy()
            });
        }
        sb.destroy();
    }

    spitVenom(snake) {
        if (!snake.active || this.isDead) return;
        const dir = this.player.x < snake.x ? -1 : 1;
        [1, 1.3].forEach((mult, idx) => {
            const drop = this.venomDropsGroup.create(snake.x + dir * 16, snake.y - 14, 'venom_drop');
            drop.setScale(2.2).setDepth(6);
            drop.body.setAllowGravity(true);
            drop.body.setSize(6, 6);
            drop.setVelocity(dir * 175 * mult, -230 - idx * 40);
        });
    }

    hitVenomPlatform(drop) {
        const puddle = this.venomPuddlesGroup.create(drop.x, drop.y - 2, 'venom_puddle');
        puddle.setScale(2.1).refreshBody().setDepth(3);
        puddle.body.setSize(30, 8);
        drop.destroy();

        this.tweens.add({
            targets: puddle,
            alpha: 0.25,
            duration: 350,
            yoyo: true,
            repeat: 2,
            delay: 900,
            onComplete: () => {
                if (puddle && puddle.active) puddle.destroy();
            }
        });
    }

    hitVenomPuddle(player, puddle) {
        if (this.ridingCamel) return; // Camels safely step over desert puddles!
        this.damagePlayer();
    }

    shootStingerBolt(scorpion) {
        if (!scorpion.active || this.isDead) return;
        const dir = this.player.x < scorpion.x ? -1 : 1;
        const bolt = this.stingerBoltsGroup.create(scorpion.x + dir * 16, scorpion.y - 8, 'stinger_bolt');
        bolt.setScale(2.4).setDepth(6);
        bolt.setFlipX(dir === -1);
        bolt.body.setAllowGravity(false);
        bolt.body.setSize(8, 5);
        bolt.setVelocity(dir * 260, 0);
    }

    hitProjectile(player, proj) {
        proj.destroy();
        this.damagePlayer();
    }

    // ==================== DEATH & GAME OVER ====================
    playerDie() {
        if (this.isDead) return;
        this.isDead = true;

        this.lives -= 1;
        this.registry.set('lives', this.lives);

        this.physics.pause();
        this.player.setTint(0xff0000);
        this.player.setTexture('player_jump');
        this.player.setDepth(100);
        if (this.camelMountSprite) this.camelMountSprite.setVisible(false);

        this.cameras.main.stopFollow();
        const playerY = this.player.y;

        this.tweens.add({
            targets: this.player,
            y: playerY - 200,
            duration: 500,
            ease: 'Power2.easeOut',
            onUpdate: () => { this.player.angle += 15; },
            onComplete: () => {
                this.time.delayedCall(200, () => {
                    this.tweens.add({
                        targets: this.player,
                        y: playerY + 400,
                        duration: 800,
                        ease: 'Power2.easeIn',
                        onUpdate: () => { this.player.angle += 20; },
                        onComplete: () => {
                            if (this.lives <= 0) {
                                this.showGameOver();
                            } else {
                                this.scene.restart();
                            }
                        }
                    });
                });
            }
        });

        this.cameras.main.flash(200, 255, 0, 0, true);
    }

    showGameOver() {
        const overlay = this.add.rectangle(400, 300, 800, 600, 0x000000, 0).setScrollFactor(0).setDepth(200);
        this.tweens.add({ targets: overlay, alpha: 0.85, duration: 500 });

        const heartIcon = this.add.text(400, 240, '💔', { fontSize: '60px' }).setOrigin(0.5).setScrollFactor(0).setDepth(201).setAlpha(0);
        const gameOverText = this.add.text(400, 315, 'Game Over', {
            fontSize: '42px', fill: '#FF1744', fontFamily: 'Arial', fontStyle: 'bold'
        }).setOrigin(0.5).setScrollFactor(0).setDepth(201).setAlpha(0);
        const retryText = this.add.text(400, 370, 'Haz clic para reintentar (5 vidas)', {
            fontSize: '18px', fill: '#FFFFFF', fontFamily: 'Arial'
        }).setOrigin(0.5).setScrollFactor(0).setDepth(201).setAlpha(0);

        this.time.delayedCall(300, () => {
            this.tweens.add({ targets: heartIcon, alpha: 1, y: 230, duration: 400, ease: 'Back.easeOut' });
        });
        this.time.delayedCall(600, () => {
            this.tweens.add({ targets: gameOverText, alpha: 1, duration: 400 });
        });
        this.time.delayedCall(900, () => {
            this.tweens.add({ targets: retryText, alpha: 1, duration: 400 });
            this.input.on('pointerdown', () => {
                this.registry.set('currentLevel', 1);
                this.registry.set('score', 0);
                this.registry.set('lives', 5);
                this.registry.set('checkpointData', null);
                this.scene.restart();
            });
        });
    }

    winLevel() {
        if (this.isDead) return;
        this.isDead = true;
        this.physics.pause();

        // Clear checkpoint for completed level
        this.registry.set('checkpointData', null);

        this.cameras.main.flash(500, 255, 215, 0);
        this.time.delayedCall(600, () => {
            this.scene.start('CardScene');
        });
    }
}

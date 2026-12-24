class GameScene extends Phaser.Scene {
    constructor() {
        super('GameScene');
    }

    create() {
        this.gameMode = this.registry.get('gameMode') || 'story';
        this.isInfinite = this.gameMode === 'infinite';

        if (this.isInfinite) {
            this.infiniteStage = this.registry.get('infiniteStage') || 1;
            let infData = this.registry.get('infiniteLevelData');
            if (!infData) {
                infData = generateInfiniteLevel(this.infiniteStage, this.registry.get('infiniteLastWorld'));
                this.registry.set('infiniteLevelData', infData);
                this.registry.set('infiniteLastWorld', infData.world);
            }
            this.levelData = infData;
            this.levelIdx = Math.min(this.infiniteStage - 1, LEVEL_DATA.length - 1);
            this.levelKey = 'inf_' + this.infiniteStage;
        } else {
            this.levelIdx = Phaser.Math.Clamp((this.registry.get('currentLevel') || 1) - 1, 0, LEVEL_DATA.length - 1);
            this.levelData = LEVEL_DATA[this.levelIdx];
            this.levelKey = 'story_' + (this.levelIdx + 1);
        }

        this.score = this.registry.get('score') || 0;
        this.lives = this.registry.get('lives');
        if (typeof this.lives !== 'number') {
            this.lives = 5;
            this.registry.set('lives', 5);
        }

        this.world = this.levelData.world; // 1..10
        this.dbStage = this.world === 10 ? (this.levelData.dbStage || 1) : 0;
        this.dbBiome = this.world === 10 ? (this.levelData.dbBiome || (this.dbStage > 10 ? 'namek' : 'earth')) : null;
        this.isWorld1 = this.world === 1;
        this.isDead = false;

        // Power-ups state
        this.squirrelPower = false;
        this.flyEnergy = 0;
        this.maxFlyEnergy = 100;
        this.flutterLeft = 0;

        this.standPower = false;
        this.standType = 'stand_star';
        this.standEnergy = 0;
        this.maxStandEnergy = 100;
        this.standAttackCooldown = 0;
        this.playerStandSprite = null;

        // World-specific transformations & abilities
        this.activeForm = null; // 'penguin' | 'polarbear' | 'simpson' | 'simpson_bart' | 'simpson_lisa' | 'simpson_radioactive' | 'poke_*'
        this.formEnergy = 0;
        this.maxFormEnergy = 100;
        this.formAttackCooldown = 0;
        this.dashTimer = 0;
        this.charizardJumpsLeft = 0;
        this.qblockCounter = 0;
        this.timeStopTimer = 0;

        this.prevJump = false;
        this.prevAttack = false;
        this.playerStunned = false;

        // Camel mount state (World 4)
        this.ridingCamel = false;
        this.camelMountSprite = null;
        this.camelWalkTimer = 0;
        this.camelWalkFrame = 0;
        this.camelHintCooldown = 0;

        this.invulnerableTimer = 0;

        const levelW = this.levelData.goalX + 400;

        // ============ SAFE ZONES & GAPS ============
        const cpList = this.levelData.checkpoints || [];
        const isTileProtected = (tileIdx) => {
            if (tileIdx <= 5) return true;
            const goalTile = Math.floor(this.levelData.goalX / 32);
            if (Math.abs(tileIdx - goalTile) <= 3) return true;
            for (let c = 0; c < cpList.length; c++) {
                const cpTile = Math.floor(cpList[c] / 32);
                if (Math.abs(tileIdx - cpTile) <= 2) return true;
            }
            return false;
        };

        this.gaps = [];
        if (this.levelIdx >= 2 || this.isInfinite) {
            const numGaps = Math.min(Math.max(1, this.levelIdx - 1), 4);
            for (let g = 0; g < numGaps; g++) {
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

        // ============ BACKGROUND & WORLD ============
        this.createBackground(levelW);
        this.platforms = this.physics.add.staticGroup();
        this.createGround(levelW);
        this.createPlatforms();
        this.createWorldDecor(levelW);

        // ============ QUESTION BLOCKS & CHECKPOINTS ============
        this.qblocksGroup = this.physics.add.staticGroup();
        this.createQBlocks();

        this.checkpointsGroup = this.physics.add.staticGroup();
        this.createCheckpoints();

        // ============ PLAYER SPAWN ============
        const cpData = this.registry.get('checkpointData');
        let spawnX = 60;
        let spawnY = 400;
        if (cpData && cpData.key === this.levelKey) {
            spawnX = cpData.x;
            spawnY = cpData.y;
            this.invulnerableTimer = 1500;
        }

        const baseHeroTex = this.world === 9 ? 'mc_player'
            : (this.world === 5 ? 'simpson_hero_0'
            : (this.world === 7 ? 'jojo_hero_0'
            : (this.world === 10 ? 'db_hero_0' : 'player')));
        this.player = this.physics.add.sprite(spawnX, spawnY, baseHeroTex);
        if (this.world === 9) {
            this.player.setScale(1.85);
            this.player.body.setSize(14, 28);
            this.player.body.setOffset(5, 3);
        } else if (this.world === 5 || this.world === 7 || this.world === 10) {
            this.player.setScale(0.95);
            this.player.body.setSize(28, 56);
            this.player.body.setOffset(10, 8);
        } else {
            this.player.setScale(2.5);
            this.player.body.setSize(10, 22);
            this.player.body.setOffset(3, 2);
        }
        this.player.setBounce(0.05);
        this.player.setCollideWorldBounds(true);
        this.player.setDepth(5);

        // ============ PET FOLLOWER ============
        this.createPetFollower();

        // ============ ENTITIES ============
        this.heartsGroup = this.physics.add.group();
        this.createHearts();

        this.enemiesGroup = this.physics.add.group();
        this.camelsGroup = this.physics.add.group();
        this.createEnemies(spawnX);

        // ============ PROJECTILES & HAZARDS ============
        this.balloonsGroup = this.physics.add.group();
        this.cupcakesGroup = this.physics.add.group();
        this.snowballsGroup = this.physics.add.group();
        this.venomDropsGroup = this.physics.add.group();
        this.venomPuddlesGroup = this.physics.add.staticGroup();
        this.stingerBoltsGroup = this.physics.add.group();
        this.rakesGroup = this.physics.add.group();
        this.nuclearOrbsGroup = this.physics.add.group();
        this.piesGroup = this.physics.add.group();
        this.pelletsGroup = this.physics.add.group();
        this.alienRaysGroup = this.physics.add.group();

        // World 6 & 7 projectile groups + Player Power Projectiles (Fists, Snowballs, Donuts, Pokemon moves, Stand skills!)
        this.enemyDirectProjectiles = this.physics.add.group();
        this.enemyArcProjectiles = this.physics.add.group();
        this.standFistsGroup = this.physics.add.group();
        this.playerPowerProjectiles = this.physics.add.group();

        // ============ GOAL ============
        const goalTex = this.world === 9 ? 'mc_goal_portal'
            : (this.world === 5 ? 'simpson_goal'
            : (this.world === 7 ? 'jojo_goal'
            : (this.world === 10 ? 'db_goal' : 'goal')));
        this.goal = this.physics.add.sprite(this.levelData.goalX, this.world === 9 ? 495 : ((this.world === 5 || this.world === 7 || this.world === 10) ? 492 : 440), goalTex);
        this.goal.setScale(this.world === 9 ? 2.4 : ((this.world === 5 || this.world === 7 || this.world === 10) ? 1.25 : 3));
        this.goal.body.setAllowGravity(false);
        this.goal.body.setImmovable(true);

        // ============ COLLISIONS ============
        this.physics.add.collider(this.player, this.platforms);
        this.physics.add.collider(this.heartsGroup, this.platforms);
        this.physics.add.collider(this.enemiesGroup, this.platforms);
        this.physics.add.collider(this.camelsGroup, this.platforms);
        this.physics.add.collider(this.player, this.qblocksGroup, this.hitQBlock, null, this);

        this.physics.add.collider(this.cupcakesGroup, this.platforms, (c) => c.destroy(), null, this);
        this.physics.add.collider(this.snowballsGroup, this.platforms, this.hitSnowballPlatform, null, this);
        this.physics.add.collider(this.venomDropsGroup, this.platforms, this.hitVenomPlatform, null, this);
        this.physics.add.collider(this.stingerBoltsGroup, this.platforms, (b) => b.destroy(), null, this);
        this.physics.add.collider(this.rakesGroup, this.platforms, this.hitRakePlatform, null, this);
        this.physics.add.collider(this.nuclearOrbsGroup, this.platforms, this.hitNuclearOrbPlatform, null, this);
        this.physics.add.collider(this.piesGroup, this.platforms, this.hitPiePlatform, null, this);
        this.physics.add.collider(this.pelletsGroup, this.platforms, (p) => p.destroy(), null, this);
        this.physics.add.collider(this.alienRaysGroup, this.platforms, (r) => r.destroy(), null, this);
        this.physics.add.collider(this.enemyDirectProjectiles, this.platforms, (p) => { if (!p.ignorePlatform) p.destroy(); }, null, this);
        this.physics.add.collider(this.enemyArcProjectiles, this.platforms, this.hitArcProjPlatform, null, this);

        // Player overlaps
        this.physics.add.overlap(this.player, this.checkpointsGroup, this.activateCheckpoint, null, this);
        this.physics.add.overlap(this.player, this.heartsGroup, this.collectHeart, null, this);
        this.physics.add.overlap(this.player, this.enemiesGroup, this.hitEnemy, null, this);
        this.physics.add.overlap(this.player, this.camelsGroup, this.interactCamel, null, this);
        this.physics.add.overlap(this.player, this.balloonsGroup, this.hitProjectile, null, this);
        this.physics.add.overlap(this.player, this.cupcakesGroup, this.hitProjectile, null, this);
        this.physics.add.overlap(this.player, this.snowballsGroup, this.hitProjectile, null, this);
        this.physics.add.overlap(this.player, this.venomDropsGroup, this.hitProjectile, null, this);
        this.physics.add.overlap(this.player, this.venomPuddlesGroup, this.hitVenomPuddle, null, this);
        this.physics.add.overlap(this.player, this.stingerBoltsGroup, this.hitProjectile, null, this);
        this.physics.add.overlap(this.player, this.rakesGroup, this.hitProjectile, null, this);
        this.physics.add.overlap(this.player, this.nuclearOrbsGroup, this.hitProjectile, null, this);
        this.physics.add.overlap(this.player, this.piesGroup, this.hitProjectile, null, this);
        this.physics.add.overlap(this.player, this.pelletsGroup, this.hitProjectile, null, this);
        this.physics.add.overlap(this.player, this.alienRaysGroup, this.hitProjectile, null, this);
        this.physics.add.overlap(this.player, this.enemyDirectProjectiles, this.hitProjectile, null, this);
        this.physics.add.overlap(this.player, this.enemyArcProjectiles, this.hitProjectile, null, this);
        this.physics.add.overlap(this.player, this.goal, this.winLevel, null, this);

        // Stand ORA Fists & Player Power Projectiles vs Enemies & Enemy Projectiles!
        this.physics.add.overlap(this.standFistsGroup, this.enemiesGroup, this.standPunchEnemy, null, this);
        this.physics.add.overlap(this.playerPowerProjectiles, this.enemiesGroup, this.playerProjHitEnemy, null, this);
        this.physics.add.collider(this.playerPowerProjectiles, this.platforms, this.hitPlayerProjPlatform, (p) => !p.ignorePlatform, this);

        const enemyProjGroups = [
            this.balloonsGroup, this.cupcakesGroup, this.snowballsGroup, this.venomDropsGroup,
            this.stingerBoltsGroup, this.rakesGroup, this.nuclearOrbsGroup, this.piesGroup,
            this.pelletsGroup, this.alienRaysGroup, this.enemyDirectProjectiles, this.enemyArcProjectiles
        ];
        enemyProjGroups.forEach(grp => {
            this.physics.add.overlap(this.standFistsGroup, grp, (fist, proj) => {
                if (proj && proj.active) {
                    PetAnimator.spawnSpark(this, proj.x, proj.y, 0xEA80FC, 0, -15, 250);
                    proj.destroy();
                }
            });
            this.physics.add.overlap(this.playerPowerProjectiles, grp, (pProj, eProj) => {
                if (eProj && eProj.active) {
                    PetAnimator.spawnSpark(this, eProj.x, eProj.y, 0xFFD54F, 0, -15, 250);
                    eProj.destroy();
                }
            });
        });

        // ============ CAMERA ============
        this.cameras.main.setBounds(0, 0, levelW, 600);
        this.physics.world.setBounds(0, 0, levelW, 600);
        this.cameras.main.startFollow(this.player, true, 0.08, 0.08);
        if (cpData && cpData.key === this.levelKey) {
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
            attackF: Phaser.Input.Keyboard.KeyCodes.F,
            attackX: Phaser.Input.Keyboard.KeyCodes.X,
            shift: Phaser.Input.Keyboard.KeyCodes.SHIFT
        });

        this.input.keyboard.on('keydown-M', () => this.openPetAlbum());
        this.events.on('resume', () => this.refreshPetAfterAlbum());

        this.heartTimer = 0;
        this.checkpointAnimTimer = 0;
    }

    // ==================== BACKGROUNDS (WORLDS 1-9 + EVERY 10 LEVELS KRUSTY FAIR!) ====================
    createBackground(levelW) {
        const skyGradient = this.add.graphics().setScrollFactor(0).setDepth(-10);
        const stageNum = this.isInfinite ? this.infiniteStage : (this.levelIdx + 1);
        const useKrustyFair = (this.world !== 10) && ((stageNum % 10 === 0) || (this.world === 5 && (stageNum === 23 || stageNum === 27 || stageNum === 28)));

        if (useKrustyFair) {
            // Every 10 levels (+ Krustyland stages): Simpsons Cartoon Krusty the Clown Fairground!
            skyGradient.fillGradientStyle(0x2EA6FF, 0x4FC3F7, 0xFFE0B2, 0xFFD54F, 1);
            skyGradient.fillRect(0, 0, 800, 600);
            this.createKrustylandBackdrop(levelW, stageNum);
            return;
        }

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
            skyGradient.fillGradientStyle(0x0B1D3A, 0x0B1D3A, 0x56A3E6, 0xCFEFFF, 1);
            skyGradient.fillRect(0, 0, 800, 600);
            this.createSnowWorldBackdrop(levelW);
        } else if (this.world === 4) {
            skyGradient.fillGradientStyle(0xE65100, 0xE65100, 0xFFB74D, 0xFFE082, 1);
            skyGradient.fillRect(0, 0, 800, 600);
            this.createDesertWorldBackdrop(levelW);
        } else if (this.world === 5) {
            skyGradient.fillGradientStyle(0x2EA6FF, 0x2EA6FF, 0x7FD6FF, 0xD2F4FF, 1);
            skyGradient.fillRect(0, 0, 800, 600);
            this.createSimpsonWorldBackdrop(levelW);
        } else if (this.world === 6) {
            skyGradient.fillGradientStyle(0x29B6F6, 0x29B6F6, 0x81D4FA, 0xC8E6C9, 1);
            skyGradient.fillRect(0, 0, 800, 600);
            this.createPokemonWorldBackdrop(levelW);
        } else if (this.world === 7) {
            // World 7: JoJo's Bizarre Adventure (David Production dramatic anime sky!)
            skyGradient.fillGradientStyle(0x240B52, 0x6A1B9A, 0xE040FB, 0xFFD54F, 1);
            skyGradient.fillRect(0, 0, 800, 600);
            this.createJoJoWorldBackdrop(levelW);
        } else if (this.world === 8) {
            // World 8: Classic bright Mario sky!
            skyGradient.fillGradientStyle(0x1E88E5, 0x29B6F6, 0x81D4FA, 0xB3E5FC, 1);
            skyGradient.fillRect(0, 0, 800, 600);
            this.createMarioWorldBackdrop(levelW);
        } else if (this.world === 10) {
            if (this.dbBiome === 'namek') {
                // Planet Namek emerald-turquoise sky!
                skyGradient.fillGradientStyle(0x00695C, 0x009688, 0x4DB6AC, 0xA7FFEB, 1);
            } else {
                // Dragon Ball Z Earth sky!
                skyGradient.fillGradientStyle(0x1976D2, 0x29B6F6, 0x81D4FA, 0xFFF3E0, 1);
            }
            skyGradient.fillRect(0, 0, 800, 600);
            this.createDragonBallBackdrop(levelW);
        } else {
            // World 9: Blocky Minecraft sky!
            skyGradient.fillGradientStyle(0x5EB8FF, 0x7EC8FF, 0xB3E5FC, 0xDCF5FF, 1);
            skyGradient.fillRect(0, 0, 800, 600);
            this.createMinecraftWorldBackdrop(levelW);
        }
    }

    createMarioWorldBackdrop(levelW) {
        // Smiling classic Mario green hills & distant castles
        const hills = this.add.graphics().setScrollFactor(0.18).setDepth(-7);
        for (let x = -40; x < levelW * 0.4 + 400; x += 260) {
            hills.fillStyle(0x43A047, 0.92).fillEllipse(x + 110, 555, 220, 175);
            hills.fillStyle(0x2E7D32, 0.85).fillEllipse(x + 110, 558, 150, 95);
            // Cute hill eyes
            hills.fillStyle(0x111111, 0.7).fillRect(x + 92, 488, 6, 16).fillRect(x + 120, 488, 6, 16);
        }
        // Distant Mushroom Kingdom castle silhouettes
        const castles = this.add.graphics().setScrollFactor(0.32).setDepth(-6);
        for (let x = 180; x < levelW * 0.5 + 400; x += 480) {
            castles.fillStyle(0xCFD8DC, 0.92).fillRect(x, 455, 96, 95);
            castles.fillStyle(0xB0BEC5, 0.92).fillRect(x + 26, 412, 44, 48);
            castles.fillStyle(0xE53935, 0.95).fillTriangle(x + 22, 412, x + 48, 378, x + 74, 412);
            castles.fillStyle(0x212121, 0.95).fillRect(x + 36, 512, 24, 38);
        }
        this.createClouds();
        this.marioCoins = [];
        for (let i = 0; i < 20; i++) {
            const c = this.add.circle(Phaser.Math.Between(20, 780), Phaser.Math.Between(70, 520), 3, 0xFFD700, 0.75)
                .setScrollFactor(0).setDepth(3);
            c.phase = Phaser.Math.FloatBetween(0, Math.PI * 2);
            c.speedY = Phaser.Math.FloatBetween(0.25, 0.6);
            this.marioCoins.push(c);
        }
    }

    createMinecraftWorldBackdrop(levelW) {
        // Square blocky voxel Sun!
        this.add.rectangle(660, 120, 68, 68, 0xFFF59D, 0.35).setScrollFactor(0).setDepth(-9);
        this.add.rectangle(660, 120, 48, 48, 0xFFEE58, 0.98).setScrollFactor(0).setDepth(-9);
        this.add.rectangle(660, 120, 32, 32, 0xFFFFFF, 0.85).setScrollFactor(0).setDepth(-9);

        // Blocky rectangular voxel mountains (ZERO round shapes!)
        const mtG = this.add.graphics().setScrollFactor(0.16).setDepth(-7);
        for (let x = -20; x < levelW * 0.4 + 400; x += 180) {
            const tiers = 3 + (Math.abs(x) % 2);
            for (let t = 0; t < tiers; t++) {
                const w = 170 - t * 38;
                const h = 38;
                const y = 510 - t * 36;
                mtG.fillStyle(t === tiers - 1 ? 0x5D9C33 : 0x78909C, 0.86).fillRect(x + t * 19, y, w, h);
                mtG.fillStyle(t === tiers - 1 ? 0x7AC74F : 0x90A4AE, 0.86).fillRect(x + t * 19, y, w, 6);
            }
        }
        // Floating blocky Minecraft square clouds
        this.mcClouds = [];
        for (let i = 0; i < 8; i++) {
            const cl = this.add.image(Phaser.Math.Between(-80, 920), Phaser.Math.Between(65, 190), 'mc_cloud')
                .setScale(Phaser.Math.FloatBetween(2.0, 3.2)).setAlpha(0.88).setScrollFactor(0).setDepth(-5);
            cl.cloudSpeed = Phaser.Math.FloatBetween(0.1, 0.25);
            this.mcClouds.push(cl);
        }
        // Floating square cube sparkles
        this.mcParticles = [];
        const pCols = [0x7AC74F, 0x00E5FF, 0xFFD54F, 0xE040FB];
        for (let i = 0; i < 22; i++) {
            const sq = this.add.rectangle(Phaser.Math.Between(10, 790), Phaser.Math.Between(70, 540), 5, 5, pCols[i % 4], 0.55)
                .setScrollFactor(0).setDepth(3);
            sq.phase = Phaser.Math.FloatBetween(0, Math.PI * 2);
            sq.speedY = Phaser.Math.FloatBetween(0.2, 0.55);
            this.mcParticles.push(sq);
        }
    }

    createParallaxImages(bgKey) {
        this.bgFar = this.add.tileSprite(0, 0, 800, 600, bgKey).setOrigin(0, 0).setScrollFactor(0).setAlpha(0.6).setDepth(-9);
        this.bgMain = this.add.tileSprite(0, 0, 800, 600, bgKey).setOrigin(0, 0).setScrollFactor(0).setDepth(-8);
    }

    createClouds(tintColor) {
        this.clouds = [];
        for (let i = 0; i < 10; i++) {
            const cloud = this.add.image(Phaser.Math.Between(-100, 900), Phaser.Math.Between(35, 180), 'cloud');
            cloud.setScale(Phaser.Math.FloatBetween(2, 4.8)).setAlpha(Phaser.Math.FloatBetween(0.3, 0.7)).setScrollFactor(0).setDepth(-5);
            if (tintColor) cloud.setTint(tintColor);
            cloud.cloudSpeed = Phaser.Math.FloatBetween(0.08, 0.25);
            this.clouds.push(cloud);
        }
    }

    createSpringDecor(levelW) {
        const treesG = this.add.graphics().setScrollFactor(0.4).setDepth(-6);
        for (let i = 0; i < Math.floor(levelW / 140); i++) {
            const tx = i * 140 + Phaser.Math.Between(20, 80);
            const ty = Phaser.Math.Between(400, 440);
            treesG.fillStyle(0x1B5E20, 0.25).fillRect(tx, ty - 25, 5, 25);
            treesG.fillStyle(0x2E7D32, 0.2).fillCircle(tx + 2, ty - 35, Phaser.Math.Between(12, 20));
        }
        this.petals = [];
        const colors = [0xFF69B4, 0xFFB6C1, 0xFF1493, 0xFFDAB9, 0xFFC0CB];
        for (let i = 0; i < 25; i++) {
            const p = this.add.circle(Phaser.Math.Between(0, 800), Phaser.Math.Between(-50, 600), Phaser.Math.Between(1, 3), colors[i % 5])
                .setScrollFactor(0).setAlpha(Phaser.Math.FloatBetween(0.3, 0.7)).setDepth(3);
            p.petalSpeed = Phaser.Math.FloatBetween(0.2, 0.6);
            p.petalDrift = Phaser.Math.FloatBetween(-0.3, 0.3);
            this.petals.push(p);
        }
    }

    createParkDecor(levelW) {
        const silG = this.add.graphics().setScrollFactor(0.3).setDepth(-6);
        for (let i = 0; i < Math.floor(levelW / 150); i++) {
            const tx = i * 150 + Phaser.Math.Between(20, 80);
            const ty = Phaser.Math.Between(390, 430);
            silG.fillStyle(0x1a0e08, 0.3).fillRect(tx, ty - 20, 6, 20);
            silG.fillCircle(tx + 3, ty - 30, Phaser.Math.Between(10, 18));
        }
        this.fireflies = [];
        for (let i = 0; i < 20; i++) {
            const ff = this.add.circle(Phaser.Math.Between(0, 800), Phaser.Math.Between(100, 500), Phaser.Math.Between(1, 2), 0xFFFF88)
                .setScrollFactor(0).setAlpha(0).setDepth(3);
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
                const checkL = targetTileIdx - offset;
                const checkR = targetTileIdx + offset;
                if (checkL > 2 && !this.gaps.includes(checkL) && !this.gaps.includes(checkL - 1) && !this.gaps.includes(checkL + 1)) {
                    actualTileIdx = checkL; break;
                }
                if (checkR < numTiles - 2 && !this.gaps.includes(checkR) && !this.gaps.includes(checkR - 1) && !this.gaps.includes(checkR + 1)) {
                    actualTileIdx = checkR; break;
                }
                offset++;
            }
            const lx = actualTileIdx * 32 + 16;
            this.add.rectangle(lx, 490, 4, 80, 0x555555).setDepth(-7);
            this.add.circle(lx, 450, 6, 0xFFD700, 0.5).setDepth(-7);
            this.add.circle(lx, 452, 20, 0xFFD700, 0.1).setDepth(-7);
        }
    }

    createSnowWorldBackdrop(levelW) {
        this.snowStars = [];
        for (let i = 0; i < 35; i++) {
            const s = this.add.circle(Phaser.Math.Between(10, 790), Phaser.Math.Between(55, 220), Phaser.Math.FloatBetween(1, 2), 0xFFFFFF, 0.6)
                .setScrollFactor(0).setDepth(-9);
            s.phase = Phaser.Math.FloatBetween(0, Math.PI * 2);
            this.snowStars.push(s);
        }
        this.auroraG = this.add.graphics().setScrollFactor(0).setDepth(-8);

        const farMt = this.add.graphics().setScrollFactor(0.15).setDepth(-7);
        for (let x = -50; x < levelW * 0.35 + 400; x += 180) {
            const h = Phaser.Math.Between(160, 250);
            farMt.fillStyle(0x5C8BB8, 0.7).fillTriangle(x, 550, x + 110, 550 - h, x + 220, 550);
            farMt.fillStyle(0xE1F5FE, 0.85).fillTriangle(x + 70, 550 - h * 0.64, x + 110, 550 - h, x + 150, 550 - h * 0.64);
        }
        const midMt = this.add.graphics().setScrollFactor(0.35).setDepth(-6);
        for (let x = 0; x < levelW * 0.55 + 400; x += 140) {
            const h = Phaser.Math.Between(100, 170);
            midMt.fillStyle(0x7FB3D5, 0.8).fillTriangle(x, 550, x + 85, 550 - h, x + 170, 550);
            midMt.fillStyle(0xFFFFFF, 0.9).fillTriangle(x + 52, 550 - h * 0.62, x + 85, 550 - h, x + 118, 550 - h * 0.62);
        }
        this.createClouds(0xE1F5FE);

        this.snowflakes = [];
        for (let i = 0; i < 45; i++) {
            const f = this.add.image(Phaser.Math.Between(0, 800), Phaser.Math.Between(-20, 600), 'snowflake')
                .setScrollFactor(0).setDepth(i % 3 === 0 ? 4 : -4);
            f.setScale(Phaser.Math.FloatBetween(0.7, 1.8)).setAlpha(Phaser.Math.FloatBetween(0.4, 0.9));
            f.fallSpeed = Phaser.Math.FloatBetween(0.5, 1.5);
            f.swayPhase = Phaser.Math.FloatBetween(0, Math.PI * 2);
            this.snowflakes.push(f);
        }
    }

    createDesertWorldBackdrop(levelW) {
        this.desertSunHalo = this.add.circle(670, 125, 62, 0xFFE082, 0.28).setScrollFactor(0).setDepth(-9);
        this.desertSun = this.add.circle(670, 125, 38, 0xFFF176, 0.95).setScrollFactor(0).setDepth(-9);

        const pyrG = this.add.graphics().setScrollFactor(0.18).setDepth(-7);
        for (let x = 60; x < levelW * 0.4 + 400; x += 320) {
            const h = Phaser.Math.Between(130, 190);
            const w = h * 1.4;
            pyrG.fillStyle(0xE6A14A, 0.85).fillTriangle(x, 550, x + w * 0.5, 550 - h, x + w * 0.6, 550);
            pyrG.fillStyle(0xB86E22, 0.85).fillTriangle(x + w * 0.5, 550 - h, x + w, 550, x + w * 0.6, 550);
        }
        const duneG = this.add.graphics().setScrollFactor(0.35).setDepth(-6);
        for (let x = -80; x < levelW * 0.6 + 400; x += 220) {
            duneG.fillStyle(0xF5B041, 0.75).fillEllipse(x + 110, 540, 280, 110);
            duneG.fillStyle(0xF8C471, 0.5).fillEllipse(x + 80, 525, 160, 65);
        }
        this.createClouds(0xFFE0B2);

        this.sandDust = [];
        for (let i = 0; i < 32; i++) {
            const d = this.add.circle(Phaser.Math.Between(0, 800), Phaser.Math.Between(120, 550), Phaser.Math.FloatBetween(1, 2.5), 0xFFE082)
                .setScrollFactor(0).setAlpha(Phaser.Math.FloatBetween(0.25, 0.55)).setDepth(3);
            d.dustSpeed = Phaser.Math.FloatBetween(0.9, 2.2);
            d.wavePhase = Phaser.Math.FloatBetween(0, Math.PI * 2);
            this.sandDust.push(d);
        }
        this.tumbleweeds = [];
        for (let i = 0; i < 3; i++) {
            const tw = this.add.image(Phaser.Math.Between(0, 800), 534, 'tumbleweed')
                .setScale(2.2).setScrollFactor(0).setAlpha(0.7).setDepth(-2);
            tw.speedX = Phaser.Math.FloatBetween(0.7, 1.4);
            tw.bouncePhase = Phaser.Math.FloatBetween(0, Math.PI * 2);
            this.tumbleweeds.push(tw);
        }
    }

    createSimpsonWorldBackdrop(levelW) {
        // Fluffy Simpsons intro cartoon clouds
        const cloudG = this.add.graphics().setScrollFactor(0.1).setDepth(-8);
        for (let cx = 60; cx < levelW * 0.35 + 600; cx += 210) {
            const cy = 95 + (cx % 3) * 28;
            cloudG.fillStyle(0xFFFFFF, 0.96).lineStyle(2.5, 0x111111, 0.85);
            cloudG.fillEllipse(cx, cy, 86, 44).fillEllipse(cx - 28, cy + 8, 52, 34).fillEllipse(cx + 30, cy + 8, 52, 34);
            cloudG.strokeEllipse(cx, cy, 86, 44);
        }

        // Distant cartoon green hills + bold Springfield hillside sign
        const hillG = this.add.graphics().setScrollFactor(0.14).setDepth(-8);
        for (let x = -60; x < levelW * 0.35 + 400; x += 260) {
            hillG.fillStyle(0x68B82E, 0.9).lineStyle(2.5, 0x111111, 0.8);
            hillG.fillEllipse(x + 130, 520, 340, 220).strokeEllipse(x + 130, 520, 340, 220);
        }
        this.add.text(260, 335, 'SPRINGFIELD', {
            fontSize: '21px', fill: '#FFFFFF', fontFamily: 'Arial Black, Arial', fontStyle: 'bold',
            stroke: '#111111', strokeThickness: 5
        }).setScrollFactor(0.14).setDepth(-8);

        // Cartoon-outlined Springfield Nuclear Power Plant cooling towers
        const plantG = this.add.graphics().setScrollFactor(0.2).setDepth(-7);
        this.simpsonSteamOrigin = [];
        for (let x = 180; x < levelW * 0.4 + 400; x += 520) {
            plantG.fillStyle(0xCFD8DC, 0.96).lineStyle(2.5, 0x111111, 0.95);
            const t1 = [
                { x: x - 6, y: 550 }, { x: x + 10, y: 420 }, { x: x + 4, y: 332 },
                { x: x + 68, y: 332 }, { x: x + 62, y: 420 }, { x: x + 78, y: 550 }
            ];
            plantG.fillPoints(t1, true).strokePoints(t1, true);
            plantG.fillStyle(0xFED90F, 0.95).fillRect(x + 6, 440, 60, 9);
            const t2 = [
                { x: x + 86, y: 550 }, { x: x + 100, y: 430 }, { x: x + 94, y: 350 },
                { x: x + 150, y: 350 }, { x: x + 144, y: 430 }, { x: x + 160, y: 550 }
            ];
            plantG.fillPoints(t2, true).strokePoints(t2, true);
            this.simpsonSteamOrigin.push({ x: x + 36, y: 326 }, { x: x + 122, y: 344 });
        }
        this.simpsonSteam = [];
        this.simpsonSteamOrigin.forEach(orig => {
            for (let j = 0; j < 4; j++) {
                const puff = this.add.circle(orig.x, orig.y - j * 28, 18 + j * 4, j % 2 === 0 ? 0xFFFFFF : 0xCCFF90, 0.65)
                    .setStrokeStyle(2, 0x111111, 0.65).setScrollFactor(0.2).setDepth(-7);
                puff.baseX = orig.x; puff.baseY = orig.y; puff.life = j * 0.25;
                this.simpsonSteam.push(puff);
            }
        });

        // Cartoon Springfield Monorail Track & animated cartoon Monorail car
        const railG = this.add.graphics().setScrollFactor(0.24).setDepth(-7);
        railG.fillStyle(0xB0BEC5, 0.95).lineStyle(2, 0x111111, 0.9).fillRect(0, 224, levelW * 0.4 + 900, 8).strokeRect(0, 224, levelW * 0.4 + 900, 8);
        for (let px = 40; px < levelW * 0.4 + 800; px += 190) {
            railG.fillStyle(0x78909C, 0.95).fillRect(px, 232, 12, 318).strokeRect(px, 232, 12, 318);
        }
        this.simpsonMonorail = this.add.image(-120, 206, 'monorail_car').setScale(1.0).setScrollFactor(0).setDepth(-6);

        // Cartoon-outlined Springfield landmarks
        const townG = this.add.graphics().setScrollFactor(0.35).setDepth(-6);
        for (let x = 20; x < levelW * 0.55 + 500; x += 205) {
            const idx = Math.floor(x / 205) % 5;
            townG.lineStyle(2.5, 0x111111, 0.95);
            if (idx === 0) {
                townG.fillStyle(0xF8BBD0, 0.98).fillRect(x, 425, 110, 123).strokeRect(x, 425, 110, 123);
                townG.fillStyle(0x8D6E63, 0.98).fillTriangle(x - 8, 425, x + 55, 378, x + 118, 425).strokeTriangle(x - 8, 425, x + 55, 378, x + 118, 425);
                townG.fillStyle(0xF48FB1, 0.98).fillRect(x + 110, 465, 55, 83).strokeRect(x + 110, 465, 55, 83);
                townG.fillStyle(0xCFD8DC, 0.98).fillRect(x + 118, 488, 38, 60).strokeRect(x + 118, 488, 38, 60);
                townG.fillStyle(0xFED90F, 0.95).fillRect(x + 16, 445, 22, 24).strokeRect(x + 16, 445, 22, 24);
                townG.fillRect(x + 70, 445, 22, 24).strokeRect(x + 70, 445, 22, 24);
                townG.fillStyle(0xE53935, 0.98).fillRect(x + 45, 500, 18, 48).strokeRect(x + 45, 500, 18, 48);
            } else if (idx === 1) {
                townG.fillStyle(0xFFF3E0, 0.98).fillRect(x, 445, 145, 103).strokeRect(x, 445, 145, 103);
                townG.fillStyle(0x43A047, 0.98).fillRect(x - 4, 430, 153, 22).strokeRect(x - 4, 430, 153, 22);
                townG.fillStyle(0xEF5350, 0.98).fillRect(x + 14, 434, 116, 13).strokeRect(x + 14, 434, 116, 13);
                townG.fillStyle(0x4FC3F7, 0.9).fillRect(x + 14, 468, 48, 44).strokeRect(x + 14, 468, 48, 44);
                townG.fillRect(x + 84, 468, 48, 44).strokeRect(x + 84, 468, 48, 44);
            } else if (idx === 2) {
                townG.fillStyle(0x8D4E3B, 0.98).fillRect(x, 438, 128, 110).strokeRect(x, 438, 128, 110);
                townG.fillStyle(0x7B1FA2, 0.98).fillRect(x + 12, 472, 104, 16).strokeRect(x + 12, 472, 104, 16);
                townG.fillStyle(0xFED90F, 0.98).fillRect(x + 28, 446, 72, 18).strokeRect(x + 28, 446, 72, 18);
            } else if (idx === 3) {
                townG.fillStyle(0xFFECB3, 0.98).fillRect(x, 442, 140, 106).strokeRect(x, 442, 140, 106);
                townG.fillStyle(0xE53935, 0.98).fillRect(x - 6, 428, 152, 18).strokeRect(x - 6, 428, 152, 18);
                townG.fillStyle(0xFED90F, 0.98).fillEllipse(x + 70, 405, 58, 22).strokeEllipse(x + 70, 405, 58, 22);
                townG.fillStyle(0x6D4C41, 0.98).fillRect(x + 42, 412, 56, 8);
            } else {
                townG.fillStyle(0xB71C1C, 0.98).fillRect(x, 430, 155, 118).strokeRect(x, 430, 155, 118);
                townG.fillStyle(0xECEFF1, 0.98).fillRect(x + 52, 376, 50, 56).strokeRect(x + 52, 376, 50, 56);
                townG.fillStyle(0x455A64, 0.98).fillTriangle(x + 48, 376, x + 77, 342, x + 106, 376).strokeTriangle(x + 48, 376, x + 77, 342, x + 106, 376);
                townG.fillStyle(0xFED90F, 0.98).fillCircle(x + 77, 398, 12).strokeCircle(x + 77, 398, 12);
            }
        }
        this.simpsonMotes = [];
        const moteCols = [0x76FF03, 0xFF69B4, 0xFED90F, 0x4FC3F7];
        for (let i = 0; i < 22; i++) {
            const m = this.add.circle(Phaser.Math.Between(0, 800), Phaser.Math.Between(60, 540), Phaser.Math.FloatBetween(2, 3.5), moteCols[i % 4])
                .setStrokeStyle(1, 0x111111, 0.5).setScrollFactor(0).setAlpha(0.75).setDepth(3);
            m.phase = Phaser.Math.FloatBetween(0, Math.PI * 2);
            m.speedY = Phaser.Math.FloatBetween(0.25, 0.65);
            this.simpsonMotes.push(m);
        }
    }

    // ==================== EVERY 10 LEVELS: FERIA DE KRUSTY EL PAYASO (KRUSTYLAND CARTOON!) ====================
    createKrustylandBackdrop(levelW, stageNum) {
        // Cartoon fluffy white Simpsons clouds
        const cloudG = this.add.graphics().setScrollFactor(0.1).setDepth(-8);
        for (let cx = 60; cx < levelW * 0.35 + 600; cx += 220) {
            const cy = 90 + (cx % 3) * 24;
            cloudG.fillStyle(0xFFFFFF, 0.96).lineStyle(2.5, 0x111111, 0.8);
            cloudG.fillEllipse(cx, cy, 90, 42).strokeEllipse(cx, cy, 90, 42);
        }

        // Giant Spinning Krustyland Ferris Wheel (fixed parallax in fairground sky!)
        this.krustyWheel = this.add.container(610, 320).setScrollFactor(0.14).setDepth(-7);
        const wg = this.add.graphics();
        wg.lineStyle(4, 0x111111, 0.95).strokeCircle(0, 0, 128);
        wg.lineStyle(3, 0xFED90F, 0.98).strokeCircle(0, 0, 126);
        wg.lineStyle(2.5, 0xE53935, 0.95).strokeCircle(0, 0, 96);
        const cabCols = [0xFF5252, 0xFED90F, 0x00E5FF, 0x76FF03, 0xFF80AB, 0xAB47BC, 0xFF9800, 0x4FC3F7];
        const wObjs = [wg];
        for (let a = 0; a < 8; a++) {
            const rad = (a * Math.PI) / 4;
            const gx = Math.cos(rad) * 126;
            const gy = Math.sin(rad) * 126;
            wg.lineStyle(2.5, 0x111111, 0.85).moveTo(0, 0).lineTo(gx, gy).strokePath();
            const cab = this.add.rectangle(gx, gy, 24, 18, cabCols[a]).setStrokeStyle(2, 0x111111);
            wObjs.push(cab);
        }
        this.krustyWheel.add(wObjs);
        const standG = this.add.graphics().setScrollFactor(0.14).setDepth(-7);
        standG.lineStyle(6, 0x455A64, 0.95).moveTo(610, 320).lineTo(540, 550).moveTo(610, 320).lineTo(680, 550).strokePath();

        // Tooth Chipper Cartoon Roller Coaster Loop + Animated Coaster Train
        const coasterG = this.add.graphics().setScrollFactor(0.24).setDepth(-7);
        coasterG.lineStyle(5, 0x111111, 0.95).beginPath();
        for (let x = 0; x < levelW * 0.45 + 700; x += 28) {
            const y = 390 - Math.sin(x * 0.015) * 72;
            if (x === 0) coasterG.moveTo(x, y); else coasterG.lineTo(x, y);
        }
        coasterG.strokePath();
        coasterG.lineStyle(3, 0xE53935, 0.95).beginPath();
        for (let x = 0; x < levelW * 0.45 + 700; x += 28) {
            const y = 390 - Math.sin(x * 0.015) * 72;
            if (x === 0) coasterG.moveTo(x, y); else coasterG.lineTo(x, y);
        }
        coasterG.strokePath();
        this.krustyCoasterX = 0;
        this.krustyCoaster = this.add.rectangle(100, 380, 42, 16, 0xFED90F).setStrokeStyle(2.5, 0x111111).setScrollFactor(0).setDepth(-6);

        // Krustyland Fairground Tents & Giant Cartoon Krusty Arch Signs!
        for (let x = 90; x < levelW * 0.55 + 400; x += 240) {
            this.add.image(x, 548, 'krusty_tent').setOrigin(0.5, 1).setScale(1.45).setScrollFactor(0.34).setDepth(-6);
            this.add.image(x + 115, 548, 'krusty_sign').setOrigin(0.5, 1).setScale(1.25).setScrollFactor(0.34).setDepth(-6);
        }

        // Giant Carnival "KRUSTYLAND" Cartoon Banner & Flashing Fairground Bulbs
        const signBg = this.add.rectangle(260, 152, 270, 42, 0xE53935, 0.96).setStrokeStyle(3, 0x111111).setScrollFactor(0.16).setDepth(-7);
        this.add.text(260, 152, '🤡 KRUSTYLAND 🎪', {
            fontSize: '22px', fill: '#FED90F', fontFamily: 'Arial Black, Arial', fontStyle: 'bold',
            stroke: '#111111', strokeThickness: 5
        }).setOrigin(0.5).setScrollFactor(0.16).setDepth(-7);

        this.krustyBulbs = [];
        const bCols = [0xFED90F, 0xFF5252, 0x00E5FF, 0x76FF03, 0xFF80AB];
        for (let i = 0; i < 14; i++) {
            const b = this.add.circle(135 + i * 19, 131 + (i % 2) * 42, 4, bCols[i % 5]).setStrokeStyle(1, 0x111111).setScrollFactor(0.16).setDepth(-6);
            b.idx = i;
            this.krustyBulbs.push(b);
        }
        // Floating cartoon carnival balloons
        this.krustyBalloons = [];
        for (let i = 0; i < 14; i++) {
            const bl = this.add.ellipse(Phaser.Math.Between(30, 770), Phaser.Math.Between(90, 520), 14, 18, bCols[i % 5], 0.85)
                .setStrokeStyle(1.8, 0x111111).setScrollFactor(0).setDepth(3);
            bl.phase = Phaser.Math.FloatBetween(0, Math.PI * 2);
            bl.speedY = Phaser.Math.FloatBetween(0.35, 0.7);
            this.krustyBalloons.push(bl);
        }
        if (stageNum % 10 === 0) {
            this.time.delayedCall(250, () => {
                if (!this.isDead && this.player && this.player.active) {
                    this.floatLabel(this.player.x, this.player.y - 76, `🎪 ¡NIVEL ${stageNum}: FERIA DE KRUSTY!`, '#FED90F');
                }
            });
        }
    }

    createPokemonWorldBackdrop(levelW) {
        // Mt. Silver / Indigo Plateau majestic peaks + Stadium domes!
        const farMt = this.add.graphics().setScrollFactor(0.14).setDepth(-8);
        for (let x = -40; x < levelW * 0.35 + 400; x += 220) {
            const h = Phaser.Math.Between(140, 215);
            farMt.fillStyle(0x78909C, 0.75).fillTriangle(x, 548, x + 120, 548 - h, x + 240, 548);
            farMt.fillStyle(0xECEFF1, 0.85).fillTriangle(x + 82, 548 - h * 0.68, x + 120, 548 - h, x + 158, 548 - h * 0.68);
        }
        // Pokemon Center & Indigo Stadium silhouettes (mid-far parallax)
        const farHills = this.add.graphics().setScrollFactor(0.24).setDepth(-7);
        for (let x = 20; x < levelW * 0.45 + 400; x += 280) {
            farHills.fillStyle(0x66BB6A, 0.82).fillEllipse(x + 140, 538, 330, 175);
            // Pokemon Center building with red Pokeball dome
            farHills.fillStyle(0xECEFF1, 0.92).fillRect(x + 80, 462, 110, 86);
            farHills.fillStyle(0xE53935, 0.95).fillEllipse(x + 135, 462, 114, 48);
            farHills.fillStyle(0x212121, 0.95).fillRect(x + 78, 460, 114, 6);
            farHills.fillStyle(0xFFFFFF, 0.95).fillCircle(x + 135, 463, 10);
            farHills.fillStyle(0x4FC3F7, 0.9).fillRect(x + 118, 502, 34, 46); // glass doors
        }
        const midHills = this.add.graphics().setScrollFactor(0.38).setDepth(-6);
        for (let x = -60; x < levelW * 0.55 + 400; x += 180) {
            midHills.fillStyle(0x43A047, 0.88).fillEllipse(x + 90, 548, 230, 120);
        }
        this.createClouds();
        this.pokeSpores = [];
        for (let i = 0; i < 28; i++) {
            const sp = this.add.circle(Phaser.Math.Between(0, 800), Phaser.Math.Between(80, 550), Phaser.Math.FloatBetween(1.5, 3), i % 3 === 0 ? 0xFFEE58 : (i % 3 === 1 ? 0xEF5350 : 0xA5D6A7))
                .setScrollFactor(0).setAlpha(0.6).setDepth(3);
            sp.phase = Phaser.Math.FloatBetween(0, Math.PI * 2);
            sp.speedY = Phaser.Math.FloatBetween(0.2, 0.55);
            this.pokeSpores.push(sp);
        }
    }

    createJoJoWorldBackdrop(levelW) {
        // Dramatic diagonal anime light rays (David Production sky style!)
        const rays = this.add.graphics().setScrollFactor(0).setDepth(-9);
        for (let i = 0; i < 6; i++) {
            const rx = 40 + i * 145;
            rays.fillStyle(i % 2 === 0 ? 0xFFF59D : 0xEA80FC, 0.08)
                .fillTriangle(650, 140, rx - 30, 600, rx + 75, 600);
        }

        // Dramatic Cairo golden sun + pulsing aura + rotating golden time-clock ring!
        this.jojoSunHalo = this.add.circle(650, 140, 82, 0xEA80FC, 0.24).setStrokeStyle(2, 0xFFD54F, 0.45).setScrollFactor(0).setDepth(-9);
        this.jojoSun = this.add.circle(650, 140, 48, 0xFFD54F, 0.95).setStrokeStyle(3, 0x111111).setScrollFactor(0).setDepth(-9);
        this.jojoClockRing = this.add.graphics().setPosition(650, 140).setScrollFactor(0).setDepth(-8);
        this.jojoClockRing.lineStyle(2.5, 0x111111, 0.65).strokeCircle(0, 0, 64);
        this.jojoClockRing.lineStyle(2, 0xFFF59D, 0.85).strokeCircle(0, 0, 60);
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            this.jojoClockRing.lineStyle(i % 3 === 0 ? 3.5 : 2, 0xFFD54F, 0.85)
                .beginPath().moveTo(Math.cos(a) * 53, Math.sin(a) * 53).lineTo(Math.cos(a) * 63, Math.sin(a) * 63).strokePath();
        }

        // Far Cairo Giza Pyramids & clocktower mansion spires (ink-outlined manga silhouettes!)
        const farCity = this.add.graphics().setScrollFactor(0.16).setDepth(-8);
        for (let x = -20; x < levelW * 0.35 + 400; x += 240) {
            farCity.fillStyle(0x311B92, 0.9).fillTriangle(x, 548, x + 78, 378, x + 156, 548);
            farCity.lineStyle(2.5, 0x111111, 0.85).strokeTriangle(x, 548, x + 78, 378, x + 156, 548);
            // Sunlit pyramid facet
            farCity.fillStyle(0x6A1B9A, 0.72).fillTriangle(x + 78, 378, x + 114, 548, x + 156, 548);
            farCity.fillStyle(0x4A148C, 0.92).fillRect(x + 150, 358, 56, 190);
            farCity.lineStyle(2.5, 0x111111, 0.85).strokeRect(x + 150, 358, 56, 190);
            farCity.fillStyle(0xFFD54F, 0.95).fillCircle(x + 178, 386, 14);
            farCity.lineStyle(2, 0x111111, 0.9).strokeCircle(x + 178, 386, 14);
        }

        // Ornate purple-gold Colosseum arches, Morioh roofs & glowing Venice windows (mid parallax)
        const cityG = this.add.graphics().setScrollFactor(0.3).setDepth(-7);
        for (let x = 0; x < levelW * 0.5 + 400; x += 175) {
            const h = Phaser.Math.Between(118, 192);
            cityG.fillStyle(0x4A148C, 0.95).fillRect(x, 548 - h, 128, h);
            cityG.lineStyle(2.5, 0x111111, 0.9).strokeRect(x, 548 - h, 128, h);
            cityG.fillStyle(0x7B1FA2, 0.95).fillTriangle(x - 8, 548 - h, x + 64, 548 - h - 46, x + 136, 548 - h);
            cityG.lineStyle(2.5, 0x111111, 0.9).strokeTriangle(x - 8, 548 - h, x + 64, 548 - h - 46, x + 136, 548 - h);
            cityG.fillStyle(0xFFD54F, 0.96).fillRect(x, 548 - h, 128, 6);
            cityG.fillStyle(0xFFF59D, 0.78).fillRect(x + 22, 548 - h + 28, 22, 38).fillRect(x + 82, 548 - h + 28, 22, 38);
            cityG.lineStyle(2, 0x111111, 0.8).strokeRect(x + 22, 548 - h + 28, 22, 38).strokeRect(x + 82, 548 - h + 28, 22, 38);
        }

        // Stylized anime clouds
        const cloudG = this.add.graphics().setScrollFactor(0.08).setDepth(-8);
        for (let cx = 60; cx < 820; cx += 195) {
            const cy = Phaser.Math.Between(68, 165);
            cloudG.fillStyle(0xF3E5F5, 0.82).fillEllipse(cx, cy, 96, 30);
            cloudG.fillStyle(0xCE93D8, 0.68).fillEllipse(cx + 28, cy + 8, 64, 22);
            cloudG.lineStyle(2, 0x111111, 0.45).strokeEllipse(cx, cy, 96, 30);
        }

        // Floating animated MENACING katakana ("ゴ" & "ド") anime auras!
        this.menacingSprites = [];
        for (let i = 0; i < 20; i++) {
            const isDo = i % 3 === 0;
            const m = this.add.image(Phaser.Math.Between(25, 775), Phaser.Math.Between(80, 545), isDo ? 'menacing_do' : 'menacing_kanji')
                .setScrollFactor(0).setScale(Phaser.Math.FloatBetween(0.75, 1.2)).setAlpha(0.72).setDepth(3);
            m.phase = Phaser.Math.FloatBetween(0, Math.PI * 2);
            m.speedY = Phaser.Math.FloatBetween(0.4, 0.85);
            this.menacingSprites.push(m);
        }

        // Fullscreen anime ZA WARUDO Time-Stop tint overlay (visible when timeStopTimer > 0)
        this.jojoTimeStopOverlay = this.add.rectangle(400, 300, 800, 600, 0x3F51B5, 0).setScrollFactor(0).setDepth(64);
    }

    createDragonBallBackdrop(levelW) {
        const isNamek = this.dbBiome === 'namek';
        this.dbNamekSuns = [];
        if (isNamek) {
            // Iconic Three Bright Suns of Planet Namek!
            [[160, 108, 28, 0xFFF59D], [620, 96, 42, 0xFFEE58], [710, 165, 22, 0xFFE082]].forEach(([sx, sy, sr, sc]) => {
                const halo = this.add.circle(sx, sy, sr * 1.45, sc, 0.24).setScrollFactor(0).setDepth(-9);
                this.add.circle(sx, sy, sr, sc, 0.96).setStrokeStyle(2.5, 0x111111).setScrollFactor(0).setDepth(-9);
                this.dbNamekSuns.push(halo);
            });
            // Namek turquoise sea horizon band
            this.add.rectangle(400, 498, 800, 105, 0x00897B, 0.72).setScrollFactor(0).setDepth(-8);
            // Distant rounded blue-green Namek islands & mesas (ink-outlined anime style!)
            const nG = this.add.graphics().setScrollFactor(0.18).setDepth(-8);
            for (let x = -20; x < levelW * 0.35 + 420; x += 200) {
                nG.fillStyle(0x2E7D8B, 0.92).fillEllipse(x + 60, 470, 120, 95);
                nG.lineStyle(2.5, 0x111111, 0.85).strokeEllipse(x + 60, 470, 120, 95);
                nG.fillStyle(0x00C896, 0.95).fillEllipse(x + 60, 434, 106, 26);
                nG.fillStyle(0x00BFA5, 0.92).fillRect(x + 135, 370, 10, 118);
                nG.fillStyle(0x64FFDA, 0.92).fillCircle(x + 140, 362, 24);
                nG.lineStyle(2, 0x111111, 0.85).strokeCircle(x + 140, 362, 24);
            }
            this.time.delayedCall(250, () => {
                if (!this.isDead && this.player && this.player.active) {
                    this.floatLabel(this.player.x, this.player.y - 76, '🟢 ¡PLANETA NAMEK!', '#64FFDA');
                }
            });
        } else {
            // Dragon Ball Earth Sun + Fluffy Toriyama clouds
            this.add.circle(660, 118, 46, 0xFFD54F, 0.96).setStrokeStyle(3, 0x111111).setScrollFactor(0).setDepth(-9);
            const cloudG = this.add.graphics().setScrollFactor(0.08).setDepth(-8);
            for (let cx = 60; cx < 820; cx += 180) {
                const cy = Phaser.Math.Between(65, 165);
                cloudG.fillStyle(0xFFFFFF, 0.95).fillEllipse(cx, cy, 94, 34).fillEllipse(cx - 26, cy + 8, 52, 26).fillEllipse(cx + 28, cy + 8, 52, 26);
                cloudG.lineStyle(2, 0x111111, 0.7).strokeEllipse(cx, cy, 94, 34);
            }
            // Iconic rounded Dragon Ball Paozu peaks & plateaus + Kame House silhouette!
            const mtG = this.add.graphics().setScrollFactor(0.2).setDepth(-8);
            for (let x = -20; x < levelW * 0.35 + 400; x += 210) {
                mtG.fillStyle(0x8D6E63, 0.92).fillTriangle(x, 548, x + 55, 368, x + 125, 548);
                mtG.lineStyle(2.5, 0x111111, 0.85).strokeTriangle(x, 548, x + 55, 368, x + 125, 548);
                mtG.fillStyle(0x43A047, 0.95).fillEllipse(x + 152, 480, 120, 145);
                mtG.lineStyle(2.5, 0x111111, 0.85).strokeEllipse(x + 152, 480, 120, 145);
            }
            this.add.image(280, 492, 'db_kame_house').setScale(1.15).setScrollFactor(0.14).setDepth(-7);
        }

        // Animated floating Ki energy orbs across both Earth & Namek skies!
        this.dbKiSparks = [];
        for (let i = 0; i < 16; i++) {
            const k = this.add.image(Phaser.Math.Between(30, 770), Phaser.Math.Between(85, 540), 'db_ki_spark')
                .setScrollFactor(0).setScale(Phaser.Math.FloatBetween(0.55, 0.95)).setAlpha(0.75).setDepth(3);
            k.phase = Phaser.Math.FloatBetween(0, Math.PI * 2);
            k.speedY = Phaser.Math.FloatBetween(0.45, 0.95);
            this.dbKiSparks.push(k);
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
                this.add.image(fx, 548, flowerTypes[i % 4]).setScale(Phaser.Math.FloatBetween(2, 3.5)).setOrigin(0.5, 1).setDepth(1);
            }
        } else if (this.world === 2) {
            const flowerTypes = ['flower_rose', 'flower_daisy'];
            for (let i = 0; i < 25; i++) {
                const fx = Phaser.Math.Between(50, levelW - 50);
                if (!isSafeDecor(fx)) continue;
                this.add.image(fx, 548, flowerTypes[i % 2]).setScale(Phaser.Math.FloatBetween(1.5, 2.5)).setOrigin(0.5, 1).setDepth(1).setAlpha(0.7);
            }
        } else if (this.world === 3) {
            for (let i = 0; i < 24; i++) {
                const tx = Phaser.Math.Between(90, levelW - 90);
                if (!isSafeDecor(tx)) continue;
                const key = (i % 4 === 0) ? 'snowman' : 'snow_tree';
                this.add.image(tx, 548, key).setScale(key === 'snowman' ? 2.5 : Phaser.Math.FloatBetween(2.2, 3.2)).setOrigin(0.5, 1).setDepth(-1);
            }
        } else if (this.world === 4) {
            for (let i = 0; i < 26; i++) {
                const dx = Phaser.Math.Between(90, levelW - 90);
                if (!isSafeDecor(dx)) continue;
                const key = (i % 4 === 0) ? 'palm_tree' : 'cactus';
                this.add.image(dx, 548, key).setScale(key === 'palm_tree' ? 2.8 : Phaser.Math.FloatBetween(2.0, 2.8)).setOrigin(0.5, 1).setDepth(-1);
            }
        } else if (this.world === 5) {
            const simpsonProps = ['nuclear_barrel', 'lard_donut', 'lard_lad_statue', 'simpson_couch', 'springfield_tire_fire', 'jebediah_statue', 'krusty_tent', 'krusty_sign'];
            const count = Math.max(26, Math.floor(levelW / 125));
            for (let i = 0; i < count; i++) {
                const sx = Phaser.Math.Between(90, levelW - 90);
                if (!isSafeDecor(sx)) continue;
                const key = simpsonProps[i % simpsonProps.length];
                this.add.image(sx, 548, key).setScale(1.12).setOrigin(0.5, 1).setDepth(-1);
            }
        } else if (this.world === 6) {
            const pokeProps = ['tall_grass', 'pokeball_prop', 'apricorn_tree', 'poke_heal_pad'];
            for (let i = 0; i < 30; i++) {
                const px = Phaser.Math.Between(80, levelW - 80);
                if (!isSafeDecor(px)) continue;
                const key = pokeProps[i % pokeProps.length];
                const sc = key === 'apricorn_tree' ? 2.8 : (key === 'poke_heal_pad' ? 2.5 : 2.3);
                this.add.image(px, 548, key).setScale(sc).setOrigin(0.5, 1).setDepth(-1);
            }
        } else if (this.world === 7) {
            const jojoProps = ['jojo_pillar', 'stand_arrow_pedestal', 'jojo_streetlamp', 'jojo_dio_gate', 'menacing_kanji', 'menacing_do'];
            const count = Math.max(26, Math.floor(levelW / 128));
            for (let i = 0; i < count; i++) {
                const jx = Phaser.Math.Between(90, levelW - 90);
                if (!isSafeDecor(jx)) continue;
                const key = jojoProps[i % jojoProps.length];
                if (key === 'menacing_kanji' || key === 'menacing_do') {
                    this.add.image(jx, 505, key).setScale(1.05).setAlpha(0.55).setOrigin(0.5, 1).setDepth(-1);
                } else {
                    this.add.image(jx, 548, key).setScale(1.12).setOrigin(0.5, 1).setDepth(-1);
                }
            }
        } else if (this.world === 8) {
            const marioProps = ['mario_pipe', 'mario_bush', 'mario_shroom_prop', 'mario_castle_prop'];
            const count = Math.max(26, Math.floor(levelW / 130));
            for (let i = 0; i < count; i++) {
                const mx = Phaser.Math.Between(90, levelW - 90);
                if (!isSafeDecor(mx)) continue;
                const key = marioProps[i % marioProps.length];
                const sc = key === 'mario_castle_prop' ? 2.6 : (key === 'mario_pipe' ? 2.4 : 2.3);
                this.add.image(mx, 548, key).setScale(sc).setOrigin(0.5, 1).setDepth(-1);
            }
        } else if (this.world === 10) {
            const dbProps = this.dbBiome === 'namek'
                ? ['db_namek_tree', 'db_namek_house', 'db_saiyan_pod', 'db_ball_pedestal']
                : ['db_kame_house', 'db_mountain', 'db_capsule_prop', 'db_ball_pedestal'];
            const count = Math.max(26, Math.floor(levelW / 128));
            for (let i = 0; i < count; i++) {
                const dx = Phaser.Math.Between(90, levelW - 90);
                if (!isSafeDecor(dx)) continue;
                const key = dbProps[i % dbProps.length];
                this.add.image(dx, 548, key).setScale(1.12).setOrigin(0.5, 1).setDepth(-1);
            }
        } else {
            const mcProps = ['mc_tree', 'mc_torch', 'mc_crafting', 'mc_ore', 'mc_tnt_prop'];
            const count = Math.max(28, Math.floor(levelW / 125));
            for (let i = 0; i < count; i++) {
                const mx = Phaser.Math.Between(90, levelW - 90);
                if (!isSafeDecor(mx)) continue;
                const key = mcProps[i % mcProps.length];
                const sc = key === 'mc_tree' ? 2.4 : (key === 'mc_torch' ? 2.0 : 1.7);
                this.add.image(mx, 548, key).setScale(sc).setOrigin(0.5, 1).setDepth(-1);
            }
        }
    }

    // ==================== PARALLAX & AMBIENT ANIMATIONS ====================
    updateParallax(time, delta) {
        const camX = this.cameras.main.scrollX;
        if (this.bgFar) this.bgFar.tilePositionX = camX * 0.1;
        if (this.bgMain) this.bgMain.tilePositionX = camX * 0.3;

        if (this.clouds) {
            this.clouds.forEach(c => {
                c.x += c.cloudSpeed;
                if (c.x > 900) c.x = -100;
            });
        }
        if (this.petals) {
            this.petals.forEach(p => {
                p.y += p.petalSpeed;
                p.x += p.petalDrift + Math.sin(p.y * 0.02) * 0.3;
                if (p.y > 620) { p.y = -10; p.x = Phaser.Math.Between(0, 800); }
            });
        }
        if (this.fireflies) {
            this.fireflies.forEach(ff => {
                ff.ffPhase += ff.ffSpeed;
                ff.setAlpha(Math.abs(Math.sin(ff.ffPhase)) * 0.6);
                ff.x += ff.ffDriftX + Math.sin(ff.ffPhase * 0.7) * 0.2;
                ff.y += ff.ffDriftY + Math.cos(ff.ffPhase * 0.5) * 0.15;
                if (ff.x > 820) ff.x = -20; if (ff.x < -20) ff.x = 820;
                if (ff.y > 550) ff.y = 100; if (ff.y < 50) ff.y = 500;
            });
        }
        if (this.world === 3) {
            if (this.snowStars) {
                this.snowStars.forEach(s => { s.phase += delta * 0.003; s.setAlpha(0.3 + Math.abs(Math.sin(s.phase)) * 0.7); });
            }
            if (this.auroraG) {
                this.auroraG.clear();
                const t = time * 0.0012;
                [0x00E5FF, 0x69F0AE, 0xB388FF].forEach((col, band) => {
                    this.auroraG.lineStyle(12 - band * 2, col, 0.14).beginPath();
                    for (let x = 0; x <= 800; x += 40) {
                        const y = 90 + band * 26 + Math.sin(x * 0.012 + t + band) * 18;
                        if (x === 0) this.auroraG.moveTo(x, y); else this.auroraG.lineTo(x, y);
                    }
                    this.auroraG.strokePath();
                });
            }
            if (this.snowflakes) {
                this.snowflakes.forEach(f => {
                    f.swayPhase += delta * 0.003;
                    f.y += f.fallSpeed * (delta / 16);
                    f.x += Math.sin(f.swayPhase) * 0.45;
                    if (f.y > 610) { f.y = -10; f.x = Phaser.Math.Between(0, 800); }
                });
            }
        }
        if (this.world === 4) {
            if (this.desertSunHalo) this.desertSunHalo.setScale(1 + Math.sin(time * 0.003) * 0.12);
            if (this.sandDust) {
                this.sandDust.forEach(d => {
                    d.wavePhase += delta * 0.004;
                    d.x += d.dustSpeed * (delta / 16);
                    d.y += Math.sin(d.wavePhase) * 0.3;
                    if (d.x > 820) { d.x = -10; d.y = Phaser.Math.Between(150, 540); }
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
        if (this.krustyWheel) {
            this.krustyWheel.rotation += 0.009 * (delta / 16);
        }
        if (this.krustyCoaster) {
            this.krustyCoasterX = (this.krustyCoasterX + 2.2 * (delta / 16)) % 960;
            this.krustyCoaster.x = this.krustyCoasterX - 60;
            this.krustyCoaster.y = 382 - Math.sin((this.krustyCoaster.x + this.cameras.main.scrollX * 0.24) * 0.015) * 72;
        }
        if (this.krustyBulbs) {
            const step = Math.floor(time / 220);
            this.krustyBulbs.forEach(b => b.setAlpha((b.idx + step) % 2 === 0 ? 1 : 0.3));
        }
        if (this.krustyBalloons) {
            this.krustyBalloons.forEach(bl => {
                bl.phase += delta * 0.004;
                bl.y -= bl.speedY * (delta / 16);
                bl.x += Math.sin(bl.phase) * 0.45;
                if (bl.y < 55) { bl.y = 560; bl.x = Phaser.Math.Between(30, 770); }
            });
        }
        if (this.world === 5) {
            if (this.simpsonMonorail) {
                this.simpsonMonorail.x += 1.65 * (delta / 16);
                this.simpsonMonorail.y = 212 + Math.sin(time * 0.008) * 1.2;
                if (this.simpsonMonorail.x > 920) this.simpsonMonorail.x = -120;
            }
            if (this.simpsonSteam) {
                this.simpsonSteam.forEach(puff => {
                    puff.life += delta * 0.0004;
                    if (puff.life > 1) puff.life -= 1;
                    puff.y = puff.baseY - puff.life * 115;
                    puff.x = puff.baseX + Math.sin(puff.life * Math.PI * 2) * 14;
                    puff.setScale(0.7 + puff.life * 1.1).setAlpha((1 - puff.life) * 0.45);
                });
            }
            if (this.simpsonMotes) {
                this.simpsonMotes.forEach(m => {
                    m.phase += delta * 0.003;
                    m.y -= m.speedY * (delta / 16);
                    m.x += Math.sin(m.phase) * 0.4;
                    if (m.y < 55) { m.y = 560; m.x = Phaser.Math.Between(0, 800); }
                });
            }
        }
        if (this.world === 6 && this.pokeSpores) {
            this.pokeSpores.forEach(sp => {
                sp.phase += delta * 0.003;
                sp.y -= sp.speedY * (delta / 16);
                sp.x += Math.sin(sp.phase) * 0.35;
                if (sp.y < 55) { sp.y = 560; sp.x = Phaser.Math.Between(0, 800); }
            });
        }
        if (this.world === 7 && this.menacingSprites) {
            if (this.jojoSunHalo) this.jojoSunHalo.setScale(1 + Math.sin(time * 0.004) * 0.14);
            if (this.jojoClockRing) this.jojoClockRing.angle += (this.timeStopTimer > 0 ? -0.9 : 0.14) * (delta / 16);
            if (this.jojoTimeStopOverlay) {
                this.jojoTimeStopOverlay.setAlpha(this.timeStopTimer > 0 ? 0.24 + Math.sin(time * 0.015) * 0.06 : 0);
            }
            this.menacingSprites.forEach(m => {
                m.phase += delta * 0.004;
                m.y -= (this.timeStopTimer > 0 ? m.speedY * 0.15 : m.speedY) * (delta / 16);
                m.x += Math.sin(m.phase) * 0.55;
                m.setAlpha(0.38 + Math.abs(Math.sin(m.phase)) * 0.52);
                if (m.y < 55) { m.y = 565; m.x = Phaser.Math.Between(20, 780); }
            });
        }
        if (this.world === 8 && this.marioCoins) {
            this.marioCoins.forEach(c => {
                c.phase += delta * 0.004;
                c.y -= c.speedY * (delta / 16);
                c.setAlpha(0.3 + Math.abs(Math.sin(c.phase)) * 0.6);
                if (c.y < 55) { c.y = 560; c.x = Phaser.Math.Between(20, 780); }
            });
        }
        if (this.world === 10 && this.dbKiSparks) {
            if (this.dbNamekSuns) {
                this.dbNamekSuns.forEach((h, idx) => h.setScale(1 + Math.sin(time * 0.003 + idx) * 0.12));
            }
            this.dbKiSparks.forEach(k => {
                k.phase += delta * 0.004;
                k.y -= k.speedY * (delta / 16);
                k.x += Math.sin(k.phase) * 0.45;
                k.setAlpha(0.35 + Math.abs(Math.sin(k.phase)) * 0.55);
                if (k.y < 55) { k.y = 560; k.x = Phaser.Math.Between(20, 780); }
            });
        }
        if (this.world === 9) {
            if (this.mcClouds) {
                this.mcClouds.forEach(cl => { cl.x += cl.cloudSpeed; if (cl.x > 940) cl.x = -120; });
            }
            if (this.mcParticles) {
                this.mcParticles.forEach(sq => {
                    sq.phase += delta * 0.004;
                    sq.y -= sq.speedY * (delta / 16);
                    sq.x += Math.sin(sq.phase) * 0.25;
                    if (sq.y < 55) { sq.y = 560; sq.x = Phaser.Math.Between(10, 790); }
                });
            }
        }
    }

    // ==================== GROUND & PLATFORMS ====================
    createGround(levelW) {
        const tileKeys = {
            1: 'ground_spring', 2: 'ground_park', 3: 'ground_snow',
            4: 'ground_desert', 5: 'ground_simpson', 6: 'ground_pokemon', 7: 'ground_jojo',
            8: 'ground_mario', 9: 'ground_minecraft',
            10: this.dbBiome === 'namek' ? 'ground_db_namek' : 'ground_db_earth'
        };
        const dirtColors = {
            1: 0x8D6E3F, 2: 0x201a30, 3: 0x37474F,
            4: 0x8D4E15, 5: 0x6D4C41, 6: 0x795548, 7: 0x311B92,
            8: 0xB85D19, 9: 0x5E3D22,
            10: this.dbBiome === 'namek' ? 0x376B78 : 0x9E6B43
        };
        const tileKey = tileKeys[this.world] || 'ground_spring';
        const dirtColor = dirtColors[this.world] || 0x8D6E3F;
        const tileScale = this.world === 9 ? 1.3333 : ((this.world === 5 || this.world === 7 || this.world === 10) ? 0.6667 : 2);
        const numTiles = Math.ceil(levelW / 32) + 2;

        const dirtFill = this.add.graphics().setScrollFactor(1).setDepth(-5);
        dirtFill.fillStyle(dirtColor, 1);

        for (let i = 0; i < numTiles; i++) {
            const isGap = this.gaps.includes(i) || this.gaps.includes(i - 1);
            if (isGap) {
                const pitG = this.add.graphics().setScrollFactor(1).setDepth(-6);
                pitG.fillStyle(0x000000, 1).fillRect(i * 32, 548, 32, 100);
                continue;
            }
            dirtFill.fillRect(i * 32, 548, 32, 100);
            const tile = this.platforms.create(i * 32, 564, tileKey);
            tile.setScale(tileScale).refreshBody().setDepth(0);
            tile.body.setSize(32, 32);
        }
    }

    createPlatforms() {
        const platKeys = {
            1: 'plat_spring', 2: 'plat_park', 3: 'plat_snow',
            4: 'plat_desert', 5: 'plat_simpson', 6: 'plat_pokemon', 7: 'plat_jojo',
            8: 'plat_mario', 9: 'plat_minecraft',
            10: this.dbBiome === 'namek' ? 'plat_db_namek' : 'plat_db_earth'
        };
        const tileKey = platKeys[this.world] || 'plat_spring';
        const platScale = this.world === 9 ? 1.3333 : ((this.world === 5 || this.world === 7 || this.world === 10) ? 0.6667 : 2);
        this.levelData.platforms.forEach(p => {
            for (let i = 0; i < p[2]; i++) {
                const plat = this.platforms.create(p[0] + i * 32, p[1], tileKey);
                plat.setScale(platScale).refreshBody();
                plat.body.setSize(32, 16);
            }
        });
    }

    // ==================== CHECKPOINTS ====================
    createCheckpoints() {
        const cpList = this.levelData.checkpoints || [];
        const cpData = this.registry.get('checkpointData');
        cpList.forEach((cpX, idx) => {
            const alreadyActive = cpData && cpData.key === this.levelKey && cpData.x >= cpX;
            const onTex = this.world === 9 ? 'mc_checkpoint_on' : (this.world === 5 ? 'simpson_cp_on' : (this.world === 7 ? 'jojo_cp_on' : (this.world === 10 ? 'db_cp_on' : 'checkpoint_on_0')));
            const offTex = this.world === 9 ? 'mc_checkpoint_off' : (this.world === 5 ? 'simpson_cp_off' : (this.world === 7 ? 'jojo_cp_off' : (this.world === 10 ? 'db_cp_off' : 'checkpoint_off')));
            const cp = this.checkpointsGroup.create(cpX, 518, alreadyActive ? onTex : offTex);
            cp.setScale(this.world === 9 ? 2.1 : ((this.world === 5 || this.world === 7 || this.world === 10) ? 1.0 : 2.5)).refreshBody().setDepth(2);
            cp.body.setSize(28, 56);
            cp.activated = !!alreadyActive;
            cp.cpIndex = idx;
        });
    }

    activateCheckpoint(player, cp) {
        if (cp.activated) return;
        cp.activated = true;
        cp.setTexture(this.world === 9 ? 'mc_checkpoint_on' : (this.world === 5 ? 'simpson_cp_on' : (this.world === 7 ? 'jojo_cp_on' : (this.world === 10 ? 'db_cp_on' : 'checkpoint_on_0'))));
        this.registry.set('checkpointData', { key: this.levelKey, x: cp.x, y: cp.y - 20 });

        const cpText = this.add.text(cp.x, cp.y - 55, '🚩 ¡CHECKPOINT!', {
            fontSize: '16px', fill: '#FFD700', fontFamily: 'Arial', fontStyle: 'bold', stroke: '#000', strokeThickness: 3
        }).setOrigin(0.5).setDepth(60);
        this.tweens.add({ targets: cpText, y: cpText.y - 45, alpha: 0, duration: 1200, onComplete: () => cpText.destroy() });

        for (let i = 0; i < 10; i++) {
            const sp = this.add.rectangle(cp.x, cp.y - 10, 5, 5, i % 2 === 0 ? 0xFFD700 : 0xFF69B4).setDepth(55);
            this.tweens.add({
                targets: sp, x: cp.x + Phaser.Math.Between(-50, 50), y: cp.y - Phaser.Math.Between(20, 70),
                alpha: 0, duration: 600, onComplete: () => sp.destroy()
            });
        }
        if (this.petFollower && this.petData) this.showPetEmote(this.petData.emote);
    }

    // ==================== HEARTS ====================
    createHearts() {
        const hTex = this.world === 9 ? 'mc_heart' : (this.world === 5 ? 'simpson_heart' : (this.world === 7 ? 'jojo_heart' : (this.world === 10 ? 'db_heart' : 'heart')));
        const hScale = this.world === 9 ? 2.1 : ((this.world === 5 || this.world === 7 || this.world === 10) ? 1.2 : 3);
        this.levelData.hearts.forEach(h => {
            const heart = this.heartsGroup.create(h[0], h[1], hTex).setScale(hScale);
            heart.body.setAllowGravity(false).setImmovable(true);
            heart.baseY = h[1];
        });
    }

    // ==================== ENEMIES & CAMELS ====================
    createEnemies(activeSpawnX) {
        const cpList = this.levelData.checkpoints || [];
        this.levelData.enemies.forEach(e => {
            if (e.type === 'camel') {
                const camel = this.camelsGroup.create(e.x, 470, 'camel');
                camel.setScale(2.4).setBounce(0).setCollideWorldBounds(true).setDepth(4);
                camel.patrolStart = Math.max(80, e.x - e.patrol);
                camel.patrolEnd = e.x + e.patrol;
                camel.setVelocityX(55);
                camel.direction = 1;
                camel.walkTimer = 0;
                camel.walkFrame = 0;
                camel.body.setSize(22, 15).setOffset(2, 2);
                return;
            }

            let spawnX = e.x;
            if (Math.abs(spawnX - activeSpawnX) < 110) spawnX += (spawnX >= activeSpawnX ? 120 : -120);
            for (const cpX of cpList) {
                if (Math.abs(spawnX - cpX) < 90) spawnX = cpX + 110;
            }

            const enemy = this.enemiesGroup.create(spawnX, 430, e.type);
            const isMC = e.type.startsWith('mc_');
            const simpsonSet = new Set(['sideshowbob', 'mrburns', 'krusty', 'nelson', 'kang', 'wiggum', 'frink', 'willie']);
            const jojoSet = new Set(['dio', 'jotaro', 'kira', 'giorno', 'diavolo', 'polnareff', 'bucciarati', 'pucci']);
            const dbSet = new Set(['db_saibaman', 'db_raditz', 'db_vegeta', 'db_frieza', 'db_ginyu', 'db_android18', 'db_cell', 'db_buu', 'db_broly', 'db_beerus']);
            const eScale = isMC
                ? (e.type === 'mc_wither' ? 1.95 : (e.type === 'mc_ghast' ? 1.85 : 1.65))
                : ((simpsonSet.has(e.type) || jojoSet.has(e.type) || dbSet.has(e.type)) ? 0.9 : (e.type === 'bowser' ? 3.0 : 2.5));
            enemy.setScale(eScale).setBounce(0).setCollideWorldBounds(true).setDepth(4);
            enemy.patrolStart = Math.max(100, spawnX - e.patrol);
            enemy.patrolEnd = spawnX + e.patrol;
            const baseSpeed = 60 + Math.min(this.levelIdx, 14) * 3;
            enemy.baseSpeed = baseSpeed;
            enemy.setVelocityX(baseSpeed);
            enemy.direction = 1;
            enemy.enemyType = e.type;
            enemy.walkTimer = 0;
            enemy.walkFrame = 0;
            enemy.freezeTimer = 0;
            enemy.attackTimer = Phaser.Math.Between(1400, 2600);
            enemy.specialCooldown = Phaser.Math.Between(1800, 3200);
            enemy.isBusy = false;

            // Hovering / custom hitbox types
            const hoverSet = new Set([
                'kang', 'koffing', 'gastly', 'mewtwo',
                'booboss', 'lakitu', 'bulletbill', 'magikoopa', 'thwomp',
                'mc_ghast', 'mc_blaze', 'mc_phantom', 'mc_guardian', 'mc_wither'
            ]);
            if (e.type === 'polarbear') {
                enemy.isCharging = false; enemy.roared = false;
                enemy.body.setSize(20, 14).setOffset(2, 1);
            } else if (e.type === 'snake') {
                enemy.lungeCooldown = 1200; enemy.isLunging = false;
                enemy.body.setSize(16, 10).setOffset(2, 3);
            } else if (e.type === 'scorpion') {
                enemy.burrowCooldown = Phaser.Math.Between(2500, 4500);
                enemy.isBurrowed = false; enemy.burrowTimer = 0;
                enemy.body.setSize(18, 10).setOffset(2, 2);
            } else if (hoverSet.has(e.type)) {
                enemy.hoverPhase = Phaser.Math.FloatBetween(0, Math.PI * 2);
                enemy.baseHoverY = (e.type === 'lakitu' || e.type === 'thwomp' || e.type === 'mc_ghast' || e.type === 'mc_phantom')
                    ? 340 : (e.type === 'mewtwo' || e.type === 'mc_wither' ? 395 : 430);
                enemy.y = enemy.baseHoverY;
                enemy.body.setAllowGravity(false);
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

        const petScale = (pet.world === 'Springfield' || pet.world === "JoJo's" || pet.world === 'Dragon Ball') ? 0.82 : 2.3;
        this.petFollower = this.add.sprite(this.petBaseX, this.petBaseY, `${pet.id}_0`).setDepth(5).setScale(petScale);
        this.petAnimState = { timer: 0, phase: 0, particleTimer: 0, baseScale: petScale };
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
            fontSize: '12px', fill: '#FFFFFF', fontFamily: 'Arial', fontStyle: 'bold', stroke: '#000000', strokeThickness: 3
        }).setOrigin(0.5).setDepth(60);
        this.tweens.add({ targets: t, y: t.y - 24, alpha: 0, duration: 900, onComplete: () => { t.destroy(); this.petEmoteActive = false; } });
    }

    // ==================== QUESTION BLOCKS & ALL WORLD POWER-UPS ====================
    createQBlocks() {
        if (!this.levelData.qblocks) return;
        const qbTex = this.world === 9 ? 'mc_qblock' : (this.world === 5 ? 'simpson_qblock' : (this.world === 7 ? 'jojo_qblock' : (this.world === 10 ? 'db_qblock' : 'qblock')));
        const qbScale = this.world === 9 ? 1.65 : ((this.world === 5 || this.world === 7 || this.world === 10) ? 1.0 : 2.5);
        this.levelData.qblocks.forEach((q, idx) => {
            const block = this.qblocksGroup.create(q[0], q[1], qbTex).setScale(qbScale);
            block.refreshBody();
            block.body.setSize(this.world === 9 ? 24 : ((this.world === 5 || this.world === 7 || this.world === 10) ? 40 : 16), this.world === 9 ? 24 : ((this.world === 5 || this.world === 7 || this.world === 10) ? 40 : 16));
            block.isHit = false;
            block.blockIndex = idx;
            if (this.world === 3) block.setTint(0xB3E5FC);
            else if (this.world === 6) block.setTint(0xFF8A80);
            else if (this.world === 8) block.setTint(0xFFD54F);
            this.tweens.add({ targets: block, y: q[1] - 3, duration: 900, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
        });
    }

    hitQBlock(player, block) {
        if (block.isHit || !player.body.blocked.up) return;
        block.isHit = true;
        this.tweens.killTweensOf(block);
        const hitTex = this.world === 9 ? 'mc_qblock_hit' : (this.world === 5 ? 'simpson_qblock_hit' : (this.world === 7 ? 'jojo_qblock_hit' : (this.world === 10 ? 'db_qblock_hit' : 'qblock_hit')));
        this.tweens.add({
            targets: block, y: block.y - 10, duration: 80, yoyo: true, ease: 'Power2',
            onComplete: () => { block.clearTint(); block.setTexture(hitTex); block.refreshBody(); }
        });

        const sparkColors = { 3: 0x81D4FA, 5: 0xFF69B4, 6: 0xEF5350, 7: 0xEA80FC, 8: 0xE53935, 9: 0x00E5FF };
        const spCol = sparkColors[this.world] || 0xFFD700;
        for (let i = 0; i < 6; i++) {
            const spark = this.add.rectangle(block.x + Phaser.Math.Between(-16, 16), block.y - 10, 4, 4, spCol);
            this.tweens.add({
                targets: spark, x: spark.x + Phaser.Math.Between(-40, 40), y: spark.y + Phaser.Math.Between(-50, -10),
                alpha: 0, duration: 500, onComplete: () => spark.destroy()
            });
        }

        const idx = this.qblockCounter++;
        const stands = ['stand_star', 'stand_world', 'stand_kira', 'stand_giorno', 'stand_crazy', 'stand_chariot', 'stand_sticky', 'stand_crimson'];
        if (this.world === 3) {
            const snowForms = ['penguin', 'polarbear'];
            this.activateWorldForm(snowForms[idx % 2]);
        } else if (this.world === 5) {
            const simpsonForms = ['simpson', 'simpson_bart', 'simpson_lisa', 'simpson_radioactive'];
            this.activateWorldForm(simpsonForms[idx % simpsonForms.length]);
        } else if (this.world === 6) {
            const pokeForms = ['poke_pikachu', 'poke_charizard', 'poke_blastoise', 'poke_mewtwo'];
            this.activateWorldForm(pokeForms[idx % pokeForms.length]);
        } else if (this.world === 7) {
            this.activateStandPower(stands[idx % stands.length]);
        } else if (this.world === 8) {
            const marioForms = ['mario_mushroom', 'mario_fire', 'mario_star', 'mario_tanooki', 'mario_ice'];
            this.activateWorldForm(marioForms[idx % marioForms.length]);
        } else if (this.world === 9) {
            const mcForms = ['mc_diamond', 'mc_tnt', 'mc_bow', 'mc_elytra', 'mc_netherite'];
            this.activateWorldForm(mcForms[idx % mcForms.length]);
        } else if (this.world === 10) {
            const dbForms = ['db_kamehameha', 'db_ssj', 'db_kaioken', 'db_ssjb', 'db_ui'];
            this.activateWorldForm(dbForms[idx % dbForms.length]);
        } else if (this.isInfinite && Math.random() < 0.35) {
            this.activateStandPower(stands[idx % stands.length]);
        } else {
            this.activateSquirrelPower();
        }
    }

    activateSquirrelPower() {
        this.deactivateWorldForm();
        this.squirrelPower = true;
        this.flyEnergy = this.maxFlyEnergy;
        this.flutterLeft = 4;
        this.squirrelHUD.setVisible(true);
        this.updateFlyBar();

        const pwrText = this.add.text(this.player.x, this.player.y - 60, '🐿️ ¡PODER ARDILLA!', {
            fontSize: '18px', fill: '#FF8C00', fontFamily: 'Arial', fontStyle: 'bold', stroke: '#000', strokeThickness: 3
        }).setOrigin(0.5).setDepth(50);
        this.tweens.add({ targets: pwrText, y: pwrText.y - 60, alpha: 0, duration: 1500, onComplete: () => pwrText.destroy() });
    }

    activateWorldForm(formId) {
        this.squirrelPower = false;
        if (this.squirrelHUD) this.squirrelHUD.setVisible(false);
        this.activeForm = formId;
        this.formEnergy = this.maxFormEnergy;
        this.charizardJumpsLeft = (formId === 'poke_charizard' || formId === 'mc_elytra' || formId === 'db_ssjb' || formId === 'db_ui') ? 3 : 0;

        const meta = {
            penguin:             { label: '🐧 PINGÜINO (B/F Deslizar)', color: 0x4FC3F7, txt: '🐧 ¡PODER PINGÜINO!', is16: false },
            polarbear:           { label: '🐻‍❄️ OSO POLAR (B/F Embestir)', color: 0xE1F5FE, txt: '🐻‍❄️ ¡PODER OSO POLAR!', is16: false },
            simpson:             { label: '🍩 HOMERO (B/F Rosquilla)', color: 0xFDD835, txt: '🍩 ¡MODO HOMERO! ¡D’OH!', is16: false },
            simpson_bart:        { label: '🛹 BART (B/F Resortera)', color: 0xFF7043, txt: '🛹 ¡MODO BART! ¡AY CARAMBA!', is16: false },
            simpson_lisa:        { label: '🎷 LISA (B/F Saxo Sónico)', color: 0xFFD54F, txt: '🎷 ¡MODO LISA! ¡JAZZ SÓNICO!', is16: false },
            simpson_radioactive: { label: '☢️ RADIACTIVO (B/F Rayo)', color: 0x76FF03, txt: '☢️ ¡HOMERO RADIACTIVO!', is16: false },
            poke_pikachu:        { label: '⚡ PIKACHU (B/F Trueno)', color: 0xFFEE58, txt: '⚡ ¡TRANSFORMACIÓN: PIKACHU!', is16: true },
            poke_charizard:      { label: '🔥 CHARIZARD (B/F Llama)', color: 0xFF7043, txt: '🔥 ¡TRANSFORMACIÓN: CHARIZARD!', is16: true },
            poke_blastoise:      { label: '💧 BLASTOISE (B/F Hidro)', color: 0x29B6F6, txt: '💧 ¡TRANSFORMACIÓN: BLASTOISE!', is16: true },
            poke_mewtwo:         { label: '🔮 MEWTWO (B/F Psíquico)', color: 0xE040FB, txt: '🔮 ¡TRANSFORMACIÓN: MEWTWO!', is16: true },
            mario_mushroom:      { label: '🍄 SUPER CHAMPIÑÓN', color: 0xE53935, txt: '🍄 ¡SUPER PODER!', scale: 2.95 },
            mario_fire:          { label: '🔥 FLOR DE FUEGO (B/F)', color: 0xFF5722, txt: '🔥 ¡FLOR DE FUEGO!', is16: false },
            mario_star:          { label: '🌟 SUPER ESTRELLA', color: 0xFFEE58, txt: '🌟 ¡INVENCIBLE!', is16: false },
            mario_tanooki:       { label: '🦝 TANOOKI (Planear / B/F)', color: 0xC68B59, txt: '🦝 ¡HOJA TANOOKI!', is16: false },
            mario_ice:           { label: '❄️ FLOR DE HIELO (B/F)', color: 0x4FC3F7, txt: '❄️ ¡FLOR DE HIELO!', is16: false },
            mc_diamond:          { label: '💎 DIAMANTE (B/F Espada)', color: 0x00E5FF, txt: '💎 ¡ARMADURA DE DIAMANTE!', isMC: true },
            mc_tnt:              { label: '🧨 TNT CUBO (B/F Lanzar)', color: 0xFF5252, txt: '🧨 ¡PODER TNT!', isMC: true },
            mc_bow:              { label: '🏹 ARCO ENCANTADO (B/F)', color: 0x76FF03, txt: '🏹 ¡ARCO ENCANTADO!', isMC: true },
            mc_elytra:           { label: '🪂 ÉLITROS (Volar / B/F)', color: 0xCFD8DC, txt: '🪂 ¡ÉLITROS LISTOS!', isMC: true },
            mc_netherite:        { label: '⛏️ NETHERITA (B/F Dash)', color: 0xAB47BC, txt: '⛏️ ¡PODER NETHERITA!', isMC: true },
            db_kamehameha:       { label: '🔵 KAMEHAMEHA (B/F Onda)', color: 0x00E5FF, txt: '🔵 ¡KA-ME-HA-ME-HAAA!', isAnime: true },
            db_ssj:              { label: '⚡ SUPER SAIYAJIN (B/F Ki)', color: 0xFFD54F, txt: '⚡ ¡SUPER SAIYAJIN!', isAnime: true },
            db_kaioken:          { label: '🔥 KAIO-KEN x20 (B/F Dash)', color: 0xFF1744, txt: '🔥 ¡KAIO-KEN x20!', isAnime: true },
            db_ssjb:             { label: '💎 SSJ BLUE (Volar / B/F)', color: 0x00E5FF, txt: '💎 ¡SUPER SAIYAJIN BLUE!', isAnime: true },
            db_ui:               { label: '✨ ULTRA INSTINTO (B/F)', color: 0xECEFF1, txt: '✨ ¡ULTRA INSTINTO!', isAnime: true }
        }[formId];

        const isSimpsonForm = formId.startsWith('simpson');
        if (meta.isMC) {
            this.player.setScale(1.85);
            this.player.body.setSize(14, 28).setOffset(5, 3);
        } else if (isSimpsonForm || meta.isAnime) {
            this.player.setScale(0.95);
            this.player.body.setSize(28, 56).setOffset(10, 8);
        } else if (meta.is16) {
            this.player.setScale(2.7);
            this.player.body.setSize(12, 14).setOffset(2, 2);
        } else {
            this.player.setScale(meta.scale || 2.5);
            this.player.body.setSize(10, 22).setOffset(3, 2);
        }

        if (this.formHUD) {
            this.formHUDLabel.setText(meta.label);
            this.formBarFill.setFillStyle(meta.color);
            this.formHUD.setVisible(true);
            this.updateFormBar();
        }
        this.cameras.main.flash(200, 255, 230, 120, true);
        this.floatLabel(this.player.x, this.player.y - 62, meta.txt, '#FFD700');
    }

    deactivateWorldForm() {
        if (!this.activeForm) return;
        this.activeForm = null;
        this.formEnergy = 0;
        this.dashTimer = 0;
        this.charizardJumpsLeft = 0;
        if (this.world === 9) {
            this.player.setScale(1.85);
            this.player.body.setSize(14, 28).setOffset(5, 3);
            this.player.setTexture('mc_player');
        } else if (this.world === 5) {
            this.player.setScale(0.95);
            this.player.body.setSize(28, 56).setOffset(10, 8);
            this.player.setTexture('simpson_hero_0');
        } else if (this.world === 7) {
            this.player.setScale(0.95);
            this.player.body.setSize(28, 56).setOffset(10, 8);
            this.player.setTexture('jojo_hero_0');
        } else if (this.world === 10) {
            this.player.setScale(0.95);
            this.player.body.setSize(28, 56).setOffset(10, 8);
            this.player.setTexture('db_hero_0');
        } else {
            this.player.setScale(2.5);
            this.player.body.setSize(10, 22).setOffset(3, 2);
            this.player.setTexture('player');
        }
        if (this.formHUD) this.formHUD.setVisible(false);
    }

    updateFormBar() {
        if (!this.formHUD) return;
        this.formBarFill.scaleX = Math.max(0, this.formEnergy / this.maxFormEnergy);
    }

    triggerFormAttack() {
        if (!this.activeForm || this.formAttackCooldown > 0 || this.isDead) return;
        const dir = this.player.flipX ? -1 : 1;
        this.formAttackCooldown = 380;
        this.formEnergy = Math.max(0, this.formEnergy - 7);
        this.updateFormBar();

        if (this.activeForm === 'penguin') {
            this.dashTimer = 420;
            this.player.setVelocityX(dir * 380);
            this.player.setTexture('player_penguin_slide');
            this.spawnPlayerProj('player_snowball', dir * 320, -40, 8, false, 'penguin_sb');
            this.floatLabel(this.player.x, this.player.y - 34, '🐧 ¡DESLIZ!', '#81D4FA');
        } else if (this.activeForm === 'polarbear') {
            this.dashTimer = 450;
            this.player.setVelocityX(dir * 365);
            this.player.setTexture('player_polarbear_charge');
            this.floatLabel(this.player.x, this.player.y - 34, '🐻‍❄️ ¡EMBESTIDA!', '#FFFFFF');
            for (let i = 0; i < 4; i++) {
                PetAnimator.spawnSpark(this, this.player.x - dir * 16, this.player.y + 14, 0xE1F5FE, -dir * 20, -14, 300);
            }
        } else if (this.activeForm === 'simpson') {
            this.spawnPlayerProj('player_donut', dir * 310, -160, 12, true, 'donut');
            this.floatLabel(this.player.x, this.player.y - 34, '🍩 ¡Rosquilla!', '#FF69B4');
        } else if (this.activeForm === 'simpson_bart') {
            [-48, 0, 48].forEach(vy => this.spawnPlayerProj('player_slingshot', dir * 390, vy, 10, false, 'slingshot'));
            this.floatLabel(this.player.x, this.player.y - 34, '🛹 ¡Resortera!', '#FF7043');
        } else if (this.activeForm === 'simpson_lisa') {
            [-24, 18].forEach(vy => this.spawnPlayerProj('player_sax_note', dir * 350, vy, 0, false, 'lisa_sax', true));
            this.floatLabel(this.player.x, this.player.y - 34, '🎷 ¡Jazz Sónico!', '#FFD54F');
        } else if (this.activeForm === 'simpson_radioactive') {
            this.spawnPlayerProj('player_nuke_beam', dir * 370, -25, 0, false, 'nuke_orb');
            this.floatLabel(this.player.x, this.player.y - 34, '☢️ ¡Plutonio!', '#76FF03');
        } else if (this.activeForm === 'poke_pikachu') {
            this.spawnPlayerProj('player_thunder', dir * 420, 0, 0, false, 'thunder');
            this.floatLabel(this.player.x, this.player.y - 34, '⚡ ¡Impactrueno!', '#FFEE58');
        } else if (this.activeForm === 'poke_charizard') {
            this.spawnPlayerProj('player_flame', dir * 360, -25, 0, false, 'flame');
            this.floatLabel(this.player.x, this.player.y - 34, '🔥 ¡Lanzallamas!', '#FF7043');
        } else if (this.activeForm === 'poke_blastoise') {
            this.spawnPlayerProj('player_hydro', dir * 380, 0, 0, false, 'hydro');
            this.floatLabel(this.player.x, this.player.y - 34, '💧 ¡Hidrobomba!', '#4FC3F7');
        } else if (this.activeForm === 'poke_mewtwo') {
            this.spawnPlayerProj('player_aura', dir * 410, 0, 8, false, 'aura');
            this.floatLabel(this.player.x, this.player.y - 34, '🔮 ¡Esfera Aural!', '#E040FB');
        } else if (this.activeForm === 'mario_mushroom') {
            this.player.setVelocityY(-360);
            this.floatLabel(this.player.x, this.player.y - 36, '🍄 ¡Salto Super!', '#E53935');
        } else if (this.activeForm === 'mario_fire') {
            const fb = this.spawnPlayerProj('player_fireball', dir * 320, -140, 12, true, 'mario_fire');
            if (fb && fb.setBounce) fb.setBounce(0.85);
            fb.bouncesLeft = 3;
            this.floatLabel(this.player.x, this.player.y - 34, '🔥 ¡Fuego!', '#FF7043');
        } else if (this.activeForm === 'mario_star') {
            [-35, 35].forEach(vy => this.spawnPlayerProj('player_fireball', dir * 380, vy, 16, false, 'mario_star'));
            this.floatLabel(this.player.x, this.player.y - 34, '🌟 ¡Estrella!', '#FFEE58');
        } else if (this.activeForm === 'mario_tanooki') {
            this.spawnPlayerProj('player_tanooki_spin', dir * 240, 0, 20, false, 'tanooki', true);
            this.floatLabel(this.player.x, this.player.y - 34, '🦝 ¡Giro Cola!', '#FFE082');
        } else if (this.activeForm === 'mario_ice') {
            this.spawnPlayerProj('player_iceball', dir * 350, -30, 10, false, 'mario_ice');
            this.floatLabel(this.player.x, this.player.y - 34, '❄️ ¡Hielo!', '#4FC3F7');
        } else if (this.activeForm === 'mc_diamond') {
            this.spawnPlayerProj('diamond_slash', dir * 420, 0, 0, false, 'mc_diamond', true);
            this.floatLabel(this.player.x, this.player.y - 34, '💎 ¡Corte!', '#00E5FF');
        } else if (this.activeForm === 'mc_tnt') {
            const tb = this.spawnPlayerProj('player_tnt', dir * 260, -170, 8, true, 'mc_tnt');
            if (tb && tb.setBounce) tb.setBounce(0.6);
            this.floatLabel(this.player.x, this.player.y - 34, '🧨 ¡TNT!', '#FF5252');
        } else if (this.activeForm === 'mc_bow') {
            [-45, 0, 45].forEach(vy => this.spawnPlayerProj('player_arrow', dir * 440, vy, 0, false, 'mc_arrow'));
            this.floatLabel(this.player.x, this.player.y - 34, '🏹 ¡Flechas!', '#76FF03');
        } else if (this.activeForm === 'mc_elytra') {
            this.spawnPlayerProj('player_firework', dir * 430, -30, 0, false, 'mc_fw');
            this.floatLabel(this.player.x, this.player.y - 34, '🪂 ¡Cohete!', '#FFD54F');
        } else if (this.activeForm === 'mc_netherite') {
            this.dashTimer = 360;
            this.player.setVelocityX(dir * 395);
            this.spawnPlayerProj('player_nether_wave', dir * 410, 0, 0, false, 'mc_nether', true);
            this.floatLabel(this.player.x, this.player.y - 34, '⛏️ ¡Netherita!', '#E040FB');
        } else if (this.activeForm === 'db_kamehameha') {
            this.spawnPlayerProj('player_kamehameha', dir * 480, 0, 0, false, 'db_kame', true);
            this.floatLabel(this.player.x, this.player.y - 38, '🔵 ¡KAMEHAMEHA!', '#00E5FF');
        } else if (this.activeForm === 'db_ssj') {
            [-35, 0, 35].forEach(vy => this.spawnPlayerProj('player_ki_gold', dir * 450, vy, 0, false, 'db_ssj'));
            this.floatLabel(this.player.x, this.player.y - 38, '⚡ ¡SUPER SAIYAJIN!', '#FFD54F');
        } else if (this.activeForm === 'db_kaioken') {
            this.dashTimer = 360;
            this.player.setVelocityX(dir * 425);
            this.spawnPlayerProj('player_kaioken', dir * 470, 0, 0, false, 'db_kaio', true);
            this.floatLabel(this.player.x, this.player.y - 38, '🔥 ¡KAIO-KEN!', '#FF1744');
        } else if (this.activeForm === 'db_ssjb') {
            this.spawnPlayerProj('player_final_flash', dir * 500, 0, 0, false, 'db_ssjb', true);
            this.floatLabel(this.player.x, this.player.y - 38, '💎 ¡FINAL FLASH!', '#00E5FF');
        } else if (this.activeForm === 'db_ui') {
            [-40, 0, 40].forEach(vy => this.spawnPlayerProj('player_ui_blast', dir * 520, vy, 0, false, 'db_ui', true));
            this.floatLabel(this.player.x, this.player.y - 38, '✨ ¡ULTRA INSTINTO!', '#ECEFF1');
        }

        if (this.formEnergy <= 0) this.deactivateWorldForm();
    }

    spawnPlayerProj(texKey, vx, vy, spinSpeed, allowGravity, kind, ignorePlatform) {
        const dir = this.player.flipX ? -1 : 1;
        const isStyledProj = [
            'player_donut', 'player_slingshot', 'player_sax_note', 'player_nuke_beam',
            'ora_fist', 'player_knife', 'player_bomb', 'player_butterfly',
            'dora_fist', 'chariot_slash', 'zipper_fist', 'crimson_wave',
            'player_kamehameha', 'player_ki_gold', 'player_kaioken', 'player_final_flash', 'player_ui_blast'
        ].includes(texKey);
        const p = this.playerPowerProjectiles.create(this.player.x + dir * 20, this.player.y - 2, texKey)
            .setScale(isStyledProj ? 1.0 : 2.4).setDepth(7).setFlipX(dir === -1);
        p.body.setAllowGravity(!!allowGravity);
        p.spinSpeed = spinSpeed || 0;
        p.projKind = kind || 'normal';
        p.ignorePlatform = !!ignorePlatform;
        if (ignorePlatform) {
            p.piercing = true;
            p.hitSet = new Set();
        }
        p.setVelocity(vx, vy);
        return p;
    }

    playerProjHitEnemy(proj, enemy) {
        if (!enemy || !enemy.active) return;
        const kind = proj ? proj.projKind : 'normal';
        if (proj && proj.piercing) {
            if (proj.hitSet.has(enemy)) return;
            proj.hitSet.add(enemy);
        }
        if (kind === 'kira_bomb') {
            this.detonatePlayerBomb(proj.x, proj.y, 0xF48FB1, 0xFFD54F, '💥 ¡KILLER QUEEN!', '#F48FB1');
            proj.destroy();
            return;
        }
        if (kind === 'nuke_orb') {
            this.detonatePlayerBomb(proj.x, proj.y, 0x76FF03, 0xB2FF59, '☢️ ¡FUSIÓN NUCLEAR!', '#76FF03');
            proj.destroy();
            return;
        }
        if (kind === 'mc_tnt') {
            this.detonatePlayerBomb(proj.x, proj.y, 0xFF5252, 0xFFEE58, '🧨 ¡BOOM TNT!', '#FF5252');
            proj.destroy();
            return;
        }
        if (kind === 'mario_ice' && !enemy.freezeTimer) {
            enemy.freezeTimer = 2600;
            enemy.setVelocityX(0);
            enemy.setTint(0x80DEEA);
            if (proj && proj.active) proj.destroy();
            this.floatLabel(enemy.x, enemy.y - 26, '❄️ ¡CONGELADO!', '#80DEEA');
            return;
        }
        if (proj && proj.active && !proj.piercing) proj.destroy();
        if (kind === 'dora' && this.standPower) {
            this.standEnergy = Math.min(this.maxStandEnergy, this.standEnergy + 12);
            this.updateStandBar();
        }
        const tags = {
            donut: '+12 🍩', slingshot: '+12 🛹', lisa_sax: '+12 🎷',
            knife: '+12 ⏱️', dora: '+12 💎', chariot: '+12 ⚔️', zipper: '+12 🤐', crimson: '+14 👁️',
            mario_fire: '+12 🔥', mario_star: '+15 🌟', tanooki: '+12 🦝', mario_ice: '+14 ❄️',
            mc_diamond: '+15 💎', mc_arrow: '+12 🏹', mc_fw: '+14 🎆', mc_nether: '+15 ⛏️'
        };
        this.defeatEnemy(enemy, tags[kind] || '+12 ⚡', kind === 'mc_diamond' ? 15 : 12, '#FFD700');
    }

    hitPlayerProjPlatform(proj) {
        if (proj.ignorePlatform) return;
        if (proj.projKind === 'kira_bomb') {
            this.detonatePlayerBomb(proj.x, proj.y, 0xF48FB1, 0xFFD54F, '💥 ¡KILLER QUEEN!', '#F48FB1');
            proj.destroy();
        } else if (proj.projKind === 'nuke_orb') {
            this.detonatePlayerBomb(proj.x, proj.y, 0x76FF03, 0xB2FF59, '☢️ ¡FUSIÓN NUCLEAR!', '#76FF03');
            proj.destroy();
        } else if (proj.projKind === 'mc_tnt') {
            this.detonatePlayerBomb(proj.x, proj.y, 0xFF5252, 0xFFEE58, '🧨 ¡BOOM TNT!', '#FF5252');
            proj.destroy();
        } else if (proj.projKind === 'mario_fire' && (proj.bouncesLeft || 0) > 0) {
            proj.bouncesLeft--;
        } else {
            PetAnimator.spawnSpark(this, proj.x, proj.y, 0xFFD54F, 0, -12, 220);
            proj.destroy();
        }
    }

    detonatePlayerBomb(bx, by, fillCol, strokeCol, label, textCol) {
        const ring = this.add.circle(bx, by, 14, fillCol || 0xF48FB1, 0.35).setStrokeStyle(3, strokeCol || 0xFFD54F, 0.95).setDepth(50);
        this.tweens.add({ targets: ring, scale: 6.5, alpha: 0, duration: 380, onComplete: () => ring.destroy() });
        this.floatLabel(bx, by - 28, label || '💥 ¡EXPLOSIÓN!', textCol || '#F48FB1');
        this.enemiesGroup.children.iterate(e => {
            if (e && e.active && Phaser.Math.Distance.Between(bx, by, e.x, e.y) < 120) {
                this.defeatEnemy(e, '+15 💥', 15, textCol || '#F48FB1');
            }
        });
    }

    activateStandPower(standId) {
        this.standPower = true;
        this.standType = standId || 'stand_star';
        this.standEnergy = this.maxStandEnergy;

        const standMeta = {
            stand_star:    { name: '💜 STAR PLATINUM (B/F)', color: 0xAB47BC, title: '💜 ¡STAND: STAR PLATINUM!' },
            stand_world:   { name: '💛 THE WORLD (B/F Tiempo)', color: 0xFFD54F, title: '💛 ¡STAND: THE WORLD!' },
            stand_kira:    { name: '🩷 KILLER QUEEN (B/F Bomba)', color: 0xF48FB1, title: '🩷 ¡STAND: KILLER QUEEN!' },
            stand_giorno:  { name: '✨ GOLD EXPERIENCE (B/F Vida)', color: 0xFFEE58, title: '✨ ¡STAND: GOLD EXPERIENCE!' },
            stand_crazy:   { name: '💎 CRAZY DIAMOND (B/F Dora)', color: 0x4FC3F7, title: '💎 ¡STAND: CRAZY DIAMOND!' },
            stand_chariot: { name: '⚔️ SILVER CHARIOT (B/F Veloz)', color: 0xCFD8DC, title: '⚔️ ¡STAND: SILVER CHARIOT!' },
            stand_sticky:  { name: '🤐 STICKY FINGERS (B/F Cierre)', color: 0x1E88E5, title: '🤐 ¡STAND: STICKY FINGERS!' },
            stand_crimson: { name: '👁️ KING CRIMSON (B/F Salto)', color: 0xEF5350, title: '👁️ ¡STAND: KING CRIMSON!' }
        }[this.standType] || { name: '⭐ STAND', color: 0xEA80FC, title: '⭐ ¡PODER STAND!' };

        if (this.playerStandSprite) {
            this.playerStandSprite.setTexture(`${this.standType}_0`).setScale(0.95);
        } else {
            this.playerStandSprite = this.add.sprite(this.player.x - 26, this.player.y - 8, `${this.standType}_0`)
                .setScale(0.95).setAlpha(0.95).setDepth(4);
        }

        // Gold Experience & Crazy Diamond heal +1 Heart on awakening!
        if ((this.standType === 'stand_giorno' || this.standType === 'stand_crazy') && this.lives < 5) {
            this.lives += 1;
            this.registry.set('lives', this.lives);
            if (this.lifeIcons) {
                const iconTex = this.world === 7 ? 'jojo_heart' : 'heart';
                const icon = this.add.image(778 - (this.lives - 1) * 22, 22, iconTex).setScale(this.world === 7 ? 1.0 : 2.2).setScrollFactor(0).setDepth(91);
                this.lifeIcons.push(icon);
            }
            const healTxt = this.standType === 'stand_crazy' ? '💎 +1 VIDA RESTAURADA!' : '💚 +1 VIDA DORADA!';
            this.floatLabel(this.player.x, this.player.y - 92, healTxt, '#76FF03');
        }

        this.standLabelText.setText(standMeta.name);
        this.standBarFill.setFillStyle(standMeta.color);
        this.standHUD.setVisible(true);
        this.updateStandBar();
        this.cameras.main.flash(250, 180, 70, 255, true);
        const auraG = this.add.image(this.player.x - 36, this.player.y - 46, 'menacing_kanji').setScale(0.85).setDepth(58);
        this.tweens.add({ targets: auraG, y: auraG.y - 34, alpha: 0, duration: 700, onComplete: () => auraG.destroy() });
        this.floatLabel(this.player.x, this.player.y - 66, standMeta.title, '#EA80FC');
    }

    deactivateStandPower() {
        this.standPower = false;
        this.standEnergy = 0;
        if (this.standHUD) this.standHUD.setVisible(false);
        if (this.playerStandSprite) {
            this.playerStandSprite.destroy();
            this.playerStandSprite = null;
        }
    }

    fireStandOra() {
        if (!this.standPower || this.standAttackCooldown > 0 || this.isDead) return;
        this.standAttackCooldown = this.standType === 'stand_chariot' ? 280 : 380;
        const cost = this.standType === 'stand_crazy' ? 5 : 9;
        this.standEnergy = Math.max(0, this.standEnergy - cost);
        this.updateStandBar();

        if (this.playerStandSprite) {
            this.playerStandSprite.setTexture(`${this.standType}_2`);
            this.time.delayedCall(220, () => {
                if (this.playerStandSprite && this.standPower) this.playerStandSprite.setTexture(`${this.standType}_0`);
            });
        }

        const dir = this.player.flipX ? -1 : 1;

        if (this.standType === 'stand_world') {
            this.timeStopTimer = 2200;
            const ring = this.add.circle(this.player.x, this.player.y, 16, 0xFFD54F, 0.2).setStrokeStyle(4, 0xFFD54F, 0.95).setDepth(60);
            this.tweens.add({ targets: ring, scale: 16, alpha: 0, duration: 500, onComplete: () => ring.destroy() });
            this.floatLabel(this.player.x, this.player.y - 42, '⏱️ ¡ZA WARUDO!', '#FFEE58');
            [-35, 0, 35].forEach(vy => this.spawnPlayerProj('player_knife', dir * 420, vy, 0, false, 'knife'));
        } else if (this.standType === 'stand_kira') {
            this.spawnPlayerProj('player_bomb', dir * 320, -110, 10, true, 'kira_bomb');
            this.floatLabel(this.player.x, this.player.y - 38, '💥 ¡BOMBA!', '#F48FB1');
        } else if (this.standType === 'stand_giorno') {
            [-45, 25].forEach(vy => this.spawnPlayerProj('player_butterfly', dir * 360, vy, 0, false, 'butterfly'));
            this.floatLabel(this.player.x, this.player.y - 38, '🦋 ¡MUDA MUDA!', '#FFEE58');
        } else if (this.standType === 'stand_crazy') {
            [-40, 0, 40].forEach(vy => this.spawnPlayerProj('dora_fist', dir * 420, vy, 0, false, 'dora'));
            this.floatLabel(this.player.x + dir * 25, this.player.y - 38, '💎 ¡DORARARA!', '#4FC3F7');
        } else if (this.standType === 'stand_chariot') {
            [-35, 0, 35].forEach((vy, i) => {
                this.time.delayedCall(i * 60, () => {
                    if (!this.isDead && this.playerPowerProjectiles) {
                        this.spawnPlayerProj('chariot_slash', dir * 480, vy, 0, false, 'chariot', true);
                    }
                });
            });
            this.floatLabel(this.player.x + dir * 25, this.player.y - 38, '⚔️ ¡HORA HORA!', '#CFD8DC');
        } else if (this.standType === 'stand_sticky') {
            this.dashTimer = 320;
            this.player.setVelocityX(dir * 410);
            this.spawnPlayerProj('zipper_fist', dir * 400, 0, 0, false, 'zipper');
            PetAnimator.spawnSpark(this, this.player.x, this.player.y, 0x4FC3F7, -dir * 24, -12, 320);
            this.floatLabel(this.player.x + dir * 25, this.player.y - 38, '🤐 ¡ARI ARI ARI!', '#4FC3F7');
        } else if (this.standType === 'stand_crimson') {
            this.invulnerableTimer = Math.max(this.invulnerableTimer, 650);
            const skipRing = this.add.circle(this.player.x, this.player.y, 14, 0xFF1744, 0.35).setStrokeStyle(3, 0xFFFFFF, 0.9).setDepth(55);
            this.tweens.add({ targets: skipRing, scale: 4.5, alpha: 0, duration: 350, onComplete: () => skipRing.destroy() });
            this.player.x = Phaser.Math.Clamp(this.player.x + dir * 75, 40, this.physics.world.bounds.width - 40);
            this.spawnPlayerProj('crimson_wave', dir * 450, 0, 0, false, 'crimson', true);
            this.floatLabel(this.player.x, this.player.y - 40, '👁️ ¡KING CRIMSON!', '#FF1744');
        } else {
            // STAR PLATINUM: Twin rapid ORA ORA Star Fists!
            [0, 140].forEach((delayMs, idx) => {
                this.time.delayedCall(delayMs, () => {
                    if (this.isDead || !this.standFistsGroup) return;
                    const fist = this.standFistsGroup.create(this.player.x + dir * 22, this.player.y + (idx === 0 ? -6 : 6), 'ora_fist');
                    fist.setScale(1.0).setDepth(7).setFlipX(dir === -1);
                    fist.body.setAllowGravity(false);
                    fist.setVelocityX(dir * 440);
                    this.time.delayedCall(650, () => { if (fist && fist.active) fist.destroy(); });
                });
            });
            const goFx = this.add.image(this.player.x + dir * 12, this.player.y - 44, 'menacing_do').setScale(0.75).setDepth(58);
            this.tweens.add({ targets: goFx, y: goFx.y - 24, alpha: 0, duration: 480, onComplete: () => goFx.destroy() });
            this.floatLabel(this.player.x + dir * 25, this.player.y - 36, '👊 ¡ORA ORA ORA!', '#EA80FC');
        }

        if (this.standEnergy <= 0) this.deactivateStandPower();
    }

    standPunchEnemy(fist, enemy) {
        if (!enemy || !enemy.active) return;
        if (fist && fist.active) fist.destroy();
        this.defeatEnemy(enemy, '+12 👊ORA!', 12, '#EA80FC');
    }

    updateFlyBar() {
        if (!this.squirrelHUD) return;
        const pct = this.flyEnergy / this.maxFlyEnergy;
        this.flyBarFill.scaleX = Math.max(0, pct);
        this.flyBarFill.setFillStyle(pct > 0.5 ? 0x44FF44 : pct > 0.25 ? 0xFFCC00 : 0xFF4444);
    }

    updateStandBar() {
        if (!this.standHUD) return;
        const pct = this.standEnergy / this.maxStandEnergy;
        this.standBarFill.scaleX = Math.max(0, pct);
    }

    // ==================== UI ====================
    createUI() {
        const wInfo = WORLD_INFO[this.world] || WORLD_INFO[1];
        const totalPets = typeof PETS_DATA !== 'undefined' ? PETS_DATA.length : 106;
        const unlockedCount = (this.registry.get('unlockedPets') || []).length;

        this.add.rectangle(400, 27, 800, 54, 0x000000, 0.48).setScrollFactor(0).setDepth(90);

        this.scoreText = this.add.text(10, 10, '❤️ ' + this.score, {
            fontSize: '19px', fill: '#FFFFFF', fontFamily: 'Arial', fontStyle: 'bold'
        }).setScrollFactor(0).setDepth(91);

        this.petBtn = this.add.text(72, 13, `🐾 ${unlockedCount}/${totalPets}`, {
            fontSize: '12px', fill: '#FFFFFF', fontFamily: 'Arial', fontStyle: 'bold',
            backgroundColor: '#ad1457', padding: { x: 6, y: 4 }
        }).setScrollFactor(0).setDepth(91).setInteractive({ useHandCursor: true });
        this.petBtn.on('pointerdown', () => this.openPetAlbum());

        this.worldBtn = this.add.text(146, 13, '🗺️ Mundos', {
            fontSize: '12px', fill: '#FFFFFF', fontFamily: 'Arial', fontStyle: 'bold',
            backgroundColor: '#1565c0', padding: { x: 6, y: 4 }
        }).setScrollFactor(0).setDepth(91).setInteractive({ useHandCursor: true });
        this.worldBtn.on('pointerdown', () => this.openWorldSelect());

        const menuBtn = this.add.text(226, 13, '🏠', {
            fontSize: '12px', fill: '#FFFFFF', fontFamily: 'Arial', fontStyle: 'bold',
            backgroundColor: '#4a148c', padding: { x: 6, y: 4 }
        }).setScrollFactor(0).setDepth(91).setInteractive({ useHandCursor: true });
        menuBtn.on('pointerdown', () => this.scene.start('MenuScene'));

        const titleLabel = this.isInfinite
            ? `♾️ Infinito #${this.infiniteStage} • ${wInfo.icon} ${wInfo.name}`
            : `${wInfo.icon} ${wInfo.name} - Nivel ${this.levelIdx + 1}`;
        this.add.text(465, 7, titleLabel, {
            fontSize: '15px', fill: '#FFD700', fontFamily: 'Arial', fontStyle: 'bold'
        }).setOrigin(0.5, 0).setScrollFactor(0).setDepth(91);

        const subLabel = this.isInfinite
            ? `🏆 Récord: ${Math.max(this.registry.get('infiniteBest') || 0, this.infiniteStage - 1)}`
            : `"${this.levelData.name}"`;
        this.add.text(465, 30, subLabel, {
            fontSize: '11px', fill: '#E0E0E0', fontFamily: 'Arial', fontStyle: 'italic'
        }).setOrigin(0.5, 0).setScrollFactor(0).setAlpha(0.85).setDepth(91);

        // 5 Lives display
        this.lifeIcons = [];
        for (let i = 0; i < this.lives; i++) {
            const lifeIcon = this.add.image(778 - i * 22, 22, 'heart').setScale(2.2).setScrollFactor(0).setDepth(91);
            this.lifeIcons.push(lifeIcon);
        }

        // Squirrel HUD
        this.squirrelHUD = this.add.container(16, 62).setScrollFactor(0).setVisible(false).setDepth(91);
        const sqIcon = this.add.image(7, 7, 'squirrel_icon').setScale(2);
        const sqLabel = this.add.text(22, 0, '🐿️ ARDILLA', { fontSize: '11px', fill: '#FF8C00', fontFamily: 'Arial', fontStyle: 'bold' });
        const barBg = this.add.rectangle(22, 16, 80, 8, 0x333333).setOrigin(0, 0.5);
        this.flyBarFill = this.add.rectangle(22, 16, 80, 8, 0x44FF44).setOrigin(0, 0.5);
        this.flutterText = this.add.text(106, 10, '✈x4', { fontSize: '11px', fill: '#FFFFFF', fontFamily: 'Arial', fontStyle: 'bold' });
        this.squirrelHUD.add([sqIcon, sqLabel, barBg, this.flyBarFill, this.flutterText]);

        // Stand Power HUD
        this.standHUD = this.add.container(16, 62).setScrollFactor(0).setVisible(false).setDepth(91);
        const stIcon = this.add.image(8, 8, 'stand_arrow').setScale(0.8);
        this.standLabelText = this.add.text(24, 0, '⭐ STAND (B/F)', { fontSize: '11px', fill: '#EA80FC', fontFamily: 'Arial', fontStyle: 'bold' });
        const stBg = this.add.rectangle(24, 16, 92, 8, 0x333333).setOrigin(0, 0.5);
        this.standBarFill = this.add.rectangle(24, 16, 92, 8, 0xEA80FC).setOrigin(0, 0.5);
        this.standHUD.add([stIcon, this.standLabelText, stBg, this.standBarFill]);

        // World Transformation / Form Power HUD
        this.formHUD = this.add.container(16, 62).setScrollFactor(0).setVisible(false).setDepth(91);
        this.formHUDLabel = this.add.text(0, 0, '⚡ PODER', { fontSize: '11px', fill: '#FFD700', fontFamily: 'Arial', fontStyle: 'bold' });
        const fBg = this.add.rectangle(0, 16, 108, 8, 0x333333).setOrigin(0, 0.5);
        this.formBarFill = this.add.rectangle(0, 16, 108, 8, 0x4FC3F7).setOrigin(0, 0.5);
        this.formHUD.add([this.formHUDLabel, fBg, this.formBarFill]);

        // Camel Mount HUD
        this.camelHUD = this.add.text(16, 88, '🐪 MONTURA ACTIVA (↓ bajar)', {
            fontSize: '11px', fill: '#FFE082', fontFamily: 'Arial', fontStyle: 'bold',
            backgroundColor: '#5D4037', padding: { x: 6, y: 3 }
        }).setScrollFactor(0).setVisible(false).setDepth(91);
    }

    updatePetHudText() {
        if (!this.petBtn) return;
        const totalPets = typeof PETS_DATA !== 'undefined' ? PETS_DATA.length : 106;
        const unlockedCount = (this.registry.get('unlockedPets') || []).length;
        this.petBtn.setText(`🐾 ${unlockedCount}/${totalPets}`);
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

        // Animate checkpoints
        this.checkpointAnimTimer += delta;
        if (this.checkpointAnimTimer > 280) {
            this.checkpointAnimTimer = 0;
            const frame = Math.floor(time / 280) % 2;
            this.checkpointsGroup.children.iterate(cp => {
                if (cp && cp.activated) {
                    if (this.world === 9 || this.world === 5 || this.world === 7 || this.world === 10) cp.setAlpha(frame === 0 ? 1 : 0.85);
                    else cp.setTexture(`checkpoint_on_${frame}`);
                }
            });
        }

        if (this.invulnerableTimer > 0) {
            this.invulnerableTimer -= delta;
            this.player.setAlpha(Math.floor(time / 80) % 2 === 0 ? 0.45 : 1);
            if (this.invulnerableTimer <= 0) this.player.setAlpha(1);
        }
        if (this.camelHintCooldown > 0) this.camelHintCooldown -= delta;
        if (this.standAttackCooldown > 0) this.standAttackCooldown -= delta;
        if (this.formAttackCooldown > 0) this.formAttackCooldown -= delta;
        if (this.dashTimer > 0) this.dashTimer -= delta;
        if (this.timeStopTimer > 0) {
            this.timeStopTimer -= delta;
            if (this.timeStopTimer <= 0) {
                this.timeStopTimer = 0;
                if (this.jojoTimeStopOverlay) this.jojoTimeStopOverlay.setAlpha(0);
                this.cameras.main.flash(140, 255, 255, 200, true);
            }
        }

        const onGround = this.player.body.touching.down || this.player.body.blocked.down;
        if (onGround && (this.activeForm === 'poke_charizard' || this.activeForm === 'mc_elytra' || this.activeForm === 'db_ssjb' || this.activeForm === 'db_ui')) {
            this.charizardJumpsLeft = this.activeForm === 'poke_charizard' ? 1 : 3;
        }

        const left = this.cursors.left.isDown || this.wasd.left.isDown || (window.mobileControls && window.mobileControls.left);
        const right = this.cursors.right.isDown || this.wasd.right.isDown || (window.mobileControls && window.mobileControls.right);
        const mobAttack = window.mobileControls && window.mobileControls.attack;
        const hasAttackPower = !!(this.standPower || this.activeForm);
        // B button jumps when player has no active power/Stand; triggers power/Stand attack when active!
        const jump = this.cursors.up.isDown || this.wasd.up.isDown || this.wasd.space.isDown ||
            (window.mobileControls && window.mobileControls.up) || (!hasAttackPower && mobAttack);
        const attackKey = this.wasd.attackF.isDown || this.wasd.attackX.isDown || this.wasd.shift.isDown || (hasAttackPower && mobAttack);

        const downJust = Phaser.Input.Keyboard.JustDown(this.cursors.down) || Phaser.Input.Keyboard.JustDown(this.wasd.down);
        const jumpJustPressed = jump && !this.prevJump;
        const attackJustPressed = attackKey && !this.prevAttack;
        this.prevJump = jump;
        this.prevAttack = attackKey;

        if (this.ridingCamel && downJust) this.dismountCamel(true);

        if (attackJustPressed) {
            if (this.standPower) this.fireStandOra();
            else if (this.activeForm) this.triggerFormAttack();
        }

        const baseIdle = this.world === 9 ? 'mc_player' : (this.world === 5 ? 'simpson_hero_0' : (this.world === 7 ? 'jojo_hero_0' : (this.world === 10 ? 'db_hero_0' : 'player')));
        const baseWalk = this.world === 9 ? 'mc_player_walk' : (this.world === 5 ? 'simpson_hero_walk' : (this.world === 7 ? 'jojo_hero_walk' : (this.world === 10 ? 'db_hero_walk' : 'player_walk')));
        const baseJump = this.world === 9 ? 'mc_player_jump' : (this.world === 5 ? 'simpson_hero_jump' : (this.world === 7 ? 'jojo_hero_jump' : (this.world === 10 ? 'db_hero_jump' : 'player_jump')));

        const moveSpeed = this.ridingCamel ? 290
            : (this.activeForm === 'mario_star' || this.activeForm === 'db_ui' ? 310
            : (this.activeForm === 'simpson_bart' || this.activeForm === 'db_kaioken' || this.activeForm === 'db_ssjb' ? 295
            : (this.activeForm === 'mc_diamond' || this.activeForm === 'poke_pikachu' || this.activeForm === 'db_ssj' ? 275
            : (this.standPower && this.standType === 'stand_chariot' ? 300
            : (this.standPower ? 255 : 220)))));
        const jumpPower = this.ridingCamel ? -555 : -500;
        const formTex = (!this.ridingCamel && this.activeForm) ? this.getFormTextures(this.activeForm) : null;

        if (!this.playerStunned) {
            if (this.dashTimer > 0) {
                if (formTex) this.player.setTexture(formTex[2]);
                else this.player.setTexture(baseJump);
            } else if (left) {
                this.player.setVelocityX(-moveSpeed);
                this.player.setFlipX(true);
                if (onGround) {
                    if (this.ridingCamel) this.player.setTexture(baseIdle);
                    else if (formTex) this.player.setTexture(Math.floor(time / 140) % 2 === 0 ? formTex[1] : formTex[0]);
                    else this.player.setTexture(this.squirrelPower ? 'player_squirrel' : baseWalk);
                }
            } else if (right) {
                this.player.setVelocityX(moveSpeed);
                this.player.setFlipX(false);
                if (onGround) {
                    if (this.ridingCamel) this.player.setTexture(baseIdle);
                    else if (formTex) this.player.setTexture(Math.floor(time / 140) % 2 === 0 ? formTex[1] : formTex[0]);
                    else this.player.setTexture(this.squirrelPower ? 'player_squirrel' : baseWalk);
                }
            } else {
                this.player.setVelocityX(0);
                if (onGround) {
                    if (this.ridingCamel) this.player.setTexture(baseIdle);
                    else if (formTex) this.player.setTexture(formTex[0]);
                    else this.player.setTexture(this.squirrelPower ? 'player_squirrel' : baseIdle);
                }
            }
            if (jumpJustPressed && onGround) {
                this.player.setVelocityY(jumpPower);
                if (this.ridingCamel) this.player.setTexture(baseJump);
                else if (formTex) {
                    const airT = (this.activeForm === 'penguin' || this.activeForm === 'polarbear') ? formTex[1] : formTex[2];
                    this.player.setTexture(airT);
                } else {
                    this.player.setTexture(this.squirrelPower ? 'player_squirrel_fly' : baseJump);
                }
            } else if (jumpJustPressed && !onGround && (this.activeForm === 'poke_charizard' || this.activeForm === 'mc_elytra' || this.activeForm === 'db_ssjb' || this.activeForm === 'db_ui') && this.charizardJumpsLeft > 0) {
                this.charizardJumpsLeft--;
                this.player.setVelocityY(jumpPower * 0.92);
                if (formTex) this.player.setTexture(formTex[2]);
                this.floatLabel(this.player.x, this.player.y + 18, this.activeForm === 'mc_elytra' ? '🪂' : (this.activeForm.startsWith('db_') ? '⚡' : '🔥'), '#FF7043');
            }
            if (jump && !onGround && (this.activeForm === 'poke_mewtwo' || this.activeForm === 'mario_tanooki' || this.activeForm === 'mc_elytra' || this.activeForm === 'db_ui') && this.player.body.velocity.y > 108) {
                this.player.setVelocityY(108);
            }
        }

        // Squirrel Power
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
                this.flutterText.setText('✈x' + this.flutterLeft);
            }
            if (jump && !onGround && this.flyEnergy > 0) {
                if (this.player.body.velocity.y > 80) this.player.body.setVelocityY(this.player.body.velocity.y - 12);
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

        // Stand Power hover & energy drain
        if (this.standPower && this.playerStandSprite) {
            const standKey = this.standType || 'stand_star';
            const standOffset = this.player.flipX ? 28 : -28;
            this.playerStandSprite.x += (this.player.x + standOffset - this.playerStandSprite.x) * 0.2;
            this.playerStandSprite.y += (this.player.y - 12 + Math.sin(time * 0.006) * 5 - this.playerStandSprite.y) * 0.2;
            this.playerStandSprite.setFlipX(this.player.flipX);
            if (this.standAttackCooldown <= 0) {
                this.playerStandSprite.setTexture(Math.floor(time / 250) % 2 === 0 ? `${standKey}_0` : `${standKey}_1`);
            }
            this.standEnergy = Math.max(0, this.standEnergy - 3.5 * (delta / 1000));
            this.updateStandBar();
            if (this.standEnergy <= 0) this.deactivateStandPower();
        }

        // World transformation energy drain
        if (this.activeForm) {
            this.formEnergy = Math.max(0, this.formEnergy - 2.5 * (delta / 1000));
            this.updateFormBar();
            if (this.formEnergy <= 0) this.deactivateWorldForm();
        }

        if (!onGround) {
            if (this.ridingCamel) {
                this.player.setTexture(baseJump);
            } else if (formTex) {
                const airT = this.dashTimer > 0 ? formTex[2]
                    : ((this.activeForm === 'penguin' || this.activeForm === 'polarbear') ? formTex[1] : formTex[2]);
                this.player.setTexture(airT);
            } else {
                this.player.setTexture(this.squirrelPower ? 'player_squirrel_fly' : baseJump);
            }
        }
        if (this.activeForm === 'mario_star') {
            const rainbow = [0xFFEE58, 0x00E5FF, 0xFF80AB, 0x76FF03];
            this.player.setTint(rainbow[Math.floor(time / 90) % 4]);
        } else {
            this.player.clearTint();
        }

        this.updateCamelMount(onGround, left || right, delta);
        this.updatePetFollower(delta);

        // Hearts floating
        this.heartTimer += delta;
        this.heartsGroup.children.iterate(h => {
            if (h && h.active) h.y = h.baseY + Math.sin(this.heartTimer * 0.003 + h.x) * 5;
        });

        this.updateWildCamels(delta);
        this.updateEnemies(time, delta);

        // Cleanup projectiles
        this.balloonsGroup.children.iterate(b => {
            if (b && b.active) {
                b.sineTimer = (b.sineTimer || 0) + delta * 0.003;
                b.body.setVelocityY(b.baseVy + Math.sin(b.sineTimer) * 25);
                if (Math.abs(b.x - this.player.x) > 800) b.destroy();
            }
        });
        this.snowballsGroup.children.iterate(sb => {
            if (sb && sb.active) {
                sb.angle += 8;
                if (sb.y > 600 || Math.abs(sb.x - this.player.x) > 850) sb.destroy();
            }
        });
        this.rakesGroup.children.iterate(r => {
            if (r && r.active) {
                if (!r.landed) r.angle += 10;
                if (r.y > 600 || Math.abs(r.x - this.player.x) > 850) r.destroy();
            }
        });
        this.nuclearOrbsGroup.children.iterate(o => {
            if (o && o.active) {
                o.angle += 6;
                if (o.y > 600 || Math.abs(o.x - this.player.x) > 850) o.destroy();
            }
        });
        [this.stingerBoltsGroup, this.piesGroup, this.pelletsGroup, this.alienRaysGroup, this.enemyDirectProjectiles, this.enemyArcProjectiles].forEach(grp => {
            if (!grp) return;
            grp.children.iterate(p => {
                if (p && p.active) {
                    if (this.timeStopTimer > 0) {
                        if (!p.timeFrozen && p.body) {
                            p.savedVx = p.body.velocity.x;
                            p.savedVy = p.body.velocity.y;
                            p.savedGravity = p.body.allowGravity;
                            p.body.setVelocity(0, 0);
                            p.body.allowGravity = false;
                            p.timeFrozen = true;
                            p.setTint(0x80DEEA);
                        }
                    } else {
                        if (p.timeFrozen && p.body) {
                            p.body.setVelocity(p.savedVx || 0, p.savedVy || 0);
                            p.body.allowGravity = p.savedGravity !== undefined ? p.savedGravity : false;
                            p.timeFrozen = false;
                            p.clearTint();
                        }
                        if (p.spinSpeed) p.angle += p.spinSpeed;
                    }
                    if (p.y > 620 || p.y < -40 || Math.abs(p.x - this.player.x) > 850) p.destroy();
                }
            });
        });

        if (this.playerPowerProjectiles) {
            this.playerPowerProjectiles.children.iterate(p => {
                if (p && p.active) {
                    if (p.spinSpeed) p.angle += p.spinSpeed;
                    if (p.y > 640 || p.y < -60 || Math.abs(p.x - this.player.x) > 900) p.destroy();
                }
            });
        }

        if (this.player.y > 580) this.playerDie();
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
        PetAnimator.stepBehavior(this, this.petFollower, this.petData, this.petAnimState, delta, this.petBaseX, this.petBaseY, false);
    }

    updateWildCamels(delta) {
        this.camelsGroup.children.iterate(camel => {
            if (!camel || !camel.active) return;
            if (camel.y > 490) {
                const nextX = camel.x + camel.direction * 24;
                const tileIdx = Math.floor(nextX / 32);
                if (this.gaps.includes(tileIdx) || this.gaps.includes(tileIdx - 1)) {
                    camel.direction *= -1; camel.setVelocityX(camel.direction * 55); camel.setFlipX(camel.direction === -1);
                }
            }
            if (camel.x >= camel.patrolEnd) { camel.direction = -1; camel.setVelocityX(-55); camel.setFlipX(true); }
            else if (camel.x <= camel.patrolStart) { camel.direction = 1; camel.setVelocityX(55); camel.setFlipX(false); }
            camel.walkTimer += delta;
            if (camel.walkTimer > 280) {
                camel.walkTimer = 0; camel.walkFrame = 1 - camel.walkFrame;
                camel.setTexture(camel.walkFrame === 0 ? 'camel' : 'camel_walk');
            }
        });
    }

    // ==================== UNIFIED ENEMY AI (ALL 7 WORLDS) ====================
    getFormTextures(formId) {
        const map = {
            penguin: ['player_penguin', 'player_penguin_walk', 'player_penguin_slide'],
            polarbear: ['player_polarbear', 'player_polarbear_walk', 'player_polarbear_charge'],
            simpson: ['player_simpson', 'player_simpson_walk', 'player_simpson_jump'],
            simpson_bart: ['player_bart', 'player_bart_walk', 'player_bart_jump'],
            simpson_lisa: ['player_lisa', 'player_lisa_walk', 'player_lisa_jump'],
            simpson_radioactive: ['player_radio', 'player_radio_walk', 'player_radio_jump'],
            poke_pikachu: ['poke_pikachu', 'poke_pikachu_walk', 'poke_pikachu_jump'],
            poke_charizard: ['poke_charizard', 'poke_charizard_walk', 'poke_charizard_jump'],
            poke_blastoise: ['poke_blastoise', 'poke_blastoise_walk', 'poke_blastoise_jump'],
            poke_mewtwo: ['poke_mewtwo', 'poke_mewtwo_walk', 'poke_mewtwo_jump'],
            mario_mushroom: ['mario_mushroom', 'mario_mushroom_walk', 'mario_mushroom_jump'],
            mario_fire: ['mario_fire', 'mario_fire_walk', 'mario_fire_jump'],
            mario_star: ['mario_star', 'mario_star_walk', 'mario_star_jump'],
            mario_tanooki: ['mario_tanooki', 'mario_tanooki_walk', 'mario_tanooki_jump'],
            mario_ice: ['mario_ice', 'mario_ice_walk', 'mario_ice_jump'],
            mc_diamond: ['mc_diamond', 'mc_diamond_walk', 'mc_diamond_jump'],
            mc_tnt: ['mc_tnt', 'mc_tnt_walk', 'mc_tnt_jump'],
            mc_bow: ['mc_bow', 'mc_bow_walk', 'mc_bow_jump'],
            mc_elytra: ['mc_elytra', 'mc_elytra_walk', 'mc_elytra_jump'],
            mc_netherite: ['mc_netherite', 'mc_netherite_walk', 'mc_netherite_jump'],
            db_kamehameha: ['player_db_kame', 'player_db_kame_walk', 'player_db_kame_jump'],
            db_ssj: ['player_db_ssj', 'player_db_ssj_walk', 'player_db_ssj_jump'],
            db_kaioken: ['player_db_kaio', 'player_db_kaio_walk', 'player_db_kaio_jump'],
            db_ssjb: ['player_db_ssjb', 'player_db_ssjb_walk', 'player_db_ssjb_jump'],
            db_ui: ['player_db_ui', 'player_db_ui_walk', 'player_db_ui_jump']
        };
        return map[formId] || null;
    }

    updateEnemies(time, delta) {
        this.enemiesGroup.children.iterate(enemy => {
            if (!enemy || !enemy.active) return;

            if (this.timeStopTimer > 0) {
                if (!enemy.isTimeFrozen) {
                    enemy.savedVx = enemy.body ? enemy.body.velocity.x : 0;
                    enemy.isTimeFrozen = true;
                }
                enemy.setVelocity(0, 0);
                enemy.setTint(0x80DEEA);
                return;
            }
            if (enemy.isTimeFrozen) {
                enemy.isTimeFrozen = false;
                enemy.clearTint();
                if (enemy.body) {
                    const restoreVx = enemy.savedVx !== undefined ? enemy.savedVx : ((enemy.direction || -1) * (enemy.baseSpeed || 80));
                    enemy.setVelocityX(restoreVx);
                }
            }
            if (enemy.freezeTimer > 0) {
                enemy.freezeTimer -= delta;
                enemy.setVelocityX(0);
                enemy.setTint(0x80DEEA);
                if (enemy.freezeTimer <= 0) {
                    enemy.clearTint();
                    enemy.setVelocityX((enemy.direction || 1) * (enemy.baseSpeed || 60));
                }
                return;
            }

            const type = enemy.enemyType;
            const dx = this.player.x - enemy.x;
            const distH = Math.abs(dx);
            const distV = Math.abs(this.player.y - enemy.y);
            const dist = Phaser.Math.Distance.Between(enemy.x, enemy.y, this.player.x, this.player.y);

            // Hover behavior for floating enemies (Worlds 5-9!)
            if (type === 'kang' || type === 'koffing' || type === 'gastly' || type === 'mewtwo' ||
                type === 'booboss' || type === 'lakitu' || type === 'magikoopa' ||
                type === 'mc_ghast' || type === 'mc_blaze' || type === 'mc_phantom' || type === 'mc_guardian' || type === 'mc_wither') {
                enemy.hoverPhase = (enemy.hoverPhase || 0) + delta * 0.004;
                enemy.y = (enemy.baseHoverY || 420) + Math.sin(enemy.hoverPhase) * (type === 'mc_phantom' ? 28 : 16);
                if (type === 'gastly' || type === 'booboss') enemy.setAlpha(0.55 + Math.abs(Math.sin(time * 0.004)) * 0.45);
            }
            if (type === 'bulletbill') {
                const dir = dx < 0 ? -1 : 1;
                if (distH < 480) enemy.setVelocityX(dir * 215);
                enemy.setFlipX(dir === -1);
                return;
            }
            if (type === 'thwomp') {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && distH < 100 && !this.isDead) {
                    enemy.attackTimer = 2800;
                    enemy.setTexture('thwomp_attack');
                    enemy.y = Math.min(enemy.y + 110, 500);
                    this.floatLabel(enemy.x, enemy.y - 34, '🪨 ¡URGH!', '#CFD8DC');
                    this.time.delayedCall(600, () => { if (enemy && enemy.active) { enemy.y = enemy.baseHoverY || 340; enemy.setTexture('thwomp'); } });
                }
                return;
            }

            if (enemy.isBusy) return;

            // ---- WORLDS 1-2 ----
            if (type === 'bonnie') {
                enemy.specialCooldown -= delta;
                if (enemy.specialCooldown <= 0 && !this.isDead && distH < 110 && distV < 60) {
                    enemy.specialCooldown = 2500;
                    this.triggerSonicPush(enemy, 'bonnie_guitar', '🎸 BLAST! 🎸', '#39ff14', 420);
                    return;
                }
            } else if (type === 'chica' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0) {
                    enemy.attackTimer = Phaser.Math.Between(2800, 4200);
                    if (dist < 480) this.spawnArcProj(enemy, 'cupcake', 180, -320, 180);
                }
            } else if (type === 'balloonboy' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0) {
                    enemy.attackTimer = Phaser.Math.Between(2500, 4500);
                    this.releaseBalloon(enemy);
                }
            }

            // ---- WORLD 3 (SNOW) ----
            else if (type === 'penguin' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0) {
                    enemy.attackTimer = Phaser.Math.Between(2200, 3400);
                    if (dist < 480) {
                        this.performTimedAttack(enemy, 'penguin_throw', 260, 560, () => this.throwSnowball(enemy));
                        return;
                    }
                }
            } else if (type === 'polarbear') {
                const shouldCharge = !this.isDead && distH < 330 && distV < 120;
                if (shouldCharge) {
                    enemy.isCharging = true;
                    const dir = dx < 0 ? -1 : 1;
                    const nextX = enemy.x + dir * 28;
                    const tileIdx = Math.floor(nextX / 32);
                    const gapAhead = enemy.y > 490 && (this.gaps.includes(tileIdx) || this.gaps.includes(tileIdx - 1));
                    enemy.direction = dir;
                    enemy.setFlipX(dir === -1);
                    enemy.setVelocityX(gapAhead ? 0 : dir * 185);
                    if (!enemy.roared) {
                        enemy.roared = true;
                        this.floatLabel(enemy.x, enemy.y - 34, '❄️ ¡GRRR!', '#E1F5FE');
                    }
                    enemy.walkTimer += delta;
                    if (enemy.walkTimer > 120) {
                        enemy.walkTimer = 0; enemy.walkFrame = 1 - enemy.walkFrame;
                        enemy.setTexture(`polarbear_charge_${enemy.walkFrame}`);
                    }
                    return;
                } else if (enemy.isCharging) {
                    enemy.isCharging = false; enemy.roared = false;
                    enemy.setVelocityX(enemy.direction * enemy.baseSpeed);
                }
            }
            // ---- WORLD 3 EXTRA 5 SNOW ENEMIES ----
            else if (type === 'snowman_evil' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && dist < 440) {
                    enemy.attackTimer = Phaser.Math.Between(2300, 3400);
                    this.floatLabel(enemy.x, enemy.y - 32, '🥕 ¡Dardo!', '#FF9800');
                    this.performTimedAttack(enemy, 'snowman_evil_attack', 220, 560, () => {
                        [-30, 0, 30].forEach(vy => this.shootSimpleProj(enemy, this.enemyDirectProjectiles, 'carrot_dart', 250, vy, 0));
                    });
                    return;
                }
            } else if (type === 'arctic_fox' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && distH < 240 && distV < 90) {
                    enemy.attackTimer = 2600;
                    const dir = dx < 0 ? -1 : 1;
                    enemy.isBusy = true; enemy.direction = dir; enemy.setFlipX(dir === -1);
                    enemy.setTexture('arctic_fox_attack');
                    enemy.setVelocity(dir * 260, -240);
                    this.time.delayedCall(600, () => { if (enemy && enemy.active) { enemy.isBusy = false; enemy.setVelocityX(enemy.direction * enemy.baseSpeed); } });
                    return;
                }
            } else if (type === 'walrus' && !this.isDead) {
                enemy.specialCooldown -= delta;
                if (distH < 130 && distV < 70 && enemy.specialCooldown <= 0) {
                    enemy.specialCooldown = 2800;
                    this.triggerSonicPush(enemy, 'walrus_attack', '🌊 ¡PANZAZO!', '#80DEEA', 360);
                    return;
                }
            } else if (type === 'ice_golem' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && dist < 460) {
                    enemy.attackTimer = Phaser.Math.Between(2300, 3400);
                    this.floatLabel(enemy.x, enemy.y - 32, '❄️ ¡Carámbano!', '#4FC3F7');
                    this.performTimedAttack(enemy, 'ice_golem_attack', 240, 580, () => {
                        this.shootAimedProj(enemy, this.enemyDirectProjectiles, 'icicle_proj', 270, true);
                    });
                    return;
                }
            } else if (type === 'yeti' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && dist < 480) {
                    enemy.attackTimer = Phaser.Math.Between(2500, 3600);
                    this.floatLabel(enemy.x, enemy.y - 36, '🏔️ ¡YETI!', '#E1F5FE');
                    this.performTimedAttack(enemy, 'yeti_attack', 250, 620, () => {
                        this.spawnArcProjGroup(enemy, this.enemyArcProjectiles, 'ice_boulder', 200, -300, 10, 0.5, 1);
                    });
                    return;
                }
            }

            // ---- WORLD 4 (DESERT) ----
            else if (type === 'snake') {
                enemy.lungeCooldown -= delta;
                if (!this.isDead && distH < 120 && distV < 60 && enemy.lungeCooldown <= 0) {
                    enemy.lungeCooldown = 2800;
                    const dir = dx < 0 ? -1 : 1;
                    enemy.isBusy = true; enemy.direction = dir; enemy.setFlipX(dir === -1);
                    enemy.setVelocityX(0); enemy.setTexture('snake_hood');
                    this.time.delayedCall(260, () => {
                        if (!enemy || !enemy.active) return;
                        enemy.setTexture('snake_lunge'); enemy.setVelocityX(dir * 255);
                        this.floatLabel(enemy.x, enemy.y - 26, '🐍 ¡ZAS!', '#76FF03');
                    });
                    this.time.delayedCall(680, () => { if (enemy && enemy.active) { enemy.isBusy = false; enemy.setVelocityX(enemy.direction * enemy.baseSpeed); } });
                    return;
                }
                enemy.attackTimer -= delta;
                if (!this.isDead && enemy.attackTimer <= 0) {
                    enemy.attackTimer = Phaser.Math.Between(2800, 4200);
                    if (distH >= 110 && distH < 400 && distV < 140) {
                        this.floatLabel(enemy.x, enemy.y - 30, '🐍 ¡SSS!', '#B2FF59');
                        this.performTimedAttack(enemy, 'snake_hood', 340, 720, () => this.spitVenom(enemy));
                        return;
                    }
                }
            } else if (type === 'scorpion') {
                if (enemy.isBurrowed) {
                    enemy.burrowTimer -= delta;
                    const dir = dx < 0 ? -1 : 1;
                    enemy.direction = dir; enemy.setFlipX(dir === -1);
                    const tileIdx = Math.floor((enemy.x + dir * 24) / 32);
                    const gapAhead = enemy.y > 490 && (this.gaps.includes(tileIdx) || this.gaps.includes(tileIdx - 1));
                    enemy.setVelocityX(gapAhead ? 0 : dir * 145);
                    enemy.walkTimer += delta;
                    if (enemy.walkTimer > 120) {
                        enemy.walkTimer = 0; enemy.walkFrame = 1 - enemy.walkFrame;
                        enemy.setTexture(`sand_mound_${enemy.walkFrame}`);
                    }
                    if (enemy.burrowTimer <= 0 || distH < 65) {
                        enemy.isBurrowed = false; enemy.setVelocityY(-240);
                        this.floatLabel(enemy.x, enemy.y - 32, '🦂 ¡EMBOSCADA!', '#E040FB');
                        this.performTimedAttack(enemy, 'scorpion_sting', 350, 750, () => this.shootStingerBolt(enemy));
                    }
                    return;
                }
                enemy.burrowCooldown -= delta;
                if (!this.isDead && enemy.burrowCooldown <= 0 && distH > 130 && distH < 340 && distV < 90 && enemy.y > 470) {
                    enemy.isBurrowed = true; enemy.burrowTimer = 1500;
                    enemy.burrowCooldown = Phaser.Math.Between(5500, 7500);
                    enemy.setTexture('sand_mound_0');
                    return;
                }
                enemy.attackTimer -= delta;
                if (!this.isDead && enemy.attackTimer <= 0) {
                    enemy.attackTimer = Phaser.Math.Between(2600, 4000);
                    if (distH < 350 && distV < 120) {
                        this.performTimedAttack(enemy, 'scorpion_sting', 260, 620, () => this.shootStingerBolt(enemy));
                        return;
                    }
                }
            }

            // ---- WORLD 5 (SIMPSONS) ----
            else if (type === 'sideshowbob' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0) {
                    enemy.attackTimer = Phaser.Math.Between(2600, 3800);
                    if (dist < 440) {
                        this.floatLabel(enemy.x, enemy.y - 34, '😤 ¡Mmmghrr!', '#FF5252');
                        this.performTimedAttack(enemy, 'sideshowbob_throw', 250, 620, () => this.throwRake(enemy));
                        return;
                    }
                }
            } else if (type === 'mrburns' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0) {
                    enemy.attackTimer = Phaser.Math.Between(2700, 4000);
                    if (dist < 450) {
                        this.floatLabel(enemy.x, enemy.y - 32, '☢️ ¡Excelente!', '#76FF03');
                        this.performTimedAttack(enemy, 'mrburns_attack', 280, 650, () => this.throwNuclearOrb(enemy));
                        return;
                    }
                }
            } else if (type === 'krusty' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0) {
                    enemy.attackTimer = Phaser.Math.Between(2400, 3600);
                    if (dist < 450) {
                        this.floatLabel(enemy.x, enemy.y - 32, '🤡 ¡Hey, hey!', '#FF80AB');
                        this.performTimedAttack(enemy, 'krusty_throw', 240, 580, () => this.throwPie(enemy));
                        return;
                    }
                }
            } else if (type === 'nelson') {
                enemy.specialCooldown -= delta;
                if (!this.isDead && distH < 105 && distV < 60 && enemy.specialCooldown <= 0) {
                    enemy.specialCooldown = 2600;
                    this.triggerSonicPush(enemy, 'nelson_shoot', '😆 ¡JA-JA!', '#FFEE58', 380);
                    return;
                }
                enemy.attackTimer -= delta;
                if (!this.isDead && enemy.attackTimer <= 0) {
                    enemy.attackTimer = Phaser.Math.Between(2400, 3600);
                    if (distH >= 105 && distH < 430 && distV < 140) {
                        this.performTimedAttack(enemy, 'nelson_shoot', 220, 540, () => this.shootSimpleProj(enemy, this.pelletsGroup, 'slingshot_pellet', 270, -15));
                        return;
                    }
                }
            } else if (type === 'kang' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0) {
                    enemy.attackTimer = Phaser.Math.Between(2400, 3500);
                    if (dist < 460) {
                        this.floatLabel(enemy.x, enemy.y - 32, '🛸 ¡Humanos!', '#76FF03');
                        this.performTimedAttack(enemy, 'kang_attack', 250, 600, () => this.shootAimedProj(enemy, this.alienRaysGroup, 'alien_ray', 260, true));
                        return;
                    }
                }
            } else if (type === 'wiggum' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && dist < 450) {
                    enemy.attackTimer = Phaser.Math.Between(2400, 3600);
                    this.floatLabel(enemy.x, enemy.y - 32, '🚓 ¡Alto ahí!', '#4FC3F7');
                    this.performTimedAttack(enemy, 'wiggum_attack', 240, 580, () => {
                        this.shootSimpleProj(enemy, this.enemyDirectProjectiles, 'siren_wave', 255, 0, 8);
                    });
                    return;
                }
            } else if (type === 'frink' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && dist < 460) {
                    enemy.attackTimer = Phaser.Math.Between(2500, 3700);
                    this.floatLabel(enemy.x, enemy.y - 32, '🧪 ¡Glavin!', '#00E5FF');
                    this.performTimedAttack(enemy, 'frink_attack', 250, 600, () => {
                        this.spawnArcProjGroup(enemy, this.enemyArcProjectiles, 'frink_coil', 195, -290, 12, 0.85, 2);
                    });
                    return;
                }
            } else if (type === 'willie') {
                const charge = !this.isDead && distH < 300 && distV < 110;
                if (charge) {
                    const dir = dx < 0 ? -1 : 1;
                    const tileIdx = Math.floor((enemy.x + dir * 26) / 32);
                    const gapAhead = enemy.y > 490 && (this.gaps.includes(tileIdx) || this.gaps.includes(tileIdx - 1));
                    enemy.direction = dir;
                    enemy.setFlipX(dir === -1);
                    enemy.setVelocityX(gapAhead ? 0 : dir * 195);
                    enemy.setTexture('willie_attack');
                    if (!enemy.roared) {
                        enemy.roared = true;
                        this.floatLabel(enemy.x, enemy.y - 34, '🚜 ¡FUERA!', '#FF7043');
                    }
                    return;
                } else {
                    enemy.roared = false;
                }
            }

            // ---- WORLD 6 (10 DIFFERENT POKEMON WITH 10 DIFFERENT ATTACKS!) ----
            else if (type === 'bulbasaur' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && dist < 440) {
                    enemy.attackTimer = Phaser.Math.Between(2300, 3400);
                    this.floatLabel(enemy.x, enemy.y - 30, '🌿 ¡Hoja Afilada!', '#76FF03');
                    this.performTimedAttack(enemy, 'bulbasaur_attack', 240, 560, () => {
                        this.shootSimpleProj(enemy, this.enemyDirectProjectiles, 'razor_leaf', 250, 0, 12);
                    });
                    return;
                }
            } else if (type === 'squirtle' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && dist < 440) {
                    enemy.attackTimer = Phaser.Math.Between(2400, 3600);
                    this.floatLabel(enemy.x, enemy.y - 30, '💧 ¡Hidropulso!', '#4FC3F7');
                    this.performTimedAttack(enemy, 'squirtle_attack', 240, 600, () => {
                        this.spawnArcProjGroup(enemy, this.enemyArcProjectiles, 'water_pulse', 200, -240, 0, 0.75, 1);
                    });
                    return;
                }
            } else if (type === 'rattata' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && distH < 240 && distV < 80) {
                    enemy.attackTimer = 2800;
                    const dir = dx < 0 ? -1 : 1;
                    enemy.isBusy = true; enemy.direction = dir; enemy.setFlipX(dir === -1);
                    enemy.setTexture('rattata_attack');
                    enemy.setVelocityX(dir * 290);
                    this.floatLabel(enemy.x, enemy.y - 26, '⚡ ¡Ataque Rápido!', '#CE93D8');
                    this.time.delayedCall(550, () => { if (enemy && enemy.active) { enemy.isBusy = false; enemy.setVelocityX(enemy.direction * enemy.baseSpeed); } });
                    return;
                }
            } else if (type === 'koffing' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && dist < 420) {
                    enemy.attackTimer = Phaser.Math.Between(2600, 3800);
                    this.floatLabel(enemy.x, enemy.y - 30, '💨 ¡Polución!', '#BA68C8');
                    this.performTimedAttack(enemy, 'koffing_attack', 240, 560, () => {
                        const smog = this.enemyDirectProjectiles.create(enemy.x, enemy.y + 8, 'smog_cloud').setScale(2.5).setDepth(6);
                        smog.body.setAllowGravity(false);
                        smog.ignorePlatform = true;
                        smog.setVelocity((dx < 0 ? -1 : 1) * 95, 25);
                        this.tweens.add({ targets: smog, scale: 3.6, alpha: 0.3, duration: 1900, onComplete: () => { if (smog.active) smog.destroy(); } });
                    });
                    return;
                }
            } else if (type === 'geodude' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && dist < 450) {
                    enemy.attackTimer = Phaser.Math.Between(2500, 3700);
                    this.floatLabel(enemy.x, enemy.y - 30, '🪨 ¡Lanzarrocas!', '#BCAAA4');
                    this.performTimedAttack(enemy, 'geodude_attack', 260, 620, () => {
                        this.spawnArcProjGroup(enemy, this.enemyArcProjectiles, 'rock_proj', 185, -310, 14, 0, 0);
                    });
                    return;
                }
            } else if (type === 'voltorb' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && dist < 170) {
                    enemy.attackTimer = 3000;
                    enemy.isBusy = true; enemy.setVelocityX(0); enemy.setTexture('voltorb_attack');
                    this.floatLabel(enemy.x, enemy.y - 32, '⚡ ¡CHISPAZO!', '#FFEE58');
                    const ring = this.add.circle(enemy.x, enemy.y, 12, 0xFFEE58, 0).setStrokeStyle(4, 0xFFEE58, 0.95).setDepth(45);
                    this.tweens.add({ targets: ring, scale: 7, alpha: 0, duration: 480, onComplete: () => ring.destroy() });
                    this.time.delayedCall(260, () => {
                        if (enemy && enemy.active && !this.isDead && Phaser.Math.Distance.Between(enemy.x, enemy.y, this.player.x, this.player.y) < 110) {
                            this.damagePlayer();
                        }
                    });
                    this.time.delayedCall(650, () => { if (enemy && enemy.active) { enemy.isBusy = false; enemy.setVelocityX(enemy.direction * enemy.baseSpeed); } });
                    return;
                }
            } else if (type === 'gastly' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && dist < 460) {
                    enemy.attackTimer = Phaser.Math.Between(2500, 3600);
                    this.floatLabel(enemy.x, enemy.y - 30, '👻 ¡Bola Sombra!', '#CE93D8');
                    this.performTimedAttack(enemy, 'gastly_attack', 250, 580, () => {
                        this.shootAimedProj(enemy, this.enemyDirectProjectiles, 'shadow_ball', 235, false);
                    });
                    return;
                }
            } else if (type === 'machop' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && dist < 430) {
                    enemy.attackTimer = Phaser.Math.Between(2400, 3600);
                    this.floatLabel(enemy.x, enemy.y - 32, '🥋 ¡Golpe Karate!', '#FFB74D');
                    this.performTimedAttack(enemy, 'machop_attack', 250, 580, () => {
                        this.shootSimpleProj(enemy, this.enemyDirectProjectiles, 'karate_wave', 275, 0, 0);
                    });
                    return;
                }
            } else if (type === 'magmar' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && dist < 460) {
                    enemy.attackTimer = Phaser.Math.Between(2600, 3900);
                    this.floatLabel(enemy.x, enemy.y - 32, '🔥 ¡Llamarada!', '#FF7043');
                    this.performTimedAttack(enemy, 'magmar_attack', 260, 620, () => {
                        const dir = this.player.x < enemy.x ? -1 : 1;
                        [-240, -140, -40].forEach(vy => {
                            const f = this.enemyArcProjectiles.create(enemy.x + dir * 14, enemy.y - 8, 'fire_proj').setScale(2.2).setDepth(6);
                            f.body.setAllowGravity(true);
                            f.bouncesLeft = 0;
                            f.setVelocity(dir * 200, vy);
                        });
                    });
                    return;
                }
            } else if (type === 'mewtwo' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && dist < 500) {
                    enemy.attackTimer = Phaser.Math.Between(2300, 3400);
                    this.floatLabel(enemy.x, enemy.y - 34, '🔮 ¡Psíquico!', '#E040FB');
                    this.performTimedAttack(enemy, 'mewtwo_attack', 260, 620, () => {
                        this.shootAimedProj(enemy, this.enemyDirectProjectiles, 'psychic_orb', 255, false);
                    });
                    return;
                }
            }

            // ---- WORLD 7 (5 JOJO'S BIZARRE ADVENTURE ENEMIES!) ----
            else if (type === 'dio' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && dist < 470) {
                    enemy.attackTimer = Phaser.Math.Between(2600, 3800);
                    this.floatLabel(enemy.x, enemy.y - 36, '⏱️ ¡ZA WARUDO!', '#FFEE58');
                    const ring = this.add.circle(enemy.x, enemy.y, 12, 0xFFD54F, 0).setStrokeStyle(3, 0xFFD54F, 0.9).setDepth(45);
                    this.tweens.add({ targets: ring, scale: 6, alpha: 0, duration: 450, onComplete: () => ring.destroy() });
                    this.performTimedAttack(enemy, 'dio_attack', 260, 620, () => {
                        const dir = this.player.x < enemy.x ? -1 : 1;
                        [-45, 0, 45].forEach(vy => {
                            const k = this.enemyDirectProjectiles.create(enemy.x + dir * 16, enemy.y - 8, 'dio_knife').setScale(1.0).setDepth(6).setFlipX(dir === -1);
                            k.body.setAllowGravity(false);
                            k.setVelocity(dir * 290, vy);
                        });
                    });
                    return;
                }
            } else if (type === 'jotaro' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && dist < 450) {
                    enemy.attackTimer = Phaser.Math.Between(2400, 3600);
                    this.floatLabel(enemy.x, enemy.y - 36, '👊 ¡ORA ORA!', '#EA80FC');
                    this.performTimedAttack(enemy, 'jotaro_attack', 240, 600, () => {
                        this.shootSimpleProj(enemy, this.enemyDirectProjectiles, 'ora_wave', 285, 0, 0);
                    });
                    return;
                }
            } else if (type === 'kira' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && dist < 460) {
                    enemy.attackTimer = Phaser.Math.Between(2600, 3800);
                    this.floatLabel(enemy.x, enemy.y - 34, '💥 ¡Killer Queen!', '#F48FB1');
                    this.performTimedAttack(enemy, 'kira_attack', 250, 600, () => {
                        const dir = this.player.x < enemy.x ? -1 : 1;
                        const b = this.enemyDirectProjectiles.create(enemy.x + dir * 16, enemy.y - 12, 'kira_bomb').setScale(1.0).setDepth(6);
                        b.body.setAllowGravity(false);
                        b.ignorePlatform = true;
                        b.setVelocity(dir * 165, -20);
                        this.tweens.add({ targets: b, y: b.y - 25, duration: 500, yoyo: true, repeat: 2 });
                    });
                    return;
                }
            } else if (type === 'giorno' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && dist < 460) {
                    enemy.attackTimer = Phaser.Math.Between(2500, 3700);
                    this.floatLabel(enemy.x, enemy.y - 34, '🦋 ¡Gold Experience!', '#FFEE58');
                    this.performTimedAttack(enemy, 'giorno_attack', 250, 580, () => {
                        const dir = this.player.x < enemy.x ? -1 : 1;
                        [-60, 20].forEach(vy => {
                            const bf = this.enemyDirectProjectiles.create(enemy.x + dir * 16, enemy.y - 10, 'gold_butterfly').setScale(1.0).setDepth(6);
                            bf.body.setAllowGravity(false);
                            bf.ignorePlatform = true;
                            bf.setVelocity(dir * 215, vy);
                        });
                    });
                    return;
                }
            } else if (type === 'diavolo' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && dist < 460) {
                    enemy.attackTimer = Phaser.Math.Between(2600, 3800);
                    this.floatLabel(enemy.x, enemy.y - 36, '👁️ ¡King Crimson!', '#FF1744');
                    enemy.setAlpha(0.35);
                    this.performTimedAttack(enemy, 'diavolo_attack', 280, 650, () => {
                        enemy.setAlpha(1);
                        const dir = this.player.x < enemy.x ? -1 : 1;
                        enemy.x = Phaser.Math.Clamp(enemy.x + dir * 45, enemy.patrolStart, enemy.patrolEnd);
                        this.shootSimpleProj(enemy, this.enemyDirectProjectiles, 'crimson_slash', 300, 0, 12);
                    });
                    return;
                }
            } else if (type === 'polnareff' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && dist < 460) {
                    enemy.attackTimer = Phaser.Math.Between(2100, 3100);
                    this.floatLabel(enemy.x, enemy.y - 34, '⚔️ ¡Hora hora!', '#CFD8DC');
                    this.performTimedAttack(enemy, 'polnareff_attack', 210, 520, () => {
                        [-25, 15].forEach(vy => this.shootSimpleProj(enemy, this.enemyDirectProjectiles, 'silver_rapier', 320, vy, 0));
                    });
                    return;
                }
            } else if (type === 'bucciarati' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && dist < 450) {
                    enemy.attackTimer = Phaser.Math.Between(2300, 3400);
                    this.floatLabel(enemy.x, enemy.y - 34, '🤐 ¡Ari ari ari!', '#4FC3F7');
                    this.performTimedAttack(enemy, 'bucciarati_attack', 230, 560, () => {
                        this.shootSimpleProj(enemy, this.enemyDirectProjectiles, 'zipper_punch', 270, 0, 0);
                    });
                    return;
                }
            } else if (type === 'pucci' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && dist < 490) {
                    enemy.attackTimer = Phaser.Math.Between(2000, 3000);
                    this.floatLabel(enemy.x, enemy.y - 34, '💿 ¡Made in Heaven!', '#B39DDB');
                    this.performTimedAttack(enemy, 'pucci_attack', 200, 520, () => {
                        this.shootAimedProj(enemy, this.enemyDirectProjectiles, 'stand_disc', 285, false);
                    });
                    return;
                }
            }
            // ---- WORLD 8 (15 MARIO ENEMIES!) ----
            else if (type === 'goomba' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && distH < 170) {
                    enemy.attackTimer = 2600;
                    enemy.setVelocityY(-230);
                }
            } else if (type === 'koopa' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && dist < 430) {
                    enemy.attackTimer = 2800;
                    this.performTimedAttack(enemy, 'koopa_attack', 220, 560, () => {
                        this.shootSimpleProj(enemy, this.enemyDirectProjectiles, 'koopa_shell', 260, 0, 14);
                    });
                    return;
                }
            } else if (type === 'piranha' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && dist < 440) {
                    enemy.attackTimer = 2600;
                    this.performTimedAttack(enemy, 'piranha_attack', 220, 560, () => {
                        this.spawnArcProjGroup(enemy, this.enemyArcProjectiles, 'piranha_fire', 180, -290, 10, 0.7, 1);
                    });
                    return;
                }
            } else if (type === 'shyguy' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && dist < 420) {
                    enemy.attackTimer = 2500;
                    this.performTimedAttack(enemy, 'shyguy_attack', 220, 540, () => {
                        this.shootSimpleProj(enemy, this.enemyDirectProjectiles, 'shyguy_turnip', 240, 0, 8);
                    });
                    return;
                }
            } else if (type === 'hammerbro' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && dist < 460) {
                    enemy.attackTimer = 2400;
                    enemy.setVelocityY(-220);
                    this.performTimedAttack(enemy, 'hammerbro_attack', 220, 560, () => {
                        this.spawnArcProjGroup(enemy, this.enemyArcProjectiles, 'hammer_proj', 190, -310, 18, 0, 0);
                    });
                    return;
                }
            } else if (type === 'booboss' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && dist < 480) {
                    enemy.attackTimer = 2600;
                    this.performTimedAttack(enemy, 'booboss_attack', 240, 580, () => {
                        this.shootAimedProj(enemy, this.enemyDirectProjectiles, 'boo_orb', 210, false);
                    });
                    return;
                }
            } else if (type === 'lakitu' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && dist < 440) {
                    enemy.attackTimer = 2700;
                    this.performTimedAttack(enemy, 'lakitu_attack', 220, 560, () => {
                        this.spawnArcProjGroup(enemy, this.enemyArcProjectiles, 'spiny_egg', 90, -140, 12, 0.4, 1);
                    });
                    return;
                }
            } else if (type === 'magikoopa' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && dist < 480) {
                    enemy.attackTimer = 2600;
                    this.performTimedAttack(enemy, 'magikoopa_attack', 230, 580, () => {
                        this.shootAimedProj(enemy, this.enemyDirectProjectiles, 'magic_spell', 240, false);
                    });
                    return;
                }
            } else if (type === 'bobomb' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && dist < 160) {
                    enemy.attackTimer = 3200;
                    enemy.setTexture('bobomb_attack');
                    const ring = this.add.circle(enemy.x, enemy.y, 10, 0xFF5722, 0.25).setStrokeStyle(3, 0xFFEE58, 0.9).setDepth(45);
                    this.tweens.add({ targets: ring, scale: 6, alpha: 0, duration: 420, onComplete: () => ring.destroy() });
                    this.floatLabel(enemy.x, enemy.y - 30, '💣 ¡BOOM!', '#FF7043');
                    if (dist < 105) this.damagePlayer();
                    return;
                }
            } else if (type === 'chainchomp' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && distH < 180) {
                    enemy.attackTimer = 2500;
                    const dir = dx < 0 ? -1 : 1;
                    enemy.isBusy = true; enemy.setTexture('chainchomp_attack'); enemy.setVelocityX(dir * 270);
                    this.time.delayedCall(450, () => { if (enemy && enemy.active) { enemy.isBusy = false; enemy.setVelocityX(-dir * enemy.baseSpeed); } });
                    return;
                }
            } else if (type === 'drybones' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && dist < 440) {
                    enemy.attackTimer = 2500;
                    this.performTimedAttack(enemy, 'drybones_attack', 220, 560, () => {
                        this.spawnArcProjGroup(enemy, this.enemyArcProjectiles, 'bone_proj', 195, -260, 16, 0, 0);
                    });
                    return;
                }
            } else if (type === 'spiny' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && dist < 420) {
                    enemy.attackTimer = 2700;
                    this.performTimedAttack(enemy, 'spiny_attack', 220, 540, () => {
                        this.shootSimpleProj(enemy, this.enemyDirectProjectiles, 'spike_needle', 250, 0, 0);
                    });
                    return;
                }
            } else if (type === 'bowser' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && dist < 500) {
                    enemy.attackTimer = 2300;
                    this.floatLabel(enemy.x, enemy.y - 38, '🔥 ¡ROAR!', '#FF5722');
                    this.performTimedAttack(enemy, 'bowser_attack', 240, 620, () => {
                        [-35, 0, 35].forEach(vy => this.shootSimpleProj(enemy, this.enemyDirectProjectiles, 'bowser_fire', 265, vy, 0));
                    });
                    return;
                }
            }
            // ---- WORLD 9 (15 VOXEL MINECRAFT ENEMIES!) ----
            else if (type === 'mc_zombie' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && distH < 160) {
                    enemy.attackTimer = 2400;
                    enemy.setVelocityX((dx < 0 ? -1 : 1) * 190);
                }
            } else if (type === 'mc_skeleton' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && dist < 470) {
                    enemy.attackTimer = 2400;
                    this.performTimedAttack(enemy, 'mc_skeleton_attack', 220, 560, () => {
                        this.shootSimpleProj(enemy, this.enemyDirectProjectiles, 'mc_arrow', 280, 0, 0);
                    });
                    return;
                }
            } else if (type === 'mc_creeper' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && dist < 150) {
                    enemy.attackTimer = 3100;
                    enemy.setTexture('mc_creeper_attack');
                    const ring = this.add.circle(enemy.x, enemy.y, 12, 0x76FF03, 0.25).setStrokeStyle(3, 0xFFFFFF, 0.9).setDepth(45);
                    this.tweens.add({ targets: ring, scale: 6, alpha: 0, duration: 420, onComplete: () => ring.destroy() });
                    this.floatLabel(enemy.x, enemy.y - 32, '💥 ¡TSSSS!', '#76FF03');
                    if (dist < 100) this.damagePlayer();
                    return;
                }
            } else if (type === 'mc_spider' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && distH < 210) {
                    enemy.attackTimer = 2500;
                    enemy.setVelocity((dx < 0 ? -1 : 1) * 230, -250);
                }
            } else if (type === 'mc_enderman' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && dist < 460) {
                    enemy.attackTimer = 2600;
                    this.floatLabel(enemy.x, enemy.y - 36, '🔮 ¡VWOOP!', '#E040FB');
                    this.performTimedAttack(enemy, 'mc_enderman_attack', 230, 580, () => {
                        const dir = dx < 0 ? -1 : 1;
                        enemy.x = Phaser.Math.Clamp(enemy.x + dir * 55, enemy.patrolStart, enemy.patrolEnd);
                        this.shootAimedProj(enemy, this.enemyDirectProjectiles, 'mc_pearl', 260, false);
                    });
                    return;
                }
            } else if (type === 'mc_slime' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && dist < 420) {
                    enemy.attackTimer = 2300;
                    enemy.setVelocityY(-240);
                    this.spawnArcProjGroup(enemy, this.enemyArcProjectiles, 'mc_slimeball', 180, -240, 8, 0.7, 1);
                }
            } else if (type === 'mc_ghast' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && dist < 500) {
                    enemy.attackTimer = 2500;
                    this.performTimedAttack(enemy, 'mc_ghast_attack', 240, 580, () => {
                        this.shootAimedProj(enemy, this.enemyDirectProjectiles, 'mc_fireball', 245, false);
                    });
                    return;
                }
            } else if (type === 'mc_blaze' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && dist < 470) {
                    enemy.attackTimer = 2400;
                    this.performTimedAttack(enemy, 'mc_blaze_attack', 230, 580, () => {
                        [-35, 0, 35].forEach(vy => this.shootSimpleProj(enemy, this.enemyDirectProjectiles, 'mc_blaze_rod', 270, vy, 0));
                    });
                    return;
                }
            } else if (type === 'mc_witch' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && dist < 450) {
                    enemy.attackTimer = 2600;
                    this.performTimedAttack(enemy, 'mc_witch_attack', 230, 580, () => {
                        this.spawnArcProjGroup(enemy, this.enemyArcProjectiles, 'mc_potion', 185, -280, 10, 0, 0);
                    });
                    return;
                }
            } else if (type === 'mc_pillager' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && dist < 480) {
                    enemy.attackTimer = 2200;
                    this.performTimedAttack(enemy, 'mc_pillager_attack', 210, 520, () => {
                        this.shootSimpleProj(enemy, this.enemyDirectProjectiles, 'mc_bolt', 310, 0, 0);
                    });
                    return;
                }
            } else if (type === 'mc_phantom' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && distH < 280) {
                    enemy.attackTimer = 2600;
                    enemy.y = Math.min(enemy.y + 85, 480);
                    enemy.setVelocityX((dx < 0 ? -1 : 1) * 230);
                }
            } else if (type === 'mc_magma_cube' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && dist < 430) {
                    enemy.attackTimer = 2400;
                    enemy.setVelocityY(-260);
                    this.spawnArcProjGroup(enemy, this.enemyArcProjectiles, 'mc_fireball', 175, -240, 10, 0.7, 1);
                }
            } else if (type === 'mc_guardian' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && dist < 480) {
                    enemy.attackTimer = 2400;
                    this.performTimedAttack(enemy, 'mc_guardian_attack', 230, 560, () => {
                        this.shootAimedProj(enemy, this.enemyDirectProjectiles, 'mc_laser', 320, true);
                    });
                    return;
                }
            } else if (type === 'mc_piglin' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && dist < 440) {
                    enemy.attackTimer = 2500;
                    this.performTimedAttack(enemy, 'mc_piglin_attack', 230, 560, () => {
                        this.spawnArcProjGroup(enemy, this.enemyArcProjectiles, 'mc_gold_axe', 195, -270, 16, 0, 0);
                    });
                    return;
                }
            } else if (type === 'mc_wither' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && dist < 520) {
                    enemy.attackTimer = 2200;
                    this.floatLabel(enemy.x, enemy.y - 38, '💀 ¡WITHER!', '#00E5FF');
                    this.performTimedAttack(enemy, 'mc_wither_attack', 240, 620, () => {
                        [-40, 0, 40].forEach(vy => this.shootSimpleProj(enemy, this.enemyDirectProjectiles, 'mc_wither_skull', 280, vy, 0));
                    });
                    return;
                }
            }
            // ---- WORLD 10 (10 DRAGON BALL ANIME ENEMIES!) ----
            else if (type === 'db_saibaman' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && dist < 430) {
                    enemy.attackTimer = 2600;
                    enemy.setVelocityY(-230);
                    this.performTimedAttack(enemy, 'db_saibaman_attack', 220, 540, () => {
                        this.spawnArcProjGroup(enemy, this.enemyArcProjectiles, 'db_acid', 190, -250, 8, 0, 0);
                    });
                    return;
                }
            } else if (type === 'db_raditz' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && dist < 470) {
                    enemy.attackTimer = 2500;
                    this.floatLabel(enemy.x, enemy.y - 34, '⚡ ¡Doble Sunday!', '#EA80FC');
                    this.performTimedAttack(enemy, 'db_raditz_attack', 240, 580, () => {
                        [-35, 35].forEach(vy => this.shootSimpleProj(enemy, this.enemyDirectProjectiles, 'db_ki_violet', 300, vy, 0));
                    });
                    return;
                }
            } else if (type === 'db_vegeta' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && dist < 490) {
                    enemy.attackTimer = 2500;
                    this.floatLabel(enemy.x, enemy.y - 36, '🟣 ¡GALICK GUN!', '#E040FB');
                    this.performTimedAttack(enemy, 'db_vegeta_attack', 250, 600, () => {
                        this.shootSimpleProj(enemy, this.enemyDirectProjectiles, 'db_galick', 325, 0, 0);
                    });
                    return;
                }
            } else if (type === 'db_frieza' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && dist < 520) {
                    enemy.attackTimer = 2300;
                    this.floatLabel(enemy.x, enemy.y - 36, '💜 ¡Death Beam!', '#EA80FC');
                    this.performTimedAttack(enemy, 'db_frieza_attack', 210, 540, () => {
                        this.shootAimedProj(enemy, this.enemyDirectProjectiles, 'db_death_beam', 350, true);
                    });
                    return;
                }
            } else if (type === 'db_ginyu' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && dist < 460) {
                    enemy.attackTimer = 2600;
                    this.floatLabel(enemy.x, enemy.y - 34, '🟠 ¡Fuerza Ginyu!', '#FF9800');
                    this.performTimedAttack(enemy, 'db_ginyu_attack', 240, 580, () => {
                        this.spawnArcProjGroup(enemy, this.enemyArcProjectiles, 'db_ki_orange', 200, -240, 0, 0.7, 1);
                    });
                    return;
                }
            } else if (type === 'db_android18' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && dist < 480) {
                    enemy.attackTimer = 2400;
                    this.floatLabel(enemy.x, enemy.y - 34, '💫 ¡Disco Ki!', '#FFEE58');
                    this.performTimedAttack(enemy, 'db_android18_attack', 220, 540, () => {
                        this.shootSimpleProj(enemy, this.enemyDirectProjectiles, 'db_energy_disc', 340, 0, 12);
                    });
                    return;
                }
            } else if (type === 'db_cell' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && dist < 520) {
                    enemy.attackTimer = 2400;
                    this.floatLabel(enemy.x, enemy.y - 36, '💠 ¡Kamehameha Cell!', '#00E5FF');
                    this.performTimedAttack(enemy, 'db_cell_attack', 260, 620, () => {
                        this.shootSimpleProj(enemy, this.enemyDirectProjectiles, 'db_cell_beam', 355, 0, 0);
                    });
                    return;
                }
            } else if (type === 'db_buu' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && dist < 470) {
                    enemy.attackTimer = 2500;
                    this.floatLabel(enemy.x, enemy.y - 34, '🍬 ¡Chocolate!', '#FF80AB');
                    this.performTimedAttack(enemy, 'db_buu_attack', 240, 580, () => {
                        this.shootAimedProj(enemy, this.enemyDirectProjectiles, 'db_chocolate_beam', 295, true);
                    });
                    return;
                }
            } else if (type === 'db_broly' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && dist < 500) {
                    enemy.attackTimer = 2500;
                    this.floatLabel(enemy.x, enemy.y - 38, '💚 ¡Omega Blaster!', '#76FF03');
                    this.performTimedAttack(enemy, 'db_broly_attack', 260, 620, () => {
                        this.spawnArcProjGroup(enemy, this.enemyArcProjectiles, 'db_omega_ball', 190, -250, 8, 0.85, 2);
                    });
                    return;
                }
            } else if (type === 'db_beerus' && !this.isDead) {
                enemy.attackTimer -= delta;
                if (enemy.attackTimer <= 0 && dist < 540) {
                    enemy.attackTimer = 2200;
                    this.floatLabel(enemy.x, enemy.y - 38, '🟣 ¡HAKAI!', '#D500F9');
                    this.performTimedAttack(enemy, 'db_beerus_attack', 240, 600, () => {
                        [-35, 0, 35].forEach(vy => this.shootSimpleProj(enemy, this.enemyDirectProjectiles, 'db_hakai_orb', 330, vy, 0));
                    });
                    return;
                }
            }

            // ---- STANDARD PATROL + EDGE DETECTION + WALK FRAMES ----
            if (enemy.y > 490) {
                const tileIdx = Math.floor((enemy.x + enemy.direction * 22) / 32);
                if (this.gaps.includes(tileIdx) || this.gaps.includes(tileIdx - 1)) {
                    enemy.direction *= -1;
                    enemy.setVelocityX(enemy.direction * enemy.baseSpeed);
                    enemy.setFlipX(enemy.direction === -1);
                }
            }
            if (enemy.x >= enemy.patrolEnd) {
                enemy.direction = -1; enemy.setVelocityX(-enemy.baseSpeed); enemy.setFlipX(true);
            } else if (enemy.x <= enemy.patrolStart) {
                enemy.direction = 1; enemy.setVelocityX(enemy.baseSpeed); enemy.setFlipX(false);
            }

            enemy.walkTimer += delta;
            if (enemy.walkTimer > 280) {
                enemy.walkTimer = 0; enemy.walkFrame = 1 - enemy.walkFrame;
                enemy.setTexture(enemy.walkFrame === 0 ? type : `${type}_walk`);
            }
        });
    }

    performTimedAttack(enemy, attackTex, fireDelay, recoverDelay, onFire) {
        enemy.isBusy = true;
        enemy.setVelocityX(0);
        enemy.setFlipX(this.player.x < enemy.x);
        enemy.setTexture(attackTex);
        this.time.delayedCall(fireDelay, () => {
            if (enemy && enemy.active && !this.isDead) onFire();
        });
        this.time.delayedCall(recoverDelay, () => {
            if (enemy && enemy.active) {
                enemy.isBusy = false;
                enemy.setAlpha(1);
                enemy.setVelocityX(enemy.direction * enemy.baseSpeed);
            }
        });
    }

    triggerSonicPush(enemy, attackTex, label, color, pushSpeed) {
        enemy.isBusy = true;
        enemy.setVelocityX(0);
        enemy.setFlipX(this.player.x < enemy.x);
        enemy.setTexture(attackTex);

        if (enemy.enemyType === 'bonnie') {
            const wave = this.add.image(enemy.x + (enemy.flipX ? -20 : 20), enemy.y, 'soundwave').setScale(2.5).setFlipX(enemy.flipX);
            this.tweens.add({ targets: wave, x: wave.x + (enemy.flipX ? -120 : 120), scaleX: 5, scaleY: 5, alpha: 0, duration: 450, onComplete: () => wave.destroy() });
        } else {
            const ring = this.add.circle(enemy.x, enemy.y, 12, 0xFF80AB, 0).setStrokeStyle(3, 0xFFEE58, 0.9).setDepth(45);
            this.tweens.add({ targets: ring, scale: 6, alpha: 0, duration: 400, onComplete: () => ring.destroy() });
        }
        this.floatLabel(this.player.x, this.player.y - 35, label, color);

        const pushDir = this.player.x < enemy.x ? -1 : 1;
        this.player.setVelocityX(pushDir * pushSpeed);
        this.player.setVelocityY(-210);
        this.playerStunned = true;
        this.time.delayedCall(280, () => { this.playerStunned = false; });
        this.time.delayedCall(650, () => { if (enemy && enemy.active) { enemy.isBusy = false; enemy.setVelocityX(enemy.direction * enemy.baseSpeed); } });
    }

    floatLabel(x, y, text, color) {
        const lbl = this.add.text(x, y, text, {
            fontSize: '12px', fill: color, fontFamily: 'Arial', fontStyle: 'bold', stroke: '#000', strokeThickness: 3
        }).setOrigin(0.5).setDepth(55);
        this.tweens.add({ targets: lbl, y: lbl.y - 24, alpha: 0, duration: 600, onComplete: () => lbl.destroy() });
    }

    // ==================== INTERACTIONS ====================
    collectHeart(player, heart) {
        for (let i = 0; i < 5; i++) {
            const p = this.add.image(heart.x, heart.y, 'heart').setScale(1.5);
            this.tweens.add({
                targets: p, x: heart.x + Phaser.Math.Between(-40, 40), y: heart.y + Phaser.Math.Between(-50, -20),
                alpha: 0, scale: 0.5, duration: 400, onComplete: () => p.destroy()
            });
        }
        heart.disableBody(true, true);
        this.score += 1;
        this.registry.set('score', this.score);
        this.scoreText.setText('❤️ ' + this.score);
    }

    interactCamel(player, camel) {
        if (this.ridingCamel || !camel.active) return;
        if (player.body.velocity.y >= -40 && player.y < camel.y + 12) {
            this.mountCamel(camel);
        } else if (this.camelHintCooldown <= 0) {
            this.camelHintCooldown = 1400;
            player.setVelocityY(-300);
            this.floatLabel(camel.x, camel.y - 45, '🐪 ¡Salta encima para montarlo!', '#FFE082');
        }
    }

    mountCamel(camel) {
        camel.disableBody(true, true);
        this.ridingCamel = true;
        this.player.setVelocityY(-240);
        this.camelMountSprite = this.add.sprite(this.player.x, this.player.y + 18, 'camel').setScale(2.4).setDepth(4);
        this.camelHUD.setVisible(true);
        this.floatLabel(this.player.x, this.player.y - 50, '🐪 ¡CAMELLO MONTADO!', '#FFD54F');
        if (this.petData) this.showPetEmote('🐪 ¡Arre!');
    }

    dismountCamel(voluntary) {
        if (!this.ridingCamel) return;
        this.ridingCamel = false;
        this.camelHUD.setVisible(false);
        const cx = this.player.x + (this.player.flipX ? 45 : -45);
        const cy = Math.min(this.player.y, 490);
        if (this.camelMountSprite) { this.camelMountSprite.destroy(); this.camelMountSprite = null; }
        if (voluntary) {
            const camel = this.camelsGroup.create(Phaser.Math.Clamp(cx, 50, this.physics.world.bounds.width - 50), cy, 'camel');
            camel.setScale(2.4).setBounce(0).setCollideWorldBounds(true).setDepth(4);
            camel.patrolStart = Math.max(80, camel.x - 100);
            camel.patrolEnd = camel.x + 100;
            camel.setVelocityX(55); camel.direction = 1; camel.walkTimer = 0; camel.walkFrame = 0;
            camel.body.setSize(22, 15).setOffset(2, 2);
            this.player.setVelocityY(-260);
        }
    }

    hitEnemy(player, enemy) {
        if (!enemy.active) return;
        if (enemy.enemyType === 'scorpion' && enemy.isBurrowed) {
            if (player.body.velocity.y > 0 && player.y < enemy.y) { player.setVelocityY(-320); return; }
            this.damagePlayer();
            return;
        }
        if (this.activeForm === 'mario_star') {
            this.defeatEnemy(enemy, '+15 🌟', 15, '#FFEE58');
            return;
        }
        if (enemy.freezeTimer > 0) {
            player.setVelocityY(-240);
            this.defeatEnemy(enemy, '+14 ❄️', 14, '#80DEEA');
            return;
        }
        if (this.dashTimer > 0) {
            player.setVelocityY(-220);
            const dashTag = this.standPower ? '+14 🤐' : (this.activeForm === 'mc_netherite' ? '+15 ⛏️' : '+12 ❄️');
            this.defeatEnemy(enemy, dashTag, 12, '#80DEEA');
            return;
        }
        if (this.activeForm === 'mario_mushroom' && player.body.velocity.y > 0) {
            player.setVelocityY(-340);
            this.defeatEnemy(enemy, '+12 🍄', 12, '#E53935');
            return;
        }
        if (this.activeForm === 'simpson_bart' && player.body.velocity.y > 0 && player.y < enemy.y + 4) {
            player.setVelocityY(-340);
            this.defeatEnemy(enemy, '+10 🛹', 10, '#FF7043');
            return;
        }
        if ((this.squirrelPower && !player.body.blocked.down) || (this.ridingCamel && player.body.velocity.y > -20)) {
            player.setVelocityY(-260);
            this.defeatEnemy(enemy, this.ridingCamel ? '+10 🐪' : '+10 ⚡', 10, '#FF8C00');
            return;
        }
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
            targets: enemy, alpha: 0, scaleX: 3, scaleY: 0.5, duration: 200,
            onComplete: () => enemy.disableBody(true, true)
        });
        this.score += points;
        this.registry.set('score', this.score);
        this.scoreText.setText('❤️ ' + this.score);
        this.floatLabel(enemy.x, enemy.y - 20, label, color);
    }

    damagePlayer() {
        if (this.isDead || this.invulnerableTimer > 0 || this.activeForm === 'mario_star') return;
        if (this.ridingCamel) {
            this.dismountCamel(false);
            this.invulnerableTimer = 1800;
            this.player.setVelocityY(-320);
            this.cameras.main.flash(180, 255, 180, 0, true);
            this.floatLabel(this.player.x, this.player.y - 45, '🐪 ¡El camello te protegió!', '#FFE082');
            return;
        }
        if (this.standPower) {
            this.deactivateStandPower();
            this.invulnerableTimer = 1600;
            this.player.setVelocityY(-300);
            this.cameras.main.flash(180, 180, 70, 255, true);
            this.floatLabel(this.player.x, this.player.y - 45, '⭐ ¡STAND GUARD!', '#EA80FC');
            return;
        }
        if (this.squirrelPower) {
            this.squirrelPower = false; this.flyEnergy = 0; this.flutterLeft = 0;
            this.player.clearTint(); this.player.setTexture('player');
            this.squirrelHUD.setVisible(false);
            this.invulnerableTimer = 1500;
            this.player.setVelocityY(-300);
            this.cameras.main.flash(150, 255, 100, 0, true);
            return;
        }
        if (this.activeForm) {
            this.deactivateWorldForm();
            this.invulnerableTimer = 1500;
            this.player.setVelocityY(-300);
            this.cameras.main.flash(160, 100, 220, 255, true);
            this.floatLabel(this.player.x, this.player.y - 45, '🛡️ ¡PODER PROTEGIDO!', '#80DEEA');
            return;
        }
        this.playerDie();
    }

    // ==================== PROJECTILES ====================
    isCartoonProjTex(texKey) {
        return [
            'rake_proj', 'nuclear_orb', 'krusty_pie', 'slingshot_pellet', 'alien_ray', 'siren_wave', 'frink_coil',
            'dio_knife', 'ora_wave', 'kira_bomb', 'gold_butterfly', 'crimson_slash', 'silver_rapier', 'zipper_punch', 'stand_disc',
            'db_acid', 'db_ki_violet', 'db_galick', 'db_death_beam', 'db_ki_orange', 'db_energy_disc', 'db_cell_beam', 'db_chocolate_beam', 'db_omega_ball', 'db_hakai_orb'
        ].includes(texKey);
    }

    shootSimpleProj(enemy, grp, texKey, speedX, vy, spinSpeed) {
        const dir = this.player.x < enemy.x ? -1 : 1;
        const sc = this.isCartoonProjTex(texKey) ? 1.0 : 2.3;
        const p = grp.create(enemy.x + dir * 16, enemy.y - 8, texKey).setScale(sc).setDepth(6).setFlipX(dir === -1);
        p.body.setAllowGravity(false);
        p.spinSpeed = spinSpeed || 0;
        p.setVelocity(dir * speedX, vy || 0);
    }

    shootAimedProj(enemy, grp, texKey, speed, rotateToAngle) {
        const dx = this.player.x - enemy.x;
        const dy = this.player.y - enemy.y;
        const angle = Math.atan2(dy, dx);
        const sc = this.isCartoonProjTex(texKey) ? 1.0 : 2.3;
        const p = grp.create(enemy.x + Math.cos(angle) * 18, enemy.y + Math.sin(angle) * 18, texKey).setScale(sc).setDepth(6);
        if (rotateToAngle) p.setRotation(angle);
        p.body.setAllowGravity(false);
        p.setVelocity(Math.cos(angle) * speed, Math.sin(angle) * speed);
    }

    spawnArcProj(enemy, texKey, vxMag, vy, angVel) {
        const dir = this.player.x < enemy.x ? -1 : 1;
        const p = this.cupcakesGroup.create(enemy.x, enemy.y - 15, texKey).setScale(2.5);
        p.body.setAllowGravity(true);
        p.setVelocity(dir * vxMag, vy);
        if (angVel) p.setAngularVelocity(dir * angVel);
    }

    spawnArcProjGroup(enemy, grp, texKey, vxMag, vy, spinSpeed, bounce, bouncesLeft) {
        const dir = this.player.x < enemy.x ? -1 : 1;
        const sc = this.isCartoonProjTex(texKey) ? 1.0 : 2.3;
        const p = grp.create(enemy.x + dir * 14, enemy.y - 12, texKey).setScale(sc).setDepth(6);
        p.body.setAllowGravity(true);
        p.setBounce(bounce || 0);
        p.bouncesLeft = bouncesLeft || 0;
        p.spinSpeed = spinSpeed || 0;
        p.setVelocity(dir * vxMag, vy);
    }

    hitArcProjPlatform(proj) {
        proj.bouncesLeft = (proj.bouncesLeft || 0) - 1;
        if (proj.bouncesLeft < 0) proj.destroy();
    }

    releaseBalloon(enemy) {
        const color = Phaser.Utils.Array.GetRandom(['red', 'blue', 'yellow', 'green']);
        const b = this.balloonsGroup.create(enemy.x + (enemy.flipX ? -10 : 10), enemy.y - 10, 'balloon_' + color).setScale(2.5);
        b.body.setAllowGravity(false).setSize(10, 14).setOffset(1, 1);
        b.setVelocity(enemy.flipX ? -90 : 90, -15);
        b.baseVy = -15;
        b.sineTimer = Phaser.Math.FloatBetween(0, Math.PI * 2);
    }

    throwSnowball(penguin) {
        const sb = this.snowballsGroup.create(penguin.x + (penguin.flipX ? -14 : 14), penguin.y - 12, 'snowball').setScale(2.3).setDepth(6);
        sb.body.setAllowGravity(true).setSize(6, 6).setOffset(1, 1);
        const dir = this.player.x < penguin.x ? -1 : 1;
        const distH = Phaser.Math.Clamp(Math.abs(this.player.x - penguin.x), 80, 400);
        sb.setVelocity(dir * (140 + distH * 0.35), -270);
    }

    hitSnowballPlatform(sb) {
        PetAnimator.spawnSpark(this, sb.x, sb.y, 0xFFFFFF, 0, -14, 240);
        sb.destroy();
    }

    spitVenom(snake) {
        const dir = this.player.x < snake.x ? -1 : 1;
        [1, 1.3].forEach((mult, idx) => {
            const drop = this.venomDropsGroup.create(snake.x + dir * 16, snake.y - 14, 'venom_drop').setScale(2.2).setDepth(6);
            drop.body.setAllowGravity(true).setSize(6, 6);
            drop.setVelocity(dir * 175 * mult, -230 - idx * 40);
        });
    }

    hitVenomPlatform(drop) {
        const puddle = this.venomPuddlesGroup.create(drop.x, drop.y - 2, 'venom_puddle').setScale(2.1).refreshBody().setDepth(3);
        puddle.body.setSize(30, 8);
        drop.destroy();
        this.tweens.add({ targets: puddle, alpha: 0.25, duration: 350, yoyo: true, repeat: 2, delay: 900, onComplete: () => { if (puddle && puddle.active) puddle.destroy(); } });
    }

    hitVenomPuddle() {
        if (!this.ridingCamel) this.damagePlayer();
    }

    shootStingerBolt(scorpion) {
        const dir = this.player.x < scorpion.x ? -1 : 1;
        const bolt = this.stingerBoltsGroup.create(scorpion.x + dir * 16, scorpion.y - 8, 'stinger_bolt').setScale(2.4).setDepth(6).setFlipX(dir === -1);
        bolt.body.setAllowGravity(false).setSize(8, 5);
        bolt.setVelocity(dir * 260, 0);
    }

    throwRake(bob) {
        const dir = this.player.x < bob.x ? -1 : 1;
        const rake = this.rakesGroup.create(bob.x + dir * 16, bob.y - 12, 'rake_proj').setScale(1.0).setDepth(6);
        rake.body.setAllowGravity(true).setSize(28, 14);
        rake.landed = false;
        rake.setVelocity(dir * 190, -280);
    }

    hitRakePlatform(rake) {
        if (rake.landed) return;
        rake.landed = true; rake.setVelocity(0, 0); rake.setAngle(0); rake.body.setAllowGravity(false);
        this.time.delayedCall(2200, () => { if (rake && rake.active) rake.destroy(); });
    }

    throwNuclearOrb(burns) {
        const dir = this.player.x < burns.x ? -1 : 1;
        const orb = this.nuclearOrbsGroup.create(burns.x + dir * 16, burns.y - 10, 'nuclear_orb').setScale(1.0).setDepth(6);
        orb.body.setAllowGravity(true).setSize(22, 22);
        orb.setBounce(0.85); orb.bouncesLeft = 2;
        orb.setVelocity(dir * 195, -220);
    }

    hitNuclearOrbPlatform(orb) {
        orb.bouncesLeft = (orb.bouncesLeft || 0) - 1;
        if (orb.bouncesLeft < 0) orb.destroy();
    }

    throwPie(krusty) {
        const dir = this.player.x < krusty.x ? -1 : 1;
        const pie = this.piesGroup.create(krusty.x + dir * 14, krusty.y - 12, 'krusty_pie').setScale(1.0).setDepth(6);
        pie.body.setAllowGravity(true).setSize(22, 18);
        pie.setVelocity(dir * 210, -250);
    }

    hitPiePlatform(pie) {
        PetAnimator.spawnSpark(this, pie.x, pie.y, 0xFFFFFF, 0, -14, 240);
        pie.destroy();
    }

    hitProjectile(player, proj) {
        proj.destroy();
        this.damagePlayer();
    }

    // ==================== DEATH & LEVEL WIN ====================
    playerDie() {
        if (this.isDead) return;
        this.isDead = true;
        this.lives -= 1;
        this.registry.set('lives', this.lives);

        this.physics.pause();
        this.player.setTint(0xff0000).setTexture(this.world === 9 ? 'mc_player_jump' : (this.world === 5 ? 'simpson_hero_jump' : (this.world === 7 ? 'jojo_hero_jump' : (this.world === 10 ? 'db_hero_jump' : 'player_jump')))).setDepth(100);
        if (this.camelMountSprite) this.camelMountSprite.setVisible(false);
        if (this.playerStandSprite) this.playerStandSprite.setVisible(false);

        this.cameras.main.stopFollow();
        const playerY = this.player.y;

        this.tweens.add({
            targets: this.player, y: playerY - 200, duration: 500, ease: 'Power2.easeOut',
            onUpdate: () => { this.player.angle += 15; },
            onComplete: () => {
                this.time.delayedCall(200, () => {
                    this.tweens.add({
                        targets: this.player, y: playerY + 400, duration: 800, ease: 'Power2.easeIn',
                        onUpdate: () => { this.player.angle += 20; },
                        onComplete: () => {
                            if (this.lives <= 0) this.showGameOver();
                            else this.scene.restart();
                        }
                    });
                });
            }
        });
        this.cameras.main.flash(200, 255, 0, 0, true);
    }

    showGameOver() {
        const overlay = this.add.rectangle(400, 300, 800, 600, 0x000000, 0).setScrollFactor(0).setDepth(200);
        this.tweens.add({ targets: overlay, alpha: 0.88, duration: 500 });

        this.add.text(400, 200, '💔', { fontSize: '60px' }).setOrigin(0.5).setScrollFactor(0).setDepth(201);
        this.add.text(400, 275, 'Game Over', { fontSize: '42px', fill: '#FF1744', fontFamily: 'Arial', fontStyle: 'bold' }).setOrigin(0.5).setScrollFactor(0).setDepth(201);

        if (this.isInfinite) {
            const best = this.registry.get('infiniteBest') || 0;
            this.add.text(400, 330, `♾️ Modo Infinito: Llegaste a la Fase ${this.infiniteStage} (Récord: ${best})`, {
                fontSize: '16px', fill: '#FFD700', fontFamily: 'Arial', fontStyle: 'bold'
            }).setOrigin(0.5).setScrollFactor(0).setDepth(201);
        }

        const retryBtn = this.add.text(400, 405, '🔄 Reintentar (5 vidas)', {
            fontSize: '18px', fill: '#FFFFFF', fontFamily: 'Arial', fontStyle: 'bold',
            backgroundColor: '#d90429', padding: { x: 16, y: 8 }
        }).setOrigin(0.5).setScrollFactor(0).setDepth(201).setInteractive({ useHandCursor: true });

        retryBtn.on('pointerdown', () => {
            this.registry.set('score', 0);
            this.registry.set('lives', 5);
            this.registry.set('checkpointData', null);
            if (this.isInfinite) {
                this.registry.set('infiniteStage', 1);
                this.registry.set('infiniteLevelData', null);
            } else {
                this.registry.set('currentLevel', 1);
            }
            this.scene.restart();
        });

        const menuBtn = this.add.text(400, 465, '🏠 Volver al Menú Principal', {
            fontSize: '15px', fill: '#FFFFFF', fontFamily: 'Arial', fontStyle: 'bold',
            backgroundColor: '#37474f', padding: { x: 14, y: 7 }
        }).setOrigin(0.5).setScrollFactor(0).setDepth(201).setInteractive({ useHandCursor: true });
        menuBtn.on('pointerdown', () => this.scene.start('MenuScene'));
    }

    winLevel() {
        if (this.isDead) return;
        this.isDead = true;
        this.physics.pause();
        this.registry.set('checkpointData', null);
        this.cameras.main.flash(500, 255, 215, 0);

        if (this.isInfinite) {
            if (typeof PetStorage !== 'undefined') {
                PetStorage.updateInfiniteBest(this.registry, this.infiniteStage);
            }
            const nextStage = this.infiniteStage + 1;
            // Bonus heart every 3 infinite stages!
            if (this.infiniteStage % 3 === 0 && this.lives < 5) {
                this.lives += 1;
                this.registry.set('lives', this.lives);
            }
            this.add.text(400, 250, `♾️ ¡FASE ${this.infiniteStage} COMPLETADA!`, {
                fontSize: '28px', fill: '#FFD700', fontFamily: 'Arial', fontStyle: 'bold', stroke: '#000', strokeThickness: 4
            }).setOrigin(0.5).setScrollFactor(0).setDepth(150);

            this.time.delayedCall(900, () => {
                this.registry.set('infiniteStage', nextStage);
                this.registry.set('infiniteLevelData', null);
                this.scene.restart();
            });
            return;
        }

        this.time.delayedCall(600, () => this.scene.start('CardScene'));
    }
}

// ==================== SIMPSON WORLD FULL CARTOON REDESIGN ENGINE ====================
// Draws smooth HTML5 Canvas 2D vector cartoon graphics with #111111 ink outlines & cel-shading!
const SimpsonCartoonSprites = {
    generateAll(scene) {
        this.genWorldAssets(scene);
        this.genHeroAndPowers(scene);
        this.genEnemiesAndProj(scene);
        this.genCartoonPets(scene);
    },

    makeCanvas(scene, key, w, h, drawFn) {
        if (scene.textures && scene.textures.exists && scene.textures.exists(key)) {
            scene.textures.remove(key);
        }
        const c = scene.textures.createCanvas(key, w, h);
        const ctx = c.getContext();
        drawFn(ctx, w, h);
        c.refresh();
    },

    rr(ctx, x, y, w, h, r, fill, stroke, lw) {
        r = Math.min(r, w / 2, h / 2);
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.lineTo(x + w - r, y);
        ctx.quadraticCurveTo(x + w, y, x + w, y + r);
        ctx.lineTo(x + w, y + h - r);
        ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        ctx.lineTo(x + r, y + h);
        ctx.quadraticCurveTo(x, y + h, x, y + h - r);
        ctx.lineTo(x, y + r);
        ctx.quadraticCurveTo(x, y, x + r, y);
        ctx.closePath();
        if (fill) { ctx.fillStyle = fill; ctx.fill(); }
        if (stroke !== false) { ctx.strokeStyle = stroke || '#111111'; ctx.lineWidth = lw || 2; ctx.stroke(); }
    },

    circle(ctx, x, y, rad, fill, stroke, lw) {
        ctx.beginPath();
        ctx.arc(x, y, rad, 0, Math.PI * 2);
        if (fill) { ctx.fillStyle = fill; ctx.fill(); }
        if (stroke !== false) { ctx.strokeStyle = stroke || '#111111'; ctx.lineWidth = lw || 2; ctx.stroke(); }
    },

    oval(ctx, x, y, rx, ry, fill, stroke, lw, rot) {
        ctx.beginPath();
        ctx.ellipse(x, y, rx, ry, rot || 0, 0, Math.PI * 2);
        if (fill) { ctx.fillStyle = fill; ctx.fill(); }
        if (stroke !== false) { ctx.strokeStyle = stroke || '#111111'; ctx.lineWidth = lw || 2; ctx.stroke(); }
    },

    simpsonEyes(ctx, x1, x2, y, r, lookDir) {
        const px = lookDir || 1.2;
        this.circle(ctx, x1, y, r, '#FFFFFF', '#111111', 1.8);
        this.circle(ctx, x2, y, r, '#FFFFFF', '#111111', 1.8);
        this.circle(ctx, x1 + px, y + 0.4, Math.max(1.5, r * 0.28), '#111111', false);
        this.circle(ctx, x2 + px, y + 0.4, Math.max(1.5, r * 0.28), '#111111', false);
    },

    // ==================== 1. WORLD TILES, BLOCKS, KRUSTYLAND & SPRINGFIELD PROPS ====================
    genWorldAssets(scene) {
        // Cartoon Springfield Lawn + Curb Tile (48x48)
        this.makeCanvas(scene, 'ground_simpson', 48, 48, (ctx) => {
            this.rr(ctx, 0, 0, 48, 48, 0, '#7E5745', false);
            ctx.fillStyle = '#5D4037';
            ctx.beginPath(); ctx.arc(12, 34, 5, 0, Math.PI * 2); ctx.arc(36, 40, 4, 0, Math.PI * 2); ctx.fill();
            this.rr(ctx, 0, 12, 48, 10, 0, '#CFD8DC', '#111111', 2);
            ctx.beginPath(); ctx.moveTo(24, 12); ctx.lineTo(24, 22); ctx.stroke();
            this.rr(ctx, -2, 0, 52, 13, 4, '#68B82E', '#111111', 2);
            this.rr(ctx, 0, 2, 48, 4, 2, '#99E64D', false);
        });

        // Cartoon Giant Pink Frosted Donut Platform (48x24)
        this.makeCanvas(scene, 'plat_simpson', 48, 24, (ctx) => {
            this.rr(ctx, 2, 5, 44, 17, 8, '#E09B4B', '#111111', 2);
            this.rr(ctx, 2, 2, 44, 12, 7, '#FF69B4', '#111111', 2);
            ctx.fillStyle = '#FF94CA'; ctx.fillRect(8, 4, 32, 3);
            ctx.fillStyle = '#FFFFFF'; ctx.fillRect(10, 8, 5, 2);
            ctx.fillStyle = '#FED90F'; ctx.fillRect(22, 6, 5, 2);
            ctx.fillStyle = '#4FC3F7'; ctx.fillRect(34, 8, 5, 2);
            ctx.fillStyle = '#76FF03'; ctx.fillRect(16, 11, 4, 2);
        });

        // Cartoon Yellow '?' Surprise Block (40x40)
        this.makeCanvas(scene, 'simpson_qblock', 40, 40, (ctx) => {
            this.rr(ctx, 2, 2, 36, 36, 8, '#FED90F', '#111111', 2.5);
            this.rr(ctx, 6, 6, 28, 28, 5, '#FFB300', '#111111', 1.5);
            ctx.fillStyle = '#FFFFFF';
            ctx.font = 'bold 22px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('?', 20, 28);
            ctx.strokeStyle = '#111111'; ctx.lineWidth = 1.2; ctx.strokeText('?', 20, 28);
        });
        this.makeCanvas(scene, 'simpson_qblock_hit', 40, 40, (ctx) => {
            this.rr(ctx, 2, 2, 36, 36, 8, '#90A4AE', '#111111', 2.5);
            this.rr(ctx, 7, 7, 26, 26, 4, '#607D8B', '#111111', 1.5);
        });

        // Cartoon Simpson Pink Heart / Sprinkled Heart-Donut (28x28)
        this.makeCanvas(scene, 'simpson_heart', 28, 28, (ctx) => {
            ctx.beginPath();
            ctx.moveTo(14, 24);
            ctx.bezierCurveTo(2, 16, 2, 4, 9, 4);
            ctx.bezierCurveTo(12, 4, 14, 7, 14, 8);
            ctx.bezierCurveTo(14, 7, 16, 4, 19, 4);
            ctx.bezierCurveTo(26, 4, 26, 16, 14, 24);
            ctx.closePath();
            ctx.fillStyle = '#FF4D94'; ctx.fill();
            ctx.strokeStyle = '#111111'; ctx.lineWidth = 2.2; ctx.stroke();
            this.circle(ctx, 9, 9, 2, '#FFFFFF', false);
        });

        // Cartoon Evergreen Terrace Mailbox Checkpoints (44x64)
        [0, 1].forEach(on => {
            this.makeCanvas(scene, on ? 'simpson_cp_on' : 'simpson_cp_off', 44, 64, (ctx) => {
                this.rr(ctx, 18, 28, 8, 34, 2, '#A1887F', '#111111', 2);
                this.rr(ctx, 8, 12, 28, 18, 7, on ? '#FF80AB' : '#90A4AE', '#111111', 2.2);
                if (on) {
                    this.rr(ctx, 29, 3, 5, 16, 2, '#E53935', '#111111', 1.8);
                    this.circle(ctx, 22, 6, 4, '#FED90F', '#111111', 1.5);
                } else {
                    this.rr(ctx, 14, 18, 14, 4, 2, '#546E7A', '#111111', 1.5);
                }
            });
        });

        // Cartoon Lard Lad Golden Donut Arch Goal (64x80)
        this.makeCanvas(scene, 'simpson_goal', 64, 80, (ctx) => {
            this.rr(ctx, 10, 44, 10, 34, 3, '#D7A561', '#111111', 2.2);
            this.rr(ctx, 44, 44, 10, 34, 3, '#D7A561', '#111111', 2.2);
            this.circle(ctx, 32, 28, 24, '#E09B4B', '#111111', 2.5);
            this.circle(ctx, 32, 27, 22, '#FF69B4', '#111111', 1.5);
            ctx.save(); ctx.globalCompositeOperation = 'destination-out';
            ctx.beginPath(); ctx.arc(32, 28, 8, 0, Math.PI * 2); ctx.fill(); ctx.restore();
            this.circle(ctx, 32, 28, 8, false, '#111111', 2.2);
            this.rr(ctx, 18, 16, 6, 3, 1.5, '#FED90F', false);
            this.rr(ctx, 36, 14, 6, 3, 1.5, '#FFFFFF', false);
            this.rr(ctx, 22, 42, 6, 3, 1.5, '#4FC3F7', false);
        });

        // Cartoon Springfield Props
        this.makeCanvas(scene, 'nuclear_barrel', 36, 44, (ctx) => {
            this.rr(ctx, 6, 10, 24, 32, 5, '#FED90F', '#111111', 2.2);
            this.rr(ctx, 5, 19, 26, 5, 2, '#455A64', '#111111', 1.5);
            this.oval(ctx, 18, 10, 12, 4, '#76FF03', '#111111', 2);
            ctx.fillStyle = '#76FF03';
            ctx.beginPath(); ctx.arc(14, 16, 3, 0, Math.PI * 2); ctx.fill();
            this.circle(ctx, 18, 30, 5, '#111111', false);
            this.circle(ctx, 18, 30, 2, '#FED90F', false);
        });
        this.makeCanvas(scene, 'lard_donut', 40, 40, (ctx) => {
            this.circle(ctx, 20, 20, 17, '#E09B4B', '#111111', 2.2);
            this.circle(ctx, 20, 19, 15, '#FF69B4', '#111111', 1.5);
            ctx.save(); ctx.globalCompositeOperation = 'destination-out';
            ctx.beginPath(); ctx.arc(20, 20, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.restore();
            this.circle(ctx, 20, 20, 5.5, false, '#111111', 2);
            this.rr(ctx, 11, 10, 5, 2, 1, '#FFFFFF', false);
            this.rr(ctx, 24, 11, 5, 2, 1, '#FED90F', false);
            this.rr(ctx, 10, 24, 5, 2, 1, '#4FC3F7', false);
        });
        this.makeCanvas(scene, 'lard_lad_statue', 46, 68, (ctx) => {
            this.rr(ctx, 10, 60, 26, 6, 2, '#90A4AE', '#111111', 2);
            this.rr(ctx, 14, 34, 18, 26, 5, '#1E88E5', '#111111', 2);
            this.rr(ctx, 14, 28, 18, 8, 3, '#FFFFFF', '#111111', 2);
            this.circle(ctx, 23, 21, 9, '#FFDAB9', '#111111', 2);
            this.rr(ctx, 15, 9, 16, 6, 3, '#FFFFFF', '#111111', 1.8);
            this.circle(ctx, 19, 20, 1.5, '#111111', false);
            this.circle(ctx, 27, 20, 1.5, '#111111', false);
            this.circle(ctx, 32, 10, 9, '#E09B4B', '#111111', 2);
            this.circle(ctx, 32, 10, 7, '#FF69B4', false);
            this.circle(ctx, 32, 10, 3, '#2EA6FF', '#111111', 1.5);
        });
        this.makeCanvas(scene, 'simpson_couch', 64, 38, (ctx) => {
            this.rr(ctx, 6, 4, 52, 24, 10, '#EA6F2B', '#111111', 2.2);
            this.rr(ctx, 2, 14, 12, 20, 6, '#D35400', '#111111', 2);
            this.rr(ctx, 50, 14, 12, 20, 6, '#D35400', '#111111', 2);
            this.rr(ctx, 12, 20, 20, 12, 4, '#F58231', '#111111', 2);
            this.rr(ctx, 32, 20, 20, 12, 4, '#F58231', '#111111', 2);
            this.rr(ctx, 10, 32, 5, 5, 1, '#5D4037', '#111111', 1.5);
            this.rr(ctx, 49, 32, 5, 5, 1, '#5D4037', '#111111', 1.5);
        });
        this.makeCanvas(scene, 'springfield_tire_fire', 44, 48, (ctx) => {
            ctx.fillStyle = '#FF5722';
            ctx.beginPath(); ctx.moveTo(10, 22); ctx.quadraticCurveTo(16, 2, 22, 14);
            ctx.quadraticCurveTo(28, 0, 34, 22); ctx.closePath(); ctx.fill();
            ctx.strokeStyle = '#111111'; ctx.lineWidth = 2; ctx.stroke();
            ctx.fillStyle = '#FED90F';
            ctx.beginPath(); ctx.arc(22, 16, 5, 0, Math.PI * 2); ctx.fill();
            this.rr(ctx, 6, 20, 32, 9, 4, '#263238', '#111111', 2);
            this.rr(ctx, 4, 29, 36, 9, 4, '#1C2529', '#111111', 2);
            this.rr(ctx, 5, 38, 34, 9, 4, '#263238', '#111111', 2);
        });
        this.makeCanvas(scene, 'jebediah_statue', 42, 68, (ctx) => {
            this.rr(ctx, 8, 38, 26, 28, 3, '#90A4AE', '#111111', 2);
            this.rr(ctx, 13, 18, 16, 20, 5, '#FFB300', '#111111', 2);
            this.circle(ctx, 21, 13, 7, '#FFD54F', '#111111', 2);
            this.rr(ctx, 11, 5, 20, 4, 2, '#FFA000', '#111111', 2);
            this.rr(ctx, 15, 1, 12, 5, 2, '#FFD54F', '#111111', 1.8);
        });
        this.makeCanvas(scene, 'monorail_car', 110, 42, (ctx) => {
            this.rr(ctx, 4, 8, 102, 28, 12, '#ECEFF1', '#111111', 2.4);
            this.rr(ctx, 6, 21, 98, 7, 2, '#E53935', '#111111', 1.8);
            [18, 38, 58, 78].forEach(wx => this.rr(ctx, wx, 12, 14, 10, 3, '#4FC3F7', '#111111', 1.5));
            this.rr(ctx, 94, 13, 8, 8, 3, '#FED90F', '#111111', 1.5);
        });
        // Krustyland Fair Cartoon Props!
        this.makeCanvas(scene, 'krusty_tent', 72, 68, (ctx) => {
            this.rr(ctx, 8, 34, 56, 32, 3, '#FFF8E1', '#111111', 2.2);
            for (let rx = 14; rx < 60; rx += 14) this.rr(ctx, rx, 34, 7, 32, 0, '#E53935', false);
            this.rr(ctx, 28, 44, 16, 22, 4, '#4A148C', '#111111', 2);
            ctx.beginPath(); ctx.moveTo(2, 36); ctx.lineTo(36, 8); ctx.lineTo(70, 36); ctx.closePath();
            ctx.fillStyle = '#E53935'; ctx.fill(); ctx.strokeStyle = '#111111'; ctx.lineWidth = 2.4; ctx.stroke();
            ctx.beginPath(); ctx.moveTo(22, 36); ctx.lineTo(36, 8); ctx.lineTo(50, 36); ctx.closePath();
            ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.stroke();
            this.rr(ctx, 33, 2, 10, 6, 2, '#FED90F', '#111111', 1.8);
        });
        this.makeCanvas(scene, 'krusty_sign', 56, 60, (ctx) => {
            this.rr(ctx, 24, 38, 8, 20, 2, '#607D8B', '#111111', 2);
            this.circle(ctx, 13, 18, 9, '#00ACC1', '#111111', 2);
            this.circle(ctx, 43, 18, 9, '#00ACC1', '#111111', 2);
            this.oval(ctx, 28, 24, 15, 16, '#FFFFFF', '#111111', 2.2);
            this.oval(ctx, 28, 32, 14, 9, '#D1B271', '#111111', 1.8);
            this.simpsonEyes(ctx, 23, 33, 20, 4.5, 0);
            this.circle(ctx, 28, 26, 4.5, '#E53935', '#111111', 1.8);
        });
    },

    // ==================== 2. CARTOON HERO & 4 SIMPSON POWER FORMS (48x68) ====================
    genHeroAndPowers(scene) {
        const drawCartoonBody = (ctx, pose, cfg) => {
            const stride = pose === 1 ? 6 : (pose === 2 ? 4 : 0);
            // Legs & shoes
            this.rr(ctx, 16 - stride, 46, 6, 13, 3, cfg.leg, '#111111', 2);
            this.rr(ctx, 26 + stride, 46, 6, 13, 3, cfg.leg, '#111111', 2);
            this.oval(ctx, 18 - stride, 60, 6, 4, cfg.shoe, '#111111', 2);
            this.oval(ctx, 29 + stride, 60, 6, 4, cfg.shoe, '#111111', 2);
            // Back arm
            const armY = pose === 2 ? 22 : 31;
            this.rr(ctx, 8, armY, 7, 13, 3.5, cfg.skin, '#111111', 2);
            // Torso / Outfit
            this.rr(ctx, 14, 29, 20, 20, 6, cfg.shirt, '#111111', 2.2);
            if (cfg.extraBody) cfg.extraBody(ctx);
            // Head
            this.oval(ctx, 24, 18, 12, 12, cfg.skin, '#111111', 2.2);
            if (cfg.headDecor) cfg.headDecor(ctx);
            // Big Simpson cartoon eyes
            this.simpsonEyes(ctx, 21, 29, 17, 4.2, 1.2);
            if (cfg.muzzle) {
                this.oval(ctx, 25, 24, 8, 5, cfg.muzzle, '#111111', 1.8);
                ctx.beginPath(); ctx.arc(25, 24, 4, 0.2, Math.PI - 0.2); ctx.stroke();
            } else {
                ctx.beginPath(); ctx.arc(25, 23, 4, 0.1, Math.PI - 0.1); ctx.strokeStyle = '#111111'; ctx.lineWidth = 1.8; ctx.stroke();
            }
            // Front arm
            this.rr(ctx, 32, pose === 2 ? 22 : 31, 7, 13, 3.5, cfg.skin, '#111111', 2);
        };

        // Base Cartoon Hero for World 5 (Yellow Simpson-style cartoon hero!)
        ['simpson_hero_0', 'simpson_hero_walk', 'simpson_hero_jump'].forEach((k, p) => {
            this.makeCanvas(scene, k, 48, 68, (ctx) => {
                drawCartoonBody(ctx, p, {
                    skin: '#FED90F', shirt: '#FF69B4', leg: '#FED90F', shoe: '#E91E63',
                    headDecor: (c) => {
                        this.rr(c, 10, 4, 26, 9, 5, '#5C3317', '#111111', 2);
                        this.circle(c, 12, 14, 5, '#5C3317', '#111111', 1.8);
                        this.circle(c, 13, 8, 4, '#FF1493', '#111111', 1.8);
                    },
                    extraBody: (c) => this.rr(c, 13, 39, 22, 10, 4, '#FF4D94', '#111111', 2)
                });
            });
        });

        // 1. Homer Simpson Mode
        ['player_simpson', 'player_simpson_walk', 'player_simpson_jump'].forEach((k, p) => {
            this.makeCanvas(scene, k, 48, 68, (ctx) => {
                drawCartoonBody(ctx, p, {
                    skin: '#FED90F', shirt: '#FFFFFF', leg: '#1E88E5', shoe: '#37474F', muzzle: '#D1B271',
                    headDecor: (c) => {
                        c.beginPath(); c.arc(21, 6, 4, Math.PI, 0); c.arc(26, 6, 4, Math.PI, 0);
                        c.strokeStyle = '#111111'; c.lineWidth = 1.8; c.stroke();
                    },
                    extraBody: (c) => this.rr(c, 14, 41, 20, 9, 3, '#1E88E5', '#111111', 2)
                });
            });
        });

        // 2. Bart Skate Simpson Mode
        ['player_bart', 'player_bart_walk', 'player_bart_jump'].forEach((k, p) => {
            this.makeCanvas(scene, k, 48, 68, (ctx) => {
                drawCartoonBody(ctx, p, {
                    skin: '#FED90F', shirt: '#FF5722', leg: '#1E88E5', shoe: '#1E88E5',
                    headDecor: (c) => {
                        c.fillStyle = '#FED90F'; c.strokeStyle = '#111111'; c.lineWidth = 2;
                        c.beginPath();
                        c.moveTo(12, 11);
                        for (let sx = 13; sx <= 34; sx += 4) { c.lineTo(sx, 2); c.lineTo(sx + 2, 10); }
                        c.fill(); c.stroke();
                    },
                    extraBody: (c) => this.rr(c, 6, 58, 36, 6, 3, '#76FF03', '#111111', 2)
                });
            });
        });

        // 3. Lisa Saxophone Mode
        ['player_lisa', 'player_lisa_walk', 'player_lisa_jump'].forEach((k, p) => {
            this.makeCanvas(scene, k, 48, 68, (ctx) => {
                drawCartoonBody(ctx, p, {
                    skin: '#FED90F', shirt: '#FF5722', leg: '#FED90F', shoe: '#E53935',
                    headDecor: (c) => {
                        c.fillStyle = '#FED90F'; c.strokeStyle = '#111111'; c.lineWidth = 2;
                        c.beginPath();
                        c.moveTo(10, 15); c.lineTo(14, 3); c.lineTo(20, 9); c.lineTo(24, 1);
                        c.lineTo(29, 9); c.lineTo(35, 4); c.lineTo(36, 15);
                        c.fill(); c.stroke();
                    },
                    extraBody: (c) => {
                        [18, 22, 26, 30].forEach(px => this.circle(c, px, 29, 2.5, '#FFFFFF', '#111111', 1.4));
                        this.rr(c, 34, 29, 8, 12, 3, '#FFD54F', '#111111', 1.8);
                    }
                });
            });
        });

        // 4. Radioactive Homer Mode
        ['player_radio', 'player_radio_walk', 'player_radio_jump'].forEach((k, p) => {
            this.makeCanvas(scene, k, 48, 68, (ctx) => {
                ctx.fillStyle = '#D50000'; ctx.strokeStyle = '#111111'; ctx.lineWidth = 2;
                ctx.beginPath(); ctx.moveTo(14, 30); ctx.lineTo(3, 52); ctx.lineTo(16, 48); ctx.closePath(); ctx.fill(); ctx.stroke();
                drawCartoonBody(ctx, p, {
                    skin: '#FED90F', shirt: '#E53935', leg: '#76FF03', shoe: '#FED90F', muzzle: '#D1B271',
                    extraBody: (c) => this.circle(c, 24, 38, 5, '#76FF03', '#111111', 1.8)
                });
            });
        });

        // Cartoon Player Projectiles
        this.makeCanvas(scene, 'player_donut', 26, 26, (ctx) => {
            this.circle(ctx, 13, 13, 11, '#E09B4B', '#111111', 2);
            this.circle(ctx, 13, 12, 10, '#FF69B4', '#111111', 1.2);
            ctx.save(); ctx.globalCompositeOperation = 'destination-out';
            ctx.beginPath(); ctx.arc(13, 13, 3.5, 0, Math.PI * 2); ctx.fill(); ctx.restore();
            this.circle(ctx, 13, 13, 3.5, false, '#111111', 1.8);
            ctx.fillStyle = '#FFFFFF'; ctx.fillRect(8, 7, 3, 2);
            ctx.fillStyle = '#FED90F'; ctx.fillRect(16, 8, 3, 2);
        });
        this.makeCanvas(scene, 'player_slingshot', 22, 22, (ctx) => {
            this.circle(ctx, 11, 11, 8, '#FF5722', '#111111', 2);
            this.circle(ctx, 9, 9, 3, '#FED90F', false);
        });
        this.makeCanvas(scene, 'player_sax_note', 28, 28, (ctx) => {
            this.oval(ctx, 10, 20, 6, 4.5, '#FED90F', '#111111', 2);
            this.rr(ctx, 14, 5, 4, 15, 1, '#FED90F', '#111111', 1.8);
            this.rr(ctx, 14, 5, 10, 5, 2, '#FF80AB', '#111111', 1.8);
        });
        this.makeCanvas(scene, 'player_nuke_beam', 30, 26, (ctx) => {
            this.circle(ctx, 15, 13, 11, '#76FF03', '#111111', 2.2);
            this.circle(ctx, 15, 13, 6, '#CCFF90', false);
            this.circle(ctx, 13, 10, 2.5, '#FFFFFF', false);
        });
    },

    // ==================== 3. EIGHT SIMPSON CARTOON ENEMIES & PROJECTILES ====================
    genEnemiesAndProj(scene) {
        const atkSuffixMap = { sideshowbob: '_throw', krusty: '_throw', nelson: '_shoot' };
        const makeMob = (name, drawFn) => {
            const atkKey = `${name}${atkSuffixMap[name] || '_attack'}`;
            [name, `${name}_walk`, atkKey].forEach((k, p) => {
                this.makeCanvas(scene, k, 52, 58, (ctx) => drawFn(ctx, p));
            });
        };

        // 1. Sideshow Bob
        makeMob('sideshowbob', (ctx, p) => {
            const st = p === 1 ? 5 : 0;
            this.oval(ctx, 18 - st, 53, 8, 4, '#E53935', '#111111', 2);
            this.oval(ctx, 32 + st, 53, 8, 4, '#E53935', '#111111', 2);
            this.rr(ctx, 17, 32, 18, 19, 5, '#2E7D32', '#111111', 2.2);
            // Giant red palm-tree hair spikes
            ctx.fillStyle = '#D32F2F'; ctx.strokeStyle = '#111111'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(12, 22);
            [6, 14, 24, 34, 44].forEach(hx => { ctx.lineTo(hx, 3); ctx.lineTo(hx + 3, 15); });
            ctx.lineTo(40, 24); ctx.closePath(); ctx.fill(); ctx.stroke();
            this.oval(ctx, 26, 22, 10, 10, '#FED90F', '#111111', 2.2);
            this.simpsonEyes(ctx, 23, 30, 20, 3.8, -1);
            if (p === 2) this.rr(ctx, 36, 28, 12, 4, 2, '#8D6E63', '#111111', 1.8);
        });

        // 2. Mr. Burns
        makeMob('mrburns', (ctx, p) => {
            const st = p === 1 ? 4 : 0;
            this.rr(ctx, 18 - st, 42, 6, 12, 2, '#00838F', '#111111', 2);
            this.rr(ctx, 28 + st, 42, 6, 12, 2, '#00838F', '#111111', 2);
            this.rr(ctx, 16, 24, 20, 20, 6, '#00838F', '#111111', 2.2);
            this.oval(ctx, 25, 16, 10, 10, '#FED90F', '#111111', 2.2);
            this.rr(ctx, 12, 16, 7, 4, 2, '#FED90F', '#111111', 1.6); // pointy nose
            this.simpsonEyes(ctx, 20, 27, 13, 3.6, -1);
            if (p === 2) this.circle(ctx, 10, 30, 7, '#76FF03', '#111111', 1.8);
        });

        // 3. Krusty the Clown
        makeMob('krusty', (ctx, p) => {
            const st = p === 1 ? 4 : 0;
            this.oval(ctx, 19 - st, 53, 7, 4, '#E53935', '#111111', 2);
            this.oval(ctx, 33 + st, 53, 7, 4, '#E53935', '#111111', 2);
            this.rr(ctx, 15, 29, 22, 21, 6, '#8E24AA', '#111111', 2.2);
            this.rr(ctx, 16, 27, 20, 5, 2, '#43A047', '#111111', 1.8);
            this.circle(ctx, 13, 14, 7, '#00ACC1', '#111111', 2);
            this.circle(ctx, 39, 14, 7, '#00ACC1', '#111111', 2);
            this.oval(ctx, 26, 18, 11, 11, '#FFFFFF', '#111111', 2.2);
            this.oval(ctx, 26, 24, 9, 5, '#D1B271', '#111111', 1.8);
            this.simpsonEyes(ctx, 22, 30, 16, 3.8, -1);
            this.circle(ctx, 26, 20, 4, '#E53935', '#111111', 1.8);
            if (p === 2) this.oval(ctx, 43, 30, 7, 5, '#FFFFFF', '#111111', 1.8);
        });

        // 4. Nelson Muntz
        makeMob('nelson', (ctx, p) => {
            const st = p === 1 ? 4 : 0;
            this.rr(ctx, 18 - st, 43, 6, 11, 2, '#1E88E5', '#111111', 2);
            this.rr(ctx, 28 + st, 43, 6, 11, 2, '#1E88E5', '#111111', 2);
            this.rr(ctx, 16, 26, 20, 19, 5, '#FF80AB', '#111111', 2.2);
            this.rr(ctx, 16, 26, 7, 16, 2, '#42A5F5', '#111111', 1.8);
            this.rr(ctx, 29, 26, 7, 16, 2, '#42A5F5', '#111111', 1.8);
            this.oval(ctx, 26, 16, 11, 10, '#FED90F', '#111111', 2.2);
            this.rr(ctx, 14, 5, 24, 7, 3, '#6D4C41', '#111111', 2);
            this.simpsonEyes(ctx, 22, 30, 15, 3.8, -1);
        });

        // 5. Kang Alien
        makeMob('kang', (ctx, p) => {
            this.rr(ctx, 15, 30, 22, 20, 8, '#43A047', '#111111', 2.2);
            [16, 24, 32].forEach(tx => this.oval(ctx, tx, 50 + (p === 1 ? 2 : 0), 4, 6, '#43A047', '#111111', 1.8));
            this.circle(ctx, 26, 19, 15, '#B2EBF2', '#111111', 2);
            this.circle(ctx, 26, 21, 11, '#76FF03', '#111111', 2);
            this.circle(ctx, 26, 19, 6, '#FED90F', '#111111', 1.8);
            this.circle(ctx, 25, 19, 2.5, p === 2 ? '#FF1744' : '#111111', false);
        });

        // 6. Chief Wiggum
        makeMob('wiggum', (ctx, p) => {
            const st = p === 1 ? 4 : 0;
            this.rr(ctx, 18 - st, 44, 6, 10, 2, '#0D47A1', '#111111', 2);
            this.rr(ctx, 28 + st, 44, 6, 10, 2, '#0D47A1', '#111111', 2);
            this.oval(ctx, 26, 36, 14, 12, '#42A5F5', '#111111', 2.2);
            this.oval(ctx, 26, 19, 12, 11, '#FED90F', '#111111', 2.2);
            this.rr(ctx, 14, 4, 24, 9, 4, '#0D47A1', '#111111', 2);
            this.circle(ctx, 26, 8, 3, '#FED90F', '#111111', 1.4);
            this.simpsonEyes(ctx, 22, 30, 17, 3.6, -1);
            this.oval(ctx, 25, 22, 4, 3, '#FF80AB', '#111111', 1.5);
        });

        // 7. Prof. Frink
        makeMob('frink', (ctx, p) => {
            const st = p === 1 ? 4 : 0;
            this.rr(ctx, 18 - st, 43, 6, 11, 2, '#5D4037', '#111111', 2);
            this.rr(ctx, 28 + st, 43, 6, 11, 2, '#5D4037', '#111111', 2);
            this.rr(ctx, 16, 26, 20, 19, 5, '#ECEFF1', '#111111', 2.2);
            this.oval(ctx, 26, 16, 10, 10, '#FED90F', '#111111', 2.2);
            this.circle(ctx, 21, 15, 5.5, '#81D4FA', '#111111', 2.2);
            this.circle(ctx, 30, 15, 5.5, '#81D4FA', '#111111', 2.2);
            this.circle(ctx, 21, 15, 1.8, '#111111', false);
            this.circle(ctx, 30, 15, 1.8, '#111111', false);
            if (p === 2) this.circle(ctx, 41, 29, 6, '#00E5FF', '#111111', 1.8);
        });

        // 8. Groundskeeper Willie on Red Mower
        makeMob('willie', (ctx, p) => {
            this.rr(ctx, 8, 35, 36, 14, 5, '#E53935', '#111111', 2.2);
            this.circle(ctx, 14, 50, 6, '#263238', '#111111', 2);
            this.circle(ctx, 38, 50, 6, '#263238', '#111111', 2);
            this.rr(ctx, 18, 22, 16, 15, 4, '#2E7D32', '#111111', 2);
            this.oval(ctx, 26, 14, 9, 9, '#FED90F', '#111111', 2.2);
            this.rr(ctx, 19, 17, 14, 8, 4, '#FF7043', '#111111', 1.8); // orange beard
            this.simpsonEyes(ctx, 22, 30, 12, 3.2, -1);
            if (p === 2) this.rr(ctx, 42, 36, 8, 4, 2, '#FFEE58', '#111111', 1.5);
        });

        // Cartoon Enemy Projectiles
        this.makeCanvas(scene, 'rake_proj', 32, 18, (ctx) => {
            this.rr(ctx, 2, 7, 22, 4, 2, '#8D6E63', '#111111', 1.8);
            this.rr(ctx, 22, 2, 6, 14, 2, '#78909C', '#111111', 1.8);
        });
        this.makeCanvas(scene, 'nuclear_orb', 26, 26, (ctx) => {
            this.circle(ctx, 13, 13, 10, '#76FF03', '#111111', 2);
            this.circle(ctx, 13, 13, 5, '#CCFF90', false);
        });
        this.makeCanvas(scene, 'krusty_pie', 26, 22, (ctx) => {
            this.rr(ctx, 3, 11, 20, 8, 3, '#CFD8DC', '#111111', 2);
            this.oval(ctx, 13, 10, 10, 6, '#FFFFFF', '#111111', 2);
            this.circle(ctx, 13, 5, 3, '#E53935', '#111111', 1.5);
        });
        this.makeCanvas(scene, 'slingshot_pellet', 18, 18, (ctx) => {
            this.circle(ctx, 9, 9, 6, '#90A4AE', '#111111', 2);
        });
        this.makeCanvas(scene, 'alien_ray', 30, 14, (ctx) => {
            this.rr(ctx, 2, 2, 26, 10, 5, '#76FF03', '#111111', 2);
            this.rr(ctx, 6, 5, 18, 4, 2, '#FFFFFF', false);
        });
        this.makeCanvas(scene, 'siren_wave', 26, 26, (ctx) => {
            this.circle(ctx, 13, 13, 10, '#1E88E5', '#111111', 2);
            this.circle(ctx, 13, 13, 6, '#E53935', false);
            this.circle(ctx, 13, 13, 3, '#FFFFFF', false);
        });
        this.makeCanvas(scene, 'frink_coil', 26, 26, (ctx) => {
            this.circle(ctx, 13, 13, 10, '#00E5FF', '#111111', 2);
            this.circle(ctx, 13, 13, 5, '#76FF03', false);
        });
    },

    // ==================== 4. EIGHT CARTOON SIMPSON PETS (48x48) ====================
    genCartoonPets(scene) {
        const makePet = (id, drawFn) => {
            [0, 1, 2].forEach(i => this.makeCanvas(scene, `${id}_${i}`, 48, 48, (ctx) => drawFn(ctx, i)));
        };

        makePet('santashlittlehelper', (ctx, i) => {
            const hop = i === 2 ? -4 : 0;
            this.rr(ctx, 12, 26 + hop, 22, 10, 5, '#A16E44', '#111111', 2);
            this.rr(ctx, 14, 34 + hop, 4, 9, 2, '#8D5524', '#111111', 1.8);
            this.rr(ctx, 28, 34 + hop, 4, 9, 2, '#8D5524', '#111111', 1.8);
            this.rr(ctx, 26, 12 + hop, 15, 11, 5, '#A16E44', '#111111', 2);
            this.rr(ctx, 22, 13 + hop, 5, 12, 3, '#794C27', '#111111', 1.8);
            this.simpsonEyes(ctx, 31, 37, 15 + hop, 3.2, 1);
            this.circle(ctx, 41, 17 + hop, 2.5, '#111111', false);
            this.rr(ctx, 27, 23 + hop, 7, 4, 2, '#E53935', '#111111', 1.5);
        });

        makePet('snowball2', (ctx, i) => {
            this.oval(ctx, 24, 32, 11, 9, '#263238', '#111111', 2);
            this.circle(ctx, 24, 18, 9, '#263238', '#111111', 2);
            ctx.fillStyle = '#263238'; ctx.strokeStyle = '#111111'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(15, 14); ctx.lineTo(14, 4); ctx.lineTo(22, 10); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(26, 10); ctx.lineTo(34, 4); ctx.lineTo(33, 14); ctx.closePath(); ctx.fill(); ctx.stroke();
            this.circle(ctx, 20, 17, 3.2, '#FFEE58', '#111111', 1.5);
            this.circle(ctx, 28, 17, 3.2, '#FFEE58', '#111111', 1.5);
            this.circle(ctx, 20, 17, 1.3, '#111111', false);
            this.circle(ctx, 28, 17, 1.3, '#111111', false);
            if (i === 1) this.rr(ctx, 8, 22, 6, 12, 3, '#263238', '#111111', 1.8);
        });

        makePet('spiderpig', (ctx, i) => {
            this.oval(ctx, 24, 28, 15, 11, '#FF80AB', '#111111', 2.2);
            this.circle(ctx, 32, 22, 9, '#FF80AB', '#111111', 2);
            this.oval(ctx, 39, 24, 5, 4, '#F06292', '#111111', 1.8);
            this.simpsonEyes(ctx, 28, 35, 19, 3, 1);
            this.rr(ctx, 14, 37, 5, 7, 2, '#E53935', '#111111', 1.6);
            this.rr(ctx, 29, 37, 5, 7, 2, '#E53935', '#111111', 1.6);
            if (i === 2) { ctx.strokeStyle = '#FFFFFF'; ctx.beginPath(); ctx.moveTo(24, 17); ctx.lineTo(24, 2); ctx.stroke(); }
        });

        makePet('blinky', (ctx, i) => {
            this.oval(ctx, 24, 25, 15, 11, '#FF7043', '#111111', 2.2);
            ctx.beginPath(); ctx.moveTo(10, 25); ctx.lineTo(3, 17); ctx.lineTo(3, 33); ctx.closePath();
            ctx.fillStyle = '#FF9800'; ctx.fill(); ctx.strokeStyle = '#111111'; ctx.lineWidth = 2; ctx.stroke();
            [18, 25, 32].forEach((ex, k) => {
                this.circle(ctx, ex, 19 - (k === 1 ? 5 : 0), 4, '#FFFFFF', '#111111', 1.6);
                this.circle(ctx, ex + (i === 1 ? 1 : 0), 19 - (k === 1 ? 5 : 0), 1.4, '#111111', false);
            });
        });

        makePet('homer_pet', (ctx, i) => {
            this.rr(ctx, 16, 26, 16, 15, 5, '#FFFFFF', '#111111', 2);
            this.rr(ctx, 16, 35, 16, 8, 3, '#1E88E5', '#111111', 2);
            this.oval(ctx, 24, 16, 10, 10, '#FED90F', '#111111', 2);
            this.oval(ctx, 25, 22, 7, 4.5, '#D1B271', '#111111', 1.8);
            this.simpsonEyes(ctx, 21, 28, 15, 3.6, 1);
            if (i > 0) this.circle(ctx, 38, i === 1 ? 16 : 22, 6, '#FF69B4', '#111111', 1.8);
        });

        makePet('ralph_pet', (ctx, i) => {
            this.rr(ctx, 15, 27, 18, 14, 5, '#4FC3F7', '#111111', 2);
            this.oval(ctx, 24, 17, 11, 10, '#FED90F', '#111111', 2);
            this.rr(ctx, 15, 6, 18, 5, 3, '#111111', false);
            this.simpsonEyes(ctx, 20, 28, 16, 3.8, 0.5);
            if (i > 0) this.rr(ctx, 35, 20 - i * 3, 4, 12, 1, '#E53935', '#111111', 1.5);
        });

        makePet('itchy_pet', (ctx, i) => {
            this.circle(ctx, 14, 12, 6, '#29B6F6', '#111111', 2);
            this.circle(ctx, 32, 12, 6, '#29B6F6', '#111111', 2);
            this.oval(ctx, 23, 21, 10, 9, '#29B6F6', '#111111', 2);
            this.rr(ctx, 17, 29, 12, 12, 4, '#29B6F6', '#111111', 2);
            this.simpsonEyes(ctx, 20, 27, 19, 3.5, 1);
            this.rr(ctx, 32, 18 - i * 3, 10, 8, 2, '#8D6E63', '#111111', 1.8);
        });

        makePet('bart_pet', (ctx, i) => {
            this.rr(ctx, 16, 26, 16, 13, 4, '#FF5722', '#111111', 2);
            this.rr(ctx, 16, 36, 16, 6, 2, '#1E88E5', '#111111', 2);
            this.oval(ctx, 24, 17, 9, 9, '#FED90F', '#111111', 2);
            ctx.fillStyle = '#FED90F'; ctx.strokeStyle = '#111111'; ctx.lineWidth = 1.8;
            ctx.beginPath(); ctx.moveTo(15, 11);
            for (let sx = 16; sx <= 31; sx += 3.5) { ctx.lineTo(sx, 3); ctx.lineTo(sx + 1.8, 10); }
            ctx.fill(); ctx.stroke();
            this.simpsonEyes(ctx, 21, 28, 16, 3.4, 1);
            this.rr(ctx, 8, 41 - i * 2, 32, 5, 2.5, '#76FF03', '#111111', 2);
        });
    }
};

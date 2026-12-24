// ==================== DRAGON BALL ANIME REDESIGN ENGINE (WORLD 10) ====================
// Smooth HTML5 Canvas 2D Toriyama / Toei anime vector art:
// Bold #111111 ink outlines, crisp cel-shading, spiky Saiyan hair, scouters, Dragon Balls,
// blazing Ki auras, Earth & Planet Namek bi-biome tiles/props, 5 transformations,
// 10 iconic DBZ enemies & 20 animated anime pets!
const DragonBallSprites = {
    generateAll(scene) {
        this.genWorldAssets(scene);
        this.genHeroAndPowers(scene);
        this.genEnemiesAndProj(scene);
        this.genDBPets(scene);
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
        r = Math.min(r, Math.max(0, w / 2), Math.max(0, h / 2));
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

    poly(ctx, pts, fill, stroke, lw) {
        ctx.beginPath();
        ctx.moveTo(pts[0][0], pts[0][1]);
        for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
        ctx.closePath();
        if (fill) { ctx.fillStyle = fill; ctx.fill(); }
        if (stroke !== false) { ctx.strokeStyle = stroke || '#111111'; ctx.lineWidth = lw || 2; ctx.stroke(); }
    },

    star(ctx, cx, cy, outerR, innerR, fill, stroke, lw) {
        const pts = [];
        for (let i = 0; i < 10; i++) {
            const ang = -Math.PI / 2 + i * (Math.PI / 5);
            const r = i % 2 === 0 ? outerR : innerR;
            pts.push([cx + Math.cos(ang) * r, cy + Math.sin(ang) * r]);
        }
        this.poly(ctx, pts, fill, stroke, lw === undefined ? 1 : lw);
    },

    // Iconic glowing Dragon Ball with red stars!
    dragonBall(ctx, cx, cy, rad, starCount) {
        const g = ctx.createRadialGradient(cx - rad * 0.3, cy - rad * 0.3, rad * 0.1, cx, cy, rad);
        g.addColorStop(0, '#FFF59D');
        g.addColorStop(0.55, '#FF9800');
        g.addColorStop(1, '#E65100');
        this.circle(ctx, cx, cy, rad, g, '#111111', Math.max(1.5, rad * 0.16));
        const offsets = {
            1: [[0, 0]],
            4: [[-0.3, -0.3], [0.3, -0.3], [-0.3, 0.3], [0.3, 0.3]]
        }[starCount || 4] || [[0, 0]];
        offsets.forEach(([ox, oy]) => {
            this.star(ctx, cx + ox * rad, cy + oy * rad, rad * 0.25, rad * 0.11, '#D50000', false);
        });
        this.circle(ctx, cx - rad * 0.34, cy - rad * 0.36, Math.max(1.2, rad * 0.18), 'rgba(255,255,255,0.85)', false);
    },

    // Classic Akira Toriyama anime eyes & determined brows
    dbFace(ctx, cx, cy, w, h, skin, shade, eyeCol, dir, fierce) {
        const hw = w / 2;
        const hh = h / 2;
        this.poly(ctx, [
            [cx - hw, cy - hh * 0.5],
            [cx - hw * 0.8, cy + hh * 0.45],
            [cx, cy + hh],
            [cx + hw * 0.8, cy + hh * 0.45],
            [cx + hw, cy - hh * 0.5],
            [cx + hw * 0.68, cy - hh],
            [cx - hw * 0.68, cy - hh]
        ], skin, '#111111', 2.0);
        // Cel shadow crescent
        this.poly(ctx, [
            [cx - hw * 0.9, cy - hh * 0.3],
            [cx - hw * 0.72, cy + hh * 0.42],
            [cx - 1, cy + hh * 0.92],
            [cx - 2.5, cy - hh * 0.35]
        ], shade, false);
        // Fierce Toriyama rectangular/angled eyes
        const ey = cy - hh * 0.12;
        [-hw * 0.43, hw * 0.43].forEach((ox, i) => {
            const ex = cx + ox;
            const s = i === 0 ? 1 : -1;
            ctx.fillStyle = '#FFFFFF';
            ctx.strokeStyle = '#111111';
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(ex - 3.6, ey - (fierce ? 2.4 : 2.0) + s * (fierce ? -0.6 : 0));
            ctx.lineTo(ex + 3.6, ey - (fierce ? 2.4 : 2.0) - s * (fierce ? -0.6 : 0));
            ctx.lineTo(ex + 3.0, ey + 2.2);
            ctx.lineTo(ex - 3.0, ey + 2.2);
            ctx.closePath();
            ctx.fill(); ctx.stroke();
            this.circle(ctx, ex + dir * 0.5, ey + 0.3, 1.8, eyeCol || '#111111', false);
            this.circle(ctx, ex - 0.7, ey - 0.4, 0.7, '#FFFFFF', false);
            // Bold angled eyebrows
            ctx.strokeStyle = '#111111'; ctx.lineWidth = 2.0;
            ctx.beginPath();
            ctx.moveTo(ex - 4.0, ey - 4.0 - s * (fierce ? 1.5 : 0.5));
            ctx.lineTo(ex + 4.0, ey - 4.0 + s * (fierce ? 1.5 : 0.5));
            ctx.stroke();
        });
        // Small sharp anime nose & determined mouth
        ctx.strokeStyle = '#111111'; ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.moveTo(cx, cy + hh * 0.12); ctx.lineTo(cx + dir * 1.6, cy + hh * 0.32); ctx.lineTo(cx - dir * 0.5, cy + hh * 0.34); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx - hw * 0.25, cy + hh * 0.62); ctx.lineTo(cx + hw * 0.28, cy + hh * (fierce ? 0.56 : 0.62)); ctx.stroke();
    },

    // Blazing spiky DBZ Ki aura behind character
    kiAura(ctx, cx, cy, rx, ry, outerCol, innerCol) {
        const pts = [];
        const spikes = 14;
        for (let i = 0; i < spikes * 2; i++) {
            const ang = (i / (spikes * 2)) * Math.PI * 2 - Math.PI / 2;
            const mul = i % 2 === 0 ? 1.18 : 0.82;
            pts.push([cx + Math.cos(ang) * rx * mul, cy + Math.sin(ang) * ry * mul]);
        }
        this.poly(ctx, pts, outerCol, false);
        const pts2 = pts.map(([x, y]) => [cx + (x - cx) * 0.72, cy + (y - cy) * 0.72]);
        this.poly(ctx, pts2, innerCol, false);
    },

    // Spiky DBZ Saiyan hair crown
    saiyanHair(ctx, cx, cy, col, shade) {
        this.poly(ctx, [
            [cx - 12, cy + 4], [cx - 21, cy + 1], [cx - 14, cy - 5],
            [cx - 19, cy - 12], [cx - 9, cy - 11], [cx - 11, cy - 22],
            [cx - 2, cy - 15], [cx + 4, cy - 25], [cx + 8, cy - 14],
            [cx + 18, cy - 19], [cx + 13, cy - 9], [cx + 21, cy - 6],
            [cx + 14, cy + 2], [cx + 11, cy + 4]
        ], col, '#111111', 2.0);
        if (shade) {
            this.poly(ctx, [
                [cx - 14, cy - 5], [cx - 10, cy - 18], [cx - 2, cy - 14], [cx - 6, cy + 2], [cx - 12, cy + 3]
            ], shade, false);
        }
    },

    speedLines(ctx, w, h, col, count, lw) {
        ctx.save();
        ctx.strokeStyle = col || 'rgba(255,255,255,0.8)';
        ctx.lineWidth = lw || 1.8;
        for (let i = 0; i < (count || 5); i++) {
            const y = 4 + (h - 8) * (i / Math.max(1, (count || 5) - 1));
            ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w * (0.5 + (i % 2) * 0.16), y); ctx.stroke();
        }
        ctx.restore();
    },

    // ==================== 1. EARTH & NAMEK WORLD TILES, BLOCKS, GOAL & PROPS ====================
    genWorldAssets(scene) {
        // --- BIOME 1: EARTH DBZ (Levels 87-96) ---
        this.makeCanvas(scene, 'ground_db_earth', 48, 48, (ctx) => {
            this.rr(ctx, 0, 0, 48, 48, 0, '#9E6B43', false);
            this.oval(ctx, 12, 32, 7, 5, '#7A4F2C', '#111111', 1.2);
            this.oval(ctx, 36, 40, 8, 4.5, '#7A4F2C', '#111111', 1.2);
            this.rr(ctx, 0, 12, 48, 7, 0, '#C88D55', '#111111', 1.5);
            this.rr(ctx, -2, 0, 52, 13, 4, '#43A047', '#111111', 2.0);
            this.rr(ctx, 0, 2, 48, 4, 2, '#76D275', false);
        });
        // Flying Nimbus Golden Cloud Platform (Earth!)
        this.makeCanvas(scene, 'plat_db_earth', 48, 24, (ctx) => {
            this.oval(ctx, 12, 14, 10, 7, '#FFD54F', '#111111', 2.0);
            this.oval(ctx, 36, 14, 10, 7, '#FFD54F', '#111111', 2.0);
            this.oval(ctx, 24, 11, 16, 9, '#FFEE58', '#111111', 2.0);
            this.oval(ctx, 24, 8, 10, 4, '#FFFDE7', false);
        });

        // --- BIOME 2: PLANET NAMEK (Levels 97-106) ---
        this.makeCanvas(scene, 'ground_db_namek', 48, 48, (ctx) => {
            this.rr(ctx, 0, 0, 48, 48, 0, '#376B78', false);
            this.oval(ctx, 14, 34, 8, 5, '#254C57', '#111111', 1.2);
            this.oval(ctx, 35, 38, 7, 4.5, '#254C57', '#111111', 1.2);
            this.rr(ctx, 0, 12, 48, 7, 0, '#4E8C99', '#111111', 1.5);
            this.rr(ctx, -2, 0, 52, 13, 4, '#00C896', '#111111', 2.0);
            this.rr(ctx, 0, 2, 48, 4, 2, '#64FFDA', false);
        });
        // Namek Floating Island Rock Platform
        this.makeCanvas(scene, 'plat_db_namek', 48, 24, (ctx) => {
            this.poly(ctx, [[3, 8], [45, 8], [39, 22], [9, 22]], '#376B78', '#111111', 2.0);
            this.rr(ctx, 1, 2, 46, 9, 4, '#00C896', '#111111', 2.0);
            ctx.fillStyle = '#64FFDA'; ctx.fillRect(6, 4, 36, 2.5);
        });

        // Capsule Corp '?' Surprise Block (40x40)
        this.makeCanvas(scene, 'db_qblock', 40, 40, (ctx) => {
            this.rr(ctx, 2, 2, 36, 36, 8, '#FF9800', '#111111', 2.5);
            this.rr(ctx, 6, 6, 28, 28, 5, '#FFFFFF', '#111111', 1.8);
            this.circle(ctx, 20, 20, 11, '#FF9800', '#111111', 1.5);
            ctx.fillStyle = '#FFF59D'; ctx.font = 'bold 20px Arial'; ctx.textAlign = 'center';
            ctx.strokeStyle = '#111111'; ctx.lineWidth = 3; ctx.strokeText('?', 20, 27); ctx.fillText('?', 20, 27);
        });
        this.makeCanvas(scene, 'db_qblock_hit', 40, 40, (ctx) => {
            this.rr(ctx, 2, 2, 36, 36, 8, '#607D8B', '#111111', 2.5);
            this.rr(ctx, 7, 7, 26, 26, 5, '#90A4AE', '#111111', 1.5);
        });

        // Collectible Dragon Ball 4-Star (28x28)
        this.makeCanvas(scene, 'db_heart', 28, 28, (ctx) => {
            this.circle(ctx, 14, 14, 13, 'rgba(255,193,7,0.32)', false);
            this.dragonBall(ctx, 14, 14, 10.5, 4);
        });

        // Checkpoints: Dragon Radar Post (44x64)
        [0, 1].forEach(on => {
            this.makeCanvas(scene, on ? 'db_cp_on' : 'db_cp_off', 44, 64, (ctx) => {
                if (on) this.circle(ctx, 22, 22, 20, 'rgba(255,213,79,0.35)', false);
                this.rr(ctx, 19, 34, 6, 28, 2, '#D32F2F', '#111111', 2); // Power Pole!
                this.circle(ctx, 22, 24, 13, '#ECEFF1', '#111111', 2.2);
                this.circle(ctx, 22, 24, 10, on ? '#00C853' : '#263238', '#111111', 1.5);
                if (on) {
                    this.star(ctx, 22, 24, 5.2, 2.2, '#FFEB3B', '#111111', 1);
                    this.dragonBall(ctx, 22, 7, 6.2, 4);
                }
            });
        });

        // Goal Portal: Shenlong 7-Dragon-Balls Arch (64x80)
        this.makeCanvas(scene, 'db_goal', 64, 80, (ctx) => {
            const pg = ctx.createRadialGradient(32, 44, 4, 32, 44, 32);
            pg.addColorStop(0, '#FFFDE7');
            pg.addColorStop(0.5, '#FFD54F');
            pg.addColorStop(1, '#2E7D32');
            this.circle(ctx, 32, 42, 27, pg, '#111111', 2.4);
            // Ring of 7 mini Dragon Balls!
            for (let i = 0; i < 7; i++) {
                const a = -Math.PI / 2 + (i / 7) * Math.PI * 2;
                this.dragonBall(ctx, 32 + Math.cos(a) * 24, 42 + Math.sin(a) * 24, 5.5, 1);
            }
            // Stylized Shenlong emblem silhouette in center
            this.rr(ctx, 22, 70, 20, 8, 2, '#FF9800', '#111111', 2);
            this.star(ctx, 32, 42, 12, 5.2, '#D50000', '#111111', 1.5);
        });

        // Floating Ki orb spark for sky effects
        this.makeCanvas(scene, 'db_ki_spark', 28, 28, (ctx) => {
            this.circle(ctx, 14, 14, 12, 'rgba(255,238,88,0.28)', false);
            this.circle(ctx, 14, 14, 7, '#FFEE58', '#111111', 1.6);
            this.circle(ctx, 12, 12, 2.5, '#FFFFFF', false);
        });

        // Earth Props: Kame House, DBZ Arch Rock, Dragon Ball Pedestal
        this.makeCanvas(scene, 'db_kame_house', 76, 64, (ctx) => {
            this.rr(ctx, 10, 28, 56, 34, 2, '#F48FB1', '#111111', 2.2);
            this.poly(ctx, [[4, 30], [38, 8], [72, 30]], '#D32F2F', '#111111', 2.2);
            this.rr(ctx, 30, 42, 16, 20, 2, '#1E88E5', '#111111', 1.8);
            this.rr(ctx, 16, 38, 10, 10, 1, '#81D4FA', '#111111', 1.6);
            this.rr(ctx, 50, 38, 10, 10, 1, '#81D4FA', '#111111', 1.6);
            this.rr(ctx, 14, 12, 52, 8, 2, '#FFFFFF', '#111111', 1.4);
            ctx.fillStyle = '#D32F2F'; ctx.font = 'bold 7px Arial'; ctx.textAlign = 'center'; ctx.fillText('KAME', 40, 18.5);
        });
        this.makeCanvas(scene, 'db_mountain', 68, 66, (ctx) => {
            this.poly(ctx, [[4, 64], [18, 18], [34, 8], [52, 20], [64, 64]], '#A1887F', '#111111', 2.2);
            this.poly(ctx, [[34, 8], [52, 20], [64, 64], [38, 64]], '#795548', false);
            this.oval(ctx, 34, 10, 14, 6, '#43A047', '#111111', 1.8);
        });
        this.makeCanvas(scene, 'db_capsule_prop', 46, 46, (ctx) => {
            this.rr(ctx, 6, 18, 34, 24, 10, '#FFFFFF', '#111111', 2.2);
            this.rr(ctx, 6, 18, 18, 24, 10, '#1E88E5', '#111111', 2.0);
            this.circle(ctx, 23, 30, 5, '#FF9800', '#111111', 1.5);
        });
        this.makeCanvas(scene, 'db_ball_pedestal', 44, 56, (ctx) => {
            this.rr(ctx, 8, 44, 28, 10, 2, '#FF9800', '#111111', 2);
            this.rr(ctx, 13, 28, 18, 18, 2, '#CFD8DC', '#111111', 2);
            this.dragonBall(ctx, 22, 16, 12, 4);
        });

        // Namek Props: Ajissa Tree, Namek Dome House, Saiyan Space Pod
        this.makeCanvas(scene, 'db_namek_tree', 60, 78, (ctx) => {
            this.rr(ctx, 26, 26, 8, 50, 3, '#CFD8DC', '#111111', 2.0);
            this.circle(ctx, 30, 20, 19, '#00BFA5', '#111111', 2.2);
            this.circle(ctx, 24, 15, 11, '#64FFDA', false);
            this.circle(ctx, 35, 25, 4, '#00695C', false);
        });
        this.makeCanvas(scene, 'db_namek_house', 72, 60, (ctx) => {
            this.oval(ctx, 36, 46, 30, 24, '#FFFFFF', '#111111', 2.2);
            this.poly(ctx, [[12, 34], [36, 8], [60, 34]], '#00E5FF', '#111111', 2.0);
            this.rr(ctx, 28, 40, 16, 18, 6, '#F48FB1', '#111111', 1.8);
            this.circle(ctx, 20, 44, 4, '#81D4FA', '#111111', 1.4);
            this.circle(ctx, 52, 44, 4, '#81D4FA', '#111111', 1.4);
        });
        this.makeCanvas(scene, 'db_saiyan_pod', 54, 54, (ctx) => {
            this.circle(ctx, 27, 29, 21, '#ECEFF1', '#111111', 2.2);
            this.circle(ctx, 27, 29, 17, '#CFD8DC', false);
            this.circle(ctx, 27, 28, 9, '#EF5350', '#111111', 2.0);
            this.circle(ctx, 24, 25, 3, '#FFCDD2', false);
        });
    },

    // ==================== 2. DBZ HERO & 5 TRANSFORMATIONS + PROJECTILES ====================
    genHeroAndPowers(scene) {
        const makeHero = (keys, cfg) => {
            keys.forEach((k, p) => {
                this.makeCanvas(scene, k, 48, 68, (ctx) => {
                    const st = p === 1 ? 6 : 0;
                    if (cfg.auraOuter) this.kiAura(ctx, 24, 34, 22, 30, cfg.auraOuter, cfg.auraInner);
                    // Boots
                    this.rr(ctx, 14 - st, 53, 9, 12, 2, cfg.boot, '#111111', 2.0);
                    this.rr(ctx, 25 + st, 53, 9, 12, 2, cfg.boot, '#111111', 2.0);
                    this.rr(ctx, 14 - st, 56, 9, 2.5, 1, cfg.belt, '#111111', 1.0);
                    this.rr(ctx, 25 + st, 56, 9, 2.5, 1, cfg.belt, '#111111', 1.0);
                    // Martial arts Gi pants + top
                    this.rr(ctx, 14, 39, 20, 17, 4, cfg.gi, '#111111', 2.0);
                    this.rr(ctx, 14, 24, 20, 17, 5, cfg.gi, '#111111', 2.2);
                    // Inner undershirt & belt sash
                    this.poly(ctx, [[19, 24], [29, 24], [26, 33], [22, 33]], cfg.belt, '#111111', 1.5);
                    this.rr(ctx, 13, 38, 22, 5, 2, cfg.belt, '#111111', 1.8);
                    // Arms / Kamehameha pose on frame 2!
                    if (p === 2) {
                        this.rr(ctx, 28, 28, 17, 8, 3, cfg.skin, '#111111', 2.0);
                        this.circle(ctx, 43, 32, 4.5, cfg.blastDot || '#4FC3F7', '#111111', 1.6);
                    } else {
                        this.rr(ctx, 8, 26, 7, 15, 3, cfg.skin, '#111111', 1.8);
                        this.rr(ctx, 33, 26, 7, 15, 3, cfg.skin, '#111111', 1.8);
                        this.rr(ctx, 8, 34, 7, 4, 1, cfg.belt, '#111111', 1.2);
                        this.rr(ctx, 33, 34, 7, 4, 1, cfg.belt, '#111111', 1.2);
                    }
                    // Hair & Face
                    this.saiyanHair(ctx, 24, 16, cfg.hair, cfg.hairShade);
                    this.dbFace(ctx, 24, 17, 15, 15, cfg.skin, cfg.skinShade, cfg.eye, 1, !!cfg.fierce);
                });
            });
        };

        // Base Hero in World 10 (pink/magenta fighter Gi + brown anime spiky hair!)
        makeHero(['db_hero_0', 'db_hero_walk', 'db_hero_jump'], {
            gi: '#EC407A', belt: '#1E88E5', boot: '#FFFFFF', skin: '#FFDAB9', skinShade: '#E0A888',
            hair: '#5D4037', hairShade: '#3E2723', eye: '#111111', fierce: false, blastDot: '#FF80AB'
        });
        // 1. Goku Kamehameha
        makeHero(['player_db_kame', 'player_db_kame_walk', 'player_db_kame_jump'], {
            gi: '#FF7043', belt: '#1565C0', boot: '#1565C0', skin: '#FFDAB9', skinShade: '#E0A888',
            hair: '#111111', hairShade: '#37474F', eye: '#111111', fierce: true, blastDot: '#00E5FF',
            auraOuter: 'rgba(79,195,247,0.3)', auraInner: 'rgba(225,245,254,0.32)'
        });
        // 2. Super Saiyajin (SSJ)
        makeHero(['player_db_ssj', 'player_db_ssj_walk', 'player_db_ssj_jump'], {
            gi: '#FF9800', belt: '#1565C0', boot: '#1565C0', skin: '#FFDAB9', skinShade: '#E0A888',
            hair: '#FFEE58', hairShade: '#FBC02D', eye: '#00BFA5', fierce: true, blastDot: '#FFD54F',
            auraOuter: 'rgba(255,213,79,0.52)', auraInner: 'rgba(255,253,231,0.55)'
        });
        // 3. Kaio-Ken x20
        makeHero(['player_db_kaio', 'player_db_kaio_walk', 'player_db_kaio_jump'], {
            gi: '#FF5722', belt: '#1565C0', boot: '#1565C0', skin: '#FFDAB9', skinShade: '#E0A888',
            hair: '#212121', hairShade: '#B71C1C', eye: '#FF1744', fierce: true, blastDot: '#FF1744',
            auraOuter: 'rgba(255,23,68,0.58)', auraInner: 'rgba(255,138,128,0.48)'
        });
        // 4. Super Saiyajin Blue (SSJB)
        makeHero(['player_db_ssjb', 'player_db_ssjb_walk', 'player_db_ssjb_jump'], {
            gi: '#FF7043', belt: '#0D47A1', boot: '#0D47A1', skin: '#FFDAB9', skinShade: '#E0A888',
            hair: '#00E5FF', hairShade: '#0288D1', eye: '#00E5FF', fierce: true, blastDot: '#00E5FF',
            auraOuter: 'rgba(0,229,255,0.5)', auraInner: 'rgba(224,247,250,0.52)'
        });
        // 5. Ultra Instinto (UI)
        makeHero(['player_db_ui', 'player_db_ui_walk', 'player_db_ui_jump'], {
            gi: '#1E88E5', belt: '#0D47A1', boot: '#0D47A1', skin: '#FFDAB9', skinShade: '#E0A888',
            hair: '#ECEFF1', hairShade: '#90A4AE', eye: '#CFD8DC', fierce: true, blastDot: '#FFFFFF',
            auraOuter: 'rgba(179,229,252,0.58)', auraInner: 'rgba(255,255,255,0.68)'
        });

        // 5 Player Dragon Ball Anime Projectiles
        this.makeCanvas(scene, 'player_kamehameha', 56, 32, (ctx) => {
            this.speedLines(ctx, 40, 32, '#00E5FF', 5, 2.5);
            this.rr(ctx, 2, 7, 46, 18, 9, '#0288D1', '#111111', 2.2);
            this.circle(ctx, 42, 16, 13, '#4FC3F7', '#111111', 2.2);
            this.rr(ctx, 4, 11, 42, 10, 5, '#E1F5FE', false);
            this.circle(ctx, 44, 16, 6, '#FFFFFF', false);
        });
        this.makeCanvas(scene, 'player_ki_gold', 42, 28, (ctx) => {
            this.speedLines(ctx, 28, 28, '#FFD54F', 4, 2.0);
            this.circle(ctx, 28, 14, 11, '#FFD54F', '#111111', 2.0);
            this.circle(ctx, 28, 14, 6, '#FFFDE7', false);
        });
        this.makeCanvas(scene, 'player_kaioken', 48, 30, (ctx) => {
            this.speedLines(ctx, 32, 30, '#FF1744', 5, 2.2);
            this.poly(ctx, [[4, 15], [32, 3], [46, 15], [32, 27]], '#FF1744', '#111111', 2.2);
            this.circle(ctx, 34, 15, 7, '#FFCDD2', false);
        });
        this.makeCanvas(scene, 'player_final_flash', 54, 32, (ctx) => {
            this.speedLines(ctx, 38, 32, '#00E5FF', 5, 2.2);
            this.rr(ctx, 2, 8, 42, 16, 8, '#00E5FF', '#111111', 2.2);
            this.star(ctx, 40, 16, 13, 6, '#FFEE58', '#111111', 1.6);
            this.circle(ctx, 40, 16, 5, '#FFFFFF', false);
        });
        this.makeCanvas(scene, 'player_ui_blast', 52, 34, (ctx) => {
            this.kiAura(ctx, 30, 17, 19, 13, 'rgba(179,229,252,0.85)', '#FFFFFF');
            this.circle(ctx, 32, 17, 10, '#E1F5FE', '#111111', 2.0);
            this.star(ctx, 32, 17, 6, 2.8, '#FFFFFF', '#0288D1', 1.0);
        });
    },

    // ==================== 3. TEN DRAGON BALL ENEMIES & ATTACK PROJECTILES ====================
    genEnemiesAndProj(scene) {
        const makeMob = (name, drawFn) => {
            [name, `${name}_walk`, `${name}_attack`].forEach((k, p) => {
                this.makeCanvas(scene, k, 52, 64, (ctx) => drawFn(ctx, p));
            });
        };

        const legs = (ctx, col, boot, p) => {
            const st = p === 1 ? 6 : 0;
            this.rr(ctx, 16 - st, 43, 8, 18, 2, col, '#111111', 2.0);
            this.rr(ctx, 28 + st, 43, 8, 18, 2, col, '#111111', 2.0);
            this.rr(ctx, 14 - st, 56, 11, 6, 2, boot, '#111111', 1.8);
            this.rr(ctx, 27 + st, 56, 11, 6, 2, boot, '#111111', 1.8);
        };

        // 1. Saibaman
        makeMob('db_saibaman', (ctx, p) => {
            legs(ctx, '#689F38', '#33691E', p);
            this.oval(ctx, 26, 36, 12, 11, '#7CB342', '#111111', 2.2);
            this.oval(ctx, 26, 19, 12, 11, '#8BC34A', '#111111', 2.2);
            this.circle(ctx, 21, 18, 4, '#FF1744', '#111111', 1.4);
            this.circle(ctx, 31, 18, 4, '#FF1744', '#111111', 1.4);
            this.rr(ctx, 21, 24, 10, 4, 1, '#FFFFFF', '#111111', 1.4);
            if (p === 2) this.circle(ctx, 43, 24, 6, '#76FF03', '#111111', 1.5);
        });
        // 2. Raditz
        makeMob('db_raditz', (ctx, p) => {
            legs(ctx, '#212121', '#FFFFFF', p);
            // Massive waist-length black spiky Saiyan hair!
            this.poly(ctx, [[12, 10], [40, 10], [46, 52], [35, 44], [26, 54], [17, 44], [6, 52]], '#111111', '#111111', 2.0);
            this.rr(ctx, 14, 24, 24, 20, 4, '#3E2723', '#111111', 2.0);
            this.rr(ctx, 14, 24, 24, 7, 2, '#FFD54F', '#111111', 1.8);
            this.dbFace(ctx, 26, 16, 15, 14, '#FFDAB9', '#E0A888', '#111111', -1, true);
            this.rr(ctx, 28, 12, 7, 5, 1, 'rgba(118,255,3,0.75)', '#111111', 1.2); // scouter!
            if (p === 2) this.circle(ctx, 43, 30, 6, '#EA80FC', '#111111', 1.5);
        });
        // 3. Vegeta
        makeMob('db_vegeta', (ctx, p) => {
            legs(ctx, '#1E88E5', '#FFFFFF', p);
            this.rr(ctx, 15, 25, 22, 19, 4, '#FFFFFF', '#111111', 2.2);
            this.rr(ctx, 15, 24, 22, 7, 2, '#FFD54F', '#111111', 1.8);
            this.poly(ctx, [[14, 16], [10, 6], [18, 8], [26, 0], [34, 8], [42, 6], [38, 16]], '#111111', '#111111', 1.8);
            this.dbFace(ctx, 26, 17, 15, 14, '#FFDAB9', '#E0A888', '#111111', -1, true);
            if (p === 2) this.circle(ctx, 43, 28, 7, '#AB47BC', '#111111', 1.6);
        });
        // 4. Frieza (Final Form)
        makeMob('db_frieza', (ctx, p) => {
            legs(ctx, '#FFFFFF', '#ECEFF1', p);
            this.rr(ctx, 16, 25, 20, 20, 6, '#FFFFFF', '#111111', 2.2);
            this.oval(ctx, 26, 30, 6, 4.5, '#AB47BC', '#111111', 1.5);
            this.poly(ctx, [[26, 46], [46, 52], [44, 58], [26, 52]], '#FFFFFF', '#111111', 1.8); // tail
            this.oval(ctx, 26, 16, 10, 10, '#FFFFFF', '#111111', 2.2);
            this.oval(ctx, 26, 10, 7, 4, '#AB47BC', '#111111', 1.5);
            this.dbFace(ctx, 26, 17, 14, 12, '#FFFFFF', '#CFD8DC', '#D50000', -1, true);
            if (p === 2) this.rr(ctx, 35, 25, 14, 4, 2, '#EA80FC', '#111111', 1.2);
        });
        // 5. Captain Ginyu
        makeMob('db_ginyu', (ctx, p) => {
            legs(ctx, '#212121', '#FFFFFF', p);
            this.rr(ctx, 14, 24, 24, 20, 4, '#FFFFFF', '#111111', 2.2);
            this.rr(ctx, 14, 24, 24, 6, 2, '#212121', '#111111', 1.6);
            this.oval(ctx, 26, 16, 10, 10, '#AB47BC', '#111111', 2.2);
            this.poly(ctx, [[17, 10], [11, 2], [20, 7]], '#111111', '#111111', 1.5);
            this.poly(ctx, [[35, 10], [41, 2], [32, 7]], '#111111', '#111111', 1.5);
            this.dbFace(ctx, 26, 16, 14, 12, '#CE93D8', '#8E24AA', '#111111', -1, true);
            this.rr(ctx, 28, 12, 7, 4.5, 1, 'rgba(118,255,3,0.75)', '#111111', 1.2);
        });
        // 6. Android 18
        makeMob('db_android18', (ctx, p) => {
            legs(ctx, '#111111', '#8D6E63', p);
            this.rr(ctx, 16, 25, 20, 20, 4, '#1E88E5', '#111111', 2.2);
            this.poly(ctx, [[15, 19], [16, 5], [36, 5], [38, 25], [33, 22], [18, 22]], '#FFEE58', '#111111', 2.0);
            this.dbFace(ctx, 26, 17, 14, 13, '#FFDAB9', '#E0A888', '#00B0FF', -1, p === 2);
            if (p === 2) this.oval(ctx, 43, 27, 8, 2.5, '#FFEE58', '#111111', 1.4);
        });
        // 7. Perfect Cell
        makeMob('db_cell', (ctx, p) => {
            // Iconic spotted wings
            this.poly(ctx, [[15, 26], [3, 18], [5, 50], [18, 42]], '#263238', '#111111', 2.0);
            this.poly(ctx, [[37, 26], [49, 18], [47, 50], [34, 42]], '#263238', '#111111', 2.0);
            legs(ctx, '#43A047', '#263238', p);
            this.rr(ctx, 15, 24, 22, 20, 5, '#43A047', '#111111', 2.2);
            this.poly(ctx, [[15, 15], [14, 2], [22, 10], [30, 10], [38, 2], [37, 15]], '#2E7D32', '#111111', 2.0);
            this.dbFace(ctx, 26, 17, 14, 13, '#ECEFF1', '#B0BEC5', '#FF1744', -1, true);
            if (p === 2) this.circle(ctx, 43, 28, 7, '#00E5FF', '#111111', 1.6);
        });
        // 8. Majin Buu (Fat Buu)
        makeMob('db_buu', (ctx, p) => {
            // Purple cape behind
            this.poly(ctx, [[12, 26], [40, 26], [45, 56], [7, 56]], '#AB47BC', '#111111', 2.0);
            legs(ctx, '#FFFFFF', '#FFD54F', p);
            this.oval(ctx, 26, 36, 14, 13, '#FF80AB', '#111111', 2.2);
            this.rr(ctx, 15, 38, 22, 5, 2, '#111111', '#FFD54F', 1.4);
            this.oval(ctx, 26, 18, 12, 10, '#FF80AB', '#111111', 2.2);
            this.poly(ctx, [[26, 8], [32, 2], [39, 9], [30, 12]], '#FF80AB', '#111111', 1.8); // antenna
            this.dbFace(ctx, 26, 19, 14, 10, '#FF80AB', '#F06292', '#111111', -1, p === 2);
            if (p === 2) this.circle(ctx, 43, 26, 6, '#FF4081', '#111111', 1.5);
        });
        // 9. Legendary Broly
        makeMob('db_broly', (ctx, p) => {
            this.kiAura(ctx, 26, 32, 24, 30, 'rgba(118,255,3,0.34)', 'rgba(204,255,144,0.3)');
            legs(ctx, '#FFFFFF', '#FFD54F', p);
            this.poly(ctx, [[8, 22], [44, 22], [36, 46], [16, 46]], '#FFDAB9', '#111111', 2.2);
            this.rr(ctx, 15, 38, 22, 7, 2, '#D50000', '#FFD54F', 1.6);
            this.saiyanHair(ctx, 26, 15, '#76FF03', '#33691E');
            this.dbFace(ctx, 26, 16, 16, 15, '#FFDAB9', '#E0A888', '#FFFFFF', -1, true);
            if (p === 2) this.circle(ctx, 43, 28, 8, '#76FF03', '#111111', 1.8);
        });
        // 10. Beerus (God of Destruction)
        makeMob('db_beerus', (ctx, p) => {
            legs(ctx, '#1E88E5', '#212121', p);
            this.rr(ctx, 16, 25, 20, 19, 5, '#AB47BC', '#111111', 2.2);
            this.rr(ctx, 15, 23, 22, 6, 2, '#00E5FF', '#FFD54F', 1.6);
            // Tall Sphynx cat ears
            this.poly(ctx, [[16, 14], [12, 0], [23, 10]], '#AB47BC', '#111111', 2.0);
            this.poly(ctx, [[36, 14], [40, 0], [29, 10]], '#AB47BC', '#111111', 2.0);
            this.dbFace(ctx, 26, 16, 14, 13, '#BA68C8', '#7B1FA2', '#FFEE58', -1, true);
            if (p === 2) this.circle(ctx, 43, 28, 8, '#D500F9', '#111111', 1.8);
        });

        // 10 Dragon Ball Enemy Projectiles (scale 1.0 in GameScene!)
        this.makeCanvas(scene, 'db_acid', 28, 28, (ctx) => {
            this.circle(ctx, 14, 14, 10, '#76FF03', '#111111', 2);
            this.circle(ctx, 11, 11, 3, '#CCFF90', false);
        });
        this.makeCanvas(scene, 'db_ki_violet', 34, 24, (ctx) => {
            this.circle(ctx, 21, 12, 9, '#EA80FC', '#111111', 2);
            this.circle(ctx, 21, 12, 4.5, '#FFFFFF', false);
        });
        this.makeCanvas(scene, 'db_galick', 44, 26, (ctx) => {
            this.speedLines(ctx, 28, 26, '#E040FB', 4, 2.0);
            this.circle(ctx, 30, 13, 10, '#AB47BC', '#111111', 2);
            this.circle(ctx, 30, 13, 5, '#F3E5F5', false);
        });
        this.makeCanvas(scene, 'db_death_beam', 48, 16, (ctx) => {
            this.rr(ctx, 2, 4, 44, 8, 4, '#EA80FC', '#111111', 1.8);
            this.rr(ctx, 4, 6, 40, 4, 2, '#FFFFFF', false);
        });
        this.makeCanvas(scene, 'db_ki_orange', 34, 24, (ctx) => {
            this.circle(ctx, 21, 12, 9, '#FF9800', '#111111', 2);
            this.circle(ctx, 21, 12, 4.5, '#FFF59D', false);
        });
        this.makeCanvas(scene, 'db_energy_disc', 44, 18, (ctx) => {
            this.oval(ctx, 22, 9, 20, 6, '#FFEE58', '#111111', 2);
            this.oval(ctx, 22, 9, 12, 3, '#FFFFFF', false);
        });
        this.makeCanvas(scene, 'db_cell_beam', 46, 26, (ctx) => {
            this.rr(ctx, 2, 6, 42, 14, 7, '#00E5FF', '#111111', 2);
            this.rr(ctx, 5, 9, 36, 8, 4, '#FFFFFF', false);
        });
        this.makeCanvas(scene, 'db_chocolate_beam', 40, 22, (ctx) => {
            this.poly(ctx, [[2, 11], [20, 3], [38, 11], [20, 19]], '#FF4081', '#111111', 2);
            this.circle(ctx, 22, 11, 4, '#FFF59D', false);
        });
        this.makeCanvas(scene, 'db_omega_ball', 36, 36, (ctx) => {
            this.kiAura(ctx, 18, 18, 16, 16, 'rgba(118,255,3,0.45)', '#76FF03');
            this.circle(ctx, 18, 18, 10, '#64DD17', '#111111', 2);
            this.circle(ctx, 15, 15, 4, '#FFFFFF', false);
        });
        this.makeCanvas(scene, 'db_hakai_orb', 36, 36, (ctx) => {
            this.kiAura(ctx, 18, 18, 16, 16, 'rgba(213,0,249,0.5)', '#9C27B0');
            this.circle(ctx, 18, 18, 10, '#7B1FA2', '#111111', 2);
            this.circle(ctx, 18, 18, 5, '#E040FB', false);
        });
    },

    // ==================== 4. TWENTY DRAGON BALL ANIME PETS (48x48, 3 frames) ====================
    genDBPets(scene) {
        const makePet = (id, fn) => {
            [0, 1, 2].forEach(p => {
                this.makeCanvas(scene, `${id}_${p}`, 48, 48, (ctx) => fn(ctx, p));
            });
        };

        const chibi = (ctx, gi, belt, hair, hairShade, skin, eye, p, opts) => {
            const bob = p === 1 ? -2.5 : (p === 2 ? -1 : 0);
            ctx.translate(0, bob);
            if (opts && opts.aura) this.kiAura(ctx, 24, 24, 18, 20, opts.aura, 'rgba(255,255,255,0.28)');
            this.rr(ctx, 16, 26, 16, 14, 4, gi, '#111111', 1.8);
            this.rr(ctx, 15, 34, 18, 4, 1, belt, '#111111', 1.4);
            if (opts && opts.spiky) this.saiyanHair(ctx, 24, 16, hair, hairShade);
            else this.circle(ctx, 24, 16, 10, hair, '#111111', 1.8);
            this.dbFace(ctx, 24, 18, 14, 12, skin, '#E0A888', eye || '#111111', 1, !!(opts && opts.fierce));
        };

        makePet('db_goku_pet', (ctx, p) => {
            ctx.save(); chibi(ctx, '#FF7043', '#1565C0', '#111111', '#37474F', '#FFDAB9', '#111111', p, { spiky: true });
            this.oval(ctx, 24, 41, 16, 5, '#FFEE58', '#111111', 1.6); ctx.restore();
        });
        makePet('db_vegeta_pet', (ctx, p) => {
            ctx.save(); chibi(ctx, '#FFFFFF', '#FFD54F', '#111111', '#263238', '#FFDAB9', '#111111', p, { spiky: true, fierce: true, aura: 'rgba(255,213,79,0.38)' }); ctx.restore();
        });
        makePet('db_gohan_pet', (ctx, p) => {
            ctx.save(); chibi(ctx, '#EC407A', '#43A047', '#D32F2F', '#B71C1C', '#FFDAB9', '#111111', p, {});
            this.dragonBall(ctx, 24, 8, 5, 4); ctx.restore();
        });
        makePet('db_piccolo_pet', (ctx, p) => {
            ctx.save();
            this.poly(ctx, [[10, 24], [38, 24], [42, 44], [6, 44]], '#FFFFFF', '#111111', 1.8);
            chibi(ctx, '#6A1B9A', '#1E88E5', '#FFFFFF', '#CFD8DC', '#7CB342', '#111111', p, { fierce: true });
            ctx.restore();
        });
        makePet('db_krillin_pet', (ctx, p) => {
            ctx.save(); chibi(ctx, '#FF7043', '#1565C0', '#FFDAB9', '#E0A888', '#FFDAB9', '#111111', p, {});
            [20, 24, 28].forEach(dx => this.circle(ctx, dx, 10, 0.9, '#111111', false));
            if (p === 2) this.oval(ctx, 37, 22, 8, 2.5, '#FFEE58', '#111111', 1.2);
            ctx.restore();
        });
        makePet('db_trunks_pet', (ctx, p) => {
            ctx.save();
            this.rr(ctx, 34, 8, 4, 26, 1, '#CFD8DC', '#111111', 1.4); // Sword
            chibi(ctx, '#1E88E5', '#212121', '#CE93D8', '#8E24AA', '#FFDAB9', '#00B0FF', p, { spiky: true });
            ctx.restore();
        });
        makePet('db_puar_pet', (ctx, p) => {
            const b = p === 1 ? -3 : 0;
            this.poly(ctx, [[14, 18 + b], [10, 6 + b], [22, 13 + b]], '#4FC3F7', '#111111', 1.8);
            this.poly(ctx, [[34, 18 + b], [38, 6 + b], [26, 13 + b]], '#4FC3F7', '#111111', 1.8);
            this.circle(ctx, 24, 24 + b, 11, '#4FC3F7', '#111111', 2.0);
            this.oval(ctx, 24, 30 + b, 6, 4, '#FFFFFF', false);
            this.circle(ctx, 20, 22 + b, 2.2, '#111111', false);
            this.circle(ctx, 28, 22 + b, 2.2, '#111111', false);
        });
        makePet('db_oolong_pet', (ctx, p) => {
            const b = p === 1 ? -3 : 0;
            this.oval(ctx, 24, 29 + b, 11, 10, '#43A047', '#111111', 2.0);
            this.circle(ctx, 24, 18 + b, 10, '#FF80AB', '#111111', 2.0);
            this.poly(ctx, [[15, 14 + b], [11, 5 + b], [21, 10 + b]], '#FF80AB', '#111111', 1.6);
            this.poly(ctx, [[33, 14 + b], [37, 5 + b], [27, 10 + b]], '#FF80AB', '#111111', 1.6);
            this.oval(ctx, 24, 21 + b, 4.5, 3, '#F06292', '#111111', 1.3);
        });
        makePet('db_korin_pet', (ctx, p) => {
            const b = p === 1 ? -2 : 0;
            this.rr(ctx, 35, 18 + b, 3, 24, 1, '#8D6E63', '#111111', 1.4);
            this.oval(ctx, 24, 28 + b, 11, 12, '#FFFFFF', '#111111', 2.0);
            this.circle(ctx, 24, 16 + b, 9, '#FFFFFF', '#111111', 2.0);
            this.poly(ctx, [[16, 12 + b], [14, 4 + b], [22, 9 + b]], '#FFFFFF', '#111111', 1.6);
            this.poly(ctx, [[32, 12 + b], [34, 4 + b], [26, 9 + b]], '#FFFFFF', '#111111', 1.6);
            if (p === 2) this.circle(ctx, 13, 24 + b, 3.5, '#76FF03', '#111111', 1.2); // senzu!
        });
        makePet('db_shenron_pet', (ctx, p) => {
            const b = p === 1 ? -2 : 0;
            this.poly(ctx, [[10, 38 + b], [24, 30 + b], [38, 36 + b], [34, 42 + b], [22, 36 + b], [10, 44 + b]], '#43A047', '#111111', 1.8);
            this.oval(ctx, 24, 21 + b, 12, 9, '#43A047', '#111111', 2.0);
            this.poly(ctx, [[16, 15 + b], [12, 4 + b], [21, 12 + b]], '#FFD54F', '#111111', 1.5);
            this.poly(ctx, [[32, 15 + b], [36, 4 + b], [27, 12 + b]], '#FFD54F', '#111111', 1.5);
            this.circle(ctx, 20, 19 + b, 2.5, '#FF1744', '#111111', 1.0);
            this.circle(ctx, 28, 19 + b, 2.5, '#FF1744', '#111111', 1.0);
        });
        makePet('db_frieza_pet', (ctx, p) => {
            ctx.save(); chibi(ctx, '#FFFFFF', '#ECEFF1', '#AB47BC', '#7B1FA2', '#FFFFFF', '#D50000', p, { fierce: true, aura: 'rgba(171,71,188,0.38)' }); ctx.restore();
        });
        makePet('db_cell_pet', (ctx, p) => {
            ctx.save();
            this.poly(ctx, [[12, 24], [3, 14], [6, 38]], '#263238', '#111111', 1.5);
            this.poly(ctx, [[36, 24], [45, 14], [42, 38]], '#263238', '#111111', 1.5);
            chibi(ctx, '#29B6F6', '#0288D1', '#0277BD', '#01579B', '#ECEFF1', '#FF1744', p, { fierce: true });
            ctx.restore();
        });
        makePet('db_buu_pet', (ctx, p) => {
            ctx.save();
            this.poly(ctx, [[10, 24], [38, 24], [42, 42], [6, 42]], '#AB47BC', '#111111', 1.8);
            this.oval(ctx, 24, 30, 11, 10, '#FF80AB', '#111111', 2.0);
            this.circle(ctx, 24, 17, 9.5, '#FF80AB', '#111111', 2.0);
            this.poly(ctx, [[24, 8], [30, 2], [35, 9]], '#FF80AB', '#111111', 1.5);
            this.circle(ctx, 20, 17, 1.5, '#111111', false); this.circle(ctx, 28, 17, 1.5, '#111111', false);
            ctx.restore();
        });
        makePet('db_dende_pet', (ctx, p) => {
            ctx.save(); chibi(ctx, '#FFFFFF', '#E53935', '#76FF03', '#558B2F', '#76FF03', '#111111', p, { aura: 'rgba(118,255,3,0.32)' }); ctx.restore();
        });
        makePet('db_nimbus_pet', (ctx, p) => {
            const b = p === 1 ? -3 : 0;
            this.oval(ctx, 15, 28 + b, 9, 7, '#FFD54F', '#111111', 2.0);
            this.oval(ctx, 33, 28 + b, 9, 7, '#FFD54F', '#111111', 2.0);
            this.oval(ctx, 24, 24 + b, 13, 9, '#FFEE58', '#111111', 2.0);
            this.circle(ctx, 20, 23 + b, 1.8, '#111111', false); this.circle(ctx, 28, 23 + b, 1.8, '#111111', false);
        });
        makePet('db_dragonball_pet', (ctx, p) => {
            const b = p === 1 ? -2.5 : 0;
            if (p === 2) this.circle(ctx, 24, 24 + b, 19, 'rgba(255,213,79,0.35)', false);
            this.dragonBall(ctx, 24, 24 + b, 13.5, 4);
        });
        makePet('db_beerus_pet', (ctx, p) => {
            ctx.save();
            this.poly(ctx, [[16, 15], [12, 2], [22, 11]], '#AB47BC', '#111111', 1.8);
            this.poly(ctx, [[32, 15], [36, 2], [26, 11]], '#AB47BC', '#111111', 1.8);
            chibi(ctx, '#1E88E5', '#00E5FF', '#AB47BC', '#7B1FA2', '#BA68C8', '#FFEE58', p, { fierce: true, aura: 'rgba(156,39,176,0.35)' });
            ctx.restore();
        });
        makePet('db_whis_pet', (ctx, p) => {
            ctx.save();
            this.oval(ctx, 24, 21, 16, 4.5, false, '#4FC3F7', 2.4); // Angel halo ring!
            chibi(ctx, '#B71C1C', '#111111', '#FFFFFF', '#CFD8DC', '#80DEEA', '#111111', p, { aura: 'rgba(128,222,234,0.32)' });
            ctx.restore();
        });
        makePet('db_gogeta_pet', (ctx, p) => {
            ctx.save();
            chibi(ctx, '#111111', '#FFD54F', '#00E5FF', '#0288D1', '#FFDAB9', '#00E5FF', p, { spiky: true, fierce: true, aura: 'rgba(0,229,255,0.48)' });
            ctx.restore();
        });
        makePet('db_zeno_pet', (ctx, p) => {
            const b = p === 1 ? -3 : 0;
            this.kiAura(ctx, 24, 24 + b, 17, 17, 'rgba(255,64,129,0.28)', 'rgba(255,238,88,0.28)');
            this.rr(ctx, 16, 26 + b, 16, 14, 4, '#FF4081', '#111111', 1.8);
            this.oval(ctx, 24, 16 + b, 12, 9.5, '#00E5FF', '#111111', 2.0);
            this.oval(ctx, 24, 16 + b, 6, 9, '#AB47BC', '#111111', 1.4);
            this.circle(ctx, 20, 16 + b, 2.2, '#111111', false); this.circle(ctx, 28, 16 + b, 2.2, '#111111', false);
        });
    },

    // ==================== 5. TWENTY UNIQUE DRAGON BALL PET ANIMATIONS ====================
    stepDragonBallBehavior(scene, sprite, pet, state, delta, anchorX, anchorY, isPreview) {
        if (!pet || pet.world !== 'Dragon Ball') return false;
        const t = state.timer * 0.001;
        const s = state.baseScale;
        const f = Math.floor(t * 5) % 3;
        const bob = Math.sin(t * 4.5) * (isPreview ? 7 : 5);
        sprite.setTexture(`${pet.id}_${f}`);
        sprite.setScale(s);
        sprite.setAngle(0);
        sprite.x = anchorX;
        sprite.y = anchorY - 12 + bob;

        if (state.particleTimer > 380) {
            state.particleTimer = 0;
            const sparkCols = {
                db_goku_nimbus: 0xFFEE58, db_ki_charge: 0xFFD54F, db_gohan_hop: 0xFF9800,
                db_piccolo_meditate: 0x76FF03, db_krillin_disc: 0xFFEE58, db_trunks_slash: 0x00E5FF,
                db_frieza_hover: 0xEA80FC, db_dende_heal: 0x76FF03, db_hakai_float: 0xD500F9,
                db_gogeta_aura: 0x00E5FF, db_zeno_sparkle: 0xFF4081
            };
            const col = sparkCols[pet.animType] || 0xFFD54F;
            PetAnimator.spawnSpark(scene, sprite.x + Math.sin(t * 3) * 10, sprite.y - 4, col, 0, -24, 340);
        }

        if (pet.animType === 'db_nimbus_zoom' || pet.animType === 'db_ball_orbit') {
            sprite.x = anchorX + Math.sin(t * 3.5) * (isPreview ? 18 : 13);
            sprite.y = anchorY - 14 + Math.cos(t * 5) * 6;
        } else if (pet.animType === 'db_shenron_coil' || pet.animType === 'db_cell_buzz') {
            sprite.x = anchorX + Math.sin(t * 5.2) * (isPreview ? 14 : 9);
            sprite.setAngle(Math.sin(t * 5.2) * 10);
        } else if (pet.animType === 'db_buu_dance' || pet.animType === 'db_happy_bounce' || pet.animType === 'db_zeno_sparkle') {
            sprite.y = anchorY - 8 - Math.abs(Math.sin(t * 6)) * (isPreview ? 14 : 10);
        }
        return true;
    }
};

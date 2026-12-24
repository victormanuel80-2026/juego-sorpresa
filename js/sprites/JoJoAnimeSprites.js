// ==================== JOJO'S BIZARRE ADVENTURE ANIME REDESIGN ENGINE ====================
// Smooth HTML5 Canvas 2D Araki / David Production anime vector style:
// Hard cel-shading, bold #111111 ink outlines, manga hatching, chiseled faces,
// Joestar stars, heart ornaments, katakana ゴ/ド auras & dynamic speed lines!
const JoJoAnimeSprites = {
    generateAll(scene) {
        this.genWorldAssets(scene);
        this.genHeroAndStands(scene);
        this.genStandProjectiles(scene);
        this.genEnemiesAndProj(scene);
        this.genAnimeStandPets(scene);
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
        this.poly(ctx, pts, fill, stroke, lw || 1.4);
    },

    heartGem(ctx, cx, cy, sz, fill, stroke, lw) {
        ctx.beginPath();
        ctx.moveTo(cx, cy + sz * 0.72);
        ctx.bezierCurveTo(cx - sz * 1.1, cy + sz * 0.05, cx - sz * 0.9, cy - sz * 0.85, cx, cy - sz * 0.25);
        ctx.bezierCurveTo(cx + sz * 0.9, cy - sz * 0.85, cx + sz * 1.1, cy + sz * 0.05, cx, cy + sz * 0.72);
        ctx.closePath();
        ctx.fillStyle = fill;
        ctx.fill();
        if (stroke !== false) { ctx.strokeStyle = stroke || '#111111'; ctx.lineWidth = lw || 1.5; ctx.stroke(); }
    },

    hatch(ctx, x, y, w, h, step, col, lw) {
        ctx.save();
        ctx.strokeStyle = col || 'rgba(17,17,17,0.55)';
        ctx.lineWidth = lw || 1;
        ctx.beginPath();
        for (let d = 0; d < w + h; d += step) {
            ctx.moveTo(x + Math.min(d, w), y + Math.max(0, d - w));
            ctx.lineTo(x + Math.max(0, d - h), y + Math.min(d, h));
        }
        ctx.stroke();
        ctx.restore();
    },

    // Authentic sharp-jawed Araki / JoJo anime face with brow shadow, cheek lines & fierce eyes!
    jojoFace(ctx, cx, cy, w, h, skin, shade, eyeCol, dir, fierce) {
        const hw = w / 2;
        const hh = h / 2;
        // Angular chiseled jawline polygon
        this.poly(ctx, [
            [cx - hw, cy - hh * 0.55],
            [cx - hw * 0.85, cy + hh * 0.35],
            [cx, cy + hh],
            [cx + hw * 0.85, cy + hh * 0.35],
            [cx + hw, cy - hh * 0.55],
            [cx + hw * 0.65, cy - hh],
            [cx - hw * 0.65, cy - hh]
        ], skin, '#111111', 2.0);
        // Hard cel-shadow on side away from light
        this.poly(ctx, [
            [cx - hw * 0.92, cy - hh * 0.35],
            [cx - hw * 0.78, cy + hh * 0.34],
            [cx - 1, cy + hh * 0.94],
            [cx - 2, cy - hh * 0.4]
        ], shade, false);
        // Nose bridge + sharp anime shadow line
        ctx.strokeStyle = '#111111';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(cx + dir * 1.5, cy - hh * 0.1);
        ctx.lineTo(cx + dir * 3, cy + hh * 0.28);
        ctx.lineTo(cx + dir * 0.2, cy + hh * 0.33);
        ctx.stroke();
        // Araki dramatic cheek/jaw ink lines
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(cx - hw * 0.52, cy + hh * 0.28); ctx.lineTo(cx - hw * 0.28, cy + hh * 0.62);
        ctx.moveTo(cx + hw * 0.52, cy + hh * 0.28); ctx.lineTo(cx + hw * 0.28, cy + hh * 0.62);
        ctx.stroke();
        // Sharp expressive anime eyes + bold angled eyebrows
        const ey = cy - hh * 0.15;
        [-hw * 0.42, hw * 0.42].forEach((ox, i) => {
            const ex = cx + ox;
            const slope = i === 0 ? (fierce ? 2.2 : 1.0) : (fierce ? -2.2 : -1.0);
            ctx.fillStyle = '#FFFFFF';
            ctx.strokeStyle = '#111111';
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            ctx.moveTo(ex - 3.6, ey - 1.2);
            ctx.lineTo(ex + 3.6, ey - 1.2);
            ctx.lineTo(ex + 2.8, ey + 2.0);
            ctx.lineTo(ex - 2.8, ey + 2.0);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            // Intense iris + glint
            this.circle(ctx, ex + dir * 0.6, ey + 0.4, 1.8, eyeCol || '#111111', false);
            this.circle(ctx, ex + dir * 0.2 - 0.5, ey - 0.2, 0.7, '#FFFFFF', false);
            // Bold angled brow
            ctx.strokeStyle = '#111111';
            ctx.lineWidth = 2.0;
            ctx.beginPath();
            ctx.moveTo(ex - 4.0, ey - 4.2 - slope * 0.45);
            ctx.lineTo(ex + 4.0, ey - 4.2 + slope * 0.45);
            ctx.stroke();
        });
        // Confident smirk / grit line
        ctx.strokeStyle = '#111111';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(cx - hw * 0.28, cy + hh * 0.56);
        ctx.lineTo(cx + hw * 0.34, cy + hh * (fierce ? 0.49 : 0.54));
        ctx.stroke();
    },

    // Authentic manga katakana ゴ ("Menacing") with bold double stroke!
    menacingG(ctx, x, y, sc, fill1, fill2) {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(sc, sc);
        ctx.rotate(-0.18);
        const grad = ctx.createLinearGradient(0, 0, 26, 30);
        grad.addColorStop(0, fill1 || '#FF4081');
        grad.addColorStop(1, fill2 || '#7B1FA2');
        const drawStroke = (offX, offY, style, lw) => {
            ctx.fillStyle = style;
            ctx.strokeStyle = '#111111';
            ctx.lineWidth = lw;
            ctx.beginPath();
            ctx.moveTo(2 + offX, 4 + offY); ctx.lineTo(24 + offX, 2 + offY); ctx.lineTo(23 + offX, 27 + offY);
            ctx.lineTo(2 + offX, 29 + offY); ctx.lineTo(3 + offX, 23 + offY); ctx.lineTo(18 + offX, 22 + offY);
            ctx.lineTo(19 + offX, 9 + offY); ctx.lineTo(3 + offX, 10 + offY); ctx.closePath();
            ctx.fill();
            if (lw > 0) ctx.stroke();
            // Dakuten ("") marks
            ctx.beginPath(); ctx.moveTo(25 + offX, 0 + offY); ctx.lineTo(29 + offX, -1 + offY); ctx.lineTo(28 + offX, 8 + offY); ctx.lineTo(24 + offX, 8 + offY); ctx.closePath(); ctx.fill();
            if (lw > 0) ctx.stroke();
            ctx.beginPath(); ctx.moveTo(30 + offX, 2 + offY); ctx.lineTo(34 + offX, 1 + offY); ctx.lineTo(33 + offX, 10 + offY); ctx.lineTo(29 + offX, 10 + offY); ctx.closePath(); ctx.fill();
            if (lw > 0) ctx.stroke();
        };
        drawStroke(2.2, 2.2, '#111111', 0);
        drawStroke(0, 0, grad, 2.2);
        ctx.restore();
    },

    // Manga katakana ド ("Dodon / Rumble")
    menacingDo(ctx, x, y, sc, fill1, fill2) {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(sc, sc);
        ctx.rotate(-0.14);
        const grad = ctx.createLinearGradient(0, 0, 24, 32);
        grad.addColorStop(0, fill1 || '#FFD54F');
        grad.addColorStop(1, fill2 || '#FF1744');
        const draw = (ox, oy, col, lw) => {
            ctx.fillStyle = col;
            ctx.strokeStyle = '#111111';
            ctx.lineWidth = lw;
            ctx.beginPath();
            ctx.moveTo(8 + ox, 2 + oy); ctx.lineTo(14 + ox, 2 + oy); ctx.lineTo(14 + ox, 13 + oy);
            ctx.lineTo(25 + ox, 17 + oy); ctx.lineTo(22 + ox, 22 + oy); ctx.lineTo(14 + ox, 18 + oy);
            ctx.lineTo(14 + ox, 31 + oy); ctx.lineTo(8 + ox, 31 + oy); ctx.closePath();
            ctx.fill(); if (lw > 0) ctx.stroke();
            ctx.beginPath(); ctx.moveTo(21 + ox, 1 + oy); ctx.lineTo(25 + ox, 0 + oy); ctx.lineTo(24 + ox, 9 + oy); ctx.lineTo(20 + ox, 9 + oy); ctx.closePath(); ctx.fill(); if (lw > 0) ctx.stroke();
            ctx.beginPath(); ctx.moveTo(26 + ox, 3 + oy); ctx.lineTo(30 + ox, 2 + oy); ctx.lineTo(29 + ox, 11 + oy); ctx.lineTo(25 + ox, 11 + oy); ctx.closePath(); ctx.fill(); if (lw > 0) ctx.stroke();
        };
        draw(2.2, 2.2, '#111111', 0);
        draw(0, 0, grad, 2.2);
        ctx.restore();
    },

    speedLines(ctx, w, h, col, count, lw) {
        ctx.save();
        ctx.strokeStyle = col || 'rgba(255,255,255,0.78)';
        ctx.lineWidth = lw || 1.6;
        for (let i = 0; i < (count || 6); i++) {
            const y = 4 + (h - 8) * (i / Math.max(1, (count || 6) - 1));
            ctx.beginPath();
            ctx.moveTo(0, y + (i % 2 ? 2 : -1));
            ctx.lineTo(w * (0.45 + (i % 3) * 0.12), y);
            ctx.stroke();
        }
        ctx.restore();
    },

    // ==================== 1. WORLD TILES, BLOCKS, GOAL & ANIME PROPS ====================
    genWorldAssets(scene) {
        // Ornate Cairo / Morioh Royal Purple & Gold Marble Ground (48x48 -> scale 0.6667 = 32x32)
        this.makeCanvas(scene, 'ground_jojo', 48, 48, (ctx) => {
            this.rr(ctx, 0, 0, 48, 48, 0, '#2A1354', false);
            // Cut marble bevel blocks
            this.rr(ctx, 0, 12, 24, 18, 0, '#4A1B82', '#111111', 1.8);
            this.rr(ctx, 24, 12, 24, 18, 0, '#3C146B', '#111111', 1.8);
            this.rr(ctx, -6, 30, 30, 18, 0, '#3C146B', '#111111', 1.8);
            this.rr(ctx, 24, 30, 30, 18, 0, '#4A1B82', '#111111', 1.8);
            // Diagonal manga shading lines on lower stone
            this.hatch(ctx, 2, 32, 44, 14, 7, 'rgba(17,17,17,0.35)', 1);
            // Marble vein highlights & gold trim inlays
            ctx.strokeStyle = '#9C6ADE'; ctx.lineWidth = 1.2;
            ctx.beginPath(); ctx.moveTo(4, 17); ctx.lineTo(14, 24); ctx.moveTo(30, 36); ctx.lineTo(42, 42); ctx.stroke();
            this.star(ctx, 12, 21, 5.2, 2.2, '#FFD54F', '#111111', 1.2);
            this.star(ctx, 36, 39, 5.2, 2.2, '#FFD54F', '#111111', 1.2);
            // Top gold & magenta cornice edge
            this.rr(ctx, 0, 7, 48, 5, 0, '#BA68C8', '#111111', 1.6);
            this.rr(ctx, 0, 0, 48, 7, 0, '#FFD54F', '#111111', 1.8);
            ctx.fillStyle = '#FFF59D'; ctx.fillRect(2, 1.5, 44, 2.2);
        });

        // Floating Golden Stand Arrow Platform (48x24 -> scale 0.6667 = 32x16)
        this.makeCanvas(scene, 'plat_jojo', 48, 24, (ctx) => {
            this.poly(ctx, [[3, 2], [45, 2], [47, 10], [42, 22], [6, 22], [1, 10]], '#4A148C', '#111111', 2.2);
            this.poly(ctx, [[2, 2], [46, 2], [47, 9], [1, 9]], '#FFD54F', '#111111', 2.0);
            ctx.fillStyle = '#FFF59D'; ctx.fillRect(5, 3.5, 38, 2.5);
            this.heartGem(ctx, 12, 14, 4.2, '#FF4081', '#111111', 1.2);
            this.heartGem(ctx, 36, 14, 4.2, '#FF4081', '#111111', 1.2);
            this.star(ctx, 24, 14, 6.2, 2.7, '#EA80FC', '#111111', 1.4);
        });

        // Stand Arrow '?' Surprise Block (40x40)
        this.makeCanvas(scene, 'jojo_qblock', 40, 40, (ctx) => {
            this.rr(ctx, 2, 2, 36, 36, 6, '#5E35B1', '#111111', 2.5);
            this.rr(ctx, 5, 5, 30, 30, 4, '#FFD54F', '#111111', 2.0);
            this.rr(ctx, 8, 8, 24, 24, 3, '#AB47BC', '#111111', 1.6);
            this.star(ctx, 9, 9, 3.5, 1.5, '#FFF59D', '#111111', 0.9);
            this.star(ctx, 31, 9, 3.5, 1.5, '#FFF59D', '#111111', 0.9);
            this.star(ctx, 9, 31, 3.5, 1.5, '#FFF59D', '#111111', 0.9);
            this.star(ctx, 31, 31, 3.5, 1.5, '#FFF59D', '#111111', 0.9);
            ctx.fillStyle = '#FFF59D'; ctx.font = 'bold 22px Georgia'; ctx.textAlign = 'center';
            ctx.strokeStyle = '#111111'; ctx.lineWidth = 3.2; ctx.strokeText('?', 20, 28);
            ctx.fillText('?', 20, 28);
        });
        this.makeCanvas(scene, 'jojo_qblock_hit', 40, 40, (ctx) => {
            this.rr(ctx, 2, 2, 36, 36, 6, '#372357', '#111111', 2.5);
            this.rr(ctx, 7, 7, 26, 26, 4, '#513B73', '#111111', 1.6);
            this.hatch(ctx, 9, 9, 22, 22, 6, 'rgba(17,17,17,0.45)', 1.2);
        });

        // Collectible Red Stone of Aja / Joestar Heart (28x28)
        this.makeCanvas(scene, 'jojo_heart', 28, 28, (ctx) => {
            this.circle(ctx, 14, 14, 12, 'rgba(255,64,129,0.28)', false);
            this.heartGem(ctx, 14, 14, 10.5, '#FF1744', '#111111', 2.2);
            this.poly(ctx, [[14, 7], [20, 12], [14, 19], [8, 12]], '#FF80AB', '#FFD54F', 1.2);
            this.circle(ctx, 10.5, 10, 2.2, '#FFFFFF', false);
        });

        // Checkpoints: Golden Stand Arrow Obelisk Banner (44x64)
        [0, 1].forEach(on => {
            this.makeCanvas(scene, on ? 'jojo_cp_on' : 'jojo_cp_off', 44, 64, (ctx) => {
                if (on) {
                    this.circle(ctx, 22, 20, 18, 'rgba(234,128,252,0.3)', false);
                    this.menacingG(ctx, 26, 2, 0.44, '#EA80FC', '#FFD54F');
                }
                // Stepped marble plinth
                this.rr(ctx, 8, 54, 28, 8, 2, '#4A148C', '#111111', 2);
                this.rr(ctx, 13, 46, 18, 9, 2, on ? '#FFD54F' : '#7E57C2', '#111111', 2);
                // Ornate shaft
                this.rr(ctx, 19, 18, 6, 30, 2, on ? '#FFD54F' : '#78909C', '#111111', 2);
                // Stand Arrowhead emblem
                this.poly(ctx, [[22, 2], [35, 18], [27, 17], [22, 24], [17, 17], [9, 18]], on ? '#FFD54F' : '#90A4AE', '#111111', 2.2);
                if (on) {
                    this.heartGem(ctx, 22, 14, 4.5, '#FF1744', '#111111', 1.2);
                    this.star(ctx, 22, 33, 5.2, 2.2, '#FFF59D', '#111111', 1.2);
                }
            });
        });

        // Goal Portal: Golden Colosseum / Requiem Stand Arrow Arch (64x80)
        this.makeCanvas(scene, 'jojo_goal', 64, 80, (ctx) => {
            // Glowing violet-gold inner portal
            const pGrad = ctx.createRadialGradient(32, 46, 4, 32, 46, 30);
            pGrad.addColorStop(0, '#FFF59D');
            pGrad.addColorStop(0.45, '#EA80FC');
            pGrad.addColorStop(1, '#311B92');
            this.rr(ctx, 12, 22, 40, 56, 20, pGrad, '#111111', 2.2);
            // Ornate Baroque Colosseum pillars
            this.rr(ctx, 4, 24, 12, 54, 2, '#5E35B1', '#111111', 2.2);
            this.rr(ctx, 48, 24, 12, 54, 2, '#5E35B1', '#111111', 2.2);
            this.hatch(ctx, 6, 30, 5, 42, 7, 'rgba(17,17,17,0.45)', 1);
            this.hatch(ctx, 53, 30, 5, 42, 7, 'rgba(17,17,17,0.45)', 1);
            // Golden Arch & Requiem Arrow Crown
            this.poly(ctx, [[2, 26], [10, 12], [32, 4], [54, 12], [62, 26], [52, 26], [46, 17], [32, 12], [18, 17], [12, 26]], '#FFD54F', '#111111', 2.2);
            this.star(ctx, 32, 46, 14, 6, '#FFF59D', '#111111', 1.8);
            this.heartGem(ctx, 32, 11, 5.5, '#FF1744', '#111111', 1.5);
            this.rr(ctx, 1, 72, 62, 7, 2, '#FFD54F', '#111111', 2);
        });

        // Props: Colosseum Pillar (48x78)
        this.makeCanvas(scene, 'jojo_pillar', 48, 78, (ctx) => {
            this.rr(ctx, 6, 66, 36, 10, 2, '#FFD54F', '#111111', 2.2);
            this.rr(ctx, 12, 12, 24, 55, 2, '#7E57C2', '#111111', 2.2);
            this.rr(ctx, 24, 12, 12, 55, 0, '#4A148C', false);
            this.hatch(ctx, 24, 14, 11, 50, 7, 'rgba(17,17,17,0.45)', 1);
            [16, 21, 27, 32].forEach(lx => {
                ctx.strokeStyle = '#111111'; ctx.lineWidth = 1.2;
                ctx.beginPath(); ctx.moveTo(lx, 14); ctx.lineTo(lx, 65); ctx.stroke();
            });
            this.rr(ctx, 5, 2, 38, 11, 2, '#FFD54F', '#111111', 2.2);
            this.heartGem(ctx, 24, 7.5, 4.2, '#FF4081', '#111111', 1.2);
            this.rr(ctx, 9, 36, 30, 6, 2, '#FFD54F', '#111111', 1.8);
        });

        // Props: Golden Stand Arrow Shrine Pedestal (52x68)
        this.makeCanvas(scene, 'stand_arrow_pedestal', 52, 68, (ctx) => {
            this.circle(ctx, 26, 22, 19, 'rgba(255,213,79,0.22)', false);
            this.rr(ctx, 8, 56, 36, 10, 2, '#FFD54F', '#111111', 2.2);
            this.rr(ctx, 12, 34, 28, 24, 3, '#4A148C', '#111111', 2.2);
            this.star(ctx, 26, 46, 7.5, 3.2, '#FFD54F', '#111111', 1.4);
            // Embedded gleaming Stand Arrow
            this.rr(ctx, 23, 18, 6, 20, 2, '#8D6E63', '#111111', 1.8);
            this.poly(ctx, [[26, 2], [39, 19], [31, 18], [26, 25], [21, 18], [13, 19]], '#FFD54F', '#111111', 2.2);
            this.heartGem(ctx, 26, 14, 4.2, '#E040FB', '#111111', 1.2);
        });

        // Menacing katakana sprites ゴ & ド (36x42)
        this.makeCanvas(scene, 'menacing_kanji', 36, 42, (ctx) => {
            this.menacingG(ctx, 2, 7, 0.96, '#FF4081', '#8E24AA');
        });
        this.makeCanvas(scene, 'menacing_do', 36, 42, (ctx) => {
            this.menacingDo(ctx, 3, 6, 0.96, '#FFD54F', '#FF1744');
        });

        // HUD Stand Arrow icon (32x32)
        this.makeCanvas(scene, 'stand_arrow', 32, 32, (ctx) => {
            this.circle(ctx, 16, 16, 14, 'rgba(234,128,252,0.28)', false);
            this.rr(ctx, 13.5, 16, 5, 13, 1.5, '#8D6E63', '#111111', 1.8);
            this.poly(ctx, [[16, 2], [28, 16], [20.5, 15], [16, 21], [11.5, 15], [4, 16]], '#FFD54F', '#111111', 2.0);
            this.heartGem(ctx, 16, 12, 3.6, '#E040FB', '#111111', 1.1);
        });

        // Morioh / Venice ornate anime Streetlamp (40x76)
        this.makeCanvas(scene, 'jojo_streetlamp', 40, 76, (ctx) => {
            this.circle(ctx, 20, 14, 13, 'rgba(255,213,79,0.26)', false);
            this.rr(ctx, 12, 66, 16, 8, 2, '#311B92', '#111111', 2);
            this.rr(ctx, 17, 22, 6, 46, 2, '#212121', '#111111', 2);
            this.poly(ctx, [[12, 12], [28, 12], [24, 24], [16, 24]], '#FFF59D', '#111111', 2);
            this.poly(ctx, [[10, 12], [20, 3], [30, 12]], '#FFD54F', '#111111', 2);
        });

        // DIO's Cairo Mansion Gothic Gate (64x72)
        this.makeCanvas(scene, 'jojo_dio_gate', 64, 72, (ctx) => {
            this.rr(ctx, 4, 22, 10, 48, 2, '#311B92', '#111111', 2);
            this.rr(ctx, 50, 22, 10, 48, 2, '#311B92', '#111111', 2);
            [18, 26, 34, 42].forEach(bx => {
                this.rr(ctx, bx, 18, 3.5, 52, 1, '#FFD54F', '#111111', 1.3);
                this.poly(ctx, [[bx + 1.7, 10], [bx + 5, 19], [bx - 1.5, 19]], '#FFD54F', '#111111', 1.2);
            });
            this.rr(ctx, 12, 36, 40, 5, 1, '#4A148C', '#111111', 1.6);
            this.heartGem(ctx, 32, 38, 7.5, '#76FF03', '#111111', 1.8);
            this.star(ctx, 32, 38, 4.2, 1.8, '#FFD54F', '#111111', 1.0);
        });
    },

    // ==================== 2. JOJO-STYLE HERO & 8 ANIME STANDS ====================
    genHeroAndStands(scene) {
        // World 7 Base Hero (48x68): anime JoJo trench-coat outfit preserving pink/brown heroine palette!
        ['jojo_hero_0', 'jojo_hero_walk', 'jojo_hero_jump'].forEach((k, p) => {
            this.makeCanvas(scene, k, 48, 68, (ctx) => {
                const st = p === 1 ? 6 : 0;
                const lean = p === 2 ? -0.14 : 0;
                ctx.save();
                ctx.translate(24, 34); ctx.rotate(lean); ctx.translate(-24, -34);

                // Dramatic boots with gold buckles
                this.rr(ctx, 14 - st, 52, 9, 13, 2, '#1A237E', '#111111', 2.2);
                this.rr(ctx, 25 + st, 52, 9, 13, 2, '#1A237E', '#111111', 2.2);
                this.rr(ctx, 14 - st, 55, 9, 3, 1, '#FFD54F', '#111111', 1.2);
                this.rr(ctx, 25 + st, 55, 9, 3, 1, '#FFD54F', '#111111', 1.2);
                // High-collared pink/magenta JoJo trench coat with gold chain!
                this.poly(ctx, [[12, 26], [36, 26], [40, 54], [8, 54]], '#EC407A', '#111111', 2.2);
                this.poly(ctx, [[12, 26], [20, 26], [17, 54], [8, 54]], '#C2185B', false);
                this.poly(ctx, [[18, 25], [30, 25], [27, 46], [21, 46]], '#FFFFFF', '#111111', 1.6);
                // Bold Araki angled shoulder pads & collar
                this.poly(ctx, [[6, 24], [18, 21], [18, 32], [8, 33]], '#F06292', '#111111', 2.0);
                this.poly(ctx, [[42, 24], [30, 21], [30, 32], [40, 33]], '#F06292', '#111111', 2.0);
                // Gold Joestar chain & belt buckle
                ctx.strokeStyle = '#FFD54F'; ctx.lineWidth = 2.4;
                ctx.beginPath(); ctx.moveTo(19, 27); ctx.quadraticCurveTo(25, 34, 30, 27); ctx.stroke();
                this.rr(ctx, 14, 41, 20, 5, 1, '#4A148C', '#111111', 1.6);
                this.heartGem(ctx, 24, 43.5, 4, '#FFD54F', '#111111', 1.2);
                // Arms (classic JoJo pose on jump!)
                if (p === 2) {
                    this.rr(ctx, 32, 16, 8, 16, 3, '#EC407A', '#111111', 2);
                    this.circle(ctx, 37, 15, 4, '#FFDAB9', '#111111', 1.8);
                    this.rr(ctx, 6, 28, 8, 14, 3, '#EC407A', '#111111', 2);
                } else {
                    this.rr(ctx, 8, 29, 7, 15, 3, '#EC407A', '#111111', 2);
                    this.rr(ctx, 33, 29, 7, 15, 3, '#EC407A', '#111111', 2);
                }
                // Flowing anime brown hair behind head
                this.poly(ctx, [[12, 10], [36, 10], [40, 30], [33, 28], [24, 24], [15, 28], [8, 30]], '#5D4037', '#111111', 2.0);
                // Chiseled JoJo face
                this.jojoFace(ctx, 24, 18, 16, 18, '#FFDAB9', '#E0A888', '#EC407A', 1, p === 2);
                // Stylish beret/cap fused with brown hair + Gold Joestar Star!
                this.poly(ctx, [[12, 11], [20, 3], [35, 5], [37, 13], [14, 13]], '#4A148C', '#111111', 2.0);
                this.star(ctx, 27, 8, 4.4, 1.9, '#FFD54F', '#111111', 1.0);
                ctx.restore();
            });
        });

        const makeStand = (baseKey, drawFn) => {
            [0, 1, 2].forEach(p => {
                this.makeCanvas(scene, `${baseKey}_${p}`, 52, 68, (ctx) => drawFn(ctx, p));
            });
        };

        // Helper for broad muscular Araki Stand torso
        const standTorso = (ctx, bodyCol, shadeCol, accentCol, p) => {
            const floatY = p === 1 ? -3 : 0;
            ctx.translate(0, floatY);
            // Aura flame backdrop
            if (p === 2) this.speedLines(ctx, 52, 68, 'rgba(255,255,255,0.65)', 5, 1.8);
            // Tapered legs
            this.poly(ctx, [[18, 43], [24, 43], [22, 62], [15, 62]], shadeCol, '#111111', 2);
            this.poly(ctx, [[28, 43], [34, 43], [37, 62], [30, 62]], bodyCol, '#111111', 2);
            // Broad inverted-triangle Araki chest
            this.poly(ctx, [[10, 23], [42, 23], [34, 45], [18, 45]], bodyCol, '#111111', 2.2);
            this.poly(ctx, [[10, 23], [22, 23], [21, 45], [18, 45]], shadeCol, false);
            // Hard abs & chest linework
            ctx.strokeStyle = '#111111'; ctx.lineWidth = 1.4;
            ctx.beginPath(); ctx.moveTo(26, 28); ctx.lineTo(26, 42); ctx.moveTo(19, 34); ctx.lineTo(33, 34); ctx.stroke();
            // Angled armor shoulder pauldrons
            this.poly(ctx, [[5, 21], [16, 18], [17, 30], [7, 31]], accentCol, '#111111', 2.0);
            this.poly(ctx, [[47, 21], [36, 18], [35, 30], [45, 31]], accentCol, '#111111', 2.0);
            // Action punch arm on frame 2!
            if (p === 2) {
                this.rr(ctx, 32, 27, 17, 9, 3, bodyCol, '#111111', 2.0);
                this.circle(ctx, 46, 31.5, 5.5, accentCol, '#111111', 2.0);
            } else {
                this.rr(ctx, 5, 29, 8, 16, 3, shadeCol, '#111111', 1.8);
                this.rr(ctx, 39, 29, 8, 16, 3, bodyCol, '#111111', 1.8);
            }
            // Championship belt / loincloth
            this.rr(ctx, 16, 40, 20, 6, 1, accentCol, '#111111', 1.8);
        };

        // 1. Star Platinum
        makeStand('stand_star', (ctx, p) => {
            ctx.save();
            standTorso(ctx, '#AB47BC', '#6A1B9A', '#FFD54F', p);
            // Flowing scarf
            this.poly(ctx, [[12, 22], [28, 22], [4, 34], [2, 27]], '#3F51B5', '#111111', 1.8);
            // Wild black spiked anime mane
            this.poly(ctx, [[14, 15], [10, 4], [19, 8], [26, 1], [33, 8], [42, 4], [38, 15]], '#111111', '#111111', 1.8);
            this.jojoFace(ctx, 26, 15, 16, 16, '#CE93D8', '#8E24AA', '#00E5FF', 1, true);
            this.star(ctx, 26, 43, 4.5, 2.0, '#FFF59D', '#111111', 1.0);
            ctx.restore();
        });

        // 2. The World
        makeStand('stand_world', (ctx, p) => {
            ctx.save();
            // Twin scuba cylinders on back
            this.rr(ctx, 12, 20, 5, 16, 2, '#CFD8DC', '#111111', 1.5);
            this.rr(ctx, 35, 20, 5, 16, 2, '#CFD8DC', '#111111', 1.5);
            standTorso(ctx, '#FFD54F', '#FFA000', '#76FF03', p);
            // Iconic angled diver crown helmet
            this.poly(ctx, [[15, 16], [19, 2], [33, 2], [37, 16]], '#FFD54F', '#111111', 2.2);
            this.jojoFace(ctx, 26, 16, 15, 14, '#FFEE58', '#F9A825', '#FF1744', 1, true);
            this.heartGem(ctx, 26, 23, 4.2, '#76FF03', '#111111', 1.2);
            this.heartGem(ctx, 26, 43, 4.2, '#76FF03', '#111111', 1.2);
            ctx.restore();
        });

        // 3. Killer Queen
        makeStand('stand_kira', (ctx, p) => {
            ctx.save();
            standTorso(ctx, '#F48FB1', '#EC407A', '#FFD54F', p);
            // Sharp cat ears
            this.poly(ctx, [[16, 13], [14, 1], [23, 9]], '#F48FB1', '#111111', 2);
            this.poly(ctx, [[36, 13], [38, 1], [29, 9]], '#F48FB1', '#111111', 2);
            this.jojoFace(ctx, 26, 15, 16, 15, '#F8BBD0', '#EC407A', '#29B6F6', 1, p === 2);
            // Skull belt emblem
            this.circle(ctx, 26, 43, 4.2, '#FFD54F', '#111111', 1.4);
            this.circle(ctx, 24.5, 42.5, 0.9, '#111111', false);
            this.circle(ctx, 27.5, 42.5, 0.9, '#111111', false);
            ctx.restore();
        });

        // 4. Gold Experience
        makeStand('stand_giorno', (ctx, p) => {
            ctx.save();
            // Golden light wings behind
            this.poly(ctx, [[10, 22], [1, 8], [16, 18]], '#FFF59D', '#FFA000', 1.4);
            this.poly(ctx, [[42, 22], [51, 8], [36, 18]], '#FFF59D', '#FFA000', 1.4);
            standTorso(ctx, '#FFD54F', '#F57F17', '#EC407A', p);
            this.poly(ctx, [[17, 13], [22, 3], [30, 3], [35, 13]], '#FFD54F', '#111111', 2);
            this.jojoFace(ctx, 26, 15, 15, 16, '#FFF59D', '#FBC02D', '#00E5FF', 1, false);
            // Ladybug chest brooches
            this.circle(ctx, 18, 28, 3.2, '#EC407A', '#111111', 1.2);
            this.circle(ctx, 34, 28, 3.2, '#EC407A', '#111111', 1.2);
            ctx.restore();
        });

        // 5. Crazy Diamond
        makeStand('stand_crazy', (ctx, p) => {
            ctx.save();
            standTorso(ctx, '#F48FB1', '#EC407A', '#4FC3F7', p);
            // Flat-top cyan crest helmet + heart crown
            this.poly(ctx, [[16, 12], [19, 3], [33, 3], [36, 12]], '#4FC3F7', '#111111', 2.2);
            this.heartGem(ctx, 26, 7, 4.2, '#FF4081', '#111111', 1.2);
            this.jojoFace(ctx, 26, 16, 16, 15, '#F8BBD0', '#EC407A', '#FFEE58', 1, true);
            this.heartGem(ctx, 26, 29, 4.5, '#4FC3F7', '#111111', 1.2);
            this.heartGem(ctx, 26, 43, 4.2, '#FFEE58', '#111111', 1.2);
            ctx.restore();
        });

        // 6. Silver Chariot
        makeStand('stand_chariot', (ctx, p) => {
            ctx.save();
            standTorso(ctx, '#CFD8DC', '#78909C', '#00E5FF', p);
            // Knight helmet plume
            this.poly(ctx, [[17, 13], [26, 0], [35, 13]], '#ECEFF1', '#111111', 2.0);
            this.oval(ctx, 26, 15, 8.5, 8, '#CFD8DC', '#111111', 2.0);
            // Cyan glowing visor slit
            this.rr(ctx, 19, 13.5, 14, 3.2, 1, '#111111', false);
            this.circle(ctx, 22.5, 15, 1.5, '#00E5FF', false);
            this.circle(ctx, 29.5, 15, 1.5, '#00E5FF', false);
            //gleaming rapier sword on attack
            this.poly(ctx, [[34, 31], [p === 2 ? 52 : 47, 29], [34, 34]], '#FFFFFF', '#00E5FF', 1.4);
            ctx.restore();
        });

        // 7. Sticky Fingers
        makeStand('stand_sticky', (ctx, p) => {
            ctx.save();
            standTorso(ctx, '#1E88E5', '#0D47A1', '#FFD54F', p);
            // White striped zipper helmet
            this.poly(ctx, [[16, 13], [26, 3], [36, 13]], '#FFFFFF', '#111111', 2.0);
            this.rr(ctx, 24.5, 3, 3, 10, 1, '#FFD54F', '#111111', 1);
            this.jojoFace(ctx, 26, 15, 15, 15, '#90CAF9', '#1565C0', '#FFFFFF', 1, true);
            // Zipper teeth across chest
            ctx.strokeStyle = '#FFD54F'; ctx.lineWidth = 2.2;
            ctx.beginPath(); ctx.moveTo(26, 23); ctx.lineTo(26, 44); ctx.stroke();
            for (let y = 25; y <= 41; y += 4) ctx.fillRect(24, y, 4, 1.6);
            ctx.restore();
        });

        // 8. King Crimson
        makeStand('stand_crimson', (ctx, p) => {
            ctx.save();
            standTorso(ctx, '#E53935', '#B71C1C', '#FFFFFF', p);
            // Iconic white grid lines across crimson chest!
            ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(20, 23); ctx.lineTo(22, 44); ctx.moveTo(32, 23); ctx.lineTo(30, 44);
            ctx.moveTo(13, 30); ctx.lineTo(39, 30); ctx.moveTo(16, 37); ctx.lineTo(36, 37);
            ctx.stroke();
            // Crimson head + angry Epitaph forehead face!
            this.poly(ctx, [[16, 15], [19, 2], [33, 2], [36, 15]], '#E53935', '#111111', 2.2);
            this.oval(ctx, 26, 7, 5, 3.6, '#FF80AB', '#111111', 1.4); // Epitaph!
            this.circle(ctx, 24.3, 6.8, 0.9, '#111111', false);
            this.circle(ctx, 27.7, 6.8, 0.9, '#111111', false);
            this.jojoFace(ctx, 26, 16, 15, 13, '#FFCDD2', '#E53935', '#76FF03', 1, true);
            ctx.restore();
        });

        // Legacy fallback key mapped to Star Platinum anime pose
        makeStand('player_stand', (ctx, p) => {
            ctx.save();
            standTorso(ctx, '#AB47BC', '#6A1B9A', '#FFD54F', p);
            this.jojoFace(ctx, 26, 15, 16, 16, '#CE93D8', '#8E24AA', '#00E5FF', 1, true);
            ctx.restore();
        });
    },

    // ==================== 3. ANIME STAND & PLAYER ATTACK PROJECTILES ====================
    genStandProjectiles(scene) {
        // ORA Fist (44x32)
        this.makeCanvas(scene, 'ora_fist', 44, 32, (ctx) => {
            this.speedLines(ctx, 30, 32, '#EA80FC', 5, 2.2);
            this.rr(ctx, 10, 7, 22, 18, 6, '#AB47BC', '#111111', 2.4);
            this.poly(ctx, [[24, 5], [40, 8], [41, 24], [24, 27]], '#EA80FC', '#111111', 2.4);
            [11, 16, 21].forEach(ky => this.circle(ctx, 36, ky, 3.2, '#FFD54F', '#111111', 1.4));
            this.circle(ctx, 39, 13, 2, '#FFFFFF', false);
        });

        // ZA WARUDO Golden Knife (38x18)
        this.makeCanvas(scene, 'player_knife', 38, 18, (ctx) => {
            this.speedLines(ctx, 20, 18, 'rgba(255,213,79,0.8)', 3, 1.8);
            this.rr(ctx, 2, 6, 11, 6, 2, '#8D6E63', '#111111', 1.8);
            this.rr(ctx, 12, 4, 3, 10, 1, '#FFD54F', '#111111', 1.6);
            this.poly(ctx, [[15, 5], [37, 9], [15, 13]], '#FFF59D', '#111111', 2.0);
            ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 1.4;
            ctx.beginPath(); ctx.moveTo(17, 7.5); ctx.lineTo(31, 9); ctx.stroke();
        });

        // Killer Queen Bomb (32x32)
        this.makeCanvas(scene, 'player_bomb', 32, 32, (ctx) => {
            this.star(ctx, 16, 16, 14.5, 9, '#F48FB1', '#111111', 2.0);
            this.circle(ctx, 16, 16, 9, '#EC407A', '#111111', 2.0);
            // Skull icon inside bomb
            this.circle(ctx, 16, 15, 5, '#FFF59D', '#111111', 1.3);
            this.circle(ctx, 14.2, 14.5, 1.1, '#111111', false);
            this.circle(ctx, 17.8, 14.5, 1.1, '#111111', false);
        });

        // Gold Experience Butterfly (34x26)
        this.makeCanvas(scene, 'player_butterfly', 34, 26, (ctx) => {
            this.poly(ctx, [[17, 13], [4, 2], [2, 16], [11, 22]], '#FFEE58', '#111111', 2.0);
            this.poly(ctx, [[17, 13], [30, 2], [32, 16], [23, 22]], '#FFEE58', '#111111', 2.0);
            this.circle(ctx, 9, 11, 3, '#FF80AB', '#111111', 1.2);
            this.circle(ctx, 25, 11, 3, '#FF80AB', '#111111', 1.2);
            this.oval(ctx, 17, 13, 3, 9, '#FFA000', '#111111', 1.8);
            this.circle(ctx, 17, 6, 2, '#FFFFFF', false);
        });

        // Crazy Diamond DORA Fist (44x32)
        this.makeCanvas(scene, 'dora_fist', 44, 32, (ctx) => {
            this.speedLines(ctx, 30, 32, '#4FC3F7', 5, 2.2);
            this.rr(ctx, 10, 7, 22, 18, 6, '#4FC3F7', '#111111', 2.4);
            this.poly(ctx, [[24, 5], [40, 8], [41, 24], [24, 27]], '#F48FB1', '#111111', 2.4);
            this.heartGem(ctx, 22, 16, 5.2, '#FFEE58', '#111111', 1.2);
            this.circle(ctx, 37, 14, 2.8, '#FFFFFF', false);
        });

        // Silver Chariot Rapier Slash (48x24)
        this.makeCanvas(scene, 'chariot_slash', 48, 24, (ctx) => {
            this.speedLines(ctx, 32, 24, '#00E5FF', 4, 2.0);
            this.poly(ctx, [[4, 12], [32, 4], [46, 12], [32, 20]], '#ECEFF1', '#111111', 2.0);
            this.poly(ctx, [[12, 12], [32, 8], [45, 12], [32, 16]], '#FFFFFF', false);
            this.star(ctx, 41, 12, 5.5, 2.2, '#00E5FF', '#111111', 1.0);
        });

        // Sticky Fingers Zipper Fist (44x28)
        this.makeCanvas(scene, 'zipper_fist', 44, 28, (ctx) => {
            this.rr(ctx, 2, 10, 22, 8, 2, '#1E88E5', '#111111', 2.0);
            for (let x = 5; x < 21; x += 4) ctx.fillRect(x, 12, 2, 4);
            this.rr(ctx, 20, 4, 20, 20, 6, '#FFD54F', '#111111', 2.2);
            this.circle(ctx, 34, 11, 2.6, '#FFFFFF', false);
        });

        // King Crimson Time-Erase Slash Wave (46x34)
        this.makeCanvas(scene, 'crimson_wave', 46, 34, (ctx) => {
            this.poly(ctx, [[4, 4], [30, 6], [44, 17], [30, 28], [4, 30], [18, 17]], '#FF1744', '#111111', 2.4);
            this.poly(ctx, [[14, 10], [31, 12], [40, 17], [31, 22], [14, 24], [24, 17]], '#FFFFFF', false);
            this.star(ctx, 28, 17, 5, 2, '#76FF03', '#111111', 1.0);
        });
    },

    // ==================== 4. EIGHT JOJO ANIME ENEMIES & PROJECTILES ====================
    genEnemiesAndProj(scene) {
        const makeMob = (name, drawFn) => {
            [name, `${name}_walk`, `${name}_attack`].forEach((k, p) => {
                this.makeCanvas(scene, k, 52, 64, (ctx) => drawFn(ctx, p));
            });
        };

        const legs = (ctx, col, bootCol, p) => {
            const st = p === 1 ? 6 : 0;
            this.rr(ctx, 16 - st, 43, 8, 18, 2, col, '#111111', 2.0);
            this.rr(ctx, 28 + st, 43, 8, 18, 2, col, '#111111', 2.0);
            this.rr(ctx, 14 - st, 56, 11, 6, 2, bootCol, '#111111', 1.8);
            this.rr(ctx, 27 + st, 56, 11, 6, 2, bootCol, '#111111', 1.8);
        };

        // 1. DIO BRANDO
        makeMob('dio', (ctx, p) => {
            legs(ctx, '#FFB300', '#7CB342', p);
            // Yellow open jacket + black bodysuit chest + green heart knee/belt
            this.poly(ctx, [[12, 23], [40, 23], [36, 46], [16, 46]], '#FFB300', '#111111', 2.2);
            this.poly(ctx, [[21, 24], [31, 24], [29, 43], [23, 43]], '#111111', false);
            this.heartGem(ctx, 26, 44, 5, '#76FF03', '#111111', 1.4);
            this.heartGem(ctx, 26, 26, 3.6, '#76FF03', '#111111', 1.2);
            // Spiky golden hair
            this.poly(ctx, [[12, 14], [9, 3], [19, 6], [26, 0], [33, 6], [43, 3], [40, 14]], '#FFEE58', '#111111', 2.0);
            this.jojoFace(ctx, 26, 15, 16, 16, '#FFDAB9', '#E0A888', '#FF1744', -1, true);
            this.rr(ctx, 16, 7, 20, 3.5, 1, '#7CB342', '#111111', 1.4);
            if (p === 2) {
                this.poly(ctx, [[34, 28], [50, 25], [40, 32]], '#CFD8DC', '#111111', 1.8);
                this.menacingG(ctx, 2, 2, 0.42, '#FFD54F', '#7CB342');
            }
        });

        // 2. JOTARO KUJO
        makeMob('jotaro', (ctx, p) => {
            legs(ctx, '#1A237E', '#111111', p);
            // Long sweeping black-indigo coat + purple shirt + gold collar chain!
            this.poly(ctx, [[11, 22], [41, 22], [44, 53], [8, 53]], '#1A237E', '#111111', 2.2);
            this.poly(ctx, [[21, 23], [31, 23], [29, 43], [23, 43]], '#AB47BC', '#111111', 1.6);
            ctx.strokeStyle = '#FFD54F'; ctx.lineWidth = 2.4;
            ctx.beginPath(); ctx.moveTo(19, 25); ctx.quadraticCurveTo(28, 32, 31, 24); ctx.stroke();
            this.jojoFace(ctx, 26, 15, 16, 15, '#FFDAB9', '#D7A080', '#00E5FF', -1, true);
            // Signature fused cap with gold emblem
            this.poly(ctx, [[13, 10], [18, 2], [35, 3], [38, 12], [11, 12]], '#1A237E', '#111111', 2.0);
            this.circle(ctx, 29, 7, 3.2, '#FFD54F', '#111111', 1.2);
            if (p === 2) {
                this.rr(ctx, 35, 25, 14, 7, 3, '#EA80FC', '#111111', 1.8);
                this.menacingG(ctx, 2, 2, 0.42, '#EA80FC', '#3F51B5');
            }
        });

        // 3. YOSHIKAGE KIRA
        makeMob('kira', (ctx, p) => {
            legs(ctx, '#7B1FA2', '#111111', p);
            this.poly(ctx, [[13, 23], [39, 23], [36, 46], [16, 46]], '#9C27B0', '#111111', 2.2);
            this.poly(ctx, [[23, 23], [29, 23], [28, 40], [24, 40]], '#43A047', '#111111', 1.4); // skull tie
            this.circle(ctx, 26, 30, 2.2, '#FFD54F', '#111111', 0.8);
            this.circle(ctx, 26, 36, 2.2, '#FFD54F', '#111111', 0.8);
            // Slicked blond hair
            this.poly(ctx, [[14, 13], [16, 3], [36, 3], [38, 13]], '#FFF176', '#111111', 2.0);
            this.jojoFace(ctx, 26, 15, 15, 15, '#FFDAB9', '#E0A888', '#4FC3F7', -1, p === 2);
            if (p === 2) this.star(ctx, 43, 28, 7, 3.2, '#F48FB1', '#111111', 1.5);
        });

        // 4. GIORNO GIOVANNA
        makeMob('giorno', (ctx, p) => {
            legs(ctx, '#EC407A', '#FFD54F', p);
            this.poly(ctx, [[13, 23], [39, 23], [36, 46], [16, 46]], '#EC407A', '#111111', 2.2);
            this.heartGem(ctx, 26, 28, 5, '#FFDAB9', '#111111', 1.3);
            this.circle(ctx, 18, 28, 3, '#1E88E5', '#FFD54F', 1.2);
            this.circle(ctx, 34, 28, 3, '#1E88E5', '#FFD54F', 1.2);
            // Iconic 3 golden donut hair curls!
            this.circle(ctx, 18, 6, 4.5, '#FFEE58', '#111111', 1.8);
            this.circle(ctx, 26, 5, 4.5, '#FFEE58', '#111111', 1.8);
            this.circle(ctx, 34, 6, 4.5, '#FFEE58', '#111111', 1.8);
            this.jojoFace(ctx, 26, 16, 15, 15, '#FFDAB9', '#E0A888', '#4FC3F7', -1, false);
            if (p === 2) this.poly(ctx, [[42, 24], [36, 18], [48, 18]], '#FFEE58', '#111111', 1.4);
        });

        // 5. DIAVOLO
        makeMob('diavolo', (ctx, p) => {
            legs(ctx, '#B71C1C', '#111111', p);
            // Long spotted magenta hair behind back!
            this.poly(ctx, [[12, 8], [40, 8], [44, 40], [36, 42], [26, 36], [16, 42], [8, 40]], '#FF4081', '#111111', 2.0);
            [18, 28, 36].forEach((cx, i) => this.circle(ctx, cx, 26 + i * 3, 2, '#111111', false));
            // Mesh shirt
            this.poly(ctx, [[14, 23], [38, 23], [35, 45], [17, 45]], '#4A148C', '#111111', 2.0);
            this.hatch(ctx, 16, 25, 20, 18, 6, '#111111', 1.3);
            this.jojoFace(ctx, 26, 16, 15, 15, '#FFDAB9', '#E0A888', '#76FF03', -1, true);
            if (p === 2) this.poly(ctx, [[34, 20], [50, 26], [34, 34]], '#FF1744', '#111111', 1.8);
        });

        // 6. JEAN PIERRE POLNAREFF
        makeMob('polnareff', (ctx, p) => {
            legs(ctx, '#212121', '#1565C0', p);
            this.poly(ctx, [[15, 25], [37, 25], [35, 45], [17, 45]], '#212121', '#111111', 2.2);
            // High cylindrical silver anime hair!
            this.rr(ctx, 17, 1, 18, 12, 3, '#ECEFF1', '#111111', 2.0);
            ctx.strokeStyle = '#90A4AE'; ctx.lineWidth = 1.4;
            ctx.beginPath(); ctx.moveTo(21, 2); ctx.lineTo(21, 12); ctx.moveTo(31, 2); ctx.lineTo(31, 12); ctx.stroke();
            this.jojoFace(ctx, 26, 17, 15, 14, '#FFDAB9', '#E0A888', '#4FC3F7', -1, p === 2);
            this.heartGem(ctx, 16, 20, 2.5, '#FF4081', '#111111', 1.0);
            this.heartGem(ctx, 36, 20, 2.5, '#FF4081', '#111111', 1.0);
            if (p === 2) this.poly(ctx, [[35, 31], [52, 29], [35, 34]], '#FFFFFF', '#00E5FF', 1.5);
        });

        // 7. BRUNO BUCCIARATI
        makeMob('bucciarati', (ctx, p) => {
            legs(ctx, '#FFFFFF', '#1E88E5', p);
            this.poly(ctx, [[13, 23], [39, 23], [36, 46], [16, 46]], '#FFFFFF', '#111111', 2.2);
            // Black teardrop/dot patterns + blue chest zipper
            this.circle(ctx, 19, 30, 2.4, '#111111', false);
            this.circle(ctx, 33, 30, 2.4, '#111111', false);
            this.circle(ctx, 21, 39, 2.2, '#111111', false);
            this.circle(ctx, 31, 39, 2.2, '#111111', false);
            ctx.strokeStyle = '#1E88E5'; ctx.lineWidth = 2.6;
            ctx.beginPath(); ctx.moveTo(26, 23); ctx.lineTo(26, 42); ctx.stroke();
            // Sleek black bob hair + gold barrettes
            this.poly(ctx, [[12, 18], [14, 4], [38, 4], [40, 18], [34, 14], [18, 14]], '#111111', '#111111', 1.8);
            this.rr(ctx, 32, 6, 6, 3, 1, '#FFD54F', '#111111', 1.0);
            this.jojoFace(ctx, 26, 16, 14, 14, '#FFDAB9', '#E0A888', '#1E88E5', -1, p === 2);
            if (p === 2) this.rr(ctx, 36, 27, 13, 6, 2, '#FFD54F', '#111111', 1.6);
        });

        // 8. ENRICO PUCCI
        makeMob('pucci', (ctx, p) => {
            legs(ctx, '#4A148C', '#111111', p);
            // Long priest cassock + gold cross sash
            this.poly(ctx, [[13, 22], [39, 22], [41, 56], [11, 56]], '#4A148C', '#111111', 2.2);
            this.rr(ctx, 23, 23, 6, 30, 1, '#FFD54F', '#111111', 1.4);
            this.rr(ctx, 18, 29, 16, 4, 1, '#FFD54F', '#111111', 1.2);
            // Geometric white hair tufts
            this.poly(ctx, [[14, 13], [16, 3], [26, 6], [36, 3], [38, 13]], '#FFFFFF', '#111111', 1.8);
            this.jojoFace(ctx, 26, 15, 15, 15, '#8D5524', '#5D3515', '#4FC3F7', -1, p === 2);
            if (p === 2) this.circle(ctx, 43, 28, 6.5, '#CFD8DC', '#6A1B9A', 2.2); // Stand DISC!
        });

        // 8 Enemy Anime Projectiles (mapped in isCartoonProjTex -> scale 1.0)
        this.makeCanvas(scene, 'dio_knife', 38, 16, (ctx) => {
            this.rr(ctx, 2, 5, 11, 6, 2, '#5D4037', '#111111', 1.6);
            this.poly(ctx, [[13, 4], [36, 8], [13, 12]], '#CFD8DC', '#111111', 2.0);
            ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 1.3;
            ctx.beginPath(); ctx.moveTo(16, 6.5); ctx.lineTo(31, 8); ctx.stroke();
        });
        this.makeCanvas(scene, 'ora_wave', 44, 30, (ctx) => {
            this.speedLines(ctx, 28, 30, '#EA80FC', 4, 2.2);
            this.poly(ctx, [[10, 4], [36, 6], [42, 15], [36, 24], [10, 26], [22, 15]], '#AB47BC', '#111111', 2.2);
            this.poly(ctx, [[18, 9], [33, 11], [38, 15], [33, 19], [18, 21]], '#FFFFFF', false);
        });
        this.makeCanvas(scene, 'kira_bomb', 32, 32, (ctx) => {
            this.star(ctx, 16, 16, 14, 9, '#F48FB1', '#111111', 2.0);
            this.circle(ctx, 16, 16, 8.5, '#EC407A', '#111111', 1.8);
            this.circle(ctx, 16, 16, 4.2, '#FFF59D', '#111111', 1.2);
        });
        this.makeCanvas(scene, 'gold_butterfly', 34, 26, (ctx) => {
            this.poly(ctx, [[17, 13], [4, 2], [2, 16], [11, 22]], '#FFD54F', '#111111', 2.0);
            this.poly(ctx, [[17, 13], [30, 2], [32, 16], [23, 22]], '#FFD54F', '#111111', 2.0);
            this.oval(ctx, 17, 13, 3, 9, '#FFA000', '#111111', 1.6);
        });
        this.makeCanvas(scene, 'crimson_slash', 46, 34, (ctx) => {
            this.poly(ctx, [[4, 4], [30, 6], [44, 17], [30, 28], [4, 30], [18, 17]], '#D50000', '#111111', 2.4);
            this.poly(ctx, [[14, 10], [31, 12], [40, 17], [31, 22], [14, 24], [24, 17]], '#FFFFFF', false);
        });
        this.makeCanvas(scene, 'silver_rapier', 48, 18, (ctx) => {
            this.rr(ctx, 2, 6, 12, 6, 2, '#FFD54F', '#111111', 1.8);
            this.poly(ctx, [[14, 6], [46, 9], [14, 12]], '#ECEFF1', '#111111', 2.0);
            this.star(ctx, 41, 9, 4.8, 1.9, '#00E5FF', '#111111', 0.9);
        });
        this.makeCanvas(scene, 'zipper_punch', 44, 28, (ctx) => {
            this.rr(ctx, 2, 10, 22, 8, 2, '#1E88E5', '#111111', 2.0);
            this.rr(ctx, 20, 4, 20, 20, 6, '#FFD54F', '#111111', 2.2);
            this.circle(ctx, 34, 11, 2.5, '#FFFFFF', false);
        });
        this.makeCanvas(scene, 'stand_disc', 32, 32, (ctx) => {
            this.circle(ctx, 16, 16, 13, '#CFD8DC', '#111111', 2.2);
            this.circle(ctx, 16, 16, 9, '#ECEFF1', '#6A1B9A', 1.6);
            this.circle(ctx, 16, 16, 4.2, '#6A1B9A', '#111111', 1.4);
            this.circle(ctx, 14, 12, 2.2, '#FFFFFF', false);
        });
    },

    // ==================== 5. EIGHT CHIBI-ANIME JOJO STAND PETS (48x48, 3 frames) ====================
    genAnimeStandPets(scene) {
        const makePet = (id, fn) => {
            [0, 1, 2].forEach(p => {
                this.makeCanvas(scene, `${id}_pet_${p}`, 48, 48, (ctx) => fn(ctx, p));
            });
        };

        const chibiStand = (ctx, bodyCol, shadeCol, accentCol, p) => {
            const bob = p === 1 ? -2.5 : (p === 2 ? -1 : 0);
            ctx.translate(0, bob);
            if (p === 2) this.circle(ctx, 24, 24, 20, 'rgba(255,213,79,0.2)', false);
            // Tapered legs floating anime style
            this.poly(ctx, [[17, 34], [22, 34], [20, 44], [15, 44]], shadeCol, '#111111', 1.8);
            this.poly(ctx, [[26, 34], [31, 34], [33, 44], [28, 44]], bodyCol, '#111111', 1.8);
            // Broad chibi-Araki shoulders
            this.poly(ctx, [[11, 22], [37, 22], [31, 36], [17, 36]], bodyCol, '#111111', 2.0);
            this.rr(ctx, 16, 32, 16, 4.5, 1, accentCol, '#111111', 1.6);
            if (p === 2) {
                this.rr(ctx, 30, 24, 14, 7, 3, accentCol, '#111111', 1.8);
            } else {
                this.rr(ctx, 7, 25, 6, 11, 2, shadeCol, '#111111', 1.6);
                this.rr(ctx, 35, 25, 6, 11, 2, bodyCol, '#111111', 1.6);
            }
        };

        makePet('the_world', (ctx, p) => {
            ctx.save(); chibiStand(ctx, '#FFD54F', '#FFA000', '#76FF03', p);
            this.poly(ctx, [[14, 16], [18, 4], [30, 4], [34, 16]], '#FFD54F', '#111111', 2.0);
            this.jojoFace(ctx, 24, 16, 14, 13, '#FFEE58', '#FBC02D', '#FF1744', 1, true);
            this.heartGem(ctx, 24, 34, 3.6, '#76FF03', '#111111', 1.1);
            ctx.restore();
        });
        makePet('star_platinum', (ctx, p) => {
            ctx.save(); chibiStand(ctx, '#AB47BC', '#6A1B9A', '#FFD54F', p);
            this.poly(ctx, [[12, 16], [9, 6], [18, 9], [24, 2], [30, 9], [39, 6], [36, 16]], '#111111', '#111111', 1.6);
            this.jojoFace(ctx, 24, 16, 14, 13, '#CE93D8', '#8E24AA', '#00E5FF', 1, true);
            this.star(ctx, 24, 34, 3.8, 1.7, '#FFF59D', '#111111', 0.9);
            ctx.restore();
        });
        makePet('killer_queen', (ctx, p) => {
            ctx.save(); chibiStand(ctx, '#F48FB1', '#EC407A', '#FFD54F', p);
            this.poly(ctx, [[15, 14], [13, 3], [21, 10]], '#F48FB1', '#111111', 1.8);
            this.poly(ctx, [[33, 14], [35, 3], [27, 10]], '#F48FB1', '#111111', 1.8);
            this.jojoFace(ctx, 24, 16, 14, 13, '#F8BBD0', '#EC407A', '#29B6F6', 1, p === 2);
            this.circle(ctx, 24, 34, 3.2, '#FFD54F', '#111111', 1.2);
            ctx.restore();
        });
        makePet('gold_experience', (ctx, p) => {
            ctx.save(); chibiStand(ctx, '#FFD54F', '#F57F17', '#EC407A', p);
            this.poly(ctx, [[15, 14], [20, 5], [28, 5], [33, 14]], '#FFD54F', '#111111', 1.8);
            this.jojoFace(ctx, 24, 16, 14, 13, '#FFF59D', '#FBC02D', '#00E5FF', 1, false);
            this.circle(ctx, 18, 25, 2.5, '#EC407A', '#111111', 1.0);
            this.circle(ctx, 30, 25, 2.5, '#EC407A', '#111111', 1.0);
            ctx.restore();
        });
        makePet('king_crimson', (ctx, p) => {
            ctx.save(); chibiStand(ctx, '#E53935', '#B71C1C', '#FFFFFF', p);
            ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 1.4;
            ctx.beginPath(); ctx.moveTo(20, 22); ctx.lineTo(20, 35); ctx.moveTo(28, 22); ctx.lineTo(28, 35); ctx.moveTo(13, 28); ctx.lineTo(35, 28); ctx.stroke();
            this.poly(ctx, [[15, 16], [18, 4], [30, 4], [33, 16]], '#E53935', '#111111', 2.0);
            this.oval(ctx, 24, 8.5, 4.2, 2.8, '#FF80AB', '#111111', 1.2);
            this.jojoFace(ctx, 24, 17, 14, 12, '#FFCDD2', '#E53935', '#76FF03', 1, true);
            ctx.restore();
        });
        makePet('silver_chariot', (ctx, p) => {
            ctx.save(); chibiStand(ctx, '#CFD8DC', '#78909C', '#00E5FF', p);
            this.poly(ctx, [[16, 14], [24, 2], [32, 14]], '#ECEFF1', '#111111', 1.8);
            this.oval(ctx, 24, 16, 7.5, 7, '#CFD8DC', '#111111', 1.8);
            this.rr(ctx, 18, 14.5, 12, 2.8, 1, '#111111', false);
            this.circle(ctx, 21, 15.8, 1.3, '#00E5FF', false);
            this.circle(ctx, 27, 15.8, 1.3, '#00E5FF', false);
            ctx.restore();
        });
        makePet('crazy_diamond', (ctx, p) => {
            ctx.save(); chibiStand(ctx, '#F48FB1', '#EC407A', '#4FC3F7', p);
            this.poly(ctx, [[15, 13], [18, 4], [30, 4], [33, 13]], '#4FC3F7', '#111111', 2.0);
            this.heartGem(ctx, 24, 8, 3.4, '#FF4081', '#111111', 1.0);
            this.jojoFace(ctx, 24, 17, 14, 12, '#F8BBD0', '#EC407A', '#FFEE58', 1, true);
            this.heartGem(ctx, 24, 27, 3.6, '#4FC3F7', '#111111', 1.0);
            ctx.restore();
        });
        makePet('sticky_fingers', (ctx, p) => {
            ctx.save(); chibiStand(ctx, '#1E88E5', '#0D47A1', '#FFD54F', p);
            this.poly(ctx, [[15, 14], [24, 4], [33, 14]], '#FFFFFF', '#111111', 1.8);
            this.jojoFace(ctx, 24, 16, 14, 13, '#90CAF9', '#1565C0', '#FFFFFF', 1, true);
            ctx.strokeStyle = '#FFD54F'; ctx.lineWidth = 2.0;
            ctx.beginPath(); ctx.moveTo(24, 22); ctx.lineTo(24, 35); ctx.stroke();
            ctx.restore();
        });
    }
};

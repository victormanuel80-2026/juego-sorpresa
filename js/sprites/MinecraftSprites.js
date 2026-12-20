// ==================== WORLD 9: MINECRAFT 3D SHADED VOXEL CUBES ====================
// Every block, hero, power-up, pet & enemy in World 9 is drawn from shaded 3D isometric cubes!
const MinecraftSprites = {
    generateAll(scene) {
        this.genWorldBlocks(scene);
        this.genVoxelPlayer(scene);
        this.genVoxelPowerForms(scene);
        this.genVoxelEnemies(scene);
        this.genVoxelProjectiles(scene);
    },

    // Draw a crisp 3D-shaded Minecraft cube (top bright, front base, right side dark + subtle outline)
    cube(ctx, x, y, w, h, d, topCol, frontCol, sideCol, edgeCol) {
        // Right extruded side
        ctx.fillStyle = sideCol;
        ctx.fillRect(x + w, y - d, d, h);
        ctx.fillRect(x + w, y - d + h, d - 1, 1);
        // Top lit face
        ctx.fillStyle = topCol;
        ctx.fillRect(x + d, y - d, w, d);
        ctx.fillRect(x + 1, y - Math.floor(d / 2), w, Math.ceil(d / 2));
        // Front face
        ctx.fillStyle = frontCol;
        ctx.fillRect(x, y, w, h);
        // Subtle bevel highlight on top-front edge
        ctx.fillStyle = edgeCol || 'rgba(255,255,255,0.22)';
        ctx.fillRect(x, y, w, 1);
        ctx.fillRect(x, y, 1, h);
        // Bottom/side shadow seam
        ctx.fillStyle = 'rgba(0,0,0,0.25)';
        ctx.fillRect(x, y + h - 1, w, 1);
        ctx.fillRect(x + w - 1, y, 1, h);
    },

    r(ctx, x, y, w, h, col) {
        ctx.fillStyle = col;
        ctx.fillRect(x, y, w, h);
    },

    // ==================== 1. VOXEL WORLD BLOCKS & PROPS ====================
    genWorldBlocks(scene) {
        // Grass Dirt Block (24x24 isometric shaded cube tile)
        {
            const c = scene.textures.createCanvas('ground_minecraft', 24, 24);
            const ctx = c.getContext();
            this.r(ctx, 0, 0, 24, 6, '#5D9C33');
            this.r(ctx, 0, 0, 24, 2, '#7AC74F');
            this.r(ctx, 0, 6, 4, 2, '#5D9C33');
            this.r(ctx, 8, 6, 5, 2, '#5D9C33');
            this.r(ctx, 18, 6, 4, 2, '#5D9C33');
            this.r(ctx, 0, 6, 24, 18, '#7A5230');
            this.r(ctx, 2, 10, 4, 4, '#5E3D22');
            this.r(ctx, 12, 12, 5, 4, '#5E3D22');
            this.r(ctx, 6, 18, 4, 4, '#8F6540');
            this.r(ctx, 18, 17, 4, 4, '#4E342E');
            // Cube bevel seam
            this.r(ctx, 0, 0, 24, 1, '#9CE86F');
            this.r(ctx, 0, 0, 1, 24, 'rgba(255,255,255,0.2)');
            this.r(ctx, 23, 0, 1, 24, 'rgba(0,0,0,0.3)');
            this.r(ctx, 0, 23, 24, 1, 'rgba(0,0,0,0.3)');
            c.refresh();
        }
        // Floating Oak Plank / Grass Cube Platform
        {
            const c = scene.textures.createCanvas('plat_minecraft', 24, 12);
            const ctx = c.getContext();
            this.r(ctx, 0, 0, 24, 3, '#D7A561');
            this.r(ctx, 0, 3, 24, 6, '#B88442');
            this.r(ctx, 0, 9, 24, 3, '#7C5324');
            this.r(ctx, 0, 5, 24, 1, '#6E4518');
            this.r(ctx, 11, 0, 1, 12, '#6E4518');
            this.r(ctx, 0, 0, 24, 1, '#F5CC88');
            c.refresh();
        }
        // Lucky Gold Cube Block (qblock)
        {
            const c = scene.textures.createCanvas('mc_qblock', 24, 24);
            const ctx = c.getContext();
            this.cube(ctx, 1, 4, 19, 19, 3, '#FFF176', '#FBC02D', '#C49000');
            this.r(ctx, 7, 8, 7, 2, '#5D4037');
            this.r(ctx, 12, 10, 2, 4, '#5D4037');
            this.r(ctx, 9, 13, 5, 2, '#5D4037');
            this.r(ctx, 9, 15, 2, 2, '#5D4037');
            this.r(ctx, 9, 19, 2, 2, '#5D4037');
            c.refresh();
        }
        // Used Cobblestone Cube Block
        {
            const c = scene.textures.createCanvas('mc_qblock_hit', 24, 24);
            const ctx = c.getContext();
            this.cube(ctx, 1, 4, 19, 19, 3, '#B0BEC5', '#78909C', '#455A64');
            this.r(ctx, 4, 7, 6, 4, '#607D8B');
            this.r(ctx, 12, 13, 6, 5, '#546E7A');
            c.refresh();
        }
        // Voxel Red Heart Cube
        {
            const c = scene.textures.createCanvas('mc_heart', 16, 16);
            const ctx = c.getContext();
            this.cube(ctx, 1, 4, 6, 6, 2, '#FF8A80', '#E53935', '#B71C1C');
            this.cube(ctx, 7, 4, 6, 6, 2, '#FF8A80', '#E53935', '#B71C1C');
            this.cube(ctx, 4, 8, 6, 6, 2, '#FF5252', '#D32F2F', '#8E0000');
            c.refresh();
        }
        // Voxel Redstone Lamp Checkpoint Off / On
        {
            const c = scene.textures.createCanvas('mc_checkpoint_off', 18, 28);
            const ctx = c.getContext();
            this.cube(ctx, 6, 10, 5, 17, 2, '#90A4AE', '#607D8B', '#37474F');
            this.cube(ctx, 3, 4, 11, 9, 2, '#795548', '#4E342E', '#2D1D19');
            c.refresh();
        }
        {
            const c = scene.textures.createCanvas('mc_checkpoint_on', 18, 28);
            const ctx = c.getContext();
            this.cube(ctx, 6, 10, 5, 17, 2, '#B0BEC5', '#78909C', '#455A64');
            this.cube(ctx, 3, 4, 11, 9, 2, '#FFF59D', '#FFD54F', '#FFA000');
            this.r(ctx, 6, 6, 5, 5, '#FFFFFF');
            c.refresh();
        }
        // Voxel Nether/End Portal Goal
        {
            const c = scene.textures.createCanvas('mc_goal_portal', 24, 34);
            const ctx = c.getContext();
            this.cube(ctx, 1, 4, 20, 29, 3, '#37474F', '#1A1124', '#000000');
            this.r(ctx, 4, 7, 14, 23, '#7B1FA2');
            this.r(ctx, 6, 9, 10, 19, '#BA68C8');
            this.r(ctx, 8, 12, 6, 13, '#E1BEE7');
            this.r(ctx, 9, 15, 4, 7, '#FFFFFF');
            c.refresh();
        }
        // Blocky Oak Tree Prop
        {
            const c = scene.textures.createCanvas('mc_tree', 28, 36);
            const ctx = c.getContext();
            this.cube(ctx, 10, 18, 7, 17, 2, '#8D6E63', '#6D4C41', '#4E342E');
            this.cube(ctx, 2, 10, 22, 10, 3, '#7AC74F', '#4F9A29', '#33691E');
            this.cube(ctx, 5, 4, 16, 8, 3, '#8CE055', '#5D9C33', '#3E7A1F');
            c.refresh();
        }
        // Crafting Table Cube Prop
        {
            const c = scene.textures.createCanvas('mc_crafting', 20, 20);
            const ctx = c.getContext();
            this.cube(ctx, 1, 4, 15, 15, 3, '#D7A561', '#A4713A', '#6E4518');
            this.r(ctx, 4, 8, 3, 7, '#455A64');
            this.r(ctx, 10, 8, 4, 5, '#CFD8DC');
            c.refresh();
        }
        // Diamond Ore Cube Prop
        {
            const c = scene.textures.createCanvas('mc_ore', 20, 20);
            const ctx = c.getContext();
            this.cube(ctx, 1, 4, 15, 15, 3, '#90A4AE', '#607D8B', '#37474F');
            this.r(ctx, 4, 7, 4, 4, '#00E5FF');
            this.r(ctx, 11, 10, 3, 4, '#4FC3F7');
            this.r(ctx, 5, 14, 4, 3, '#80DEEA');
            c.refresh();
        }
        // TNT Decorative Cube Prop
        {
            const c = scene.textures.createCanvas('mc_tnt_prop', 20, 20);
            const ctx = c.getContext();
            this.cube(ctx, 1, 4, 15, 15, 3, '#FF5252', '#D32F2F', '#9A0007');
            this.r(ctx, 1, 9, 15, 5, '#FFFFFF');
            this.r(ctx, 3, 10, 3, 3, '#111111');
            this.r(ctx, 7, 10, 3, 3, '#111111');
            this.r(ctx, 11, 10, 3, 3, '#111111');
            c.refresh();
        }
        // Blocky Torch Prop
        {
            const c = scene.textures.createCanvas('mc_torch', 12, 22);
            const ctx = c.getContext();
            this.cube(ctx, 4, 8, 4, 13, 1, '#A1887F', '#6D4C41', '#4E342E');
            this.cube(ctx, 3, 3, 6, 5, 2, '#FFEE58', '#FF9800', '#E65100');
            c.refresh();
        }
        // Blocky Square Cloud
        {
            const c = scene.textures.createCanvas('mc_cloud', 36, 12);
            const ctx = c.getContext();
            this.cube(ctx, 0, 3, 32, 7, 3, '#FFFFFF', '#ECEFF1', '#CFD8DC');
            c.refresh();
        }
    },

    // ==================== 2. VOXEL 3D CUBE HERO (STEVE/ALEX BLOCK STYLE, 24x32) ====================
    genVoxelPlayer(scene) {
        // Idle
        {
            const c = scene.textures.createCanvas('mc_player', 24, 32);
            const ctx = c.getContext();
            // Legs (dark blue jeans cubes)
            this.cube(ctx, 6, 21, 5, 10, 2, '#3F51B5', '#283593', '#1A237E');
            this.cube(ctx, 12, 21, 5, 10, 2, '#3F51B5', '#303F9F', '#1A237E');
            // Torso (cyan shirt cube)
            this.cube(ctx, 6, 11, 11, 10, 2, '#4FC3F7', '#00ACC1', '#007C91');
            // Arms
            this.cube(ctx, 2, 12, 4, 9, 2, '#FFDAB9', '#F0B68D', '#C98C63');
            this.cube(ctx, 17, 12, 4, 9, 2, '#FFDAB9', '#F0B68D', '#C98C63');
            // Blocky Head + brown hair + eyes
            this.cube(ctx, 6, 3, 11, 8, 2, '#6D4C41', '#F5C6A5', '#C9936D');
            this.r(ctx, 6, 3, 11, 3, '#5C3317');
            this.r(ctx, 8, 7, 2, 2, '#FFFFFF'); this.r(ctx, 9, 7, 1, 2, '#1A237E');
            this.r(ctx, 13, 7, 2, 2, '#FFFFFF'); this.r(ctx, 13, 7, 1, 2, '#1A237E');
            this.r(ctx, 10, 9, 3, 1, '#B86E52');
            c.refresh();
        }
        // Walk (swinging cube legs & arms)
        {
            const c = scene.textures.createCanvas('mc_player_walk', 24, 32);
            const ctx = c.getContext();
            this.cube(ctx, 4, 21, 5, 10, 2, '#3F51B5', '#283593', '#1A237E');
            this.cube(ctx, 14, 20, 5, 10, 2, '#3F51B5', '#303F9F', '#1A237E');
            this.cube(ctx, 6, 11, 11, 10, 2, '#4FC3F7', '#00ACC1', '#007C91');
            this.cube(ctx, 1, 13, 4, 9, 2, '#FFDAB9', '#F0B68D', '#C98C63');
            this.cube(ctx, 17, 10, 4, 9, 2, '#FFDAB9', '#F0B68D', '#C98C63');
            this.cube(ctx, 6, 3, 11, 8, 2, '#6D4C41', '#F5C6A5', '#C9936D');
            this.r(ctx, 6, 3, 11, 3, '#5C3317');
            this.r(ctx, 8, 7, 2, 2, '#FFFFFF'); this.r(ctx, 9, 7, 1, 2, '#1A237E');
            this.r(ctx, 13, 7, 2, 2, '#FFFFFF'); this.r(ctx, 13, 7, 1, 2, '#1A237E');
            c.refresh();
        }
        // Jump (raised cube arms!)
        {
            const c = scene.textures.createCanvas('mc_player_jump', 24, 32);
            const ctx = c.getContext();
            this.cube(ctx, 5, 20, 5, 9, 2, '#3F51B5', '#283593', '#1A237E');
            this.cube(ctx, 13, 19, 5, 9, 2, '#3F51B5', '#303F9F', '#1A237E');
            this.cube(ctx, 6, 10, 11, 10, 2, '#4FC3F7', '#00ACC1', '#007C91');
            this.cube(ctx, 2, 6, 4, 8, 2, '#FFDAB9', '#F0B68D', '#C98C63');
            this.cube(ctx, 17, 6, 4, 8, 2, '#FFDAB9', '#F0B68D', '#C98C63');
            this.cube(ctx, 6, 3, 11, 8, 2, '#6D4C41', '#F5C6A5', '#C9936D');
            this.r(ctx, 6, 3, 11, 3, '#5C3317');
            this.r(ctx, 8, 7, 2, 2, '#FFFFFF'); this.r(ctx, 9, 7, 1, 2, '#1A237E');
            this.r(ctx, 13, 7, 2, 2, '#FFFFFF'); this.r(ctx, 13, 7, 1, 2, '#1A237E');
            c.refresh();
        }
    },

    // ==================== 3. FIVE VOXEL MINECRAFT POWER-UP FORMS (24x32) ====================
    genVoxelPowerForms(scene) {
        const makeForm = (prefix, topA, mainA, sideA, extraFn) => {
            ['', '_walk', '_jump'].forEach((sfx, mode) => {
                const c = scene.textures.createCanvas(prefix + sfx, 24, 32);
                const ctx = c.getContext();
                const ly1 = mode === 1 ? 22 : (mode === 2 ? 19 : 21);
                const ly2 = mode === 1 ? 20 : (mode === 2 ? 21 : 21);
                const lx1 = mode === 1 ? 4 : 6;
                const lx2 = mode === 1 ? 14 : 12;
                this.cube(ctx, lx1, ly1, 5, 9, 2, topA, mainA, sideA);
                this.cube(ctx, lx2, ly2, 5, 9, 2, topA, mainA, sideA);
                this.cube(ctx, 6, 11, 11, 10, 2, topA, mainA, sideA);
                this.cube(ctx, 2, mode === 2 ? 6 : 12, 4, 8, 2, topA, mainA, sideA);
                this.cube(ctx, 17, mode === 1 ? 10 : (mode === 2 ? 6 : 12), 4, 8, 2, topA, mainA, sideA);
                this.cube(ctx, 6, 3, 11, 8, 2, topA, '#F5C6A5', '#C9936D');
                this.r(ctx, 6, 3, 11, 3, mainA);
                this.r(ctx, 8, 7, 2, 2, '#FFFFFF'); this.r(ctx, 9, 7, 1, 2, '#111111');
                this.r(ctx, 13, 7, 2, 2, '#FFFFFF'); this.r(ctx, 13, 7, 1, 2, '#111111');
                if (extraFn) extraFn(ctx, mode);
                c.refresh();
            });
        };

        // 1. Diamond Armor + Diamond Sword
        makeForm('mc_diamond', '#80DEEA', '#00BCD4', '#00838F', (ctx) => {
            this.cube(ctx, 19, 8, 3, 11, 1, '#E0F7FA', '#00E5FF', '#006064');
            this.r(ctx, 18, 17, 5, 2, '#5D4037');
        });
        // 2. TNT Demolition Suit
        makeForm('mc_tnt', '#FF8A80', '#E53935', '#9A0007', (ctx) => {
            this.r(ctx, 6, 14, 11, 4, '#FFFFFF');
            this.r(ctx, 8, 15, 2, 2, '#111111'); this.r(ctx, 11, 15, 2, 2, '#111111');
        });
        // 3. Enchanted Bow Hunter
        makeForm('mc_bow', '#A5D6A7', '#43A047', '#1B5E20', (ctx) => {
            this.cube(ctx, 19, 10, 2, 10, 1, '#FFD54F', '#8D6E63', '#4E342E');
            this.r(ctx, 18, 11, 1, 8, '#FFFFFF');
        });
        // 4. Elytra Winged Aviator
        makeForm('mc_elytra', '#CFD8DC', '#78909C', '#37474F', (ctx, mode) => {
            const wy = mode === 2 ? 10 : 12;
            this.cube(ctx, 0, wy, 6, 11, 1, '#ECEFF1', '#90A4AE', '#455A64');
            this.cube(ctx, 17, wy, 6, 11, 1, '#ECEFF1', '#90A4AE', '#455A64');
        });
        // 5. Netherite Armor + Glowing Pickaxe
        makeForm('mc_netherite', '#7B1FA2', '#424242', '#212121', (ctx) => {
            this.r(ctx, 6, 13, 11, 2, '#FFD54F');
            this.cube(ctx, 18, 9, 4, 3, 1, '#E040FB', '#616161', '#111111');
            this.r(ctx, 19, 12, 2, 8, '#5D4037');
        });
    },

    // ==================== 4. FIFTEEN 3D VOXEL MINECRAFT ENEMIES ====================
    genVoxelEnemies(scene) {
        const makeMob = (name, w, h, drawFn) => {
            ['', '_walk', '_attack'].forEach((sfx, mode) => {
                const c = scene.textures.createCanvas(name + sfx, w, h);
                drawFn(c.getContext(), mode);
                c.refresh();
            });
        };

        // 1. ZOMBIE
        makeMob('mc_zombie', 24, 30, (ctx, m) => {
            this.cube(ctx, m === 1 ? 5 : 6, 20, 4, 9, 2, '#3949AB', '#283593', '#1A237E');
            this.cube(ctx, m === 1 ? 13 : 12, 20, 4, 9, 2, '#3949AB', '#283593', '#1A237E');
            this.cube(ctx, 6, 11, 10, 9, 2, '#4DD0E1', '#0097A7', '#006064');
            this.cube(ctx, 15, m === 2 ? 9 : 11, 7, 3, 2, '#81C784', '#4CAF50', '#2E7D32');
            this.cube(ctx, 6, 4, 10, 7, 2, '#81C784', '#558B2F', '#33691E');
            this.r(ctx, 8, 7, 2, 2, '#111111'); this.r(ctx, 12, 7, 2, 2, '#111111');
        });

        // 2. SKELETON
        makeMob('mc_skeleton', 24, 30, (ctx, m) => {
            this.cube(ctx, 6, 20, 3, 9, 2, '#FFFFFF', '#CFD8DC', '#90A4AE');
            this.cube(ctx, 13, m === 1 ? 19 : 20, 3, 9, 2, '#FFFFFF', '#CFD8DC', '#90A4AE');
            this.cube(ctx, 6, 11, 10, 9, 2, '#ECEFF1', '#B0BEC5', '#78909C');
            this.r(ctx, 8, 13, 6, 1, '#546E7A'); this.r(ctx, 8, 16, 6, 1, '#546E7A');
            this.cube(ctx, 6, 4, 10, 7, 2, '#FFFFFF', '#ECEFF1', '#90A4AE');
            this.r(ctx, 8, 7, 2, 2, '#111111'); this.r(ctx, 12, 7, 2, 2, '#111111');
            if (m === 2) this.cube(ctx, 17, 11, 3, 8, 1, '#D7A561', '#8D6E63', '#4E342E');
        });

        // 3. CREEPER
        makeMob('mc_creeper', 22, 28, (ctx, m) => {
            const flash = m === 2;
            const t = flash ? '#FFFFFF' : '#76FF03';
            const f = flash ? '#ECEFF1' : '#43A047';
            const s = flash ? '#B0BEC5' : '#1B5E20';
            this.cube(ctx, 5, 20, 4, 7, 2, t, f, s);
            this.cube(ctx, 11, 20, 4, 7, 2, t, f, s);
            this.cube(ctx, 6, 11, 9, 10, 2, t, f, s);
            this.cube(ctx, 5, 3, 10, 9, 2, t, f, s);
            this.r(ctx, 7, 6, 2, 2, '#111111'); this.r(ctx, 11, 6, 2, 2, '#111111');
            this.r(ctx, 9, 8, 2, 2, '#111111'); this.r(ctx, 8, 9, 4, 2, '#111111');
        });

        // 4. SPIDER
        makeMob('mc_spider', 28, 20, (ctx, m) => {
            const ly = m === 1 ? 13 : 11;
            this.cube(ctx, 2, ly, 4, 6, 1, '#455A64', '#263238', '#111111');
            this.cube(ctx, 20, ly, 4, 6, 1, '#455A64', '#263238', '#111111');
            this.cube(ctx, 6, 6, 14, 9, 3, '#546E7A', '#37474F', '#111111');
            this.r(ctx, 8, 10, 2, 2, '#FF1744'); this.r(ctx, 12, 10, 2, 2, '#FF1744'); this.r(ctx, 16, 10, 2, 2, '#FF1744');
        });

        // 5. ENDERMAN
        makeMob('mc_enderman', 24, 34, (ctx, m) => {
            this.cube(ctx, 7, 17, 3, 16, 1, '#37474F', '#111111', '#000000');
            this.cube(ctx, 13, 17, 3, 16, 1, '#37474F', '#111111', '#000000');
            this.cube(ctx, 7, 10, 9, 8, 2, '#37474F', '#111111', '#000000');
            this.cube(ctx, 6, 3, 11, 8, 2, '#424242', '#111111', '#000000');
            this.r(ctx, 8, 7, 3, 1, m === 2 ? '#FFFFFF' : '#E040FB');
            this.r(ctx, 13, 7, 3, 1, m === 2 ? '#FFFFFF' : '#E040FB');
        });

        // 6. SLIME CUBE
        makeMob('mc_slime', 22, 22, (ctx, m) => {
            const sy = m === 1 ? 3 : (m === 2 ? 7 : 5);
            this.cube(ctx, 3, sy, 15, 14, 3, '#B2FF59', '#64DD17', '#33691E');
            this.r(ctx, 6, sy + 5, 3, 3, '#1B5E20'); this.r(ctx, 12, sy + 5, 3, 3, '#1B5E20');
            this.r(ctx, 9, sy + 9, 3, 2, '#1B5E20');
        });

        // 7. GHAST CUBE
        makeMob('mc_ghast', 26, 26, (ctx, m) => {
            this.cube(ctx, 4, 4, 17, 14, 3, '#FFFFFF', '#ECEFF1', '#B0BEC5');
            for (let tx = 5; tx <= 17; tx += 4) this.r(ctx, tx, 18, 2, m === 1 ? 7 : 5, '#CFD8DC');
            this.r(ctx, 7, 9, 3, 2, m === 2 ? '#FF1744' : '#37474F');
            this.r(ctx, 14, 9, 3, 2, m === 2 ? '#FF1744' : '#37474F');
            this.r(ctx, 10, 12, 4, m === 2 ? 4 : 2, '#FF5252');
        });

        // 8. BLAZE
        makeMob('mc_blaze', 24, 26, (ctx, m) => {
            this.cube(ctx, 7, 4, 9, 8, 2, '#FFF59D', '#FFB300', '#E65100');
            this.r(ctx, 9, 7, 2, 2, '#111111'); this.r(ctx, 13, 7, 2, 2, '#111111');
            const off = m === 1 ? 2 : 0;
            this.cube(ctx, 3 + off, 13, 3, 9, 1, '#FFEE58', '#FF9800', '#BF360C');
            this.cube(ctx, 10, 15, 3, 9, 1, '#FFEE58', '#FF7043', '#BF360C');
            this.cube(ctx, 17 - off, 13, 3, 9, 1, '#FFEE58', '#FF9800', '#BF360C');
        });

        // 9. WITCH
        makeMob('mc_witch', 24, 30, (ctx, m) => {
            this.cube(ctx, 6, 12, 10, 14, 2, '#6A1B9A', '#4A148C', '#1A0533');
            this.cube(ctx, 6, 5, 10, 7, 2, '#A1887F', '#D7CCC8', '#8D6E63');
            this.cube(ctx, 4, 4, 14, 2, 2, '#37474F', '#212121', '#000000');
            this.cube(ctx, 8, 1, 6, 4, 1, '#4A148C', '#212121', '#000000');
            if (m === 2) this.cube(ctx, 17, 11, 4, 5, 1, '#76FF03', '#64DD17', '#1B5E20');
        });

        // 10. PILLAGER
        makeMob('mc_pillager', 24, 30, (ctx, m) => {
            this.cube(ctx, 6, 20, 4, 9, 2, '#546E7A', '#37474F', '#263238');
            this.cube(ctx, 12, 20, 4, 9, 2, '#546E7A', '#37474F', '#263238');
            this.cube(ctx, 6, 11, 10, 9, 2, '#78909C', '#5D4037', '#3E2723');
            this.cube(ctx, 6, 4, 10, 7, 2, '#B0BEC5', '#90A4AE', '#546E7A');
            this.r(ctx, 8, 7, 2, 2, '#111111'); this.r(ctx, 12, 7, 2, 2, '#111111');
            this.cube(ctx, 16, m === 2 ? 12 : 14, 5, 3, 1, '#D7A561', '#795548', '#4E342E');
        });

        // 11. PHANTOM
        makeMob('mc_phantom', 28, 16, (ctx, m) => {
            const wy = m === 1 ? 3 : 6;
            this.cube(ctx, 1, wy, 9, 4, 1, '#3949AB', '#283593', '#1A237E');
            this.cube(ctx, 17, wy, 9, 4, 1, '#3949AB', '#283593', '#1A237E');
            this.cube(ctx, 9, 6, 8, 5, 2, '#5C6BC0', '#1A237E', '#000000');
            this.r(ctx, 10, 8, 2, 1, '#76FF03'); this.r(ctx, 14, 8, 2, 1, '#76FF03');
        });

        // 12. MAGMA CUBE
        makeMob('mc_magma_cube', 22, 22, (ctx, m) => {
            const sy = m === 1 ? 3 : 6;
            this.cube(ctx, 3, sy, 15, 14, 3, '#4E342E', '#212121', '#000000');
            this.r(ctx, 4, sy + 6, 13, 2, '#FF7043');
            this.r(ctx, 5, sy + 10, 11, 2, '#FFEE58');
            this.r(ctx, 6, sy + 3, 3, 2, '#FF5722'); this.r(ctx, 12, sy + 3, 3, 2, '#FF5722');
        });

        // 13. GUARDIAN
        makeMob('mc_guardian', 24, 24, (ctx, m) => {
            this.cube(ctx, 4, 5, 14, 13, 3, '#4DB6AC', '#00897B', '#004D40');
            this.r(ctx, 8, 9, 6, 5, '#FFFFFF');
            this.r(ctx, 10, 10, 3, 3, m === 2 ? '#FF1744' : '#FF7043');
            this.cube(ctx, 1, 9, 3, 3, 1, '#FF8A65', '#F4511E', '#BF360C');
            this.cube(ctx, 19, 9, 3, 3, 1, '#FF8A65', '#F4511E', '#BF360C');
        });

        // 14. PIGLIN
        makeMob('mc_piglin', 24, 30, (ctx, m) => {
            this.cube(ctx, 6, 20, 4, 9, 2, '#6D4C41', '#4E342E', '#3E2723');
            this.cube(ctx, 12, 20, 4, 9, 2, '#6D4C41', '#4E342E', '#3E2723');
            this.cube(ctx, 6, 11, 10, 9, 2, '#FFD54F', '#795548', '#4E342E');
            this.cube(ctx, 6, 4, 10, 7, 2, '#F48FB1', '#FFAB91', '#D81B60');
            this.r(ctx, 9, 8, 4, 2, '#F06292');
            this.r(ctx, 8, 6, 2, 1, '#FFFFFF'); this.r(ctx, 13, 6, 2, 1, '#FFFFFF');
            if (m === 2) this.cube(ctx, 17, 10, 4, 5, 1, '#FFF59D', '#FFD54F', '#FFA000');
        });

        // 15. WITHER BOSS
        makeMob('mc_wither', 30, 28, (ctx, m) => {
            this.cube(ctx, 12, 12, 6, 14, 2, '#546E7A', '#212121', '#000000');
            this.cube(ctx, 6, 14, 17, 3, 2, '#607D8B', '#37474F', '#111111');
            this.cube(ctx, 11, 4, 8, 8, 2, '#455A64', '#212121', '#000000');
            this.cube(ctx, 2, 7, 7, 7, 2, '#455A64', '#212121', '#000000');
            this.cube(ctx, 21, 7, 7, 7, 2, '#455A64', '#212121', '#000000');
            const eye = m === 2 ? '#00E5FF' : '#FFFFFF';
            this.r(ctx, 13, 7, 2, 1, eye); this.r(ctx, 16, 7, 2, 1, eye);
            this.r(ctx, 4, 10, 1, 1, eye); this.r(ctx, 7, 10, 1, 1, eye);
            this.r(ctx, 23, 10, 1, 1, eye); this.r(ctx, 26, 10, 1, 1, eye);
        });
    },

    genVoxelProjectiles(scene) {
        const make = (key, w, h, fn) => {
            const c = scene.textures.createCanvas(key, w, h);
            fn(c.getContext());
            c.refresh();
        };
        // Player Voxel Power Projectiles
        make('diamond_slash', 16, 10, (ctx) => {
            this.cube(ctx, 1, 3, 12, 5, 2, '#E0F7FA', '#00E5FF', '#00838F');
        });
        make('player_tnt', 12, 12, (ctx) => {
            this.cube(ctx, 1, 3, 9, 8, 2, '#FF8A80', '#D32F2F', '#9A0007');
            this.r(ctx, 1, 6, 9, 2, '#FFFFFF');
        });
        make('player_arrow', 14, 6, (ctx) => {
            this.r(ctx, 0, 2, 10, 2, '#8D6E63'); this.r(ctx, 9, 1, 5, 4, '#00E5FF');
            this.r(ctx, 0, 1, 3, 4, '#FFFFFF');
        });
        make('player_firework', 12, 10, (ctx) => {
            this.cube(ctx, 1, 3, 8, 5, 2, '#FFEE58', '#FF1744', '#B71C1C');
            this.r(ctx, 9, 4, 3, 2, '#FFFFFF');
        });
        make('player_nether_wave', 14, 12, (ctx) => {
            this.cube(ctx, 1, 3, 10, 8, 2, '#E040FB', '#6A1B9A', '#212121');
            this.r(ctx, 4, 5, 4, 3, '#FFD54F');
        });
        // Enemy Voxel Projectiles
        make('mc_arrow', 14, 6, (ctx) => {
            this.r(ctx, 0, 2, 10, 2, '#A1887F'); this.r(ctx, 10, 1, 4, 4, '#CFD8DC');
        });
        make('mc_pearl', 10, 10, (ctx) => {
            this.cube(ctx, 1, 3, 7, 6, 2, '#80DEEA', '#00897B', '#004D40');
        });
        make('mc_slimeball', 10, 10, (ctx) => {
            this.cube(ctx, 1, 3, 7, 6, 2, '#CCFF90', '#64DD17', '#33691E');
        });
        make('mc_fireball', 12, 12, (ctx) => {
            this.cube(ctx, 1, 3, 9, 8, 2, '#FFEE58', '#FF5722', '#BF360C');
        });
        make('mc_blaze_rod', 12, 5, (ctx) => {
            this.cube(ctx, 1, 1, 9, 3, 1, '#FFF59D', '#FF9800', '#E65100');
        });
        make('mc_potion', 10, 12, (ctx) => {
            this.cube(ctx, 1, 4, 7, 7, 2, '#E040FB', '#7B1FA2', '#4A148C');
            this.r(ctx, 3, 2, 3, 2, '#FFFFFF');
        });
        make('mc_bolt', 12, 5, (ctx) => {
            this.r(ctx, 0, 1, 8, 3, '#546E7A'); this.r(ctx, 8, 1, 4, 3, '#FFD54F');
        });
        make('mc_laser', 16, 6, (ctx) => {
            this.r(ctx, 0, 1, 16, 4, '#00E5FF'); this.r(ctx, 0, 2, 16, 2, '#FFFFFF');
        });
        make('mc_gold_axe', 10, 10, (ctx) => {
            this.r(ctx, 4, 3, 2, 7, '#6D4C41'); this.cube(ctx, 1, 1, 7, 4, 1, '#FFF59D', '#FFD54F', '#FFA000');
        });
        make('mc_wither_skull', 12, 12, (ctx) => {
            this.cube(ctx, 1, 3, 9, 8, 2, '#546E7A', '#212121', '#000000');
            this.r(ctx, 3, 6, 2, 1, '#00E5FF'); this.r(ctx, 7, 6, 2, 1, '#00E5FF');
        });
    }
};

// ==================== PETS DATA & PERSISTENCE (20 MASCOTAS) ====================
const PETS_DATA = [
    // WORLD 1: PRIMAVERA (Niveles 1-5)
    {
        id: 'golden',
        level: 1,
        name: 'Perro Golden',
        world: 'Primavera',
        animType: 'tail_wag_hop',
        animLabel: 'Salto alegre y cola veloz',
        desc: 'Mueve su cola dorada sin parar y da saltitos felices con ladridos.',
        color: '#F4A261',
        emote: '🐶 ¡Guau!'
    },
    {
        id: 'shihtzu',
        level: 2,
        name: 'Perro Shih Tzu',
        world: 'Primavera',
        animType: 'bow_spin',
        animLabel: 'Giro coqueto 360°',
        desc: 'Trota con su moñito rosa y gira sobre sí mismo con destellos.',
        color: '#FF85A1',
        emote: '🎀 ¡Arf!'
    },
    {
        id: 'goldcat',
        level: 3,
        name: 'Gato Dorado',
        world: 'Primavera',
        animType: 'catwalk_wave',
        animLabel: 'Paso felino y patita de suerte',
        desc: 'Camina elegante, levanta su patita dorada y brilla como oro.',
        color: '#FFD700',
        emote: '🐱 ✨Miau'
    },
    {
        id: 'fox',
        level: 4,
        name: 'Zorro',
        world: 'Primavera',
        animType: 'stalk_pounce',
        animLabel: 'Acecho sigiloso y brinco en arco',
        desc: 'Se agacha como en el bosque y salta en arcos ágiles con su cola esponjosa.',
        color: '#FF6B35',
        emote: '🦊 ¡Yip!'
    },
    {
        id: 'squirrel_pet',
        level: 5,
        name: 'Ardilla Mágica',
        world: 'Primavera',
        animType: 'scamper_glide',
        animLabel: 'Correteo veloz y planeo aéreo',
        desc: 'Corre a toda prisa, sube en espiral y planea abrazando su bellota.',
        color: '#D2691E',
        emote: '🐿️ ¡Chik!'
    },

    // WORLD 2: PARQUE (Niveles 6-10)
    {
        id: 'cupcake_pet',
        level: 6,
        name: 'Cupcake con Ojos',
        world: 'Parque',
        animType: 'jelly_squash',
        animLabel: 'Rebote gelatinoso y vela viva',
        desc: 'Se aplasta y estira como gelatina mientras parpadea y chispea su velita.',
        color: '#FF69B4',
        emote: '🧁 ✨'
    },
    {
        id: 'spongebob',
        level: 7,
        name: 'Bob Esponja',
        world: 'Parque',
        animType: 'sponge_bubbles',
        animLabel: 'Sopla burbujas y se estruja',
        desc: 'Baila feliz, se exprime como esponja y sopla burbujas flotantes.',
        color: '#FFEB3B',
        emote: '🧽 ¡Estoy listo!'
    },
    {
        id: 'patrick',
        level: 8,
        name: 'Patricio',
        world: 'Parque',
        animType: 'starfish_somersault',
        animLabel: 'Voltereta y panzazo estelar',
        desc: 'Camina distraído, da una voltereta en el aire y cae panza abajo.',
        color: '#FF8A80',
        emote: '⭐ ¿Qué?'
    },
    {
        id: 'gary',
        level: 9,
        name: 'Gary el Caracol',
        world: 'Parque',
        animType: 'snail_slime_peek',
        animLabel: 'Desliza baba brillante y se esconde',
        desc: 'Deja un rastro brillante, mueve sus ojitos y se asoma de su caparazón.',
        color: '#4DD0E1',
        emote: '🐌 Miau~'
    },
    {
        id: 'tungtung',
        level: 10,
        name: 'Tung Tung Tung Sahur',
        world: 'Parque',
        animType: 'drum_march_swing',
        animLabel: 'Marcha rítmica con bate de tambor',
        desc: 'Marcha rígido al ritmo de TUNG TUNG TUNG golpeando con su bate.',
        color: '#C68B59',
        emote: '🪵 ¡TUNG!'
    },

    // WORLD 3: NIEVE (Niveles 11-15)
    {
        id: 'penguin_pet',
        level: 11,
        name: 'Pingüinito',
        world: 'Nieve',
        animType: 'waddle_belly_slide',
        animLabel: 'Bamboleo y deslizamiento de panza',
        desc: 'Aletea con pasitos cortos y luego se desliza veloz sobre su pancita.',
        color: '#81D4FA',
        emote: '🐧 ¡Noot!'
    },
    {
        id: 'polarbear_pet',
        level: 12,
        name: 'Osito Polar',
        world: 'Nieve',
        animType: 'cub_tumble_wave',
        animLabel: 'Rodada nevada y saludo en dos patas',
        desc: 'Rueda como bolita de nieve y se levanta a saludar con sus patitas.',
        color: '#E1F5FE',
        emote: '🐻‍❄️ ¡Grrr!'
    },
    {
        id: 'axolotl',
        level: 13,
        name: 'Ajolote Místico',
        world: 'Nieve',
        animType: 'mystic_levitate',
        animLabel: 'Levitación astral en onda cósmica',
        desc: 'Flota mágicamente por el aire agitando sus branquias brillantes con polvo estelar.',
        color: '#E040FB',
        emote: '✨ ~Blub~'
    },
    {
        id: 'jigglypuff',
        level: 14,
        name: 'Jigglypuff',
        world: 'Nieve',
        animType: 'puff_sing',
        animLabel: 'Se infla como globo y canta notas',
        desc: 'Flota cantando melodías mágicas mientras se infla con sus notas musicales.',
        color: '#F48FB1',
        emote: '🎵 ♪♫'
    },
    {
        id: 'capybara',
        level: 15,
        name: 'Capibara Zen',
        world: 'Nieve',
        animType: 'zen_tangerine_chill',
        animLabel: 'Paseo sereno con mandarina en equilibrio',
        desc: 'Camina tranquilo equilibrando una mandarina y descansa con aura zen.',
        color: '#A1887F',
        emote: '🍊 Zen...'
    },

    // WORLD 4: DESIERTO (Niveles 16-20)
    {
        id: 'camel_pet',
        level: 16,
        name: 'Camellito',
        world: 'Desierto',
        animType: 'camel_lope',
        animLabel: 'Trote ondulado del desierto',
        desc: 'Camina con paso rítmico balanceando su cuello y levantando arena dorada.',
        color: '#E6B86A',
        emote: '🐪 ¡Hmph!'
    },
    {
        id: 'eevee',
        level: 17,
        name: 'Eevee',
        world: 'Desierto',
        animType: 'zigzag_prance',
        animLabel: 'Brinco en ocho y orejas alertas',
        desc: 'Salta haciendo giros en ocho agitando su esponjosa cola brillante.',
        color: '#C89B6E',
        emote: '🦊 ¡Vee!'
    },
    {
        id: 'charmander',
        level: 18,
        name: 'Charmander',
        world: 'Desierto',
        animType: 'flame_dance',
        animLabel: 'Danza ardiente con cola en llamas',
        desc: 'Salta con energía mientras la llama de su cola chisporrotea sin parar.',
        color: '#FF7043',
        emote: '🔥 ¡Char!'
    },
    {
        id: 'tralalero',
        level: 19,
        name: 'Tralalero Tralala',
        world: 'Desierto',
        animType: 'sneaker_moonwalk',
        animLabel: 'Moonwalk veloz con tenis azules',
        desc: 'Presume sus tenis azules haciendo pasos rápidos y salpicando agua.',
        color: '#29B6F6',
        emote: '🦈👟 ¡Tralala!'
    },
    {
        id: 'pikachu',
        level: 20,
        name: 'Pikachu',
        world: 'Desierto',
        animType: 'electric_dash',
        animLabel: 'Impulso eléctrico y chispazo',
        desc: 'Corre en destellos veloces y recarga sus mejillas lanzando chispas.',
        color: '#FFEE58',
        emote: '⚡ ¡Pika!'
    }
];

const PetStorage = {
    STORAGE_KEY: 'loveboy_pets_save_v2',

    load() {
        try {
            const raw = localStorage.getItem(this.STORAGE_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                return {
                    unlocked: Array.isArray(parsed.unlocked) ? parsed.unlocked : [],
                    equipped: typeof parsed.equipped === 'string' ? parsed.equipped : null,
                    highestLevel: typeof parsed.highestLevel === 'number' ? parsed.highestLevel : 1
                };
            }
        } catch (e) {
            // Fallback gracefully if storage is restricted
        }
        return { unlocked: [], equipped: null, highestLevel: 1 };
    },

    save(data) {
        try {
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify({
                unlocked: data.unlocked || [],
                equipped: data.equipped || null,
                highestLevel: data.highestLevel || 1
            }));
        } catch (e) {
            // Ignore storage errors
        }
    },

    syncRegistry(registry) {
        const saved = this.load();
        const unlocked = registry.get('unlockedPets') || saved.unlocked;
        const equipped = registry.has('equippedPet') ? registry.get('equippedPet') : saved.equipped;
        const highestLevel = Math.max(registry.get('highestLevel') || 1, saved.highestLevel || 1);
        registry.set('unlockedPets', unlocked);
        registry.set('equippedPet', equipped);
        registry.set('highestLevel', highestLevel);
        return { unlocked, equipped, highestLevel };
    },

    unlockForLevel(registry, levelNum) {
        const pet = PETS_DATA.find(p => p.level === levelNum);
        if (!pet) return null;

        const unlocked = [...(registry.get('unlockedPets') || [])];
        const isNew = !unlocked.includes(pet.id);
        if (isNew) {
            unlocked.push(pet.id);
        }
        const highestLevel = Math.max(registry.get('highestLevel') || 1, Math.min(20, levelNum + 1));

        // Auto-equip newly unlocked pet so the player can immediately enjoy its unique animation
        registry.set('unlockedPets', unlocked);
        registry.set('equippedPet', pet.id);
        registry.set('highestLevel', highestLevel);

        this.save({ unlocked, equipped: pet.id, highestLevel });
        return { pet, isNew };
    },

    equip(registry, petId) {
        const unlocked = registry.get('unlockedPets') || [];
        const nextEquipped = (petId && unlocked.includes(petId)) ? petId : null;
        registry.set('equippedPet', nextEquipped);
        this.save({
            unlocked,
            equipped: nextEquipped,
            highestLevel: registry.get('highestLevel') || 1
        });
        return nextEquipped;
    }
};

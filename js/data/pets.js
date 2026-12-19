// ==================== PETS DATA & PERSISTENCE (46 MASCOTAS) ====================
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
    },

    // WORLD 5: LOS SIMPSON / SPRINGFIELD (Niveles 21-28 - 8 Mascotas)
    {
        id: 'santashlittlehelper',
        level: 21,
        name: 'Ayudante de Santa',
        world: 'Springfield',
        animType: 'greyhound_zoom',
        animLabel: 'Carrera galgo y salto por hueso',
        desc: 'El fiel galgo de los Simpson corre veloz y salta feliz tras su huesito.',
        color: '#A16E44',
        emote: '🦴 ¡Woof!'
    },
    {
        id: 'snowball2',
        level: 22,
        name: 'Bola de Nieve II',
        world: 'Springfield',
        animType: 'blackcat_pounce_arch',
        animLabel: 'Lomo erizado y zarpazo felino',
        desc: 'El gatito negro de Lisa arquea el lomo y lanza zarpazos juguetones.',
        color: '#424242',
        emote: '🐈‍⬛ ¡Miau!'
    },
    {
        id: 'spiderpig',
        level: 23,
        name: 'Puerco Araña',
        world: 'Springfield',
        animType: 'spiderpig_ceiling_walk',
        animLabel: 'Camina boca arriba en telaraña',
        desc: 'El cerdito héroe de Homero lanza telaraña y camina de cabeza por el techo.',
        color: '#FF80AB',
        emote: '🐷🕸️ ¡Oink!'
    },
    {
        id: 'blinky',
        level: 24,
        name: 'Blinky (3 Ojos)',
        world: 'Springfield',
        animType: 'three_eye_swim',
        animLabel: 'Nado radiactivo con 3 ojos',
        desc: 'El famoso pez naranja de Springfield nada parpadeando sus tres ojos.',
        color: '#FF7043',
        emote: '🐟☢️ ¡Glub!'
    },
    {
        id: 'homer_pet',
        level: 25,
        name: 'Mini Homero',
        world: 'Springfield',
        animType: 'homer_donut_chase',
        animLabel: 'Persigue y muerde rosquilla rosa',
        desc: 'Mini Homero persigue babeando una dona rosa flotante: ¡Mmm... rosquillas!',
        color: '#FDD835',
        emote: '🍩 ¡D’oh!'
    },
    {
        id: 'ralph_pet',
        level: 26,
        name: 'Mini Ralph Wiggum',
        world: 'Springfield',
        animType: 'ralph_crayon_dance',
        animLabel: 'Baile distraído con crayón mágico',
        desc: 'Mini Ralph salta alegre agitando su crayón rojo y soltando chispas.',
        color: '#4FC3F7',
        emote: '🖍️ ¡Soy un unicornio!'
    },
    {
        id: 'itchy_pet',
        level: 27,
        name: 'Itchy (Tomy)',
        world: 'Springfield',
        animType: 'itchy_mallet_dance',
        animLabel: 'Rebote caricatura con mazo de madera',
        desc: 'El ratón travieso de Springfield gira en el aire jugando con su martillo gigante.',
        color: '#29B6F6',
        emote: '🔨 ¡Jejeje!'
    },
    {
        id: 'bart_pet',
        level: 28,
        name: 'Mini Bart Skate',
        world: 'Springfield',
        animType: 'bart_kickflip',
        animLabel: 'Kickflip 360° en patineta verde',
        desc: 'Mini Bart patina veloz haciendo trucos en el aire: ¡Ay caramba!',
        color: '#FF7043',
        emote: '🛹 ¡Ay caramba!'
    },

    // WORLD 6: POKÉMON (Niveles 29-38 - 10 Mascotas Pokémon)
    {
        id: 'bulbasaur_pet',
        level: 29,
        name: 'Bulbasaur',
        world: 'Pokémon',
        animType: 'vine_whip_bloom',
        animLabel: 'Látigo cepa y esporas solares',
        desc: 'Saca sus lianas verdes al caminar y su bulbo brilla liberando esporas.',
        color: '#66BB6A',
        emote: '🌿 ¡Bulba!'
    },
    {
        id: 'squirtle_pet',
        level: 30,
        name: 'Squirtle',
        world: 'Pokémon',
        animType: 'shell_spin_splash',
        animLabel: 'Giro en caparazón y burbujas',
        desc: 'Gira a toda velocidad dentro de su caparazón salpicando gotitas de agua.',
        color: '#4FC3F7',
        emote: '💧 ¡Squirtle!'
    },
    {
        id: 'rattata_pet',
        level: 31,
        name: 'Rattata',
        world: 'Pokémon',
        animType: 'hyper_fang_dash',
        animLabel: 'Ataque rápido y mordisqueo',
        desc: 'Corre haciendo quiebros veloces y mueve sus bigotes con energía.',
        color: '#AB47BC',
        emote: '⚡ ¡Ratta!'
    },
    {
        id: 'koffing_pet',
        level: 32,
        name: 'Koffing',
        world: 'Pokémon',
        animType: 'toxic_puff_float',
        animLabel: 'Flotación risueña con humo pastel',
        desc: 'Flota en el aire muy feliz soltando nubecitas moradas inofensivas.',
        color: '#BA68C8',
        emote: '💨 ¡Koff!'
    },
    {
        id: 'geodude_pet',
        level: 33,
        name: 'Geodude',
        world: 'Pokémon',
        animType: 'boulder_flex_hover',
        animLabel: 'Levita presumiendo sus músculos',
        desc: 'Flota en el aire golpeando sus puños de roca con chispas minerales.',
        color: '#A1887F',
        emote: '🪨 ¡Geo!'
    },
    {
        id: 'voltorb_pet',
        level: 34,
        name: 'Voltorb',
        world: 'Pokémon',
        animType: 'pokeball_roll_zap',
        animLabel: 'Rodada 360° y chispazo estático',
        desc: 'Rueda sin parar como una Pokébola y salta soltando chispitas eléctricas.',
        color: '#EF5350',
        emote: '⚡ ¡Volt!'
    },
    {
        id: 'gastly_pet',
        level: 35,
        name: 'Gastly',
        world: 'Pokémon',
        animType: 'ghost_phase_orbit',
        animLabel: 'Desvanecimiento fantasma orbital',
        desc: 'Se vuelve semitransparente flotando en círculos rodeado de niebla espectral.',
        color: '#7E57C2',
        emote: '👻 ¡Gas!'
    },
    {
        id: 'machop_pet',
        level: 36,
        name: 'Machop',
        world: 'Pokémon',
        animType: 'karate_chop_train',
        animLabel: 'Entrenamiento con golpes karate',
        desc: 'Practica combinaciones rápidas de puñetazos y patadas con chispas.',
        color: '#90A4AE',
        emote: '🥋 ¡Chop!'
    },
    {
        id: 'magmar_pet',
        level: 37,
        name: 'Magmar',
        world: 'Pokémon',
        animType: 'ember_flare_dance',
        animLabel: 'Danza ígnea con llamaradas',
        desc: 'Baila con energía mientras su cola y frente lanzan brasas brillantes.',
        color: '#FF7043',
        emote: '🔥 ¡Magmar!'
    },
    {
        id: 'mewtwo_pet',
        level: 38,
        name: 'Mewtwo',
        world: 'Pokémon',
        animType: 'telekinetic_aura',
        animLabel: 'Levitación telequinética psíquica',
        desc: 'Flota majestuoso cruzado de brazos con un aura psíquica violeta.',
        color: '#CE93D8',
        emote: '🔮 ¡Psi!'
    },

    // WORLD 7: JOJO'S BIZARRE ADVENTURE (Niveles 39-46 - 8 Mascotas Stand!)
    {
        id: 'the_world_pet',
        level: 39,
        name: 'Stand: The World',
        world: "JoJo's",
        animType: 'time_stop_aura',
        animLabel: 'Aura dorada y ondas ZA WARUDO',
        desc: 'Flota con armadura dorada emitiendo anillos temporales de ¡ZA WARUDO!.',
        color: '#FFD54F',
        emote: '⏱️ ¡ZA WARUDO!'
    },
    {
        id: 'star_platinum_pet',
        level: 40,
        name: 'Stand: Star Platinum',
        world: "JoJo's",
        animType: 'ora_punch_flurry',
        animLabel: 'Ráfaga veloz de puños ¡ORA ORA!',
        desc: 'Se lanza hacia adelante soltando ráfagas veloces de puños estelares.',
        color: '#AB47BC',
        emote: '👊 ¡ORA ORA!'
    },
    {
        id: 'killer_queen_pet',
        level: 41,
        name: 'Stand: Killer Queen',
        world: "JoJo's",
        animType: 'bomb_click_detonate',
        animLabel: 'Chasquido detonador rosa-dorado',
        desc: 'Presiona su pulgar activando chispazos festivos sin causar daño.',
        color: '#F48FB1',
        emote: '💥 ¡Click!'
    },
    {
        id: 'gold_experience_pet',
        level: 42,
        name: 'Stand: Gold Experience',
        world: "JoJo's",
        animType: 'life_bloom_float',
        animLabel: 'Vuelo dorado con mariposas vivas',
        desc: 'Levita con brillo dorado invocando mariposas luminosas y flores.',
        color: '#FFEE58',
        emote: '🦋 ¡Muda!'
    },
    {
        id: 'king_crimson_pet',
        level: 43,
        name: 'Stand: King Crimson',
        world: "JoJo's",
        animType: 'time_erase_glitch',
        animLabel: 'Salto temporal carmesí Epitaph',
        desc: 'Parpadea saltando en el tiempo con destellos carmesíes de Epitaph.',
        color: '#EF5350',
        emote: '👁️ ¡Skip!'
    },
    {
        id: 'silver_chariot_pet',
        level: 44,
        name: 'Stand: Silver Chariot',
        world: "JoJo's",
        animType: 'chariot_rapier_dash',
        animLabel: 'Estocadas veloces con estoque plateado',
        desc: 'Lanza esgrimas relámpago dejando estelas brillantes en el aire.',
        color: '#CFD8DC',
        emote: '⚔️ ¡Hora hora!'
    },
    {
        id: 'crazy_diamond_pet',
        level: 45,
        name: 'Stand: Crazy Diamond',
        world: "JoJo's",
        animType: 'crazy_dora_heal',
        animLabel: 'Puños DORARARA y corazones curativos',
        desc: 'Brilla en rosa y celeste lanzando ráfagas con corazones restauradores.',
        color: '#F48FB1',
        emote: '💎 ¡Dorarara!'
    },
    {
        id: 'sticky_fingers_pet',
        level: 46,
        name: 'Stand: Sticky Fingers',
        world: "JoJo's",
        animType: 'sticky_zipper_portal',
        animLabel: 'Portal de cremallera y saludo Ari!',
        desc: 'Abre cremalleras azules en el aire y reaparece con un destello dorado.',
        color: '#42A5F5',
        emote: '🤐 ¡Arrivederci!'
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
                    highestLevel: typeof parsed.highestLevel === 'number' ? parsed.highestLevel : 1,
                    infiniteBest: typeof parsed.infiniteBest === 'number' ? parsed.infiniteBest : 0
                };
            }
        } catch (e) {
            // Fallback gracefully if storage is restricted
        }
        return { unlocked: [], equipped: null, highestLevel: 1, infiniteBest: 0 };
    },

    save(data) {
        try {
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify({
                unlocked: data.unlocked || [],
                equipped: data.equipped || null,
                highestLevel: data.highestLevel || 1,
                infiniteBest: data.infiniteBest || 0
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
        const infiniteBest = Math.max(registry.get('infiniteBest') || 0, saved.infiniteBest || 0);
        registry.set('unlockedPets', unlocked);
        registry.set('equippedPet', equipped);
        registry.set('highestLevel', highestLevel);
        registry.set('infiniteBest', infiniteBest);
        return { unlocked, equipped, highestLevel, infiniteBest };
    },

    unlockForLevel(registry, levelNum) {
        const pet = PETS_DATA.find(p => p.level === levelNum);
        if (!pet) return null;

        const unlocked = [...(registry.get('unlockedPets') || [])];
        const isNew = !unlocked.includes(pet.id);
        if (isNew) {
            unlocked.push(pet.id);
        }
        const highestLevel = Math.max(registry.get('highestLevel') || 1, Math.min(PETS_DATA.length, levelNum + 1));

        // Auto-equip newly unlocked pet so the player can immediately enjoy its unique animation
        registry.set('unlockedPets', unlocked);
        registry.set('equippedPet', pet.id);
        registry.set('highestLevel', highestLevel);

        this.save({
            unlocked,
            equipped: pet.id,
            highestLevel,
            infiniteBest: registry.get('infiniteBest') || 0
        });
        return { pet, isNew };
    },

    equip(registry, petId) {
        const unlocked = registry.get('unlockedPets') || [];
        const nextEquipped = (petId && unlocked.includes(petId)) ? petId : null;
        registry.set('equippedPet', nextEquipped);
        this.save({
            unlocked,
            equipped: nextEquipped,
            highestLevel: registry.get('highestLevel') || 1,
            infiniteBest: registry.get('infiniteBest') || 0
        });
        return nextEquipped;
    },

    updateInfiniteBest(registry, stage) {
        const prev = registry.get('infiniteBest') || 0;
        const best = Math.max(prev, stage);
        registry.set('infiniteBest', best);
        this.save({
            unlocked: registry.get('unlockedPets') || [],
            equipped: registry.get('equippedPet') || null,
            highestLevel: registry.get('highestLevel') || 1,
            infiniteBest: best
        });
        return best;
    }
};

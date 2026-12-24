class CardScene extends Phaser.Scene {
    constructor() {
        super('CardScene');
    }

    create() {
        const level = this.registry.get('currentLevel') || 1;
        const score = this.registry.get('score') || 0;
        this.petUpdater = null;

        const unlockResult = (typeof PetStorage !== 'undefined')
            ? PetStorage.unlockForLevel(this.registry, level)
            : null;
        const unlockedCount = (this.registry.get('unlockedPets') || []).length;
        const totalPets = typeof PETS_DATA !== 'undefined' ? PETS_DATA.length : 106;

        this.cameras.main.setBackgroundColor('#0d0d1a');

        for (let i = 0; i < 60; i++) {
            const star = this.add.circle(
                Phaser.Math.Between(10, 790), Phaser.Math.Between(10, 590),
                Phaser.Math.Between(1, 2), 0xFFFFFF, Phaser.Math.FloatBetween(0.3, 0.9)
            );
            this.tweens.add({ targets: star, alpha: Phaser.Math.FloatBetween(0.1, 0.5), duration: Phaser.Math.Between(1000, 3000), yoyo: true, repeat: -1 });
        }

        const frame = this.add.rectangle(400, 300, 730, 540, 0x000000, 0.0);
        frame.setStrokeStyle(2, 0xFF69B4, 0.6);

        [[62, 54], [738, 54], [62, 546], [738, 546]].forEach(c => {
            const h = this.add.image(c[0], c[1], 'heart').setScale(3);
            this.tweens.add({ targets: h, scale: 3.5, duration: 800, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
        });

        const lvlObj = LEVEL_DATA[level - 1] || { world: 1 };
        const wInfo = (typeof WORLD_INFO !== 'undefined' && WORLD_INFO[lvlObj.world]) ? WORLD_INFO[lvlObj.world] : { icon: '🌸', name: 'Primavera' };
        this.add.text(400, 62, `${wInfo.icon} ${wInfo.name} - Nivel ${level}`, {
            fontSize: '20px', fill: '#FFD700', fontFamily: 'Georgia, serif', fontStyle: 'bold'
        }).setOrigin(0.5);

        const cardX = unlockResult ? 255 : 400;
        const cardImg = this.add.image(cardX, 222, 'card_img');
        cardImg.setScale(Math.min(230 / cardImg.width, 220 / cardImg.height));

        const glow = this.add.rectangle(cardX, 222, 246, 232, 0xFF69B4, 0.0);
        glow.setStrokeStyle(3, 0xFF69B4, 0.45);
        this.tweens.add({ targets: glow, strokeAlpha: 0.12, duration: 1500, yoyo: true, repeat: -1 });

        if (unlockResult && unlockResult.pet) {
            const pet = unlockResult.pet;
            const petBox = this.add.rectangle(545, 222, 240, 232, 0x161b33, 0.92);
            petBox.setStrokeStyle(2, 0xFFD700, 0.8);

            const badgeText = unlockResult.isNew ? '🎉 ¡NUEVA MASCOTA!' : '🐾 ¡MASCOTA EQUIPADA!';
            this.add.text(545, 124, badgeText, { fontSize: '13px', fill: '#FFD700', fontFamily: 'Arial', fontStyle: 'bold' }).setOrigin(0.5);

            const petSpr = this.add.sprite(545, 200, `${pet.id}_0`).setDepth(5);
            this.petUpdater = PetAnimator.createPreviewBehavior(this, petSpr, pet, 545, 200, 3.8);

            this.add.text(545, 266, pet.name, { fontSize: '16px', fill: '#FFFFFF', fontFamily: 'Arial', fontStyle: 'bold' }).setOrigin(0.5);
            this.add.text(545, 288, `✨ ${pet.animLabel}`, { fontSize: '10px', fill: '#FF80AB', fontFamily: 'Arial', align: 'center', wordWrap: { width: 220 } }).setOrigin(0.5);
            this.add.text(545, 314, `Colección: ${unlockedCount}/${totalPets}`, { fontSize: '11px', fill: '#81D4FA', fontFamily: 'Arial', fontStyle: 'bold' }).setOrigin(0.5);
        }

        // ==================== POEMS (46 NIVELES) ====================
        const poems = [
            // Primavera (1-5)
            '"Cada paso que doy en este camino\nes un paso más cerca de ti.\nEres mi destino, mi primavera eterna."',
            '"En el jardín secreto de mi corazón\nsolo crecen flores con tu nombre.\nCada pétalo susurra: te amo."',
            '"Ni los bosques más encantados\ntienen la magia que hay en tus ojos.\nEres mi hechizo favorito."',
            '"Como cascada de flores caes\nsobre mi mundo gris,\nllenándolo todo de color y de ti."',
            '"Bajo el gran cerezo, te esperé.\nY cuando llegaste, entendí\nque toda espera vale la pena por ti."',
            // Parque (6-10)
            '"El atardecer del parque me recuerda\nel color de tu sonrisa.\nCada día contigo es un regalo."',
            '"En la fuente de los deseos\npedí solo una cosa:\nmás días para amarte."',
            '"Las luces de la noche brillan,\npero ninguna como tú.\nEres mi estrella más hermosa."',
            '"En el jardín de las estrellas\nescribí tu nombre en el cielo.\nPara que el universo sepa que eres mía."',
            '"Este parque guarda nuestras risas,\nnuestros abrazos y promesas.\nContigo todo es hogar."',
            // Nieve (11-15)
            '"Aunque caiga la nieve fría,\ntu abrazo es mi abrigo eterno,\nmi refugio más cálido."',
            '"En el cristal del glaciar veo\nel brillo puro de tu alma,\ntan único como cada copo."',
            '"Por los senderos blancos camino\nsabiendo que al final siempre\nme espera tu sonrisa."',
            '"Ni la aurora polar más brillante\nse compara con la luz\nque traes a mi vida."',
            '"En la cima más alta del invierno\ngrito al cielo cuánto te amo.\nMi corazón late solo por ti."',
            // Desierto (16-20)
            '"Bajo el sol dorado de las dunas\nmi amor crece infinito\ncomo cada grano de arena."',
            '"Eres mi oasis escondido,\nla calma dulce en medio\nde cualquier tormenta."',
            '"Ningún obstáculo del desierto\npuede frenar las ganas que tengo\nde estar siempre contigo."',
            '"Como antiguas pirámides firmes,\nasí de eterno es lo que siento\npor ti cada día."',
            '"En cada grano del desierto\nhay un te amo guardado\npara dártelo hoy y siempre."',
            // Springfield / Los Simpson (21-28)
            '"Hasta en Avenida Evergreen\ncualquier día contigo es mejor\nque una rosquilla gigante."',
            '"Ni el Kwik-E-Mart ni Taberna de Moe\ntienen algo tan valioso\ncomo un solo abrazo tuyo."',
            '"¡Ay caramba! Qué suerte tengo\nde caminar contigo en cada nivel\ny reír juntos sin parar."',
            '"Brillas más fuerte que toda\nla Planta Nuclear de Springfield\ncuando sonríes para mí."',
            '"En la Escuela Primaria aprendí\nuna sola lección verdadera:\nque mi corazón siempre es tuyo."',
            '"Ni el mejor invento del Prof. Frink\npodría medir cuánto crece\nmi amor por ti cada día."',
            '"En el Estadio de Isótopos grito\nque eres mi campeona favorita\ny la alegría de toda mi vida."',
            '"¡Mmm... amor eterno!\nHasta en el Monorriel de Springfield\nmi destino siempre llega a ti."',
            // Pokémon (29-38)
            '"Como un primer Pokémon elegido,\ntú eres mi compañera favorita\npara toda la aventura."',
            '"Junto al Lago Celeste descubrí\nque mi felicidad tiene un nombre,\ny ese nombre eres tú."',
            '"Ni un Ataque Rápido alcanza\nla velocidad con que late\nmi corazón cuando te veo."',
            '"Incluso entre nubes y misterios,\ntu amor siempre me guía\ncomo una estrella en la ruta."',
            '"Tan firme como la roca es\nlo que construimos juntos\ncon cada risa y cada paso."',
            '"Haces saltar chispas de alegría\nen mi vida entera cada vez\nque tomas mi mano."',
            '"Ni en la Torre Lavanda podría\nolvidar la luz mágica\nque iluminas en mis días."',
            '"Cada reto superado contigo\nnos vuelve más fuertes,\nmás unidos y más felices."',
            '"Arde en mi pecho una llama\nque nunca se apaga:\nes mi amor sincero por ti."',
            '"Hasta frente a un Pokémon legendario,\nnuestro cariño es la fuerza\nmás invencible de todas."',
            // JoJo's Bizarre Adventure (39-46)
            '"Si tuviera el poder de detener el tiempo,\nlo pausaría justo en el instante\nen que te abrazo fuerte."',
            '"¡ORA ORA ORA! Así defiendo\ncada sueño nuestro para verte\nsiempre feliz a mi lado."',
            '"Eres mi destino dorado,\nuna aventura extraordinaria\nque volvería a elegir mil veces."',
            '"Como Viento Dorado florece\ncada momento que comparto contigo,\nlleno de vida y de magia."',
            '"Con Sticky Fingers abro paso\nhasta tu sonrisa luminosa,\nsin importar los obstáculos."',
            '"¡Hora, hora, hora! Ni el acero\nmás rápido supera la fuerza\nde este amor tan sincero."',
            '"Con Crazy Diamond restauraría\ncualquier tristeza para dejar\nsolo paz en tu corazón."',
            '"Ni el Coliseo del Tiempo\nse compara a la eternidad\nque siento cuando te abrazo."',
            // Mario (47-66)
            '"Como un Super Champiñón,\ntu sonrisa hace mi corazón\ncrecer más y más cada día."',
            '"En estas colinas verdes\nme basta un segundo contigo\npara ganar mil estrellas."',
            '"No necesito tuberías Warp\nporque mi camino siempre\nme lleva directo hacia ti."',
            '"Eres mi Flor de Fuego:\nllenas de luz y calor\ncada paso que doy."',
            '"Si me das una Super Estrella,\nla usaría para protegerte\nen cada nivel de la vida."',
            '"Con la Hoja Tanooki volaría\nhasta las nubes más altas\nsolo para verte sonreír."',
            '"Ni la Mansión Boo da miedo\ncuando caminas a mi lado\ntomándome de la mano."',
            '"Cada moneda que recojo\nguarda un deseo bonito:\nseguir siempre junto a ti."',
            '"Entre castillos y puentes,\nmi verdadero reino eres tú,\nmi princesa favorita."',
            '"Ni Lakitu desde su nube\nvería un cielo tan bonito\ncomo el brillo de tus ojos."',
            '"Como un Destello fiel,\nquiero iluminar tus noches\ncon ternura infinita."',
            '"Con Yoshi saltaría mares\ny montañas sin cansarme\npor llegar hasta tu risa."',
            '"Eres la estrella dorada\nque corona mi aventura\ncon magia y alegría."',
            '"Ni mil Bob-ombs frenan\nlas ganas tan gigantes\nde decirte cuánto te amo."',
            '"Con la Flor de Hielo pausaría\ncualquier instante triste\npara dejarte solo paz."',
            '"Hasta en el pico más alto,\nmi corazón sigue gritando\nque siempre te elijo a ti."',
            '"Como Cappy en Odyssey,\nmi pensamiento siempre vuelve\nfeliz a tu corazón."',
            '"Ningún Thwomp derriba\nlo fuerte y hermoso\nque construimos juntos."',
            '"Cerca del puente de lava,\ntu abrazo sigue siendo\nmi lugar favorito del mundo."',
            '"¡Super victoria! Al final\ndel castillo siempre estás tú,\nmi mayor tesoro."',
            // Minecraft (67-86)
            '"Bloque a bloque construimos\nel mundo más bonito,\nhecho de risas y cariño."',
            '"Ni el diamante más raro\nbrilla tan intensamente\ncomo tu hermosa sonrisa."',
            '"En la llanura de cubos\neres el paisaje más dulce\nque mis ojos han visto."',
            '"Como una antorcha cálida,\ntu voz ilumina siempre\nhasta la cueva más oscura."',
            '"Si pudiera craftear felicidad,\nla única receta serías tú\na mi lado cada día."',
            '"Con mi lobito fiel recorro\ncada bioma soñando\ncon mil aventuras contigo."',
            '"Ni una explosión Creeper\npodría romper el amor\nque guardo para ti."',
            '"Con alas Élitros volaría\npor encima de las nubes\ncuadradas hasta encontrarte."',
            '"Como un bloque de oro,\ncada recuerdo contigo\nes un tesoro eterno."',
            '"Entre Slimes y abejas,\nla dulzura más grande\nes la que tú me regalas."',
            '"Ni en el profundo Nether\nse apaga la llama pura\nde todo lo que te quiero."',
            '"Con armadura de Netherita\ncuidaría tus sueños\nsiempre con todo mi ser."',
            '"Como una perla del End,\nmi corazón siempre se mueve\nhacia donde estés tú."',
            '"En nuestra mesa de crafteo\nunimos tiempo y ternura\npara crear nuestro hogar."',
            '"Ni el Wither ni la sombra\npueden opacar el cielo\nque pintas en mi vida."',
            '"Con arco encantado envío\nun millón de te amo\ndirecto hasta tu corazón."',
            '"Entre flores y ovejas,\ncontigo hasta el cubo más\nsimple se vuelve mágico."',
            '"Como el faro del End,\ntu amor guía cada paso\nde mi viaje cada día."',
            '"En la dimensión final\nel premio más grande\nno es un dragón: eres tú."',
            '"Bloque tras bloque, mundo\ntras mundo, te amo hoy,\nmañana y por siempre. 💕"',
            // Dragon Ball (87-106)
            '"Como las Esferas del Dragón,\nreuniría las siete solo\npara estar siempre contigo."',
            '"Ni volando en la Nube Voladora\nllegaría a un cielo más lindo\nque el de tu mirada."',
            '"Nuestro amor tiene más poder\nque un Kamehameha cargado\ncon todo el corazón."',
            '"En el Torneo Tenkaichi\nsiempre ganarías el primer lugar\ncomo dueña de mi alma."',
            '"Ni en la cima de la Torre Karin\nse ve un horizonte tan bonito\ncomo mi futuro a tu lado."',
            '"Aunque entrenara mil años,\nnunca superaría la fuerza\ncon la que te amo."',
            '"Mi Radar del Dragón siempre\nme guía directamente hacia\ntu sonrisa brillante."',
            '"¡Más de 9000! Así crece\nmi alegría cada vez que\nme abrazas muy fuerte."',
            '"Como Super Saiyajin brillas\niluminando por completo\ncada día de mi vida."',
            '"A Shenlong le pediría un solo\ndeseo eterno: seguir caminando\nsiempre de tu mano."',
            '"Bajo los tres soles de Namek\nmi cariño sigue tan firme\ny vivo como el primer día."',
            '"En cada aldea de Namek\nguardo la calma infinita\nque encuentro en tus brazos."',
            '"Hasta en las islas turquesas,\ncontigo todo paisaje parece\nsalido de un sueño."',
            '"Ni las Fuerzas Ginyu harían\nuna pose más épica que\nnuestra historia juntos."',
            '"Como el lago esmeralda refleja\nel cielo, mi corazón solo\nrefleja tu nombre."',
            '"Por más fuerte que sea Freezer,\nnuestro amor invencible\nsiempre brilla aún más."',
            '"En cada batalla y aventura\ntú eres mi Semilla del Ermitaño,\nmi fuerza y mi paz."',
            '"Con la magia de Majin Buu\nconvertiría cada tristeza\nen dulces sonrisas para ti."',
            '"Ni el poder de Broly alcanza\nla intensidad con la que\nlate mi pecho por ti."',
            '"En el Santuario de Bills\nhasta los dioses envidian\nlo felices que somos juntos. 🐉"'
        ];

        const poemIdx = Math.min(level - 1, poems.length - 1);
        const poem = this.add.text(400, 412, poems[poemIdx], {
            fontSize: '15px', fill: '#FFFFFF', fontFamily: 'Georgia, serif',
            align: 'center', fontStyle: 'italic', lineSpacing: 5, wordWrap: { width: 600 }
        }).setOrigin(0.5).setAlpha(0);
        this.tweens.add({ targets: poem, alpha: 1, duration: 1500, delay: 350 });

        this.add.text(400, 495, '❤️ Corazones recolectados: ' + score, {
            fontSize: '14px', fill: '#FF69B4', fontFamily: 'Arial', fontStyle: 'bold'
        }).setOrigin(0.5);

        this.time.addEvent({
            delay: 300,
            callback: () => {
                const fallingHeart = this.add.image(Phaser.Math.Between(80, 720), -10, 'heart')
                    .setScale(Phaser.Math.FloatBetween(1.5, 3)).setAlpha(0.5);
                this.tweens.add({
                    targets: fallingHeart, y: 620, alpha: 0, angle: Phaser.Math.Between(-45, 45),
                    duration: Phaser.Math.Between(3000, 5000), onComplete: () => fallingHeart.destroy()
                });
            },
            loop: true
        });

        const continueText = this.add.text(400, 548, '✨ Haz clic para continuar ✨', {
            fontSize: '16px', fill: '#AAAAAA', fontFamily: 'Arial'
        }).setOrigin(0.5);
        this.tweens.add({ targets: continueText, alpha: 0.3, duration: 800, yoyo: true, repeat: -1 });

        this.time.delayedCall(350, () => {
            this.input.on('pointerdown', () => {
                const nextLevel = level + 1;
                if (nextLevel > LEVEL_DATA.length) {
                    this.scene.start('EndScene');
                    return;
                }
                this.registry.set('currentLevel', nextLevel);
                this.registry.set('checkpointData', null);
                this.scene.start('GameScene');
            });
        });
    }

    update(time, delta) {
        if (this.petUpdater) this.petUpdater(delta);
    }
}

// ==================== END SCENE ====================
class EndScene extends Phaser.Scene {
    constructor() {
        super('EndScene');
    }

    create() {
        this.cameras.main.setBackgroundColor('#0d0d1a');

        for (let i = 0; i < 100; i++) {
            const star = this.add.circle(Phaser.Math.Between(0, 800), Phaser.Math.Between(0, 600), Phaser.Math.Between(1, 2), 0xFFFFFF, Phaser.Math.FloatBetween(0.2, 1));
            this.tweens.add({ targets: star, alpha: 0.1, duration: Phaser.Math.Between(800, 2000), yoyo: true, repeat: -1 });
        }

        const bigHeart = this.add.image(400, 170, 'heart').setScale(12);
        this.tweens.add({ targets: bigHeart, scale: 14, duration: 1000, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });

        const cardImg = this.add.image(400, 170, 'card_img');
        cardImg.setScale(Math.min(120 / cardImg.width, 120 / cardImg.height)).setAlpha(0.9);

        this.add.text(400, 295, '¡JUEGO COMPLETADO!', {
            fontSize: '34px', fill: '#FFD700', fontFamily: 'Georgia, serif', fontStyle: 'bold'
        }).setOrigin(0.5);

        const finalMsg = this.add.text(400, 370,
            'Cada nivel fue un paso más hacia ti.\n' +
            'Cada corazón, un latido por ti.\n' +
            'Cada obstáculo, una prueba de que\n' +
            'nada me detiene cuando se trata de amarte.\n\n' +
            'TE AMO 💕', {
            fontSize: '17px', fill: '#FFFFFF', fontFamily: 'Georgia, serif', align: 'center', fontStyle: 'italic', lineSpacing: 7
        }).setOrigin(0.5).setAlpha(0);
        this.tweens.add({ targets: finalMsg, alpha: 1, duration: 2500, delay: 700 });

        const score = this.registry.get('score') || 0;
        const unlockedCount = (this.registry.get('unlockedPets') || []).length;
        const totalPets = typeof PETS_DATA !== 'undefined' ? PETS_DATA.length : 106;
        this.add.text(400, 498, `❤️ Corazones: ${score}   •   🐾 Mascotas: ${unlockedCount}/${totalPets}`, {
            fontSize: '18px', fill: '#FF69B4', fontFamily: 'Arial', fontStyle: 'bold'
        }).setOrigin(0.5);

        const restart = this.add.text(400, 550, '🏠 Clic para volver al Menú Principal', {
            fontSize: '14px', fill: '#AAAAAA', fontFamily: 'Arial'
        }).setOrigin(0.5);
        this.tweens.add({ targets: restart, alpha: 0.3, duration: 800, yoyo: true, repeat: -1 });

        this.time.addEvent({
            delay: 200,
            callback: () => {
                const fh = this.add.image(Phaser.Math.Between(50, 750), -10, 'heart').setScale(Phaser.Math.FloatBetween(2, 5)).setAlpha(0.4);
                this.tweens.add({ targets: fh, y: 620, alpha: 0, angle: Phaser.Math.Between(-60, 60), duration: Phaser.Math.Between(2000, 4000), onComplete: () => fh.destroy() });
            },
            loop: true
        });

        this.input.on('pointerdown', () => {
            this.registry.set('currentLevel', 1);
            this.registry.set('score', 0);
            this.registry.set('lives', 5);
            this.registry.set('checkpointData', null);
            this.scene.start('MenuScene');
        });
    }
}

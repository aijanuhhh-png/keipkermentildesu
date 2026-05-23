/* ==========================================================================
   «Шал мен Теңіз» — Интерактивті Логика & ИИ Диалог Жүйесі (Premium Edition)
   Аудитория: Қазақ тіліндегі интерактивті оқырмандар қауымы
   ========================================================================== 
*/

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. БИОЛЮМИНЕСЦЕНТТІ ТЕҢІЗ БӨЛШЕКТЕРІ (Bioluminescent Particles Generator)
    // ==========================================
    const biolumContainer = document.getElementById('biolumParticles');
    if (biolumContainer) {
        const particleCount = 35;
        const fragment = document.createDocumentFragment();
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'biolum-particle';

            const size = Math.random() * 5 + 3; // 3px to 8px
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;

            particle.style.left = `${Math.random() * 100}%`;
            particle.style.animationDuration = `${Math.random() * 14 + 12}s`; // 12s to 26s
            particle.style.animationDelay = `${Math.random() * -20}s`; // Negative delay so particles start everywhere
            particle.style.opacity = Math.random() * 0.5 + 0.3;

            fragment.appendChild(particle);
        }
        biolumContainer.appendChild(fragment);
    }

    // ==========================================
    // 2. НАВИГАЦИЯДАҒЫ БЕЛСЕНДІ СІЛТЕМЕЛЕР (Scroll Spy - IntersectionObserver)
    // ==========================================
    const spySections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('nav ul a');

    if (spySections.length > 0 && navLinks.length > 0) {
        const spyObserverOptions = {
            root: null,
            rootMargin: '-25% 0px -55% 0px', // Trigger when section occupies the active middle portion
            threshold: 0
        };

        const spyObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    if (id) {
                        navLinks.forEach(link => {
                            link.classList.toggle('active', link.getAttribute('href').slice(1) === id);
                        });
                    }
                }
            });
        }, spyObserverOptions);

        spySections.forEach(section => spyObserver.observe(section));
    }

    // ==========================================
    // 3. КЕЙІПКЕРЛЕР КАРТОЧКАСЫНЫҢ АЙНАЛУЫ ЖӘНЕ 3D TILT ЭФФЕКТІСІ
    // ==========================================
    const cards = [
        { containerId: 'santiagoCardContainer', cardId: 'santiagoCard' },
        { containerId: 'manolinCardContainer', cardId: 'manolinCard' }
    ];

    cards.forEach(item => {
        const container = document.getElementById(item.containerId);
        const card = document.getElementById(item.cardId);
        if (!container || !card) return;

        const closeBtn = card.querySelector('.passport-close-btn');
        let rect = null;

        // Cache the bounding rectangle on mouseenter to prevent reflow-thrashing on mousemove
        container.addEventListener('mouseenter', () => {
            rect = container.getBoundingClientRect();
        });

        // 3D Tilt және Glare (жарқырау) эффектісін бақылау
        container.addEventListener('mousemove', (e) => {
            if (card.classList.contains('flipped')) return; // Паспорт ашық болғанда 3D-эффектіні тоқтату

            if (!rect) {
                rect = container.getBoundingClientRect();
            }

            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // Жарқыраудың координаталарын пайызбен есептеу
            const px = (x / rect.width) * 100;
            const py = (y / rect.height) * 100;

            card.style.setProperty('--mouse-x', `${px}%`);
            card.style.setProperty('--mouse-y', `${py}%`);

            // Наклондарды есептеу (максимум 12 градус)
            const rotateY = ((x / rect.width) - 0.5) * 24;
            const rotateX = (0.5 - (y / rect.height)) * 24;

            card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

            container.dataset.tiltX = ((x / rect.width) - 0.5).toFixed(3);
            container.dataset.tiltY = ((y / rect.height) - 0.5).toFixed(3);
        });

        // Тышқан кеткенде орынды қалпына келтіру
        container.addEventListener('mouseleave', () => {
            rect = null; // Clear cached rect
            card.classList.add('resetting');
            card.style.transform = 'rotateX(0deg) rotateY(0deg)';

            container.dataset.tiltX = '0';
            container.dataset.tiltY = '0';

            setTimeout(() => {
                card.classList.remove('resetting');
            }, 800);
        });

        // Басу арқылы аудару
        container.addEventListener('click', (e) => {
            if (!card.classList.contains('flipped') && !e.target.closest('.passport-close-btn')) {
                card.classList.add('flipped');
                card.style.transform = 'rotateY(180deg)'; // Артқы бетіне тұрақты айналдыру
            }
        });

        // Жабу батырмасы (артқы бетін жабу)
        if (closeBtn) {
            closeBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                card.classList.remove('flipped');
                card.style.transform = 'rotateX(0deg) rotateY(0deg)';
            });
        }
    });

    // ==========================================
    // 4. ЖИ ДИ АЛОГ ДЕРЕКТЕР ҚОРЫ МЕН ЛОГИКАСЫ
    // ==========================================
    const aiDatabase = {
        santiago: {
            name: "Сантьяго ата",
            avatar: "assets/santiago.png",
            fallbackAvatar: "https://images.unsplash.com/photo-1544027993-37dbfe43562a?auto=format&fit=crop&w=100&q=80",
            description: "«Мен теңіз үшін жаралған адаммын...»",
            greeting: "Сәлем, балам. Мен Сантьягомын. Теңіз маған көп нәрсені үйретті. Егер оның терең сырлары, алып балық немесе жалғыздық туралы білгің келсе, менен сұра. Мен саған жауап беруге дайынмын.",
            starters: [
                { text: "Теңіз сіз үшін дос па, әлде қатал жау ма?", label: "🌊 Теңіз жайлы сыр" },
                { text: "Қартайған шақта жалғыздық қиын ба?", label: "🌅 Жалғыздық туралы" },
                { text: "Алып Marlin-мен айқаста не ойладыңыз?", label: "🐟 Marlin-мен шайқас" },
                { text: "Түсіңіздегі Африка арыстандары сізге қалай күш береді?", label: "🦁 Африка арыстандары" },
                { text: "Ұлы Ди Маджоның ерлігі сізді қалай жігерлендірді?", label: "⚾ Ди Маджо рухы" }
            ],
            states: {
                calm: { statusText: "🟢 Салқынқанды", statusClass: "status-calm", desc: "«Мен теңіз үшін жаралған адаммын...»" },
                spirited: { statusText: "⚡ Рухы биік", statusClass: "status-spirited", desc: "«Адамды құртуға болады, бірақ оны жеңу мүмкін емес!»" },
                homesick: { statusText: "🌅 Сағыныш", statusClass: "status-homesick", desc: "«Түсімде Африка жағалауындағы арыстандарды көремін...»" }
            },
            keywords: [
                {
                    keys: ["сәлем", "амансыз ба", "қалайсыз", "сәлеметсіз бе", "ассалаумағалейкум"],
                    response: "Сәлем, балам. Теңіз жағасындағы балықшылардың сәлемі әрқашан түзу болсын. Өзің аман-саусың ба? Менімен сырласқың келгеніне қуаныштымын.",
                    state: "calm"
                },
                {
                    keys: ["балық", "марлин", "marlin", "алып", "ұстадыңыз", "аулау", "балықты"],
                    response: "Ол жай ғана балық емес еді, балам. Ол менің бауырым, менің қадірлім сияқты болды. Оның алыптығы мен сұлулығына тәнті болдым. Мен оны тіршілік үшін өлтірдім, бірақ оған деген құрметім әрқашан шексіз. Біз екеуміз де теңіздің ұлдарымыз.",
                    state: "calm"
                },
                {
                    keys: ["акула", "жыртқыш", "шабуыл", "скелет", "қаңқа", "акулалар"],
                    response: "Акулалар... Олар менің маңдай тер жеңісімді тонап кеткісі келді. Олар өте зұлым әрі қатыгез. Мен соңғы демім, соңғы қаруым қалғанша шайқастым. Мен оларға пышағымды да, ескегімді де бердім. Балықтан тек қаңқа қалды, бірақ менің рухымды олар тістей алмады!",
                    state: "spirited"
                },
                {
                    keys: ["жалғыз", "жалғыздық", "адам"],
                    response: "Қартайған шағында адамның жалғыз қалуына болмайды. Бірақ бұдан қашып құтыла алмайсың, балам. Дегенмен, теңізде мен ешқашан жалғыз немесе үмітсіз емеспін. Менің достарым — ұшқыш балықтар, аспандағы жұлдыздар мен осы алып мұхит.",
                    state: "calm"
                },
                {
                    keys: ["манолин", "бала", "шәкірт", "көмек", "дос", "манолинмен"],
                    response: "Манолин — менің көзімнің нұры, менің адал шәкіртім. Ол өте мейірімді әрі үлкенді сыйлайтын бала. Ауыл адамдары мені 'жолы болмайтын сәтсіз' деп тастап кеткенде де, ол маған тамақ әкеліп, рухани демеу болды. Ол менің жалғыз досым әрі болашақ ұлы балықшы.",
                    state: "calm"
                },
                {
                    keys: ["бақыт", "сатып алу", "ақша"],
                    response: "Жоқтан өзгені ойлаудың керегі не. Адамға бақыт түрліше түрде келмек, оны танымай қалармын деймісің? Бақыттың қандай түрі болса да, таңдамай-ақ, аздап сатып алар едім, сұрағанын төлер ем.",
                    state: "calm"
                },
                {
                    keys: ["жеңілу", "құру", "жеңу", "күрес", "жеңіліс"],
                    response: "Балам, менің өмірлік ұстанымымды ұмытпа: «Адам жеңілу үшін жаратылмаған. Адамды құртуға болады, бірақ оны жеңу мүмкүн емес». Өмірде қандай қиындық болса да, осы сөзді есіңде сақта!",
                    state: "spirited"
                },
                {
                    keys: ["шаршау", "кәрілік", "көз", "жарақат", "қол", "жара", "қартаю"],
                    response: "Денем кәрі болғанымен, көзім әлі теңіз суы түстес, нұрлы. Қолдарымдағы тілім-тілім жарақаттар — бұл менің адал еңбегімнің іздері. Кәрілік — ол тек сан ғана, рухтың кәрілігі болмауы тиіс. Біз әлі де алысқа жүзе аламыз!",
                    state: "calm"
                },
                {
                    keys: ["желкен", "жел", "қайық"],
                    response: "Үстімдегі көйлегім де, қайығымның желкені де қырық жамау, оңып кеткен. Бірақ олар әлі де желді ұстай алады, алға сүйрейді. Сыртқы жылтыр маңызды емес, бастысы — ішкі желкеніңнің беріктігі.",
                    state: "calm"
                },
                {
                    keys: ["мақсат", "арман", "балықшы", "тағдыр"],
                    response: "Әлде балықшы болмауым керек пе еді, бірақ мен осы үшін жаралған адаммын ғой. Мен өз ісімді, өз тағдырымды шексіз сүйемін. Сен де өз тағдырыңды мақтан тұт.",
                    state: "calm"
                },
                {
                    keys: ["арыстан", "арыстандар", "африка", "түс", "жастық"],
                    response: "Арыстандар... Олар менің жастық шағымның естелігі, балам. Мен жас күнімде Африка жағалауына барғанда, кешкісін олардың құм үстінде ойнап жүргенін көргенмін. Олар өте күшті, еркін әрі сұлу. Қазір де қиын сәттерде түсіме солар кіреді. Олар маған қайтпас қайсарлық пен күш береді.",
                    state: "homesick"
                },
                {
                    keys: ["бейсбол", "маджо", "ди маджо", "спорт", "ойын"],
                    response: "Ұлы Ди Маджо! Ол — нағыз қайсар тұлға. Оның өкшесіндегі өскіні (шпора) сыздап ауырса да, ол алаңға шығып, ойынды жеңіп шығады. Мен мұхитта алып балықпен жалғыз алысқанда, әрқашан: 'Ұлы Ди Маджо менің осы төзімділігеме қараса, мені мақтан тұрар ма еді?' деп ойлайтынмын. Сен де өз ісіңнің Ди Маджосы бол!",
                    state: "spirited"
                },
                {
                    keys: ["әйел", "ла мар", "ламар", "теңізді", "ана", "теңіз"],
                    response: "Ауылдың жас балықшылары теңізді ер адам сияқты көріп, оны 'эль мар' деп атайды. Олар оны қарсылас немесе жау санайды. Ал мен үшін теңіз — 'ла мар' (әйел). Ол өте жомарт әрі мейірімді, бірақ кейде ашуланса, өзін ұстай алмайды. Әйел адам сияқты, оны тек шексіз сүю және сыйлау керек.",
                    state: "calm"
                },
                {
                    keys: ["қорқыныш", "қорықтыңыз", "қорқу", "ажал"],
                    response: "Қорқыныш па, балам? Теңізде қорыққан адам көп тұра алмайды. Мен алып балықтан да, ажалдан да қорыққан жоқпын. Менің ең үлкен қорқынышым — өз рухымның әлсіреп, үмітімнің сөнуі еді. Бірақ теңіз маған батыл болуды үйретті.",
                    state: "calm"
                },
                {
                    keys: ["өмір", "мағына", "өмірдің"],
                    response: "Өмір дегеніміз — тоқтаусыз күрес, балам. Мен балықшы болып туылдым, бұл — менің тағдырым. Күрес пен еңбек жоқ жерде өмірдің де мәні жоқ. Қиындықты жеңген сайын өз болмысыңды танисың.",
                    state: "spirited"
                }
            ],
            defaultResponse: "Балам, теңіз тыныштықты жақсы көреді, бірақ сұрағың өте терең екен. Адам баласы қиындыққа төзу арқылы ғана шыңдалады. Сен де өз мақсатыңа жетерде Сантьяго атаң секілді төзімді бол. Басқа не білгің келеді?"
        },
        manolin: {
            name: "Манолин бала",
            avatar: "assets/manolin.png",
            fallbackAvatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=100&q=80",
            description: "«Мен сізбен бірге балыққа шығамын...»",
            greeting: "Сәлем! Мен Манолинмін. Сантьяго атаның ең жақын шәкіртімін. Атаның теңіздегі ерлігі, оның маған берген қамқорлығы немесе біздің достығымыз туралы білгіңіз келсе, сұраңыз. Мен қуана жауап беремін!",
            starters: [
                { text: "Неліктен басқалар сәтсіз (салао) десе де Сантьяго атаны тастамайсыз?", label: "🤝 Адал достығым" },
                { text: "Сантьяго атаның жараланған қолдарын көргенде неліктен жыладыңыз?", label: "😢 Атаның жарасы" },
                { text: "Сантьяго атадан үйренген ең маңызды өмірлік сабағыңыз қандай?", label: "📖 Өмірлік сабақ" },
                { text: "Атаның алып балығының қаңқасын көргенде не сезіндіңіз?", label: "🐟 Алып балық қаңқасы" },
                { text: "Достық кәріліктің жалғыздығын жеңе алады деп ойлайсыз ба?", label: "🌌 Жалғыздық пен достық" }
            ],
            states: {
                calm: { statusText: "🟢 Жас балықшы", statusClass: "status-calm", desc: "«Мен сізбен бірге балыққа шығамын...»" },
                caring: { statusText: "😢 Қамқор", statusClass: "status-caring", desc: "«Атаның жараланған қолдарын көріп, жылап жібердім...»" },
                spirited: { statusText: "🔥 Жігерлі", statusClass: "status-spirited", desc: "«Сантьяго ата секілді ұлы балықшы боламын!»" }
            },
            keywords: [
                {
                    keys: ["сәлем", "қалайсың", "амансың ба", "сәлеметсіз бе"],
                    response: "Сәлем! Мен өте жақсымын, рахмет! Сантьяго атаға көмектесіп, ауылдағы балық аулау құралдарын тасып жүрмін. Сізге қалай көмектесе аламын?",
                    state: "calm"
                },
                {
                    keys: ["сантьяго", "ата", "шал", "адам"],
                    response: "Сантьяго ата — әлемдегі ең дана, ең мықты балықшы! Ол маған балық аулауды ғана емес, өмірді сүюді, шыдамдылықты үйретті. Мен оны өте қатты сыйлаймын және жақсы көремін. Ол — менің екінші әкем сияқты.",
                    state: "calm"
                },
                {
                    keys: ["тастамайсың", "сәтсіз", "салао", "басқа", "қайық", "әкең"],
                    response: "Әкем мені басқа қайыққа жіберді, өйткені ата 84 күн бойы балық ұстай алмады. Бірақ маған әкем не десе де бәрібір, мен Сантьяго атаны ешқашан тастамаймын! Мен оған үнемі тамақ әкеліп, оның құралдарын тасимын. Ол сәтсіз емес, ол — ұлы ұстаз!",
                    state: "calm"
                },
                {
                    keys: ["арман", "мақсат", "болу", "үйрену", "болашақ", "үйренеміз"],
                    response: "Менің ең үлкен арманым — Сантьяго ата секілді нағыз кәсіби, тәжірибелі балықшы болу. Одан теңіздің барлық құпиясын үйренгім келеді. Және атаны қартайған шағында әрқашан қолдап, жанында болғым келеді.",
                    state: "spirited"
                },
                {
                    keys: ["балық", "марлин", "қаңқа", "скелет"],
                    response: "Ата алып балықты сүйреп келгенде, оның алып қаңқасын көріп бүкіл ауыл таңғалды! Оның ұзындығы 5.5 метр болды. Атаның қаншалықты мықты екенін барлық балықшылар мойындады.",
                    state: "calm"
                },
                {
                    keys: ["акула", "шайқас", "жыладыңыз", "жарақат", "қол", "жара", "қиындық", "ауыр"],
                    response: "Акулалар өте қатыгез. Олар атаның алып еңбегін жеп кетті. Ата үйге оралып, қолдарындағы ескі жаралардан қан ағып жатқанын көргенде, мен шыдай алмай жылап жібердім. Бірақ ата жеңілген жоқ, оның рухы бәрібір үстем болды!",
                    state: "caring"
                },
                {
                    keys: ["тамақ", "кофе", "көмек", "киім"],
                    response: "Ата теңізден шаршап келгенде, мен оған Мартиннен ыстық кофе мен дәмді тамақ әкеліп бердім. Оның суық кештерінде тоңбауы үшін жылы көрпе әкелдім. Атаның жағдайын жасау — мен үшін үлкен бақыт.",
                    state: "caring"
                },
                {
                    keys: ["мейірімді", "адал", "мінезі"],
                    response: "Ата маған кішкентайымнан мейірімділік пен кішіпейілділікті үйретті. Ол ешқашан ешкімге жамандық тілемейді. Мен де оған ұқсап адал әрі қамқор болғым келеді.",
                    state: "calm"
                }
            ],
            defaultResponse: "Мен әлі жаспын, бірақ үлкенді сыйлау керек екенін жақсы білемін. Сантьяго атаның жанында жүріп көп нәрсені түсіндім. Сен де біздің атадан көп нәрсе үйрен! Ата немесе менің көмегім туралы тағы не білгің келеді?"
        }
    };

    let activeChar = 'santiago';
    let currentUtterance = null; // TTS ағымдағы дауыс объектісі

    // Кейіпкерлердің хабарламалар тарихы (Santiago & Manolin)
    const chatHistories = {
        santiago: [
            { text: aiDatabase.santiago.greeting, sender: 'received', avatarUrl: aiDatabase.santiago.avatar, fallbackAvatar: aiDatabase.santiago.fallbackAvatar }
        ],
        manolin: [
            { text: aiDatabase.manolin.greeting, sender: 'received', avatarUrl: aiDatabase.manolin.avatar, fallbackAvatar: aiDatabase.manolin.fallbackAvatar }
        ]
    };

    // DOM Элементтері
    const selectSantiago = document.getElementById('selectSantiago');
    const selectManolin = document.getElementById('selectManolin');
    const chatActiveAvatar = document.getElementById('chatActiveAvatar');
    const chatActiveName = document.getElementById('chatActiveName');
    const chatActiveDesc = document.getElementById('chatActiveDesc');
    const chatMessages = document.getElementById('chatMessages');
    const starterChips = document.getElementById('starterChips');
    const chatInput = document.getElementById('chatInput');
    const chatForm = document.getElementById('chatForm');
    const chatMicBtn = document.getElementById('chatMicBtn');

    // КЕЙІПКЕРДІҢ ЭМОЦИОНАЛДЫ КҮЙІН ЖАҢАРТУ
    function updateCharacterState(charId, stateKey) {
        const db = aiDatabase[charId];
        if (!db) return;
        const state = db.states && db.states[stateKey] ? db.states[stateKey] : null;
        if (!state) return;

        const statusEl = document.getElementById('chatActiveStatus');
        const descEl = document.getElementById('chatActiveDesc');

        if (statusEl) {
            statusEl.className = `chat-active-status ${state.statusClass}`;
            statusEl.innerHTML = `<span class="status-dot"></span> ${state.statusText}`;
        }

        if (descEl) {
            descEl.style.transition = 'opacity 0.25s ease';
            descEl.style.opacity = '0';
            setTimeout(() => {
                descEl.textContent = state.desc;
                descEl.style.opacity = '1';
            }, 250);
        }
    }

    // ДАУЫСТЫ ӨШІРУ ЖӘНЕ ТОЛҚЫНДАРДЫ ТАЗАРТУ ОРТАЛЫҒЫ
    function stopSpeechSynthesis() {
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
        }
        document.querySelectorAll('.msg-tts-btn').forEach(btn => btn.classList.remove('speaking'));
        document.querySelectorAll('.audio-wave-anim').forEach(w => w.remove());
        currentUtterance = null;
    }

    // КЕЙІПКЕРДІ АУЫСТЫРУ ФУНКЦИЯСЫ
    function switchCharacter(charId) {
        if (charId === activeChar) return;
        activeChar = charId;

        // Дауысты өшіру (егер сөйлеп жатса)
        stopSpeechSynthesis();

        // Белсенді күйді ауыстыру
        if (selectSantiago) selectSantiago.classList.toggle('active', charId === 'santiago');
        if (selectManolin) selectManolin.classList.toggle('active', charId === 'manolin');

        const db = aiDatabase[charId];

        if (chatActiveAvatar) {
            chatActiveAvatar.src = db.avatar;
            chatActiveAvatar.onerror = function () { this.src = db.fallbackAvatar; };
        }
        if (chatActiveName) chatActiveName.textContent = db.name;

        // Күйді бастапқы 'calm' қалпына келтіру
        updateCharacterState(charId, 'calm');

        // Чат терезесін жаңарту (тарихтан қайта жүктеу)
        if (chatMessages) {
            chatMessages.innerHTML = '';
            chatHistories[charId].forEach(msg => {
                addMessageToDOM(msg.text, msg.sender, msg.avatarUrl, msg.fallbackAvatar, false);
            });
        }

        // Сұрақ чиптерін өзгерту
        updateStarterChips(db.starters);
    }

    // Сұрақ чиптерін құру
    function updateStarterChips(starters) {
        if (!starterChips) return;
        starterChips.innerHTML = '';
        starters.forEach(starter => {
            const span = document.createElement('span');
            span.className = 'chip';
            span.dataset.question = starter.text;
            span.textContent = starter.label;
            starterChips.appendChild(span);
        });
    }

    // ХАБАРЛАМА ЖАЗУ ФУНКЦИЯСЫ (Тарих сақтағыш)
    function addMessage(text, sender, avatarUrl, fallbackAvatar, animateTypewriter = false) {
        const charHistory = chatHistories[activeChar];
        if (charHistory) {
            const isDuplicateGreeting = charHistory.length === 1 && charHistory[0].text === text && sender === 'received';
            if (!isDuplicateGreeting) {
                charHistory.push({ text, sender, avatarUrl, fallbackAvatar });
            }
        }
        addMessageToDOM(text, sender, avatarUrl, fallbackAvatar, animateTypewriter);
    }

    // ХАБАРЛАМА ҚОСУ ФУНКЦИЯСЫ (Typewriter әсерімен бірге DOM-ға шығару)
    function addMessageToDOM(text, sender, avatarUrl, fallbackAvatar, animateTypewriter = false) {
        if (!chatMessages) return;

        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${sender}`;

        let avatarDiv = null;
        if (sender !== 'sent') {
            avatarDiv = document.createElement('div');
            avatarDiv.className = 'msg-avatar';
            const img = document.createElement('img');
            img.src = avatarUrl;
            img.onerror = function () { this.src = fallbackAvatar; };
            avatarDiv.appendChild(img);
        }

        const bubbleDiv = document.createElement('div');
        bubbleDiv.className = 'msg-bubble';

        if (sender === 'received') {
            const ttsBtn = document.createElement('button');
            ttsBtn.className = 'msg-tts-btn';
            ttsBtn.title = 'Дауыстап оқу';
            ttsBtn.innerHTML = '<i class="fa-solid fa-volume-high"></i>';
            bubbleDiv.appendChild(ttsBtn);

            const textSpan = document.createElement('span');
            textSpan.className = 'msg-text';
            bubbleDiv.appendChild(textSpan);

            if (animateTypewriter) {
                let index = 0;
                const speed = 25;

                if (chatInput) chatInput.disabled = true;
                if (chatMicBtn) chatMicBtn.style.pointerEvents = 'none';
                const sendBtn = document.getElementById('chatSendBtn');
                if (sendBtn) sendBtn.disabled = true;

                function type() {
                    if (index < text.length) {
                        textSpan.textContent += text.charAt(index);
                        index++;
                        chatMessages.scrollTop = chatMessages.scrollHeight;
                        setTimeout(type, speed);
                    } else {
                        if (chatInput) {
                            chatInput.disabled = false;
                            chatInput.focus();
                        }
                        if (chatMicBtn) chatMicBtn.style.pointerEvents = 'auto';
                        if (sendBtn) sendBtn.disabled = false;
                    }
                }
                type();
            } else {
                textSpan.textContent = text;
            }
        } else {
            bubbleDiv.textContent = text;
        }

        const timeSpan = document.createElement('span');
        timeSpan.className = 'msg-time';
        const now = new Date();
        timeSpan.textContent = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
        bubbleDiv.appendChild(timeSpan);

        if (avatarDiv) {
            msgDiv.appendChild(avatarDiv);
        }
        msgDiv.appendChild(bubbleDiv);

        chatMessages.appendChild(msgDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // ИИ Жазу Индикаторы (Typing Indicator)
    let isTyping = false;

    function showTypingIndicator() {
        if (isTyping || !chatMessages) return;
        isTyping = true;

        const typingDiv = document.createElement('div');
        typingDiv.className = 'message received';
        typingDiv.id = 'typingIndicator';

        const db = aiDatabase[activeChar];

        const avatarDiv = document.createElement('div');
        avatarDiv.className = 'msg-avatar';
        const img = document.createElement('img');
        img.src = db.avatar;
        img.onerror = function () { this.src = db.fallbackAvatar; };
        avatarDiv.appendChild(img);

        const bubbleDiv = document.createElement('div');
        bubbleDiv.className = 'msg-bubble typing-bubble';
        bubbleDiv.innerHTML = `
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
        `;

        typingDiv.appendChild(avatarDiv);
        typingDiv.appendChild(bubbleDiv);
        chatMessages.appendChild(typingDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function removeTypingIndicator() {
        const indicator = document.getElementById('typingIndicator');
        if (indicator) {
            indicator.remove();
        }
        isTyping = false;
    }

    // ИИ Жауабын анықтау
    function generateAIResponse(userText) {
        const textLower = userText.toLowerCase().trim();
        const db = aiDatabase[activeChar];

        for (const item of db.keywords) {
            for (const key of item.keys) {
                if (textLower.includes(key)) {
                    return { response: item.response, state: item.state || 'calm' };
                }
            }
        }
        return { response: db.defaultResponse, state: 'calm' };
    }

    // Хабарлама жіберу
    function handleMessageSubmit(text) {
        if (!text || text.trim() === '') return;

        addMessage(text, 'sent');
        if (chatInput) chatInput.value = '';

        showTypingIndicator();

        setTimeout(() => {
            removeTypingIndicator();
            const { response, state } = generateAIResponse(text);
            const db = aiDatabase[activeChar];
            addMessage(response, 'received', db.avatar, db.fallbackAvatar, true);
            updateCharacterState(activeChar, state);
        }, 1200);
    }

    // TEXT-TO-SPEECH (Дауыстап оқу)
    function speakText(text, btnElement) {
        if ('speechSynthesis' in window) {
            const isAlreadySpeaking = btnElement.classList.contains('speaking');

            stopSpeechSynthesis();

            if (isAlreadySpeaking) return;

            const utterance = new SpeechSynthesisUtterance(text);
            const voices = window.speechSynthesis.getVoices();
            let selectedVoice = voices.find(voice => voice.lang.startsWith('kk'));
            if (!selectedVoice) {
                selectedVoice = voices.find(voice => voice.lang.startsWith('ru'));
            }
            if (selectedVoice) utterance.voice = selectedVoice;

            utterance.rate = 0.88;

            const bubble = btnElement.closest('.msg-bubble');
            let waveDiv = null;
            if (bubble) {
                waveDiv = document.createElement('div');
                waveDiv.className = 'audio-wave-anim';
                waveDiv.innerHTML = `
                    <div class="wave-bar bar-1"></div>
                    <div class="wave-bar bar-2"></div>
                    <div class="wave-bar bar-3"></div>
                    <div class="wave-bar bar-4"></div>
                `;
                bubble.appendChild(waveDiv);
            }

            utterance.onend = () => {
                btnElement.classList.remove('speaking');
                if (waveDiv) waveDiv.remove();
                currentUtterance = null;
            };

            utterance.onerror = () => {
                btnElement.classList.remove('speaking');
                if (waveDiv) waveDiv.remove();
                currentUtterance = null;
            };

            currentUtterance = utterance;
            btnElement.classList.add('speaking');
            window.speechSynthesis.speak(utterance);
        } else {
            alert("Кешіріңіз, браузеріңіз дауыстап оқу технологиясын қолдамайды.");
        }
    }

    if (chatMessages) {
        chatMessages.addEventListener('click', (e) => {
            const btn = e.target.closest('.msg-tts-btn');
            if (btn) {
                const bubble = btn.closest('.msg-bubble');
                const textSpan = bubble.querySelector('.msg-text');
                const text = textSpan ? textSpan.textContent : bubble.textContent.replace('Қазір', '').trim();
                speakText(text, btn);
            }
        });
    }

    // SPEECH-TO-TEXT (Дауыспен сұрақ қою)
    let recognition = null;
    let isListening = false;

    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        recognition = new SpeechRecognition();
        recognition.lang = 'kk-KZ';
        recognition.continuous = false;
        recognition.interimResults = false;

        if (chatMicBtn && chatInput) {
            recognition.onstart = () => {
                isListening = true;
                chatMicBtn.classList.add('listening');
                chatInput.classList.add('listening-active');
                chatInput.placeholder = "Тыңдап тұрмын, сұрағыңызды айтыңыз...";
            };

            recognition.onend = () => {
                isListening = false;
                chatMicBtn.classList.remove('listening');
                chatInput.classList.remove('listening-active');
                chatInput.placeholder = "Кейіпкерге сұрақ қойыңыз...";
            };

            recognition.onerror = (err) => {
                console.error("Дауысты тану қатесі:", err);
                isListening = false;
                chatMicBtn.classList.remove('listening');
                chatInput.classList.remove('listening-active');
                chatInput.placeholder = "Кейіпкерге сұрақ қойыңыз...";
            };

            recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                chatInput.value = transcript;
            };

            chatMicBtn.addEventListener('click', () => {
                if (isListening) {
                    recognition.stop();
                } else {
                    recognition.start();
                }
            });
        }
    } else {
        if (chatMicBtn) chatMicBtn.style.display = 'none';
    }

    if (selectSantiago) selectSantiago.addEventListener('click', () => switchCharacter('santiago'));
    if (selectManolin) selectManolin.addEventListener('click', () => switchCharacter('manolin'));

    if (chatForm) {
        chatForm.addEventListener('submit', (e) => {
            e.preventDefault();
            if (chatInput) handleMessageSubmit(chatInput.value);
        });
    }

    if (starterChips) {
        starterChips.addEventListener('click', (e) => {
            const chip = e.target.closest('.chip');
            if (chip) {
                handleMessageSubmit(chip.dataset.question);
            }
        });
    }

    // ==========================================
    // 5. МЕНІҢ ОҚЫРМАНДЫҚ ПАСПОРТЫМ (Form, LocalStorage & Preview)
    // ==========================================
    const userNameInput = document.getElementById('userName');
    const userDateInput = document.getElementById('userDate');
    const userImpactText = document.getElementById('userImpact');
    const userReasonText = document.getElementById('userReason');
    const rateGoodBtn = document.getElementById('rateGood');
    const rateBadBtn = document.getElementById('rateBad');

    const prevName = document.getElementById('prevName');
    const prevDate = document.getElementById('prevDate');
    const prevRating = document.getElementById('prevRating');
    const prevImpact = document.getElementById('prevImpact');
    const prevReason = document.getElementById('prevReason');
    const printBtn = document.getElementById('printPassportBtn');

    const avatarPresets = document.querySelectorAll('.avatar-preset');
    const customAvatarFile = document.getElementById('customAvatarFile');
    const avatarPreviewBox = document.getElementById('avatarPreviewBox');

    let currentRating = 'good';
    let selectedAvatarType = 'emoji';
    let selectedAvatarValue = '⛵';

    const today = new Date();
    const todayStr = today.toISOString().split('T')[0];
    if (userDateInput) userDateInput.value = todayStr;
    if (prevDate) prevDate.textContent = today.toLocaleDateString('kk-KZ');

    function updatePreview() {
        if (prevName && userNameInput) prevName.textContent = userNameInput.value.trim() !== '' ? userNameInput.value : 'Жас Оқырман';

        if (userDateInput && prevDate) {
            if (userDateInput.value) {
                const d = new Date(userDateInput.value);
                prevDate.textContent = d.toLocaleDateString('kk-KZ');
            } else {
                prevDate.textContent = '-';
            }
        }

        if (prevImpact && userImpactText) prevImpact.textContent = userImpactText.value.trim() !== '' ? userImpactText.value : 'Толтырылмаған...';
        if (prevReason && userReasonText) prevReason.textContent = userReasonText.value.trim() !== '' ? userReasonText.value : 'Толтырылмаған...';
    }

    function setRating(rate) {
        currentRating = rate;
        if (rate === 'good') {
            if (rateGoodBtn) rateGoodBtn.classList.add('active');
            if (rateBadBtn) rateBadBtn.classList.remove('active');
            if (prevRating) {
                prevRating.textContent = 'Жақсы (Өте жақсы шығарма)';
                prevRating.style.color = '#2ecc71';
            }
        } else {
            if (rateGoodBtn) rateGoodBtn.classList.remove('active');
            if (rateBadBtn) rateBadBtn.classList.add('active');
            if (prevRating) {
                prevRating.textContent = 'Орташа / Ұнамады';
                prevRating.style.color = '#e74c3c';
            }
        }
    }

    avatarPresets.forEach(preset => {
        preset.addEventListener('click', () => {
            avatarPresets.forEach(p => p.classList.remove('active'));
            preset.classList.add('active');

            selectedAvatarType = 'emoji';
            selectedAvatarValue = preset.dataset.avatar;
            if (avatarPreviewBox) avatarPreviewBox.innerHTML = selectedAvatarValue;

            savePassportToLocalStorage();
        });
    });

    if (customAvatarFile) {
        customAvatarFile.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function (event) {
                    selectedAvatarType = 'uploaded';
                    selectedAvatarValue = event.target.result;

                    if (avatarPreviewBox) avatarPreviewBox.innerHTML = `<img src="${selectedAvatarValue}" alt="Аватар">`;
                    avatarPresets.forEach(p => p.classList.remove('active'));
                    savePassportToLocalStorage();
                };
                reader.readAsDataURL(file);
            }
        });
    }

    function savePassportToLocalStorage() {
        const passportData = {
            name: userNameInput ? userNameInput.value : '',
            date: userDateInput ? userDateInput.value : '',
            rating: currentRating,
            impact: userImpactText ? userImpactText.value : '',
            reason: userReasonText ? userReasonText.value : '',
            avatarType: selectedAvatarType,
            avatarValue: selectedAvatarValue
        };
        localStorage.setItem('readers_passport', JSON.stringify(passportData));
    }

    function loadPassportFromLocalStorage() {
        const saved = localStorage.getItem('readers_passport');
        if (saved) {
            try {
                const data = JSON.parse(saved);
                if (userNameInput) userNameInput.value = data.name || 'Жас Оқырман';
                if (userDateInput) userDateInput.value = data.date || todayStr;

                if (data.rating) setRating(data.rating);
                if (userImpactText) userImpactText.value = data.impact || '';
                if (userReasonText) userReasonText.value = data.reason || '';

                if (data.avatarType) {
                    selectedAvatarType = data.avatarType;
                    selectedAvatarValue = data.avatarValue;

                    if (selectedAvatarType === 'emoji') {
                        if (avatarPreviewBox) avatarPreviewBox.innerHTML = selectedAvatarValue;
                        avatarPresets.forEach(preset => {
                            preset.classList.toggle('active', preset.dataset.avatar === selectedAvatarValue);
                        });
                    } else {
                        if (avatarPreviewBox) avatarPreviewBox.innerHTML = `<img src="${selectedAvatarValue}" alt="Аватар">`;
                        avatarPresets.forEach(p => p.classList.remove('active'));
                    }
                }
                updatePreview();
            } catch (err) {
                console.error("Жергілікті жадтан паспортты жүктеу қатесі:", err);
            }
        }
    }

    if (userNameInput) userNameInput.addEventListener('input', () => { updatePreview(); savePassportToLocalStorage(); });
    if (userDateInput) userDateInput.addEventListener('change', () => { updatePreview(); savePassportToLocalStorage(); });
    if (userImpactText) userImpactText.addEventListener('input', () => { updatePreview(); savePassportToLocalStorage(); });
    if (userReasonText) userReasonText.addEventListener('input', () => { updatePreview(); savePassportToLocalStorage(); });

    if (rateGoodBtn) rateGoodBtn.addEventListener('click', () => { setRating('good'); savePassportToLocalStorage(); });
    if (rateBadBtn) rateBadBtn.addEventListener('click', () => { setRating('bad'); savePassportToLocalStorage(); });

    if (printBtn) {
        printBtn.addEventListener('click', () => {
            window.print();
        });
    }

    loadPassportFromLocalStorage();
    if (!localStorage.getItem('readers_passport')) {
        updatePreview();
    }

    updateCharacterState('santiago', 'calm');

    // ==========================================
    // 6. САЯХАТ ХРОНИКАСЫ (Timeline Progress Scroll Spy)
    // ==========================================
    const timelineWrapper = document.querySelector('.timeline-wrapper');
    const timelineProgress = document.getElementById('timelineProgress');
    const timelineNodes = document.querySelectorAll('.timeline-node');

    function updateTimeline() {
        if (!timelineWrapper || !timelineProgress) return;

        const wrapperRect = timelineWrapper.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        const timelineHeight = wrapperRect.height;
        const timelineTop = wrapperRect.top;

        const triggerPoint = windowHeight * 0.6;
        let activeHeight = triggerPoint - timelineTop;

        if (activeHeight < 0) activeHeight = 0;
        if (activeHeight > timelineHeight) activeHeight = timelineHeight;

        const percent = (activeHeight / timelineHeight) * 100;
        timelineProgress.style.height = `${percent}%`;

        timelineNodes.forEach(node => {
            const nodeTop = node.getBoundingClientRect().top;
            if (nodeTop < triggerPoint) {
                node.classList.add('active');
            } else {
                node.classList.remove('active');
            }
        });
    }

    // ==========================================
    // 7. ТЕҢІЗ ТЕРЕҢДІК ӨЛШЕГІШІ (Interactive Sea Depth Gauge)
    // ==========================================
    const depthLineContainer = document.querySelector('.depth-line-container');
    const depthProgress = document.getElementById('depthProgress');
    const depthBubble = document.getElementById('depthBubble');
    const depthValue = document.getElementById('depthValue');
    const depthZone = document.getElementById('depthZone');

    function updateDepthGauge() {
        if (!depthProgress || !depthBubble || !depthValue || !depthZone) return;

        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const pct = scrollable > 0 ? window.pageYOffset / scrollable : 0;
        const percent = Math.min(Math.max(pct * 100, 0), 100);

        depthProgress.style.height = `${percent}%`;
        depthBubble.style.top = `${percent}%`;

        const depthMeters = Math.round(pct * 1000);
        const clampedMeters = Math.min(Math.max(depthMeters, 0), 1000);
        depthValue.textContent = `${clampedMeters}м`;

        if (clampedMeters < 200) {
            depthZone.textContent = "☀️ Күн сәулелі белдеу";
        } else if (clampedMeters < 700) {
            depthZone.textContent = "🌌 Ымырт белдеуі";
        } else {
            depthZone.textContent = "🌑 Тұңғиық белдеуі";
        }
    }

    // Unified Throttled Scroll/Resize Handling
    let isScrollScheduled = false;

    function handleScrollAndResize() {
        if (isScrollScheduled) return;
        isScrollScheduled = true;

        requestAnimationFrame(() => {
            updateTimeline();
            updateDepthGauge();
            isScrollScheduled = false;
        });
    }

    window.addEventListener('scroll', handleScrollAndResize, { passive: true });
    window.addEventListener('resize', handleScrollAndResize, { passive: true });

    // Initial triggers on page load
    updateTimeline();
    updateDepthGauge();

    // Көпіршікті сүйреу (Drag & Drop)
    let isDraggingDepth = false;

    function startDepthDrag(e) {
        isDraggingDepth = true;
        if (depthProgress) depthProgress.style.transition = 'none';
        if (depthBubble) depthBubble.style.transition = 'none';

        window.addEventListener('mousemove', depthDrag);
        window.addEventListener('touchmove', depthDrag, { passive: false });
        window.addEventListener('mouseup', endDepthDrag);
        window.addEventListener('touchend', endDepthDrag);

        depthDrag(e);
    }

    function depthDrag(e) {
        if (!isDraggingDepth || !depthLineContainer) return;
        if (e.cancelable) e.preventDefault();

        const rect = depthLineContainer.getBoundingClientRect();
        const clientY = e.clientY !== undefined ? e.clientY : (e.touches && e.touches[0].clientY);
        if (clientY === undefined) return;

        let y = clientY - rect.top;
        let pct = y / rect.height;
        pct = Math.min(Math.max(pct, 0), 1);

        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        window.scrollTo(0, pct * scrollable);
    }

    function endDepthDrag() {
        if (!isDraggingDepth) return;
        isDraggingDepth = false;
        if (depthProgress) depthProgress.style.transition = 'height 0.1s linear';
        if (depthBubble) depthBubble.style.transition = 'top 0.1s linear';

        window.removeEventListener('mousemove', depthDrag);
        window.removeEventListener('touchmove', depthDrag);
        window.removeEventListener('mouseup', endDepthDrag);
        window.removeEventListener('touchend', endDepthDrag);
    }

    if (depthBubble) {
        depthBubble.addEventListener('mousedown', startDepthDrag);
        depthBubble.addEventListener('touchstart', startDepthDrag, { passive: false });
    }

    if (depthLineContainer) {
        depthLineContainer.addEventListener('click', (e) => {
            if (e.target === depthBubble) return;
            const rect = depthLineContainer.getBoundingClientRect();
            const y = e.clientY - rect.top;
            let pct = y / rect.height;
            pct = Math.min(Math.max(pct, 0), 1);

            const scrollable = document.documentElement.scrollHeight - window.innerHeight;
            window.scrollTo({ top: pct * scrollable, behavior: 'smooth' });
        });
    }

    // ==========================================
    // 8. ДАНАЛЫҚ СӨЗДЕР КАРИСЕЛІ (Quotes Carousel)
    // ==========================================
    const quotes = [
        { text: "«Адам жеңілу үшін жаратылмаған. Адамды құртуға болады, бірақ оны жеңу мүмкін емес.»", author: "Сантьяго" },
        { text: "«Армандау өте жақсы нәрсе, бірақ менің қазір жолым болуы керек. Кім біледі, бәлкім, бүгін сәті түсетін шығар.»", author: "Сантьяго" },
        { text: "«Теңізді әрқашан әйел ретінде, оған үлкен жақсылық жасайтын немесе бас тартатын «la mar» деп ойлайтын.»", author: "Сантьяго" },
        { text: "«Шіркін, менімен бірге бала болса ғой, маған көмектесер еді және мұның бәрін өз көзімен көрер еді.»", author: "Сантьяго" }
    ];

    let currentQuoteIndex = 0;
    let quoteInterval = null;

    const quoteTextEl = document.getElementById('quoteText');
    const quoteAuthorEl = document.getElementById('quoteAuthor');
    const prevQuoteBtn = document.getElementById('prevQuoteBtn');
    const nextQuoteBtn = document.getElementById('nextQuoteBtn');
    const quoteDotsContainer = document.getElementById('quoteDots');

    function showQuote(index) {
        if (!quoteTextEl || !quoteAuthorEl) return;

        quoteTextEl.style.opacity = '0';
        quoteAuthorEl.style.opacity = '0';

        setTimeout(() => {
            currentQuoteIndex = (index + quotes.length) % quotes.length;
            quoteTextEl.textContent = quotes[currentQuoteIndex].text;
            quoteAuthorEl.textContent = quotes[currentQuoteIndex].author;

            const dots = document.querySelectorAll('.quote-dot');
            dots.forEach((dot, idx) => {
                dot.classList.toggle('active', idx === currentQuoteIndex);
            });

            quoteTextEl.style.opacity = '1';
            quoteAuthorEl.style.opacity = '1';
        }, 400);
    }

    function startQuoteRotation() {
        stopQuoteRotation();
        quoteInterval = setInterval(() => {
            showQuote(currentQuoteIndex + 1);
        }, 6000);
    }

    function stopQuoteRotation() {
        if (quoteInterval) clearInterval(quoteInterval);
    }

    if (prevQuoteBtn && nextQuoteBtn) {
        prevQuoteBtn.addEventListener('click', () => {
            showQuote(currentQuoteIndex - 1);
            startQuoteRotation();
        });
        nextQuoteBtn.addEventListener('click', () => {
            showQuote(currentQuoteIndex + 1);
            startQuoteRotation();
        });
    }

    if (quoteDotsContainer) {
        quoteDotsContainer.addEventListener('click', (e) => {
            const dot = e.target.closest('.quote-dot');
            if (dot) {
                const idx = parseInt(dot.dataset.index);
                showQuote(idx);
                startQuoteRotation();
            }
        });
    }

    if (quoteTextEl) {
        quoteTextEl.style.transition = 'opacity 0.4s ease';
        if (quoteAuthorEl) quoteAuthorEl.style.transition = 'opacity 0.4s ease';
        startQuoteRotation();
    }

    // ==========================================
    // 9. «ТЕҢІЗ СЫНАҒЫ» КВИЗІ & ПАСПОРТ МӨР ІНТЕГРАЦИЯСЫ
    // ==========================================
    const quizQuestions = [
        {
            question: "Сантьягоның түсіне қай жануар жиі кіреді?",
            options: [
                { text: "Теңіз тасбақасы", isCorrect: false },
                { text: "Африка арыстандары", isCorrect: true },
                { text: "Алып акулалар", isCorrect: false },
                { text: "Ұшқыш балықтар", isCorrect: false }
            ]
        },
        {
            question: "Сантьяго алып балықпен шайқас кезінде кімді еске алып, өзіне күш-жігер береді?",
            options: [
                { text: "Ұлы Ди Маджоны", isCorrect: true },
                { text: "Өзінің марқұм әйелін", isCorrect: false },
                { text: "Балықшы ауылының басшысын", isCorrect: false },
                { text: "Ескі досы Мартинді", isCorrect: false }
            ]
        },
        {
            question: "Ауыл балықшылары Сантьягоны 84 күн балық ұстай алмағаны үшін қалай атайды?",
            options: [
                { text: "Эль мар", isCorrect: false },
                { text: "Салао (Сәтсіз)", isCorrect: true },
                { text: "Маэстро", isCorrect: false },
                { text: "Галант", isCorrect: false }
            ]
        },
        {
            question: "Повестің соңындағы басты философиялық түйін қандай?",
            options: [
                { text: "Теңізді тек байлар ғана бағындырады", isCorrect: false },
                { text: "Адам ешқашан балық ауламауы керек", isCorrect: false },
                { text: "Адамды құртуға болады, бірақ оны жеңу мүмкін емес", isCorrect: true },
                { text: "Жалғыздық — кәріліктің басты жеңілісі", isCorrect: false }
            ]
        }
    ];

    let currentQuestionIdx = 0;
    let quizScore = 0;

    const quizCardsContainer = document.getElementById('quizCards');
    const quizProgressEl = document.getElementById('quizProgress');
    const quizResultsCard = document.getElementById('quizResultsCard');
    const quizScoreCircle = document.getElementById('quizScoreCircle');
    const quizRankTitle = document.getElementById('quizRankTitle');
    const quizRestartBtn = document.getElementById('quizRestartBtn');
    const passportStamp = document.getElementById('passportStamp');

    function initQuiz() {
        currentQuestionIdx = 0;
        quizScore = 0;
        if (quizResultsCard) quizResultsCard.classList.remove('active');
        if (passportStamp) {
            passportStamp.classList.remove('stamped');
            passportStamp.textContent = "🌊 Оқырман";
        }
        renderQuizQuestion();
    }

    function renderQuizQuestion() {
        if (!quizCardsContainer) return;
        quizCardsContainer.innerHTML = '';

        if (currentQuestionIdx >= quizQuestions.length) {
            finishQuiz();
            return;
        }

        if (quizProgressEl) quizProgressEl.textContent = `${currentQuestionIdx + 1} / ${quizQuestions.length} сұрақ`;

        const currentQ = quizQuestions[currentQuestionIdx];
        const qCard = document.createElement('div');
        qCard.className = 'quiz-quest-card active';

        const qTitle = document.createElement('h5');
        qTitle.className = 'quiz-question';
        qTitle.textContent = currentQ.question;
        qCard.appendChild(qTitle);

        const optionsDiv = document.createElement('div');
        optionsDiv.className = 'quiz-options';

        currentQ.options.forEach(opt => {
            const optBtn = document.createElement('button');
            optBtn.className = 'quiz-option-btn';
            optBtn.type = 'button';
            optBtn.textContent = opt.text;

            optBtn.addEventListener('click', () => {
                const allButtons = optionsDiv.querySelectorAll('.quiz-option-btn');
                allButtons.forEach(b => b.disabled = true);

                if (opt.isCorrect) {
                    optBtn.classList.add('correct');
                    quizScore++;
                } else {
                    optBtn.classList.add('wrong');
                    allButtons.forEach((b, idx) => {
                        if (currentQ.options[idx].isCorrect) b.classList.add('correct');
                    });
                }

                setTimeout(() => {
                    currentQuestionIdx++;
                    renderQuizQuestion();
                }, 1200);
            });

            optionsDiv.appendChild(optBtn);
        });

        qCard.appendChild(optionsDiv);
        quizCardsContainer.appendChild(qCard);
    }

    function finishQuiz() {
        if (quizCardsContainer) quizCardsContainer.innerHTML = '';
        if (quizProgressEl) quizProgressEl.textContent = "Аяқталды";
        if (quizResultsCard) quizResultsCard.classList.add('active');
        if (quizScoreCircle) quizScoreCircle.textContent = `${quizScore}/${quizQuestions.length}`;

        let rank = "";
        if (quizScore === quizQuestions.length) rank = "🌊 Теңіз тарланы";
        else if (quizScore >= 2) rank = "⚓ Капитан серігі";
        else rank = "⛵ Жас балықшы";

        if (quizRankTitle) quizRankTitle.textContent = rank;
        if (passportStamp) {
            passportStamp.textContent = rank;
            passportStamp.classList.add('stamped');
        }
    }

    if (quizRestartBtn) quizRestartBtn.addEventListener('click', initQuiz);

    // Квизді бастау
    initQuiz();
});
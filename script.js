let zIndex = 1000;
let currentLang = 'en';

const translations = {
    en: {
        whoami: "khusniddin - Junior Cybersecurity Specialist & Security Researcher",
        available: "Available: ls, whoami, clear, date, exit, firefox [url], hack-world",
        launching: "Launching Firefox with ",
        terminalTitle: "kali@khusniddin: ~",
        welcomeTerminal: "Welcome, Khusniddin. Remote session established.",
        readmeTitle: "File Manager - README.txt",
        contactTitle: "File Manager - contact.txt",
        projectInfoTitle: "Project Info: ",
        launchApp: "LAUNCH APPLICATION",
        role: "Junior Cybersecurity Specialist",
        edu: "Education",
        focus: "Focus",
        achievements: "Achievements",
        currentProjects: "CURRENT PROJECTS",
        status: "Status",
        objective: "Objective",
        eduVal: "University of Applied Sciences, Tashkent",
        focusVal: "Blue Teaming, SOC Operations & AI Security",
        achieVal: "AI-500 Hackathon Participant",
        statusVal: "Continuous Learning (TryHackMe/HTB Beginner)",
        objVal: "Strengthening defensive perimeters through AI integration.",
        contactLabel: "CONTACT INFO",
        nameLabel: "Name",
        roleLabel: "Role",
        emailLabel: "Email",
        aviaDesc: "OSINT-driven aerospace monitoring. Real-time anomaly detection for Ghost Signals and kinematic violations using AI logic.",
        brotherDesc: "Production-ready Android security suite. Advanced permission monitoring and proactive malware/spam shielding for mobile endpoints.",
        cryptoDesc: "Dual-layer encryption infrastructure with multi-algorithm strategy (AES-256, RSA-2048, ECC) and PBKDF2 hardened password stretching.",
        searchApps: "Search applications...",
        favorites: "Favorites",
        recentlyUsed: "Recently Used",
        allApps: "All Applications",
        otherProjects: "Other Projects",
        bozorchiName: "Bozorchi AI - Marketing Assistant",
        bozorchiDesc: "AI-powered marketing bot. Analyzes product images via Google Gemini and generates professional ad copy using Cerebras (Llama 3.3). Features multi-tier subscriptions and automatic watermarking.",
        operatorName: "Operator AI - Queue Management",
        operatorDesc: "Professional queue management system for banks/clinics. Features real-time updates, AI chatbot assistant, QR tickets, and advanced analytics. Built with Vanilla JS and BroadcastChannel API.",
        archiveTitle: "File Manager - /home/kali/Projects"
    },
    uz: {
        whoami: "xusniddin - Junior Kiber-xavfsizlik Mutaxassisi va Tadqiqotchi",
        available: "Mavjud buyruqlar: ls, whoami, clear, date, exit, firefox [url], hack-world",
        launching: "Firefox ishga tushirildi: ",
        terminalTitle: "kali@xusniddin: ~",
        welcomeTerminal: "Xush kelibsiz, Xusniddin. Masofaviy sessiya o'rnatildi.",
        readmeTitle: "Fayl Menejeri - README.txt",
        contactTitle: "Fayl Menejeri - contact.txt",
        projectInfoTitle: "Loyiha haqida: ",
        launchApp: "ILOVAga KIRISH",
        role: "Junior Kiber-xavfsizlik Mutaxassisi",
        edu: "Ta'lim",
        focus: "Yo'nalish",
        achievements: "Yutuqlar",
        currentProjects: "JORIY LOYIHALAR",
        status: "Holati",
        objective: "Maqsadi",
        eduVal: "Toshkent Amaliy Fanlar Universiteti",
        focusVal: "Blue Teaming, SOC va Sun'iy Intellekt Xavfsizligi",
        achieVal: "AI-500 Xakaton Ishtirokchisi",
        statusVal: "Doimiy o'rganishda (TryHackMe/HTB Beginner)",
        objVal: "Sun'iy intellekt orqali himoya perimetrlarini kuchaytirish.",
        contactLabel: "ALOQA MA'LUMOTLARI",
        nameLabel: "Ism",
        roleLabel: "Lavozim",
        emailLabel: "Elektron pochta",
        aviaDesc: "OSINT-ga asoslangan aerokosmik monitoring. AI algoritmlari yordamida 'Ghost Signals' va kinematik qoidalarni buzishni aniqlash.",
        brotherDesc: "Ishchi holatdagi Android xavfsizlik to'plami. Mobil qurilmalar uchun ruxsatlarni monitoring qilish va xavfli dasturlardan himoya qilish.",
        cryptoDesc: "Ko'p algoritmli (AES-256, RSA-2048, ECC) va PBKDF2 bilan mustahkamlangan parollarni himoya qilish infratuzilmasi.",
        searchApps: "Dasturlarni qidirish...",
        favorites: "Sevimlilar",
        recentlyUsed: "Yaqinda ishlatilgan",
        allApps: "Barcha dasturlar",
        otherProjects: "Boshqa loyihalar",
        bozorchiName: "Bozorchi AI - Marketing Yordamchisi",
        bozorchiDesc: "AI asosidagi marketing boti. Mahsulot rasmlarini Google Gemini orqali tahlil qiladi va Cerebras (Llama 3.3) yordamida professional reklama matnlarini yaratadi. Obuna va suv belgisi logikasiga ega.",
        operatorName: "Operator AI - Navbat Boshqaruv Tizimi",
        operatorDesc: "Banklar va klinikalar uchun professional navbat boshqaruv tizimi. Real-vaqt rejimida yangilanish, AI chatbot yordamchisi, QR biletlar va tahliliy hisobotlarga ega.",
        archiveTitle: "Fayl Menejeri - /home/kali/Loyihalar"
    },
    ru: {
        whoami: "хусниддин - Junior Специалист по кибербезопасности и исследователь",
        available: "Доступно: ls, whoami, clear, date, exit, firefox [url], hack-world",
        launching: "Запуск Firefox с ",
        terminalTitle: "kali@khusniddin: ~",
        welcomeTerminal: "Добро пожаловать, Хусниддин. Сессия установлена.",
        readmeTitle: "Проводник - README.txt",
        contactTitle: "Проводник - contact.txt",
        projectInfoTitle: "О проекте: ",
        launchApp: "ЗАПУСТИТЬ ПРИЛОЖЕНИЕ",
        role: "Junior Специалист по кибербезопасности",
        edu: "Образование",
        focus: "Специализация",
        achievements: "Достижения",
        currentProjects: "ТЕКУЩИЕ ПРОЕКТЫ",
        status: "Статус",
        objective: "Цель",
        eduVal: "Университет прикладных наук, Ташкент",
        focusVal: "Blue Teaming, SOC и безопасность ИИ",
        achieVal: "Участник AI-500 Хакатона",
        statusVal: "Постоянное обучение (TryHackMe/HTB Beginner)",
        objVal: "Укрепление защитных периметров через интеграцию ИИ.",
        contactLabel: "КОНТАКТНАЯ ИНФОРМАЦИЯ",
        nameLabel: "Имя",
        roleLabel: "Должность",
        emailLabel: "Электронная почта",
        aviaDesc: "Аэрокосмический мониторинг на базе OSINT. Обнаружение аномалий 'Ghost Signals' с использованием логики ИИ.",
        brotherDesc: "Готовый к работе пакет безопасности Android. Мониторинг разрешений и защита мобильных устройств от угроз.",
        cryptoDesc: "Двухуровневая инфраструктура шифрования (AES-256, RSA-2048, ECC) с защитой паролей через PBKDF2.",
        searchApps: "Поиск приложений...",
        favorites: "Избранное",
        recentlyUsed: "Недавние",
        allApps: "Все приложения",
        otherProjects: "Другие проекты",
        bozorchiName: "Bozorchi AI - Маркетинг-ассистент",
        bozorchiDesc: "Маркетинговый бот на базе ИИ. Анализирует изображения товаров через Google Gemini и создает профессиональные рекламные тексты с помощью Cerebras (Llama 3.3). Имеет систему подписок и водяных знаков.",
        operatorName: "Operator AI - Система управления очередью",
        operatorDesc: "Профессиональная система управления очередью для банков и клиник. Включает обновления в реальном времени, AI-чатбота, QR-билеты и продвинутую аналитику.",
        archiveTitle: "Проводник - /home/kali/Проекты"
    },
};

function setLang(lang) {
    currentLang = lang;
    document.querySelectorAll('.lang-switcher span').forEach(s => s.classList.remove('active'));
    // Find the span that matches lang and add active
    const spans = document.querySelectorAll('.lang-switcher span');
    if (lang === 'en') spans[0].classList.add('active');
    else if (lang === 'uz') spans[1].classList.add('active');
    else if (lang === 'ru') spans[2].classList.add('active');
    
    updateUI();
}

function updateUI() {
    const t = translations[currentLang];
    // Update main desktop elements that are persistent
    const searchInput = document.querySelector('.menu-search input');
    if (searchInput) searchInput.placeholder = t.searchApps;
    
    const catItems = document.querySelectorAll('.cat-item');
    if (catItems.length >= 3) {
        catItems[0].innerHTML = `<i data-lucide="star"></i> ${t.favorites}`;
        catItems[1].innerHTML = `<i data-lucide="clock"></i> ${t.recentlyUsed}`;
        catItems[2].innerHTML = `<i data-lucide="layout-grid"></i> ${t.allApps}`;
        lucide.createIcons();
    }
}


document.addEventListener('DOMContentLoaded', () => {
    updateClocks();
    setInterval(updateClocks, 1000);
    setLang('en');
    
    // Focus password on load
    document.getElementById('login-pass').focus();

    // Enter to unlock
    document.getElementById('login-pass').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') unlockDesktop();
    });
});

function updateClocks() {
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const fullDate = now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }) + " " + timeStr;
    
    document.getElementById('login-clock').innerText = timeStr;
    document.getElementById('top-clock').innerText = fullDate;
}

function unlockDesktop() {
    document.getElementById('login-screen').classList.add('hidden');
    document.getElementById('desktop').classList.remove('hidden');
    // Startup sound or logs could go here
}

function lockDesktop() {
    document.getElementById('login-screen').classList.remove('hidden');
    document.getElementById('desktop').classList.add('hidden');
}

function toggleMenu() {
    const menu = document.getElementById('start-menu');
    menu.classList.toggle('hidden');
}

// ---- WINDOW MANAGER ----

function openWindow(id, content, isIframe = true) {
    if (document.getElementById(id + '-win')) {
        const win = document.getElementById(id + '-win');
        win.style.zIndex = ++zIndex;
        return;
    }

    const win = document.createElement('div');
    win.id = id + '-win';
    win.className = 'window';
    win.style.width = '1000px';
    win.style.height = '600px';
    win.style.top = (50 + (zIndex - 1000) * 20) + 'px';
    win.style.left = (150 + (zIndex - 1000) * 20) + 'px';
    win.style.zIndex = ++zIndex;

    let title = id.toUpperCase();
    let body = '';

    if (content === 'readme') {
        const t = translations[currentLang];
        title = t.readmeTitle;
        body = `
            <div style="padding:40px; color:#c0caf5; font-family:'Fira Code', monospace; line-height:1.6; overflow-y:auto; height:100%;">
                <h2 style="color:#2c9aff">KHUSNIDDIN | ${t.role}</h2>
                <hr style="border:0; border-top:1px solid #333; margin:20px 0;">
                
                <p style="color:#ffb86c"><b>[SYSTEM PROFILE]</b></p>
                <p><b>${t.edu}:</b> ${t.eduVal}</p>
                <p><b>${t.focus}:</b> ${t.focusVal}</p>
                <p><b>${t.achievements}:</b> ${t.achieVal}</p>
                
                <hr style="border:0; border-top:1px solid #333; margin:20px 0;">
                
                <p style="color:#50fa7b"><b>[${t.currentProjects}]</b></p>
                <ul style="margin-left:20px; margin-top:10px;">
                    <li><b>Cyber-AVIA:</b> ${t.aviaDesc.split('.')[0]}.</li>
                    <li><b>Cyber Brother:</b> ${t.brotherDesc.split('.')[0]}.</li>
                    <li><b>Secure Crypto:</b> ${t.cryptoDesc.split('.')[0]}.</li>
                </ul>

                <p style="margin-top:20px; color:#888;">> ${t.status}: ${t.statusVal}</p>
                <p style="color:#2c9aff;">> ${t.objective}: ${t.objVal}</p>
            </div>
        `;
    } else if (content === 'archive') {
        const t = translations[currentLang];
        title = t.archiveTitle;
        body = `
            <div style="padding:20px; color:#c0caf5; font-family:'Fira Code', monospace;">
                <div style="display:grid; grid-template-columns: repeat(auto-fill, 110px); gap:20px;">
                    <div class="desktop-icon" onclick="openWindow('bozorchi-info', 'info-bozorchi')" style="width:100px; cursor:pointer;">
                        <i data-lucide="bot" style="width:40px; height:40px; color:#ffb86c"></i>
                        <span style="font-size:10px; display:block; margin-top:5px;">Bozorchi_AI</span>
                    </div>
                    <div class="desktop-icon" onclick="openWindow('operator-info', 'info-operator')" style="width:100px; cursor:pointer;">
                        <i data-lucide="users" style="width:40px; height:40px; color:#2c9aff"></i>
                        <span style="font-size:10px; display:block; margin-top:5px;">Operator_AI</span>
                    </div>
                </div>
            </div>
        `;
    } else if (content === 'contact') {
        const t = translations[currentLang];
        title = t.contactTitle;
        body = `
            <div style="padding:40px; color:#c0caf5; font-family:'Fira Code', monospace; line-height:1.6;">
                <h2 style="color:#2c9aff">${t.contactLabel}</h2>
                <hr style="border:0; border-top:1px solid #333; margin:20px 0;">
                <p><b>${t.nameLabel}:</b> Khusniddin</p>
                <p><b>${t.roleLabel}:</b> ${t.role}</p>
                <p><b>${t.emailLabel}:</b> <a href="mailto:husniddinhamidov@hotmail.com" style="color:#50fa7b;">husniddinhamidov@hotmail.com</a></p>
                <p><b>GitHub:</b> <a href="https://github.com/khusniddinworks" target="_blank" style="color:#50fa7b;">github.com/khusniddinworks</a></p>
                <p><b>Telegram:</b> <a href="https://t.me/khusniddinkhamidov" target="_blank" style="color:#50fa7b;">@khusniddinkhamidov</a></p>
                <p><b>Channel:</b> <a href="https://t.me/cyberbrotheruz" target="_blank" style="color:#50fa7b;">t.me/cyberbrotheruz</a></p>
                <p style="margin-top:20px;">> I build AI-assisted security ecosystems and hunting platforms.</p>
            </div>
        `;
    } else if (content.startsWith('info-')) {
        const t = translations[currentLang];
        const app = content.split('-')[1];
        let appName = "", appDesc = "", appTech = "", launchFn = "";
        
        if (app === 'avia') {
            appName = "Cyber-AVIA";
            appDesc = t.aviaDesc;
            appTech = "Python, AI/ML, OSINT, Leaflet.js";
            launchFn = `openFirefox('https://cyber-avia.onrender.com/')`;
        } else if (app === 'brother') {
            appName = "Cyber Brother";
            appDesc = t.brotherDesc;
            appTech = "Android, Mobile Security, API";
            launchFn = `openFirefox('https://cyber-brother.onrender.com')`;
        } else if (app === 'crypto') {
            appName = "Secure Crypto Bot 2.0";
            appDesc = t.cryptoDesc;
            appTech = "Python, Cryptography, Telegram API";
            launchFn = `openFirefox('https://t.me/encryptionbrobot')`;
        } else if (app === 'bozorchi') {
            appName = t.bozorchiName;
            appDesc = t.bozorchiDesc;
            appTech = "Google Gemini, Cerebras (Llama-3.3), SQLite, Telebot";
            launchFn = "";
        } else if (app === 'operator') {
            appName = t.operatorName;
            appDesc = t.operatorDesc;
            appTech = "Vanilla JS, LocalStorage, BroadcastChannel API, CSS Grid";
            launchFn = "";
        }
        
        title = t.projectInfoTitle + appName;
        body = `
            <div style="padding:40px; color:#c0caf5; font-family:'Fira Code', monospace; line-height:1.6;">
                <h2 style="color:#ffb86c">${appName}</h2>
                <hr style="border:0; border-top:1px solid #333; margin:20px 0;">
                <p><b>Description:</b> ${appDesc}</p>
                <p style="margin-top:10px;"><b>Stack:</b> <span style="color:#50fa7b">${appTech}</span></p>
                <br>
                ${launchFn ? `<button onclick="${launchFn}; closeWin('${id}-win')" style="background:#2c9aff; color:#fff; border:none; padding:10px 20px; font-family:'Fira Code'; font-weight:bold; cursor:pointer; border-radius:4px; margin-top:20px;">${t.launchApp}</button>` : ''}
            </div>
        `;
    } else {
        body = `<iframe src="${content}"></iframe>`;
    }

    win.innerHTML = `
        <div class="window-header" onmousedown="focusWin('${id}-win')">
            <div class="window-title"><i data-lucide="layout"></i> ${title}</div>
            <div class="window-controls">
                <div class="ctrl min"></div>
                <div class="ctrl max"></div>
                <div class="ctrl close" onclick="closeWin('${id}-win')"></div>
            </div>
        </div>
        <div class="window-body">${body}</div>
    `;

    document.getElementById('window-container').appendChild(win);
    lucide.createIcons();
    makeDraggable(win);
}

function openFirefox(url = 'https://google.com') {
    const id = 'firefox-' + Date.now();
    const win = document.createElement('div');
    win.id = id;
    win.className = 'window';
    win.style.width = '1100px';
    win.style.height = '700px';
    win.style.top = '100px';
    win.style.left = '200px';
    win.style.zIndex = ++zIndex;

    win.innerHTML = `
        <div class="window-header" onmousedown="focusWin('${id}')">
            <div class="window-title"><i data-lucide="globe"></i> Firefox Web Browser</div>
            <div class="window-controls">
                <div class="ctrl min"></div>
                <div class="ctrl max"></div>
                <div class="ctrl close" onclick="closeWin('${id}')"></div>
            </div>
        </div>
        <div class="browser-chrome">
            <i data-lucide="arrow-left"></i>
            <i data-lucide="arrow-right"></i>
            <i data-lucide="rotate-ccw"></i>
            <input type="text" placeholder="https://..." value="${url}" onkeypress="handleBrowsing(this, event, '${id}')">
        </div>
        <div class="window-body">
            <iframe src="${url}" id="${id}-frame"></iframe>
        </div>
    `;

    document.getElementById('window-container').appendChild(win);
    lucide.createIcons();
    makeDraggable(win);
}

function handleBrowsing(input, e, winId) {
    if (e.key === 'Enter') {
        let url = input.value;
        if (!url.startsWith('http')) url = 'https://' + url;
        document.getElementById(winId + '-frame').src = url;
    }
}

const KALI_PROMPT = `<span><span style="color:#2c9aff">┌──(</span><span style="color:#fff">kali㉿kali</span><span style="color:#2c9aff">)-[</span><span style="color:#fff">~</span><span style="color:#2c9aff">]</span></span><br><span><span style="color:#2c9aff">└─$</span></span>`;

function openTerminal() {
    const id = 'term-' + Date.now();
    const win = document.createElement('div');
    win.id = id;
    win.className = 'window';
    win.style.width = '800px';
    win.style.height = '500px';
    win.style.top = '150px';
    win.style.left = '300px';
    win.style.zIndex = ++zIndex;

    win.innerHTML = `
        <div class="window-header" onmousedown="focusWin('${id}')">
            <div class="window-title"><i data-lucide="terminal"></i> kali@khusniddin: ~</div>
            <div class="window-controls">
                <div class="ctrl min"></div>
                <div class="ctrl max"></div>
                <div class="ctrl close" onclick="closeWin('${id}')"></div>
            </div>
        </div>
        <div class="window-body terminal-body" onclick="this.querySelector('input').focus()">
            <div id="${id}-history">
                <p style="color:#fff">Kali Linux 2024.1 (Rolling release)</p>
                <p style="color:#888">Welcome, Khusniddin. Remote session established.</p>
                <br>
            </div>
            <div class="term-line" style="flex-direction:column; align-items:flex-start;">
                <div class="term-prompt">${KALI_PROMPT}</div>
                <input type="text" class="term-input" autofocus onkeypress="handleTerminal(this, event, '${id}')" style="margin-left: 35px; margin-top: -20px; width: calc(100% - 40px);">
            </div>
        </div>
    `;

    document.getElementById('window-container').appendChild(win);
    lucide.createIcons();
    makeDraggable(win);
}

function handleTerminal(input, e, winId) {
    if (e.key === 'Enter') {
        const t = translations[currentLang];
        const cmd = input.value.trim().toLowerCase();
        const history = document.getElementById(winId + '-history');
        
        const line = document.createElement('div');
        line.innerHTML = `<div class="term-prompt">${KALI_PROMPT}</div> <span style="margin-left:35px; margin-top:-20px; display:block;">${input.value}</span>`;
        history.appendChild(line);

        const response = document.createElement('p');
        response.style.marginLeft = "35px";
        if (cmd === 'ls') response.innerText = "Cyber_AVIA.bin  Cyber_Brother.apk  Secure_Crypto_v2  README.txt";
        else if (cmd === 'whoami') response.innerText = t.whoami;
        else if (cmd === 'help') response.innerText = t.available;
        else if (cmd === 'clear') history.innerHTML = '';
        else if (cmd === 'date') response.innerText = new Date().toString();
        else if (cmd.startsWith('firefox')) {
            const url = cmd.split(' ')[1] || 'https://google.com';
            openFirefox(url);
            response.innerText = t.launching + url + "...";
        }
        else if (cmd === 'hack-world') response.innerHTML = "<span style='color:#ff5555'>[CRITICAL] Permission denied. Root access required for global destruction.</span>";
        else if (cmd) response.innerText = `Command '${cmd}' not found. Type 'help' for options.`;
        
        history.appendChild(response);
        input.value = '';
        input.scrollIntoView();
    }
}

function closeWin(id) { document.getElementById(id).remove(); }
function focusWin(id) { document.getElementById(id).style.zIndex = ++zIndex; }
function openBlank(url) { window.open(url, '_blank'); }

function makeDraggable(el) {
    const header = el.querySelector('.window-header');
    let x = 0, y = 0, nx = 0, ny = 0;

    header.onmousedown = (e) => {
        if (e.target.classList.contains('ctrl')) return;
        e.preventDefault();
        nx = e.clientX; ny = e.clientY;
        document.onmouseup = () => { document.onmouseup = null; document.onmousemove = null; };
        document.onmousemove = (e) => {
            x = nx - e.clientX; y = ny - e.clientY;
            nx = e.clientX; ny = e.clientY;
            el.style.top = (el.offsetTop - y) + "px";
            el.style.left = (el.offsetLeft - x) + "px";
        };
    };
}

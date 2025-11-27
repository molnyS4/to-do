// === БАЗА ДАНИХ ПЕРЕКЛАДІВ (10 МОВ) ===
const translations = {
    uk: {
        settings_title: "Налаштування",
        language_label: "Мова інтерфейсу",
        accessibility_title: "Спеціальні можливості",
        high_contrast: "Високий контраст",
        large_text: "Великий текст",
        app_title: "Мої Завдання",
        fate_btn: "Доля",
        input_placeholder: "Додати нове завдання...",
        priority_normal: "Звичайний",
        priority_important: "Важливий",
        repeat_label: "Повтор",
        add_btn: "Додати",
        fate_result_title: "Доля обрала:",
        fate_close_btn: "Зрозумів!",
        alert_empty: "Напишіть завдання!",
        alert_no_tasks: "Спочатку додайте завдання!"
    },
    en: {
        settings_title: "Settings",
        language_label: "Language",
        accessibility_title: "Accessibility",
        high_contrast: "High Contrast",
        large_text: "Large Text",
        app_title: "My Tasks",
        fate_btn: "Fate",
        input_placeholder: "Add a new task...",
        priority_normal: "Normal",
        priority_important: "Important",
        repeat_label: "Repeat",
        add_btn: "Add Task",
        fate_result_title: "Fate has chosen:",
        fate_close_btn: "Got it!",
        alert_empty: "Please write a task!",
        alert_no_tasks: "Add tasks first!"
    },
    pl: {
        settings_title: "Ustawienia",
        language_label: "Język",
        accessibility_title: "Dostępność",
        high_contrast: "Wysoki kontrast",
        large_text: "Duży tekst",
        app_title: "Moje Zadania",
        fate_btn: "Los",
        input_placeholder: "Dodaj nowe zadanie...",
        priority_normal: "Normalny",
        priority_important: "Ważny",
        repeat_label: "Powtórz",
        add_btn: "Dodaj",
        fate_result_title: "Los wybrał:",
        fate_close_btn: "Rozumiem!",
        alert_empty: "Wpisz treść zadania!",
        alert_no_tasks: "Najpierw dodaj zadania!"
    },
    de: { settings_title: "Einstellungen", language_label: "Sprache", accessibility_title: "Barrierefreiheit", high_contrast: "Hoher Kontrast", large_text: "Großer Text", app_title: "Meine Aufgaben", fate_btn: "Schicksal", input_placeholder: "Neue Aufgabe...", priority_normal: "Normal", priority_important: "Wichtig", repeat_label: "Wiederholen", add_btn: "Hinzufügen", fate_result_title: "Das Schicksal wählte:", fate_close_btn: "Verstanden!", alert_empty: "Schreiben Sie etwas!", alert_no_tasks: "Keine Aufgaben!" },
    fr: { settings_title: "Paramètres", language_label: "Langue", accessibility_title: "Accessibilité", high_contrast: "Contraste élevé", large_text: "Grand texte", app_title: "Mes Tâches", fate_btn: "Destin", input_placeholder: "Ajouter une tâche...", priority_normal: "Normal", priority_important: "Important", repeat_label: "Répéter", add_btn: "Ajouter", fate_result_title: "Le destin a choisi:", fate_close_btn: "Compris!", alert_empty: "Écrivez quelque chose!", alert_no_tasks: "Ajoutez d'abord des tâches!" },
    es: { settings_title: "Ajustes", language_label: "Idioma", accessibility_title: "Accesibilidad", high_contrast: "Alto contraste", large_text: "Texto grande", app_title: "Mis Tareas", fate_btn: "Destino", input_placeholder: "Añadir tarea...", priority_normal: "Normal", priority_important: "Importante", repeat_label: "Repetir", add_btn: "Añadir", fate_result_title: "El destino eligió:", fate_close_btn: "¡Entendido!", alert_empty: "¡Escribe algo!", alert_no_tasks: "¡Añade tareas primero!" },
    it: { settings_title: "Impostazioni", language_label: "Lingua", accessibility_title: "Accessibilità", high_contrast: "Contrasto elevato", large_text: "Testo grande", app_title: "I Miei Compiti", fate_btn: "Destino", input_placeholder: "Aggiungi attività...", priority_normal: "Normale", priority_important: "Importante", repeat_label: "Ripetere", add_btn: "Aggiungi", fate_result_title: "Il destino ha scelto:", fate_close_btn: "Capito!", alert_empty: "Scrivi qualcosa!", alert_no_tasks: "Aggiungi prima le attività!" },
    pt: { settings_title: "Configurações", language_label: "Idioma", accessibility_title: "Acessibilidade", high_contrast: "Alto contraste", large_text: "Texto grande", app_title: "Minhas Tarefas", fate_btn: "Destino", input_placeholder: "Adicionar tarefa...", priority_normal: "Normal", priority_important: "Importante", repeat_label: "Repetir", add_btn: "Adicionar", fate_result_title: "O destino escolheu:", fate_close_btn: "Entendi!", alert_empty: "Escreva algo!", alert_no_tasks: "Adicione tarefas primeiro!" },
    zh: { settings_title: "设置", language_label: "语言", accessibility_title: "辅助功能", high_contrast: "高对比度", large_text: "大号文字", app_title: "我的任务", fate_btn: "命运", input_placeholder: "添加新任务...", priority_normal: "普通", priority_important: "重要", repeat_label: "重复", add_btn: "添加", fate_result_title: "命运选择了：", fate_close_btn: "明白了！", alert_empty: "请写点什么！", alert_no_tasks: "先添加任务！" },
    ja: { settings_title: "設定", language_label: "言語", accessibility_title: "アクセシビリティ", high_contrast: "ハイコントラスト", large_text: "大きな文字", app_title: "私のタスク", fate_btn: "運命", input_placeholder: "新しいタスク...", priority_normal: "普通", priority_important: "重要", repeat_label: "繰り返す", add_btn: "追加", fate_result_title: "運命の選択：", fate_close_btn: "了解！", alert_empty: "何か書いてください！", alert_no_tasks: "タスクを追加してください！" }
};

// Змінні для елементів
const inputBox = document.getElementById("input-box");
const dateBox = document.getElementById("date-box");
const listContainer = document.getElementById("list-container");
const prioritySelector = document.getElementById("priority-selector");
const repeatBox = document.getElementById("repeat-box");
const sidebar = document.getElementById("sidebar");
const languageSelect = document.getElementById("language-select");

// Поточна мова (за замовчуванням 'uk')
let currentLang = localStorage.getItem('selectedLang') || 'uk';

// === ІНІЦІАЛІЗАЦІЯ ===
// Встановлюємо збережену мову і налаштування при завантаженні
languageSelect.value = currentLang;
applyLanguage(currentLang);
checkAccessibilitySettings();
showTask();

// === ФУНКЦІЇ МЕНЮ ===
function toggleMenu() {
    if (sidebar.style.width === "300px") {
        sidebar.style.width = "0";
    } else {
        sidebar.style.width = "300px";
    }
}

// === ФУНКЦІЇ ПЕРЕКЛАДУ ===
function changeLanguage() {
    currentLang = languageSelect.value;
    localStorage.setItem('selectedLang', currentLang); // Зберігаємо вибір
    applyLanguage(currentLang);
}

function applyLanguage(lang) {
    const t = translations[lang];
    
    // Знаходимо всі елементи з атрибутом data-lang і міняємо текст
    document.querySelectorAll('[data-lang]').forEach(element => {
        const key = element.getAttribute('data-lang');
        if (t[key]) {
            element.innerText = t[key];
        }
    });

    // Окремо для placeholder (бо це атрибут, а не текст)
    inputBox.placeholder = t.input_placeholder;
}

// === ФУНКЦІЇ ДОСТУПНОСТІ ===
function toggleContrast() {
    document.body.classList.toggle("high-contrast");
    localStorage.setItem('highContrast', document.body.classList.contains("high-contrast"));
}

function toggleLargeText() {
    document.body.classList.toggle("large-text");
    localStorage.setItem('largeText', document.body.classList.contains("large-text"));
}

function checkAccessibilitySettings() {
    if (localStorage.getItem('highContrast') === 'true') {
        document.body.classList.add("high-contrast");
        document.getElementById("contrast-toggle").checked = true;
    }
    if (localStorage.getItem('largeText') === 'true') {
        document.body.classList.add("large-text");
        document.getElementById("text-toggle").checked = true;
    }
}

// === ФУНКЦІЇ TODO LIST (Старі) ===
function addTask() {
    if(inputBox.value === ''){
        alert(translations[currentLang].alert_empty); // Перекладений alert
    }
    else {
        let li = document.createElement("li");
        
        let dateHtml = dateBox.value ? `<span class="tag tag-date"><i class="fa-regular fa-calendar"></i> ${dateBox.value}</span>` : '';
        let importantHtml = prioritySelector.value === 'important' ? `<span class="tag tag-important">!</span>` : '';
        let repeatHtml = repeatBox.checked ? `<span class="tag tag-repeat"><i class="fa-solid fa-rotate"></i></span>` : '';

        li.innerHTML = `
            ${inputBox.value}
            <div class="task-info">
                ${importantHtml} ${dateHtml} ${repeatHtml}
            </div>
            <span class="delete-btn">\u00d7</span>
        `;
        listContainer.appendChild(li);
    }
    inputBox.value = "";
    dateBox.value = "";
    repeatBox.checked = false;
    saveData();
}

listContainer.addEventListener("click", function(e){
    if(e.target.tagName === "LI" || e.target.closest(".task-info")){
        e.target.closest("li").classList.toggle("checked");
        saveData();
    }
    else if(e.target.classList.contains("delete-btn")){
        e.target.parentElement.remove();
        saveData();
    }
}, false);

function pickRandomTask() {
    const tasks = document.querySelectorAll("ul li:not(.checked)");
    if (tasks.length === 0) {
        alert(translations[currentLang].alert_no_tasks);
        return;
    }
    const randomIndex = Math.floor(Math.random() * tasks.length);
    const taskContent = tasks[randomIndex].childNodes[0].textContent.trim();
    
    document.getElementById("focus-task-text").innerText = taskContent;
    document.getElementById("focus-overlay").classList.remove("hidden");
}

function closeFocus() {
    document.getElementById("focus-overlay").classList.add("hidden");
}

function saveData(){
    localStorage.setItem("data-v3", listContainer.innerHTML); // Новий ключ збереження
}

function showTask(){
    listContainer.innerHTML = localStorage.getItem("data-v3");
}
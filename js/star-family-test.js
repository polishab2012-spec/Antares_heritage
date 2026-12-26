// star-test.js — тест "Кто ты из Звёздной семьи?" (26 вопросов, с картинками)

// Данные вопросов (26 вопросов, у каждого ровно 4 варианта)
const questions = [
    // 1
    {
        question: "Как ты относишься к бессмертию?",
        options: [
            { text: "Это ответственность, которую я принимаю", points: { svetayo: 3, melissa: 2, merian: 1 } },
            { text: "Это скучно, надо развлекаться!", points: { selestina: 3, klaria: 2, larvia: 1 } },
            { text: "Это дар, который нужно использовать с умом", points: { merian: 3, ledia: 2, melissa: 1 } },
            { text: "Это возможность стать лучше и сильнее", points: { anira: 3, larvia: 2, svetayo: 1 } }
        ]
    },
    // 2
    {
        question: "Какая стихия тебе ближе?",
        options: [
            { text: "Солнце и свет", points: { selestina: 3, svetayo: 2, klaria: 1 } },
            { text: "Луна и ночь", points: { melissa: 3, ledia: 2, merian: 1 } },
            { text: "Лава и огонь", points: { larvia: 3, selestina: 2, anira: 1 } },
            { text: "Вода и лёд", points: { merian: 3, ledia: 2, melissa: 1 } }
        ]
    },
    // 3
    {
        question: "Твой стиль управления?",
        options: [
            { text: "Мудрая и справедливая", points: { svetayo: 3, melissa: 2, merian: 1 } },
            { text: "Спокойная и задумчивая", points: { melissa: 3, ledia: 2, merian: 1 } },
            { text: "Яркая и вдохновляющая", points: { selestina: 3, klaria: 2, larvia: 1 } },
            { text: "Энергичная и практичная", points: { merian: 3, larvia: 3, anira: 1 } }
        ]
    },
    // 4
    {
        question: "Какой напиток ты выберешь на Совете?",
        options: [
            { text: "Чай с травами и мёдом — успокаивает", points: { svetayo: 3, melissa: 2, merian: 1 } },
            { text: "Жидкий свет — дарит неожиданности", points: { selestina: 3, klaria: 3, larvia: 2 } },
            { text: "Чистую воду — освежает", points: { merian: 3, ledia: 2, melissa: 1 } },
            { text: "Тёмный эликсир — бодрит", points: { anira: 3, larvia: 2, svetayo: 1 } }
        ]
    },
    // 5
    {
        question: "Что ты делаешь, когда кто-то перечит тебе на Совете?",
        options: [
            { text: "Слушаю и принимаю решение", points: { svetayo: 3, melissa: 2, ledia: 1 } },
            { text: "Переубеждаю своей харизмой", points: { selestina: 3, klaria: 2, larvia: 1 } },
            { text: "Взрываюсь (в прямом смысле)", points: { larvia: 3, merian: 2, anira: 1 } },
            { text: "Замораживаю оппонента", points: { ledia: 3, melissa: 1, merian: 1 } }
        ]
    },
    // 6
    {
        question: "Какую роль ты играешь в Звёздной семье?",
        options: [
            { text: "Глава, которая всех объединяет", points: { svetayo: 3, melissa: 1, merian: 1 } },
            { text: "Та, кто поддерживает связь с прошлым", points: { melissa: 3, ledia: 2, svetayo: 1 } },
            { text: "Душа компании, что разряжает обстановку", points: { selestina: 3, klaria: 3, larvia: 2 } },
            { text: "Загадочная и сильная", points: { anira: 3, larvia: 2, svetayo: 1 } }
        ]
    },
    // 7
    {
        question: "Какой цвет у твоей магии?",
        options: [
            { text: "Золотой и белый", points: { svetayo: 3, selestina: 2, klaria: 1 } },
            { text: "Серебряный и синий", points: { melissa: 3, merian: 2, ledia: 1 } },
            { text: "Красный и фиолетовый", points: { larvia: 3, anira: 2, selestina: 1 } },
            { text: "Голубой и белый", points: { ledia: 3, melissa: 2, merian: 1 } }
        ]
    },
    // 8
    {
        question: "Твоё любимое время суток?",
        options: [
            { text: "Рассвет — начало всего", points: { svetayo: 3, selestina: 2, klaria: 1 } },
            { text: "Ночь — время тайн", points: { melissa: 3, ledia: 2, anira: 1 } },
            { text: "Полдень — пик энергии", points: { selestina: 3, larvia: 2, svetayo: 1 } },
            { text: "Сумерки — между светом и тьмой", points: { anira: 3, merian: 2, ledia: 1 } }
        ]
    },
    // 9
    {
        question: "Как ты относишься к хаосу?",
        options: [
            { text: "Стараюсь его упорядочить", points: { svetayo: 3, melissa: 2, ledia: 1 } },
            { text: "Обожаю хаос — это весело!", points: { selestina: 3, klaria: 3, larvia: 2 } },
            { text: "Принимаю как часть жизни", points: { merian: 3, anira: 2, svetayo: 1 } },
            { text: "Замораживаю хаос на месте", points: { ledia: 3, melissa: 2, merian: 1 } }
        ]
    },
    // 10
    {
        question: "Какой артефакт ты выберешь?",
        options: [
            { text: "Жезл Вселенной", points: { svetayo: 3, melissa: 2, merian: 1 } },
            { text: "Лунная диадема", points: { melissa: 3, ledia: 2, merian: 1 } },
            { text: "Солнечный амулет", points: { selestina: 3, klaria: 2, larvia: 1 } },
            { text: "Кристалл тьмы", points: { anira: 3, larvia: 2, svetayo: 1 } }
        ]
    },
    // 11
    {
        question: "Какой у тебя любимый звук?",
        options: [
            { text: "Пение звёзд", points: { svetayo: 3, melissa: 2, selestina: 1 } },
            { text: "Шёпот волн", points: { merian: 3, melissa: 2, ledia: 1 } },
            { text: "Треск лавы", points: { larvia: 3, selestina: 2, anira: 1 } },
            { text: "Тиканье часов", points: { klaria: 3, selestina: 2, anira: 1 } }
        ]
    },
    // 12
    {
        question: "Какой твой любимый цветок?",
        options: [
            { text: "Светоцвет", points: { svetayo: 3, selestina: 2, melissa: 1 } },
            { text: "Луноцвет", points: { melissa: 3, ledia: 2, merian: 1 } },
            { text: "Солнцецвет", points: { selestina: 3, klaria: 2, larvia: 1 } },
            { text: "Цветок тьмы", points: { anira: 3, larvia: 2, svetayo: 1 } }
        ]
    },
    // 13
    {
        question: "Что ты делаешь в свободное время?",
        options: [
            { text: "Наблюдаю за звёздами", points: { svetayo: 3, melissa: 2, merian: 1 } },
            { text: "Исследую новые миры", points: { selestina: 3, larvia: 2, merian: 1 } },
            { text: "Плаваю в океане", points: { merian: 3, melissa: 2, ledia: 1 } },
            { text: "Играю в шахматы", points: { ledia: 3, melissa: 2, merian: 1 } }
        ]
    },
    // 14
    {
        question: "Как ты относишься к семье?",
        options: [
            { text: "Семья — это всё", points: { svetayo: 3, melissa: 2, merian: 1 } },
            { text: "Семья — это история", points: { melissa: 3, ledia: 2, svetayo: 1 } },
            { text: "Семья — это веселье!", points: { selestina: 3, klaria: 3, larvia: 2 } },
            { text: "Семья — это вызов", points: { anira: 3, larvia: 2, ledia: 1 } }
        ]
    },
    // 15
    {
        question: "Какой твой любимый праздник?",
        options: [
            { text: "Звёздный фестиваль", points: { svetayo: 3, melissa: 2, selestina: 1 } },
            { text: "Лунный бал", points: { melissa: 3, ledia: 2, merian: 1 } },
            { text: "Солнечный карнавал", points: { selestina: 3, klaria: 2, larvia: 1 } },
            { text: "Фестиваль тьмы", points: { anira: 3, larvia: 2, svetayo: 1 } }
        ]
    },
    // 16
    {
        question: "Что ты делаешь, когда злишься?",
        options: [
            { text: "Сохраняю спокойствие", points: { svetayo: 3, melissa: 2, ledia: 1 } },
            { text: "Громко выражаю эмоции", points: { selestina: 3, larvia: 2, klaria: 1 } },
            { text: "Погружаюсь в работу", points: { merian: 3, ledia: 2, melissa: 1 } },
            { text: "Саркастично улыбаюсь", points: { anira: 3, larvia: 2, selestina: 1 } }
        ]
    },
    // 17
    {
        question: "Как ты относишься к правилам?",
        options: [
            { text: "Правила важны для порядка", points: { svetayo: 3, melissa: 2, ledia: 1 } },
            { text: "Правила созданы, чтобы их нарушать", points: { selestina: 3, klaria: 2, larvia: 1 } },
            { text: "Правила нужно знать, чтобы их применять", points: { merian: 3, ledia: 2, melissa: 1 } },
            { text: "Я сама устанавливаю правила", points: { anira: 3, larvia: 2, svetayo: 1 } }
        ]
    },
    // 18
    {
        question: "Какой твой любимый элемент?",
        options: [
            { text: "Свет и энергия", points: { svetayo: 3, selestina: 2, melissa: 1 } },
            { text: "Вода и глубина", points: { merian: 3, melissa: 2, ledia: 1 } },
            { text: "Огонь и страсть", points: { larvia: 3, selestina: 2, anira: 1 } },
            { text: "Лёд и покой", points: { ledia: 3, merian: 2, melissa: 1 } }
        ]
    },
    // 19
    {
        question: "Что ты ценишь в людях?",
        options: [
            { text: "Мудрость и справедливость", points: { svetayo: 3, melissa: 2, ledia: 1 } },
            { text: "Энергию и харизму", points: { selestina: 3, larvia: 2, klaria: 1 } },
            { text: "Надёжность и практичность", points: { merian: 3, ledia: 2, melissa: 1 } },
            { text: "Честность и силу", points: { anira: 3, larvia: 2, svetayo: 1 } }
        ]
    },
    // 20
    {
        question: "Какой твой любимый месяц?",
        options: [
            { text: "Январь — время льда", points: { ledia: 3, melissa: 2, merian: 1 } },
            { text: "Март — начало весны", points: { svetayo: 3, selestina: 2, klaria: 1 } },
            { text: "Июнь — лето и солнце", points: { selestina: 3, larvia: 2, svetayo: 1 } },
            { text: "Сентябрь — время перемен", points: { anira: 3, merian: 2, klaria: 1 } }
        ]
    },
    // 21
    {
        question: "Что ты делаешь в сложной битве?",
        options: [
            { text: "Объединяю силы союзников", points: { svetayo: 3, melissa: 2, merian: 1 } },
            { text: "Ищу слабое место врага", points: { anira: 3, larvia: 2, ledia: 1 } },
            { text: "Атакую с максимальной мощью", points: { larvia: 3, selestina: 2, merian: 1 } },
            { text: "Защищаю и удерживаю позицию", points: { ledia: 3, merian: 2, melissa: 1 } }
        ]
    },
    // 22
    {
        question: "Какой твой идеальный дом?",
        options: [
            { text: "Звёздный замок в небесах", points: { svetayo: 3, melissa: 2, selestina: 1 } },
            { text: "Подводный город", points: { merian: 3, melissa: 2, ledia: 1 } },
            { text: "Лавовый дворец", points: { larvia: 3, selestina: 2, anira: 1 } },
            { text: "Ледяной замок", points: { ledia: 3, merian: 2, melissa: 1 } }
        ]
    },
    // 23
    {
        question: "Что ты делаешь с воспоминаниями?",
        options: [
            { text: "Храню их в сердце", points: { svetayo: 3, melissa: 2, merian: 1 } },
            { text: "Анализирую их", points: { melissa: 3, ledia: 2, svetayo: 1 } },
            { text: "Делюсь ими с другими", points: { selestina: 3, klaria: 2, larvia: 1 } },
            { text: "Храню в тайне", points: { anira: 3, larvia: 2, ledia: 1 } }
        ]
    },
    // 24
    {
        question: "Какой твой любимый драгоценный камень?",
        options: [
            { text: "Алмаз — символ вечности", points: { svetayo: 3, melissa: 2, merian: 1 } },
            { text: "Лунный камень", points: { melissa: 3, ledia: 2, merian: 1 } },
            { text: "Солнечный янтарь", points: { selestina: 3, klaria: 2, larvia: 1 } },
            { text: "Обсидиан", points: { anira: 3, larvia: 2, svetayo: 1 } }
        ]
    },
    // 25
    {
        question: "Как ты относишься к тайнам?",
        options: [
            { text: "Уважаю их", points: { svetayo: 3, melissa: 2, merian: 1 } },
            { text: "Хочу узнать их", points: { klaria: 3, selestina: 2, anira: 1 } },
            { text: "Создаю их", points: { anira: 3, larvia: 2, melissa: 1 } },
            { text: "Наслаждаюсь ими", points: { selestina: 3, klaria: 2, larvia: 1 } }
        ]
    },
    // 26
    {
        question: "Что ты скажешь в конце финальной битвы?",
        options: [
            { text: "«Всё, что было, вело к этому моменту.»", points: { svetayo: 3, melissa: 2, merian: 1 } },
            { text: "«Ну, это было весело!»", points: { selestina: 3, klaria: 3, larvia: 2 } },
            { text: "«Вода смывает всё.»", points: { merian: 3, ledia: 2, melissa: 1 } },
            { text: "«Лёд останется навечно.»", points: { ledia: 3, melissa: 2, merian: 1 } }
        ]
    }
];

// Результаты (с картинками вместо эмодзи)
const results = {
    svetayo: {
        name: "Светайо — Королева Вселенной",
        image: "../assets/images/characters/svetayo.jpg",
        description: "Ты — мудрая, справедливая и объединяющая. Ты создала этот мир и заботишься о нём. Ты умеешь слушать, принимать решения и прощать. Ты — сердце Вселенной.",
        quote: "«Я создала этот мир не для войны. Я создала его для жизни.»"
    },
    melissa: {
        name: "Мелисса — Королева Луны",
        image: "../assets/images/characters/melissa.jpg",
        description: "Ты — задумчивая, тихая и смертоносная в бою. Ты предпочитаешь действовать в тени, наблюдая за всеми. Ты — тайна, которую не разгадать до конца.",
        quote: "«Луна не светит сама. Она отражает свет, который уже существует.»"
    },
    selestina: {
        name: "Селестина — Королева Солнца",
        image: "../assets/images/characters/selestina.jpg",
        description: "Ты — яркая, энергичная и немножко безумная. Ты любишь внимание, шутки и приключения. С тобой никогда не бывает скучно — даже если ты случайно перекрасила Млечный путь в розовый.",
        quote: "«Может, перекрасим Млечный путь в розовый?»"
    },
    merian: {
        name: "Мериан — Королева Водных Звёзд",
        image: "../assets/images/characters/merian.jpg",
        description: "Ты — рассудительная, практичная и эмоциональная. Ты умеешь и вспылить, и успокоиться. Ты — та, кто держит баланс в семье.",
        quote: "«Вода всегда находит путь. Ты тоже найдёшь.»"
    },
    larvia: {
        name: "Ларвия — Королева Лавы",
        image: "../assets/images/characters/larvia.jpg",
        description: "Ты — взрывная, саркастичная и очень сильная. Ты не любишь ждать и предпочитаешь решать всё быстро. Но за этой горячностью скрывается верность и забота.",
        quote: "«Если не хочешь сгореть — не подходи близко.»"
    },
    ledia: {
        name: "Ледия — Королева Льда",
        image: "../assets/images/characters/ledia.jpg",
        description: "Ты — спокойная, строгая и непроницаемая. Ты хранишь порядок и не поддаёшься эмоциям. Но внутри тебя скрывается глубина, которую никто не видит.",
        quote: "«Я не злая. Я просто не показываю свои чувства.»"
    },
    klaria: {
        name: "Клария — Королева Времени",
        image: "../assets/images/characters/klaria.jpg",
        description: "Ты — непредсказуемая, хаотичная и безумно весёлая. Ты видишь будущее и прошлое, но предпочитаешь жить настоящим. Ты — та, кто умеет удивлять.",
        quote: "«Спойлер: время — это иллюзия. А я — её хозяйка.»"
    },
    anira: {
        name: "Анира — Светлая Тьма",
        image: "../assets/images/characters/anira.jpg",
        description: "Ты — загадочная, сильная и немного тёмная. Ты прошла сложный путь от тьмы к свету и стала собой. Ты — напоминание, что даже из самых тёмных глубин можно выйти к свету.",
        quote: "«Несмотря на то, что я — твоя тёмная половина, я не собираюсь тебя копировать.»"
    }
};

// Состояние
let currentQuestion = 0;
let answers = [];
const totalQuestions = questions.length;

// DOM-элементы
const questionBox = document.getElementById('question-box');
const resultBox = document.getElementById('result-box');
const nextBtn = document.getElementById('next-btn');
const prevBtn = document.getElementById('prev-btn');
const counterSpan = document.getElementById('total-questions');

// Инициализация
counterSpan.textContent = totalQuestions;

function renderQuestion(index) {
    const q = questions[index];
    const selected = answers[index] || -1;

    let html = `<h3>${q.question}</h3><div class="option-group">`;
    q.options.forEach((opt, i) => {
        const checked = selected === i ? 'checked' : '';
        html += `
            <label class="option-label ${selected === i ? 'selected' : ''}" data-index="${i}">
                <input type="radio" name="question" value="${i}" ${checked}>
                ${opt.text}
            </label>
        `;
    });
    html += `</div>`;
    questionBox.innerHTML = html;

    // Счётчик
    document.querySelector('#question-counter').innerHTML = 
        `Вопрос ${index + 1} из ${totalQuestions}`;

    prevBtn.style.display = index === 0 ? 'none' : 'inline-block';
    nextBtn.textContent = index === totalQuestions - 1 ? 'Узнать результат!' : 'Далее →';

    // Обработка выбора
    const radios = document.querySelectorAll('input[name="question"]');
    radios.forEach((radio, i) => {
        radio.addEventListener('change', () => {
            answers[currentQuestion] = i;
            document.querySelectorAll('.option-label').forEach((lbl, idx) => {
                lbl.classList.toggle('selected', idx === i);
            });
            nextBtn.disabled = false;
            nextBtn.style.opacity = '1';
        });
    });

    if (selected !== -1) {
        const labels = document.querySelectorAll('.option-label');
        labels.forEach((lbl, i) => {
            lbl.classList.toggle('selected', i === selected);
        });
        nextBtn.disabled = false;
        nextBtn.style.opacity = '1';
    } else {
        nextBtn.disabled = true;
        nextBtn.style.opacity = '0.6';
    }
}

function showResult() {
    // Подсчёт баллов
    const scores = {};
    answers.forEach((ansIdx, qIdx) => {
        if (ansIdx === -1) return;
        const option = questions[qIdx].options[ansIdx];
        for (const [key, val] of Object.entries(option.points)) {
            scores[key] = (scores[key] || 0) + val;
        }
    });

    // Находим победителя
    let maxScore = 0;
    let winner = 'svetayo';
    for (const [key, val] of Object.entries(scores)) {
        if (val > maxScore) {
            maxScore = val;
            winner = key;
        }
    }

    const result = results[winner];
    if (!result) {
        resultBox.innerHTML = `<p>Ошибка: результат не найден. Попробуйте ещё раз.</p>`;
        return;
    }

    // Скрываем опросник, показываем результат
    questionBox.style.display = 'none';
    resultBox.style.display = 'block';
    document.getElementById('test-header').style.display = 'none';
    document.getElementById('test-footer').style.display = 'none';

    // Выводим результат с картинкой
    resultBox.innerHTML = `
        <div class="result-card">
            <div class="result-avatar">
                <img src="${result.image}" alt="${result.name}" class="result-image">
            </div>
            <div class="result-name">${result.name}</div>
            <div class="result-desc">${result.description}</div>
            <div class="result-quote">«${result.quote}»</div>
            <button class="restart-btn" onclick="restartTest()">Пройти заново →</button>
        </div>
    `;
}

function restartTest() {
    currentQuestion = 0;
    answers = [];
    questionBox.style.display = 'block';
    resultBox.style.display = 'none';
    document.getElementById('test-header').style.display = 'block';
    document.getElementById('test-footer').style.display = 'flex';
    renderQuestion(0);
}

// Обработчики кнопок
nextBtn.addEventListener('click', () => {
    const radios = document.querySelectorAll('input[name="question"]');
    let selected = -1;
    radios.forEach((r, i) => { if (r.checked) selected = i; });
    if (selected === -1) {
        alert('Выбери вариант, прежде чем идти дальше!');
        return;
    }
    answers[currentQuestion] = selected;

    if (currentQuestion === totalQuestions - 1) {
        showResult();
    } else {
        currentQuestion++;
        renderQuestion(currentQuestion);
    }
});

prevBtn.addEventListener('click', () => {
    if (currentQuestion > 0) {
        currentQuestion--;
        renderQuestion(currentQuestion);
    }
});

// Запуск
renderQuestion(0);
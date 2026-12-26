// team-test.js — логика теста "Кто ты из команды Полины?"

// Данные вопросов
const questions = [
    {
        question: "Твоя главная черта характера?",
        options: [
            { text: "Решительность и лидерство", points: { polina: 3, ilya: 2, sasha: 1, mira: 1 } },
            { text: "Юмор и лёгкость", points: { dasha: 3, lyosha: 2, sasha: 2, alisa: 1 } },
            { text: "Спокойствие и наблюдательность", points: { liza: 3, vitya: 2, fedya: 2, mira: 1 } },
            { text: "Творчество и нестандартность", points: { alisa: 3, mira: 2, dasha: 1, polina: 1 } }
        ]
    },
    {
        question: "Как ты ведёшь себя в сложной ситуации?",
        options: [
            { text: "Бросаюсь в бой и спасаю других", points: { polina: 3, ilya: 3, sasha: 1, mira: 1 } },
            { text: "Шучу и снимаю напряжение", points: { dasha: 3, lyosha: 2, sasha: 2, alisa: 1 } },
            { text: "Анализирую и придумываю план", points: { mira: 3, fedya: 2, vitya: 2, liza: 1 } },
            { text: "Ищу нестандартное решение", points: { alisa: 3, mira: 2, polina: 1, dasha: 1 } }
        ]
    },
    {
        question: "Какой цвет тебе ближе?",
        options: [
            { text: "Красный / золотой", points: { polina: 3, ilya: 2, sasha: 2 } },
            { text: "Фиолетовый / синий", points: { mira: 3, liza: 2, fedya: 2, vitya: 1 } },
            { text: "Зелёный / жёлтый", points: { dasha: 3, lyosha: 3, sasha: 1 } },
            { text: "Белый / серебристый", points: { alisa: 3, mira: 2, liza: 2, fedya: 1 } }
        ]
    },
    {
        question: "Твой любимый питомец из мира Антареса?",
        options: [
            { text: "Хикари — рыжая кошка-королева", points: { polina: 3, dasha: 2, alisa: 1 } },
            { text: "Дракон (Тямнота или другой)", points: { ilya: 3, sasha: 2, lyosha: 2 } },
            { text: "Водный хорёк Мони", points: { mira: 3, fedya: 2, vitya: 2 } },
            { text: "Ася — серая кошка Дашки", points: { dasha: 3, liza: 3, alisa: 2 } }
        ]
    },
    {
        question: "Что ты делаешь, чтобы помочь друзьям?",
        options: [
            { text: "Иду в бой и защищаю их", points: { polina: 3, ilya: 3, sasha: 2 } },
            { text: "Поднимаю им настроение", points: { dasha: 3, lyosha: 3, sasha: 2 } },
            { text: "Слушаю и даю совет", points: { mira: 3, liza: 3, vitya: 2, fedya: 2 } },
            { text: "Придумываю нестандартный план", points: { alisa: 3, mira: 2, polina: 1 } }
        ]
    },
    {
        question: "Какое зелье ты сваришь для друзей?",
        options: [
            { text: "Зелье храбрости", points: { polina: 3, ilya: 3, sasha: 2 } },
            { text: "Зелье смеха (с едва заметным цветом)", points: { dasha: 3, lyosha: 3, alisa: 2 } },
            { text: "Зелье ясности ума", points: { mira: 3, fedya: 3, vitya: 2, liza: 2 } },
            { text: "Зелье, усиливающее творчество", points: { alisa: 3, mira: 2, liza: 2 } }
        ]
    },
    {
        question: "Твоё любимое время суток?",
        options: [
            { text: "Утро", points: { polina: 3, mira: 2, fedya: 2 } },
            { text: "День", points: { sasha: 3, liza: 2, vitya: 2 } },
            { text: "Вечер", points: { ilya: 3, dasha: 2, lyosha: 2 } },
            { text: "Ночь", points: { alisa: 3, mira: 2, polina: 1 } }
        ]
    },
    {
        question: "Что ты делаешь в свободное время?",
        options: [
            { text: "Тренируюсь и учу новое", points: { ilya: 3, mira: 3, polina: 2 } },
            { text: "Рисую или творю", points: { alisa: 3, liza: 2, dasha: 1 } },
            { text: "Шучу и веселюсь", points: { dasha: 3, sasha: 3, lyosha: 2 } },
            { text: "Читаю или изучаю что-то", points: { fedya: 3, vitya: 3, liza: 2 } }
        ]
    },
    {
        question: "Какой стиль одежды тебе нравится?",
        options: [
            { text: "Удобный и практичный", points: { polina: 3, ilya: 3, vitya: 2 } },
            { text: "Яркий и необычный", points: { dasha: 3, alisa: 3, sasha: 2 } },
            { text: "Классический и строгий", points: { mira: 3, fedya: 3, liza: 2 } },
            { text: "Спортивный", points: { sasha: 3, lyosha: 2, polina: 1 } }
        ]
    },
    {
        question: "Как ты относишься к магии?",
        options: [
            { text: "Это моя сила, я умею ей пользоваться", points: { polina: 3, ilya: 3, mira: 2 } },
            { text: "Магия — это весело!", points: { dasha: 3, sasha: 3, alisa: 2 } },
            { text: "Магия требует знаний и дисциплины", points: { fedya: 3, vitya: 3, liza: 2 } },
            { text: "Магия — это инструмент, которым нужно уметь пользоваться", points: { lyosha: 3, mira: 2, ilya: 1 } }
        ]
    },
    {
        question: "Что ты ищешь в друзьях?",
        options: [
            { text: "Надёжность и поддержку", points: { polina: 3, ilya: 3, vitya: 2 } },
            { text: "Весёлость и умение повеселиться", points: { dasha: 3, sasha: 3, lyosha: 2 } },
            { text: "Умение слушать и понимать", points: { mira: 3, liza: 3, fedya: 2 } },
            { text: "Творчество и необычность", points: { alisa: 3, mira: 2, polina: 1 } }
        ]
    },
    {
        question: "Как ты реагируешь на критику?",
        options: [
            { text: "Принимаю и делаю выводы", points: { mira: 3, ilya: 3, fedya: 2 } },
            { text: "Отвечаю шуткой", points: { dasha: 3, sasha: 3, lyosha: 2 } },
            { text: "Спокойно обдумываю", points: { liza: 3, vitya: 3, polina: 2 } },
            { text: "Игнорирую, если не согласен", points: { alisa: 3, lyosha: 2, ilya: 1 } }
        ]
    },
    {
        question: "Какой у тебя идеальный выходной?",
        options: [
            { text: "С друзьями, смех и хаос", points: { dasha: 3, sasha: 3, alisa: 2 } },
            { text: "Наедине с книгой или искусством", points: { liza: 3, fedya: 3, vitya: 2 } },
            { text: "Активный и насыщенный", points: { polina: 3, ilya: 3, mira: 2 } },
            { text: "С ноутбуком и приключениями", points: { alisa: 3, polina: 2, dasha: 1 } }
        ]
    },
    {
        question: "Что тебя раздражает в людях?",
        options: [
            { text: "Ложь и предательство", points: { polina: 3, ilya: 3, mira: 2 } },
            { text: "Скука и медлительность", points: { dasha: 3, sasha: 3, lyosha: 2 } },
            { text: "Поверхностность", points: { fedya: 3, vitya: 3, liza: 2 } },
            { text: "Ограниченность мышления", points: { alisa: 3, mira: 2, polina: 1 } }
        ]
    },
    {
        question: "Ты в команде — кто ты?",
        options: [
            { text: "Лидер", points: { polina: 3, ilya: 2, mira: 1 } },
            { text: "Шутник", points: { dasha: 3, sasha: 3, lyosha: 2 } },
            { text: "Стратег", points: { fedya: 3, vitya: 3, liza: 1 } },
            { text: "Генератор идей", points: { alisa: 3, mira: 2, polina: 1 } }
        ]
    },
    {
        question: "Как ты справляешься со страхом?",
        options: [
            { text: "Иду вперёд несмотря ни на что", points: { polina: 3, ilya: 3, sasha: 2 } },
            { text: "Шучу, чтобы скрыть", points: { dasha: 3, lyosha: 3, sasha: 2 } },
            { text: "Анализирую и действую", points: { mira: 3, fedya: 3, vitya: 2 } },
            { text: "Ищу поддержку у друзей", points: { liza: 3, alisa: 2, polina: 1 } }
        ]
    },
    {
        question: "Что ты ценишь в отношениях?",
        options: [
            { text: "Искренность и честность", points: { polina: 3, ilya: 3, mira: 2 } },
            { text: "Смех и лёгкость", points: { dasha: 3, sasha: 3, lyosha: 2 } },
            { text: "Понимание и терпение", points: { liza: 3, fedya: 3, vitya: 2 } },
            { text: "Взаимное вдохновение", points: { alisa: 3, mira: 2, polina: 1 } }
        ]
    },
    {
        question: "Какой магический предмет тебе нужен в первую очередь?",
        options: [
            { text: "Волшебная палочка", points: { polina: 3, alisa: 2, liza: 1 } },
            { text: "Камень Антареса", points: { ilya: 3, mira: 2, fedya: 1 } },
            { text: "Боевой артефакт", points: { sasha: 3, lyosha: 3, dasha: 2 } },
            { text: "Книга с заклинаниями", points: { vitya: 3, fedya: 3, mira: 2 } }
        ]
    },
    {
        question: "Какая у тебя любимая еда?",
        options: [
            { text: "Пицца", points: { dasha: 3, sasha: 3, lyosha: 2 } },
            { text: "Суши", points: { mira: 3, liza: 2, polina: 1 } },
            { text: "Бургеры", points: { alisa: 3, dasha: 2, sasha: 1 } },
            { text: "Салаты", points: { fedya: 3, vitya: 3, ilya: 2 } }
        ]
    },
    {
        question: "Что бы ты взяла с собой на необитаемый остров?",
        options: [
            { text: "Книгу", points: { fedya: 3, vitya: 3, mira: 2 } },
            { text: "Друзей", points: { dasha: 3, sasha: 3, alisa: 2 } },
            { text: "Магический артефакт", points: { polina: 3, ilya: 3, liza: 2 } },
            { text: "Хикари", points: { polina: 3, dasha: 2, alisa: 1 } }
        ]
    },
    {
        question: "Какой у тебя любимый цвет одежды?",
        options: [
            { text: "Красный", points: { polina: 3, dasha: 2, sasha: 1 } },
            { text: "Синий", points: { mira: 3, ilya: 2, fedya: 1 } },
            { text: "Зелёный", points: { lyosha: 3, alisa: 2, liza: 1 } },
            { text: "Чёрный", points: { vitya: 3, mira: 2, ilya: 1 } }
        ]
    },
    {
        question: "Какая музыка тебе нравится?",
        options: [
            { text: "Рок", points: { dasha: 3, polina: 2, sasha: 2 } },
            { text: "Классика", points: { mira: 3, fedya: 3, liza: 2 } },
            { text: "Поп", points: { alisa: 3, dasha: 2, lyosha: 2 } },
            { text: "Инструментал", points: { vitya: 3, liza: 3, fedya: 2 } }
        ]
    },
    {
        question: "Какое твоё любимое занятие в Академии?",
        options: [
            { text: "Боевые тренировки", points: { ilya: 3, polina: 3, sasha: 2 } },
            { text: "Зельеварение", points: { mira: 3, liza: 3, vitya: 2 } },
            { text: "Уроки магии", points: { fedya: 3, alisa: 2, polina: 1 } },
            { text: "Общение с друзьями", points: { dasha: 3, sasha: 3, lyosha: 2 } }
        ]
    },
    {
        question: "Какой у тебя характер в общении?",
        options: [
            { text: "Прямой и честный", points: { polina: 3, ilya: 3, mira: 2 } },
            { text: "Остроумный и саркастичный", points: { lyosha: 3, dasha: 2, alisa: 2 } },
            { text: "Спокойный и дипломатичный", points: { liza: 3, vitya: 3, fedya: 2 } },
            { text: "Весёлый и общительный", points: { sasha: 3, dasha: 3, alisa: 2 } }
        ]
    },
    {
        question: "Как ты относишься к приключениям?",
        options: [
            { text: "Обожаю! Это моя стихия!", points: { polina: 3, dasha: 3, sasha: 2 } },
            { text: "Люблю, но с осторожностью", points: { ilya: 3, mira: 3, vitya: 2 } },
            { text: "Мне важнее безопасность", points: { fedya: 3, liza: 3, alisa: 1 } },
            { text: "Я сам и есть приключение", points: { lyosha: 3, alisa: 2, dasha: 1 } }
        ]
    },
    {
        question: "Что ты делаешь, когда злишься?",
        options: [
            { text: "Молчу и ухожу", points: { ilya: 3, mira: 3, liza: 2 } },
            { text: "Громко говорю, что думаю", points: { polina: 3, dasha: 3, sasha: 2 } },
            { text: "Шучу, чтобы снизить напряжение", points: { lyosha: 3, alisa: 2, sasha: 1 } },
            { text: "Иду гулять или тренироваться", points: { vitya: 3, fedya: 3, polina: 1 } }
        ]
    },
    {
        question: "Твоя мечта?",
        options: [
            { text: "Сделать мир лучше", points: { polina: 3, ilya: 2, mira: 2 } },
            { text: "Смешить всех вокруг", points: { dasha: 3, sasha: 3, lyosha: 2 } },
            { text: "Познать все тайны магии", points: { fedya: 3, vitya: 3, alisa: 2 } },
            { text: "Стать великим творцом", points: { alisa: 3, liza: 3, mira: 2 } }
        ]
    }
];
// Результаты
const results = {
    polina: {
        name: "Полина Блохина",
        emoji: "🌟",
        description: "Ты — лидер, который всегда готов прийти на помощь. Ты можешь всё (ну, почти всё), у тебя есть харизма и чувство юмора. И да, ты точно разговариваешь со своей кошкой.",
        quote: "«Со мной говорит стекло.»"
    },
    ilya: {
        name: "Илья Розин",
        emoji: "❄️",
        description: "Ты — надёжный друг и отличный боец. Ты спокоен, аналитичен и никогда не бросаешь своих. Даже если сначала кажешься холодным — внутри ты тёплый.",
        quote: "«Я не боялся её силы. Я боялся, что она не примет меня.»"
    },
    sasha: {
        name: "Саша Розин",
        emoji: "😄",
        description: "Ты — душа компании! Ты весёлый, неуклюжий и всегда готов поднять настроение. Даже если ты что-то разобьёшь — это будет смешно.",
        quote: "«Нам крышка.»"
    },
    mira: {
        name: "Мира Лукова",
        emoji: "🌸",
        description: "Ты — спокойствие и мудрость. Ты умеешь слушать, давать советы, а в бою можешь и врезать так, что мало не покажется. И да, ты знаешь японский синоби.",
        quote: "«Ochitsuke. Всё будет хорошо.»"
    },
    dasha: {
        name: "Даша Грязнова",
        emoji: "🔥",
        description: "Ты — взрывная и непредсказуемая! Ты можешь поджечь диван от злости или весь день смеяться над шутками. С тобой не скучно — это точно.",
        quote: "«А ты уверен, что я не подожгу твою кровать?»"
    },
    alisa: {
        name: "Алиса (Uta) Сергиеенко",
        emoji: "🎨",
        description: "Ты — творческая душа! Ты рисуешь драконов, носишь очки и умеешь растворять всё, что тебе не нравится. Ты странная, но в этом твоя прелесть.",
        quote: "«Сейчас я нарисую тебе дракона. Или растворю стол.»"
    },
    liza: {
        name: "Лиза Смирнова",
        emoji: "🌿",
        description: "Ты — добрая и спокойная. Ты любишь рисовать, играть на пианино и поддерживать друзей. Ты та, кто всегда найдёт нужные слова.",
        quote: "«Всё будет хорошо. Я верю в это.»"
    },
    lyosha: {
        name: "Лёша Тапков",
        emoji: "🧪",
        description: "Ты — саркастичный и остроумный. Ты любишь зелёный цвет и едкие замечания. Но под этой маской скрывается верный друг.",
        quote: "«Твоя семья, Блохина, это НЕЧТО.»"
    },
    vitya: {
        name: "Витя Акулов",
        emoji: "📚",
        description: "Ты — дотошный и надёжный. Ты любишь во всём разбираться до конца и всегда готов помочь с домашкой. Друзья знают — на тебя можно положиться.",
        quote: "«Если мне не изменяет память...»"
    },
    fedya: {
        name: "Федя Акулов",
        emoji: "🔬",
        description: "Ты — тихий, умный и наблюдательный. Ты носишь очки, записываешь всё в блокнот и всегда знаешь правильный ответ. И да, ты точно потеряешь время в Звёздном замке.",
        quote: "«Я хочу зайти в ту дверь.»"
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

    // Обновляем счётчик вопроса
    document.querySelector('#question-counter').innerHTML = 
        `Вопрос ${index + 1} из ${totalQuestions}`;

    // Показать/скрыть кнопки
    prevBtn.style.display = index === 0 ? 'none' : 'inline-block';
    nextBtn.textContent = index === totalQuestions - 1 ? 'Узнать результат!' : 'Далее →';

    // Обновить состояние кнопки "Далее"
    const radios = document.querySelectorAll('input[name="question"]');
    radios.forEach((radio, i) => {
        radio.addEventListener('change', () => {
            answers[currentQuestion] = i;
            document.querySelectorAll('.option-label').forEach((lbl, idx) => {
                lbl.classList.toggle('selected', idx === i);
            });
            // Активируем кнопку "Далее"
            nextBtn.disabled = false;
            nextBtn.style.opacity = '1';
        });
    });

    // Если уже выбран ответ — подсветить
    if (selected !== -1) {
        const labels = document.querySelectorAll('.option-label');
        labels.forEach((lbl, i) => {
            lbl.classList.toggle('selected', i === selected);
        });
        // Если выбран, активируем кнопку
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
    let winner = 'polina';
    for (const [key, val] of Object.entries(scores)) {
        if (val > maxScore) {
            maxScore = val;
            winner = key;
        }
    }

    // Если ничья — выбираем по приоритету (можно рандомизировать, но оставим простой вариант)
    // Для простоты: если есть равные — берём первого из массива
    // Но можно сделать дополнительную логику

    const result = results[winner];
    if (!result) {
        // fallback
        resultBox.innerHTML = `<p>Ошибка: результат не найден. Попробуйте ещё раз.</p>`;
        return;
    }

    // Показываем результат
    questionBox.style.display = 'none';
    resultBox.style.display = 'block';
    document.getElementById('test-header').style.display = 'none';
    document.getElementById('test-footer').style.display = 'none';

    resultBox.innerHTML = `
        <div class="result-card">
            <div class="result-avatar">${result.emoji}</div>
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
        // Все вопросы пройдены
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

// Инициализация первого вопроса
renderQuestion(0);

const memories = [
    {
        image: "./images/2026-12-31 14.48.52.jpg",
        title: "Год, который хочется помнить",
        text: "Пусть в памяти останется всё самое светлое: наши встречи, улыбки и маленькие радости."
    },
    {
        image: "./images/2026-12-31 14.53.46.jpg",
        title: "Моменты вместе",
        text: "Самое ценное — время, проведённое рядом с близкими. Спасибо за каждый такой день."
    },
    {
        image: "./images/2026-12-31 14.54.02.jpg",
        title: "Семейное тепло",
        text: "Пусть дома всегда будет уютно, на душе спокойно, а рядом — самые родные люди."
    },
    {
        image: "./images/2026-12-31 14.54.57.jpg",
        title: "Новые впечатления",
        text: "Пусть каждый новый маршрут приносит радость, а самые яркие приключения мы переживаем вместе."
    },
    {
        image: "./images/2026-12-31 14.54.35.jpg",
        title: "Поводы для улыбок",
        text: "Желаю, чтобы в новом году хороших новостей было больше, чем поводов для переживаний."
    },
    {
        image: "./images/2026-12-31 14.55.10.jpg",
        title: "Наши традиции",
        text: "Пусть сохраняются любимые традиции и появляются новые — тёплые, смешные и только наши."
    },
    {
        image: "./images/2026-12-31 14.54.42.jpg",
        title: "Счастье в простом",
        text: "Пусть счастье чаще прячется в обычных вещах: разговорах, объятиях и совместных вечерах."
    },
    {
        image: "./images/2026-12-31 14.55.04.jpg",
        title: "Год добрых перемен",
        text: "Пусть всё задуманное постепенно сбывается, а перемены ведут только к лучшему."
    },
    {
        image: "./images/2026-12-31 14.54.29.jpg",
        title: "Спасибо за этот год",
        text: "Спасибо за поддержку, заботу и за то, что мы есть друг у друга. Это бесценно."
    },
    {
        image: "./images/2026-12-31 14.54.52.jpg",
        title: "Впереди — ещё больше!",
        text: "Пусть новый год подарит здоровье, любовь, душевное спокойствие и множество счастливых семейных историй."
    }
];

let index = 0;

// Элементы сайта

const intro = document.querySelector(".intro");
const story = document.querySelector("#story");
const ending = document.querySelector("#ending");

const photo = document.querySelector("#photo");
const placeholder = document.querySelector("#placeholder");

const controls = document.querySelector("#controls");
const counter = document.querySelector("#counter");
const dots = document.querySelector("#dots");

// Переключение экранов

function showScreen(screen) {
    [intro, story, ending].forEach(item => {
        item.classList.remove("active");
    });

    screen.classList.add("active");

    controls.hidden = screen !== story;

    if (screen === intro) {
        counter.textContent = "Начало";
    }

    if (screen === ending) {
        counter.textContent = "Финал";
    }
}

// Отображение фотографии и поздравления

function render() {
    const memory = memories[index];

    photo.style.display = "none";
    placeholder.style.display = "none";

    photo.onload = () => {
        photo.style.display = "block";
        placeholder.style.display = "none";
    };

    photo.onerror = () => {
        photo.style.display = "none";
        placeholder.style.display = "grid";
    };

    photo.src = memory.image;

    document.querySelector("#heading").textContent =
        memory.title;

    document.querySelector("#caption").textContent =
        memory.text;

    document.querySelector("#eyebrow").textContent =
        `МОМЕНТ № ${String(index + 1).padStart(2, "0")}`;

    document.querySelector("#photoNumber").textContent =
        `${String(index + 1).padStart(2, "0")} / 10`;

    counter.textContent =
        `${String(index + 1).padStart(2, "0")} / 10`;

    [...dots.children].forEach((dot, i) => {
        dot.classList.toggle("active", i === index);
    });
}

// Следующая фотография

function next() {
    if (index < memories.length - 1) {
        index++;
        render();
    } else {
        showScreen(ending);
    }
}

// Предыдущая фотография

function prev() {
    if (index > 0) {
        index--;
        render();
    } else {
        showScreen(intro);
    }
}

// Создание точек навигации

memories.forEach((memory, i) => {
    const dot = document.createElement("button");

    dot.className = "dot";

    dot.setAttribute(
        "aria-label",
        `Фотография ${i + 1}`
    );

    dot.addEventListener("click", () => {
        index = i;
        render();
    });

    dots.appendChild(dot);
});

// Кнопки

document.querySelector("#startBtn").addEventListener("click", () => {
    index = 0;
    render();
    showScreen(story);
});

document.querySelector("#next").addEventListener("click", next);

document.querySelector("#prev").addEventListener("click", prev);

document.querySelector("#againBtn").addEventListener("click", () => {
    index = 0;
    showScreen(intro);
});

// Перелистывание клавиатурой

document.addEventListener("keydown", event => {
    if (!story.classList.contains("active")) return;

    if (event.key === "ArrowLeft") {
        next();
    }

    if (event.key === "ArrowRight") {
        prev();
    }
});

// Перелистывание свайпом на телефоне

let touchStartX = 0;
let touchStartY = 0;

story.addEventListener("touchstart", event => {
    touchStartX = event.changedTouches[0].screenX;
    touchStartY = event.changedTouches[0].screenY;
}, { passive: true });

story.addEventListener("touchend", event => {
    if (!story.classList.contains("active")) return;

    const touchEndX = event.changedTouches[0].screenX;
    const touchEndY = event.changedTouches[0].screenY;

    const differenceX = touchEndX - touchStartX;
    const differenceY = touchEndY - touchStartY;

    if (Math.abs(differenceX) < 55) return;
    if (Math.abs(differenceY) > Math.abs(differenceX)) return;

    if (differenceX < 0) {
        next();
    } else {
        prev();
    }
}, { passive: true });

// Запуск сайта

showScreen(intro);

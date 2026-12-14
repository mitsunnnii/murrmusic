"use strict";

/*
	MURR.FM
	Музыкальный сайт по настроению.

	Музыка: Audius API.
	Песни не прописаны вручную.
	Сайт получает их из музыкального каталога.

	Для обычных публичных запросов ключ может не требоваться.
	Если Audius запросит API-ключ, его можно получить
	в кабинете разработчика Audius.
*/

const AUDIUS_API_KEY = "";
const AUDIUS_API = "https://api.audius.co/v1";

// НАСТРОЕНИЯ И АССОЦИАЦИИ

const atmospheres = [

	{
		pattern: /дожд|груст|печал|тоск|слез|слёз|осен|ливн|rain|sad/i,
		name: "Дождливый вечер",
		label: "меланхолия",
		fx: "rain",
		cat: "sad",
		colors: ["#15283c", "#486783", "#b9dfff"],
		searches: ["rain lofi", "sad piano"],
		phrases: [
			"Иногда приятно просто слушать дождь. Я рядом.",
			"Мур... Давай немного помечтаем.",
			"В такую погоду хочется укутаться в плед."
		]
	},

	{
		pattern: /нов.*год|рождеств|зим|снег|елк|ёлк|мороз|christmas|winter/i,
		name: "Зимнее волшебство",
		label: "снежинки",
		fx: "snow",
		cat: "excited",
		colors: ["#17384d", "#729ab3", "#e8f6ff"],
		searches: ["christmas instrumental", "winter chill"],
		phrases: [
			"Мяу! Кажется, воздух пахнет праздником!",
			"Снежинки! Интересно, а котам дарят подарки?",
			"Мне кажется, скоро произойдёт чудо!"
		]
	},

	{
		pattern: /счаст|радост|весел|весёл|улыб|солн|лето|happy|joy|summer/i,
		name: "Солнечный день",
		label: "радость",
		fx: "sunbeam",
		cat: "happy",
		colors: ["#8b4666", "#dc9c6d", "#ffe4ab"],
		searches: ["happy indie pop", "upbeat summer"],
		phrases: [
			"Мур-р! Я тоже улыбаюсь!",
			"Пора ловить солнечных зайчиков!",
			"Какой замечательный день для приключений!"
		]
	},

	{
		pattern: /лес|лис|волк|олен|сов|заяц|зайц|кролик|медвед|ёж|еж|панд|енот|forest|fox|wolf/i,
		name: "Зачарованный лес",
		label: "светлячки",
		fx: "firefly",
		cat: "dreamy",
		colors: ["#102f2b", "#4e7961", "#d7f3b5"],
		searches: ["fantasy forest ambient", "magical folk"],
		phrases: [
			"Тс-с... Кажется, в траве кто-то шуршит.",
			"О, лесная музыка! Я пойду на мягких лапках.",
			"Как думаешь, здесь живут лесные духи?"
		]
	},

	{
		pattern: /море|океан|волны|пляж|дельфин|кит|рыб|sea|ocean/i,
		name: "Морская глубина",
		label: "море",
		fx: "bubble",
		cat: "dreamy",
		colors: ["#10344b", "#277c90", "#b4f0ee"],
		searches: ["ocean chill", "tropical ambient"],
		phrases: [
			"Мур! Волны красивые, но лапы мочить не буду.",
			"Представляешь, сколько секретов у океана?",
			"Может, там плавают кошачьи рыбки?"
		]
	},

	{
		pattern: /космос|луна|ноч|звезд|звёзд|галактик|планет|небо|space|moon|star/i,
		name: "Космическая ночь",
		label: "звёзды",
		fx: "star",
		cat: "dreamy",
		colors: ["#0f1229", "#4b407b", "#d0c3ff"],
		searches: ["space ambient", "dreamy electronic"],
		phrases: [
			"А на других планетах есть чёрные котики?",
			"Я бы загадал желание на падающую звезду.",
			"Давай путешествовать между галактиками!"
		]
	},

	{
		pattern: /люб|романтик|влюб|сердц|нежн|love|romance/i,
		name: "Розовые облака",
		label: "любовь",
		fx: "heart",
		cat: "happy",
		colors: ["#59243f", "#b36b92", "#ffdeec"],
		searches: ["romantic indie", "soft love acoustic"],
		phrases: [
			"О-о, кто-то о ком-то думает!",
			"Мур-мур... Как же это мило.",
			"В воздухе столько нежности!"
		]
	},

	{
		pattern: /dark academia|готик|академи|мистик|тайн|детектив|ужас|gothic|mystery/i,
		name: "Тёмная академия",
		label: "тайна",
		fx: "star",
		cat: "sad",
		colors: ["#171923", "#514953", "#e0c5a9"],
		searches: ["dark academia piano", "dark ambient"],
		phrases: [
			"Похоже, здесь спрятана загадка...",
			"В старинных библиотеках коты особенно мудрые.",
			"Чувствуешь эту таинственную атмосферу?"
		]
	},

	{
		pattern: /весн|цвет|сакур|сад|бабоч|spring|flowers/i,
		name: "Цветущая весна",
		label: "лепестки",
		fx: "petal",
		cat: "happy",
		colors: ["#654363", "#bd839d", "#ffe2ed"],
		searches: ["spring acoustic", "soft dreamy indie"],
		phrases: [
			"Мур! Кажется, просыпается весна.",
			"Я поймал лепесток! Нет, отпустил.",
			"Всё вокруг становится красивее!"
		]
	},

	{
		pattern: /учеб|урок|экзам|работ|фокус|концентр|study|focus|work/i,
		name: "Время сосредоточиться",
		label: "фокус",
		fx: "star",
		cat: "sleepy",
		colors: ["#26233e", "#626082", "#c9c6fa"],
		searches: ["study lofi instrumental", "focus ambient"],
		phrases: [
			"Я посижу тихо, пока ты занимаешься.",
			"У тебя получится. Обещаю не мешать.",
			"Ты учись, а я пока покараулю твои тетради."
		]
	},

	{
		pattern: /кот|кош|уют|чай|кофе|дом|плед|книг|сон|спокой|cozy|cat|relax/i,
		name: "Уютный вечер",
		label: "уют",
		fx: "firefly",
		cat: "sleepy",
		colors: ["#30263b", "#81627b", "#ffe0b8"],
		searches: ["cozy lofi", "soft acoustic"],
		phrases: [
			"Плед и музыка. Всё, я остаюсь тут.",
			"Если что, я уже свернулся клубочком.",
			"Это идеальный момент для мурчания!"
		]
	}

];

// Если сайт не узнал слово
const defaultAtmosphere = {
	name: "Атмосфера мечты",
	label: "мечты",
	fx: "star",
	cat: "dreamy",
	colors: ["#171527", "#4a395c", "#e7c8fc"],
	searches: ["dreamy ambient", "chill lofi"],
	phrases: [
		"Интересное слово! Давай найдём ему саундтрек.",
		"Кажется, у этого слова есть особенное настроение."
	]
};

// ЭЛЕМЕНТЫ САЙТА

const $ = id => document.getElementById(id);

const audio = $("audio");

let tracks = [];
let trackIndex = 0;
let requestNumber = 0;
let currentAtmosphere = defaultAtmosphere;
let petTimer = null;

// ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ

function say(message) {
	$("cat-speech").textContent = message;
}

function randomPhrase(list) {
	return list[Math.floor(Math.random() * list.length)];
}

function changeStatus(message) {
	$("status").textContent = message;
}

function formatTime(seconds) {
	if (!Number.isFinite(seconds)) return "0:00";

	const min = Math.floor(seconds / 60);
	const sec = Math.floor(seconds % 60);

	return `${min}:${String(sec).padStart(2, "0")}`;
}

// МЕНЯЕМ АТМОСФЕРУ САЙТА

function changeAtmosphere(atmosphere) {
	currentAtmosphere = atmosphere;

	document.documentElement.style.setProperty(
		"--bg-start", atmosphere.colors[0]
	);

	document.documentElement.style.setProperty(
		"--bg-end", atmosphere.colors[1]
	);

	document.documentElement.style.setProperty(
		"--accent", atmosphere.colors[2]
	);

	$("atmosphere-name").textContent = atmosphere.name;
	$("mood-pill").textContent = atmosphere.label;

	$("cat").dataset.mood = atmosphere.cat;

	say(randomPhrase(atmosphere.phrases));

	createEffects(atmosphere.fx);
}

// СОЗДАЁМ ДОЖДЬ, СНЕГ, ЗВЁЗДЫ И ДРУГИЕ ЭФФЕКТЫ

function createEffects(type) {
	const container = $("effects");

	container.replaceChildren();

	const icons = {
		snow: "❄",
		star: "✦",
		firefly: "✧",
		sunbeam: "✺",
		heart: "♥",
		bubble: "◯",
		petal: "✿"
	};

	const count = type === "rain" ? 95 : 45;
	const fragment = document.createDocumentFragment();

	for (let i = 0; i < count; i++) {
		const element = document.createElement("span");

		const classNames = {
			petal: "petals",
			firefly: "firefly",
			star: "star",
			bubble: "bubble",
			sunbeam: "sunbeam"
		};

		element.className =
			"effect-particle " + (classNames[type] || type);

		element.textContent = icons[type] || "";

		element.style.setProperty(
			"--left", `${Math.random() * 100}%`
		);

		element.style.setProperty(
			"--top", `${Math.random() * 100}%`
		);

		const duration = type === "rain"
			? 1.1 + Math.random()
			: 5 + Math.random() * 9;

		element.style.setProperty("--duration", `${duration}s`);

		element.style.setProperty(
			"--delay", `${-Math.random() * 15}s`
		);

		element.style.setProperty(
			"--size", `${13 + Math.random() * 12}px`
		);

		fragment.append(element);
	}

	container.append(fragment);
}

// ПОИСК НАСТОЯЩЕЙ МУЗЫКИ ЧЕРЕЗ AUDIUS

async function searchAudius(query) {
	const url = new URL(`${AUDIUS_API}/tracks/search`);

	url.searchParams.set("query", query);
	url.searchParams.set("limit", "15");

	const headers = {};

	if (AUDIUS_API_KEY) {
		headers["x-api-key"] = AUDIUS_API_KEY;
	}

	const response = await fetch(url, { headers });

	if (!response.ok) {
		throw new Error(`Ошибка музыкального сервиса: ${response.status}`);
	}

	const result = await response.json();

	return Array.isArray(result.data) ? result.data : [];
}

// ОБНОВЛЯЕМ ОБЛОЖКУ ПЕСНИ

function setCover(url) {
	const cover = $("cover");
	const placeholder = $("cover-placeholder");

	if (typeof url === "string" && url.startsWith("https://")) {
		cover.src = url;
		cover.hidden = false;
		placeholder.hidden = true;
	} else {
		cover.removeAttribute("src");
		cover.hidden = true;
		placeholder.hidden = false;
	}
}

// СОЗДАЁМ СПИСОК НАЙДЕННЫХ ПЕСЕН

function renderTrackList() {
	const container = $("tracks");
	container.replaceChildren();

	$("result-count").textContent = `${tracks.length} треков`;

	tracks.forEach((track, index) => {
		const button = document.createElement("button");

		button.type = "button";

		button.className =
			"track-row" + (index === trackIndex ? " selected" : "");

		const number = document.createElement("span");
		number.className = "track-number";
		number.textContent = String(index + 1).padStart(2, "0");

		const text = document.createElement("span");
		text.className = "track-text";

		const title = document.createElement("strong");
		title.textContent = track.title || "Без названия";

		const artist = document.createElement("small");
		artist.textContent = track.user?.name || "Исполнитель Audius";

		text.append(title, artist);
		button.append(number, text);

		button.addEventListener("click", () => {
			loadTrack(index, true);
		});

		container.append(button);
	});
}

// ЗАГРУЖАЕМ ОПРЕДЕЛЁННУЮ ПЕСНЮ

async function loadTrack(index, playNow = false) {
	if (!tracks.length) return;

	trackIndex = (index + tracks.length) % tracks.length;

	const track = tracks[trackIndex];

	audio.pause();

	// Ссылка формируется автоматически из ID найденного трека.
	audio.src =
		`${AUDIUS_API}/tracks/${encodeURIComponent(track.id)}/stream`;

	audio.load();

	$("track-title").textContent = track.title || "Без названия";

	$("track-artist").textContent =
		track.user?.name || "Исполнитель Audius";

	$("play").disabled = false;
	$("next").disabled = false;
	$("previous").disabled = false;

	$("progress").value = 0;
	$("current-time").textContent = "0:00";
	$("total-time").textContent = "0:00";

	setCover(
		track.artwork?.["480x480"] ||
		track.artwork?.["150x150"] ||
		""
	);

	renderTrackList();

	$("play").textContent = "▶";

	changeStatus("Нажми ▶, чтобы послушать песню.");

	if (playNow) {
		try {
			await audio.play();
		} catch (error) {
			changeStatus("Не удалось включить песню. Попробуй другую.");
		}
	}
}

// ГЛАВНАЯ ФУНКЦИЯ ПОДБОРА МУЗЫКИ

async function findMusic(word) {
	const requestId = ++requestNumber;

	const normalized = word.trim().toLocaleLowerCase("ru");

	if (!normalized) return;

	// Определяем атмосферу по ассоциациям.
	const atmosphere =
		atmospheres.find(item => item.pattern.test(normalized)) ||
		defaultAtmosphere;

	changeAtmosphere(atmosphere);

	say("Ищу песни под твою атмосферу... Мур!");

	changeStatus("Ищу музыку в каталоге Audius...");

	$("search-button").disabled = true;

	audio.pause();
	audio.removeAttribute("src");
	audio.load();

	tracks = [];

	$("play").disabled = true;
	$("next").disabled = true;
	$("previous").disabled = true;

	$("track-title").textContent = "Подбираю саундтрек...";
	$("track-artist").textContent = atmosphere.name;

	$("tracks").replaceChildren();
	$("result-count").textContent = "0 треков";

	setCover("");

	// Для знакомых атмосфер используем поисковые ассоциации.
	// Для незнакомых слов ищем их напрямую.

	const searches = atmosphere === defaultAtmosphere
		? [normalized, `${normalized} ambient`, "dreamy chill"]
		: atmosphere.searches;

	try {
		// Выполняем несколько поисков одновременно.
		const results = await Promise.allSettled(
			searches.map(searchAudius)
		);

		// Защита от устаревших поисковых результатов.
		if (requestId !== requestNumber) return;

		const unique = new Map();

		for (const result of results) {
			if (result.status !== "fulfilled") continue;

			for (const track of result.value) {
				if (!track?.id) continue;

				if (track.is_streamable === false) continue;

				if (track.access?.stream === false) continue;

				if (track.stream_conditions) continue;

				if (!unique.has(track.id)) {
					unique.set(track.id, track);
				}
			}
		}

		tracks = [...unique.values()].slice(0, 12);

		if (!tracks.length) {
			throw new Error("Подходящие песни не найдены.");
		}

		await loadTrack(0, false);

		say(
			`Нашёл ${tracks.length} треков! Выбирай, что включить. Мур-мур!`
		);

		changeStatus(
			`Найдено ${tracks.length} треков. Выбери песню и нажми ▶.`
		);

	} catch (error) {
		if (requestId !== requestNumber) return;

		$("track-title").textContent = "Пока ничего не нашлось";
		$("track-artist").textContent = "Попробуй другое слово";

		changeStatus(
			`${error.message} Проверь интернет или настройки API.`
		);

		say("Ой, музыка куда-то спряталась. Попробуем ещё?");

	} finally {
		if (requestId === requestNumber) {
			$("search-button").disabled = false;
		}
	}
}

// СОБЫТИЕ ПОИСКА

$("search-form").addEventListener("submit", event => {
	event.preventDefault();
	findMusic($("query").value);
});

// КНОПКИ С ПРИМЕРАМИ СЛОВ

document.querySelectorAll(".suggestions button")
	.forEach(button => {
		button.addEventListener("click", () => {
			const word = button.dataset.query;

			$("query").value = word;

			findMusic(word);
		});
	});

// ВОСПРОИЗВЕДЕНИЕ И ПАУЗА

$("play").addEventListener("click", async () => {
	if (!audio.src) return;

	if (!audio.paused) {
		audio.pause();
		return;
	}

	try {
		await audio.play();
	} catch (error) {
		changeStatus("Не удалось включить запись.");
	}
});

// СЛЕДУЮЩАЯ И ПРЕДЫДУЩАЯ ПЕСНЯ

$("next").addEventListener("click", () => {
	loadTrack(trackIndex + 1, true);
});

$("previous").addEventListener("click", () => {
	loadTrack(trackIndex - 1, true);
});

// ГРОМКОСТЬ

$("volume").addEventListener("input", event => {
	audio.volume = Number(event.target.value) / 100;
});

// ПЕРЕМОТКА ПЕСНИ

$("progress").addEventListener("input", event => {
	if (Number.isFinite(audio.duration) && audio.duration > 0) {
		audio.currentTime =
			audio.duration * Number(event.target.value) / 100;
	}
});

// РЕАКЦИЯ КОТИКА НА НАЧАЛО МУЗЫКИ

audio.addEventListener("play", () => {
	$("play").textContent = "Ⅱ";

	say("Мр-р... Слушай, как красиво звучит этот момент!");

	changeStatus("Сейчас играет музыка из Audius.");
});

// РЕАКЦИЯ НА ПАУЗУ

audio.addEventListener("pause", () => {
	$("play").textContent = "▶";
});

// ОБНОВЛЕНИЕ ПРОГРЕССА

audio.addEventListener("timeupdate", () => {
	$("current-time").textContent = formatTime(audio.currentTime);

	if (Number.isFinite(audio.duration) && audio.duration > 0) {
		$("progress").value =
			Math.round(audio.currentTime / audio.duration * 100);
	}
});

// ДЛИТЕЛЬНОСТЬ ТРЕКА

audio.addEventListener("loadedmetadata", () => {
	$("total-time").textContent = formatTime(audio.duration);
});

// АВТОМАТИЧЕСКИЙ ПЕРЕХОД К СЛЕДУЮЩЕЙ ПЕСНЕ

audio.addEventListener("ended", () => {
	say("Песня закончилась! У меня есть ещё одна!");

	if (tracks.length > 1) {
		loadTrack(trackIndex + 1, true);
	}
});

// ЕСЛИ ПЕСНЯ НЕДОСТУПНА

audio.addEventListener("error", () => {
	if (audio.src) {
		changeStatus(
			"Эта запись недоступна. Попробуй следующий трек."
		);
	}
});

// ЕСЛИ ОБЛОЖКА НЕ ЗАГРУЖАЕТСЯ

$("cover").addEventListener("error", () => {
	setCover("");
});

// ПОГЛАЖИВАНИЕ КОТИКА

$("cat").addEventListener("click", () => {
	say(randomPhrase([
		"Мр-р-р! Ещё чуть-чуть за ушком!",
		"Спасибо за поглаживание! Я счастливый кот.",
		"Мур! Теперь мы точно друзья!",
		"Хи-хи, щекотно!"
	]));

	$("cat").dataset.mood = "happy";

	clearTimeout(petTimer);

	petTimer = setTimeout(() => {
		$("cat").dataset.mood = currentAtmosphere.cat;
	}, 1500);
});

// НАЧАЛЬНОЕ СОСТОЯНИЕ

audio.volume = 0.75;

changeAtmosphere(defaultAtmosphere);

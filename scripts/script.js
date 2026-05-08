import { playoff, playIn } from "./playoff.js";
import { awards } from "./awards.js";
import { draft } from "./draft.js";

const basicLink = "https://shoneal.github.io/nba-archive/images/";

const teamInformation = {
  ATL: {
    name: "Atlanta Hawks",
    lightColor: "#e03a3e",
  },
  BKN: {
    name: "Brooklyn Nets",
    lightColor: "#000000",
    darkColor: "#ffffff",
  },
  BOS: {
    name: "Boston Celtics",
    lightColor: "#007a33",
  },
  CHA: {
    name: "Charlotte Hornets",
    lightColor: "#1D1160",
    darkColor: "#00788c",
  },
  CHI: {
    name: "Chicago Bulls",
    lightColor: "#ce1141",
  },
  CLE: {
    name: "Cleveland Cavaliers",
    lightColor: "#71243c",
  },
  DAL: {
    name: "Dallas Mavericks",
    lightColor: "#00538c",
  },
  DEN: {
    name: "Denver Nuggets",
    lightColor: "#0e2240",
    darkColor: "#fec524",
  },
  DET: {
    name: "Detroit Pistons",
    lightColor: "#c8102e",
  },
  GSW: {
    name: "Golden State Warriors",
    lightColor: "#1d428a",
  },
  HOU: {
    name: "Houston Rockets",
    lightColor: "#ce1141",
  },
  IND: {
    name: "Indiana Pacers",
    lightColor: "#002d62",
    darkColor: "#fdbb30",
  },
  LAC: {
    name: "Los Angeles Clippers",
    lightColor: "#12173f",
    darkColor: "#c8102e",
  },
  LAL: {
    name: "Los Angeles Lakers",
    lightColor: "#31006f",
    darkColor: "#fdb927",
  },
  MEM: {
    name: "Memphis Grizzlies",
    lightColor: "#5d76a9",
  },
  MIA: {
    name: "Miami Heat",
    lightColor: "#98002e",
  },
  MIL: {
    name: "Milwaukee Bucks",
    lightColor: "#00471b",
  },
  MIN: {
    name: "Minnesota Timberwolves",
    lightColor: "#0c2340",
    darkColor: "#236192",
  },
  NOP: {
    name: "New Orleans Pelicans",
    lightColor: "#0c2340",
    darkColor: "#c8102e",
  },
  NYK: {
    name: "New York Knicks",
    lightColor: "#006bb6",
  },
  OKC: {
    name: "Oklahoma City Thunder",
    lightColor: "#007ac1",
  },
  ORL: {
    name: "Orlando Magic",
    lightColor: "#0077c0",
  },
  PHI: {
    name: "Philadelphia 76ers",
    lightColor: "#006bb6",
  },
  PHO: {
    name: "Phoenix Suns",
    lightColor: "#1d1160",
    darkColor: "#e56020",
  },
  POR: {
    name: "Portland Trail Blazers",
    lightColor: "#e03a3e",
  },
  SAS: {
    name: "San Antonio Spurs",
    lightColor: "#c4ced4",
    customColor: "#000000",
  },
  SAC: {
    name: "Sacramento Kings",
    lightColor: "#5a2d81",
  },
  TOR: {
    name: "Toronto Raptors",
    lightColor: "#ce1141",
  },
  UTA: {
    name: "Utah Jazz",
    lightColor: "#4e008e",
  },
  WAS: {
    name: "Washington Wizards",
    lightColor: "#002b5c",
    darkColor: "#e31837",
  },
}; // Информация команд (цвета, полные названия)
const titles = {
  playoff: "NBA Playoff Bracket",
  playIn: "NBA Play-In Tournament",
  awards: "NBA Season Awards",
  draft: "Draft Complete",
  quarterfinals: "Conference Quarterfinals",
  semifinals: "Conference Semifinals",
  final: "Conference Finals",
  MVP: "Most Valuable Player",
  DPOY: "Defensive Player of the Year",
  ROY: "Rookie of the Year",
  "6MOY": "Sixth Man of the Year",
  MIP: "Most Improved Player of the Year",
  Sportsmanship: "NBA Sportsmanship Award",
  "Finals MVP": "Finals Most Valuable Player",
}; // Заголовки
const body = {
  header: document.querySelector("header"),
  yahoo: document.querySelector(".yahoo-sports"),
  navigation: document.querySelector(".sub-navigation"),
  select: document.querySelector(".season-filter"),
  title: document.querySelector(".content-title"),
  content: document.querySelector(".content"),
  templatePlayoff: document.getElementById("games-couple"),
  templateAwards: document.getElementById("awards-card"),
  templateDraft: document.getElementById("draft-card"),
}; // Элементы тела страницы
const breakpointBig = 1280; // Для Playoff
const breakpointSmall = 768; // Для Draft
const screenWidth = {
  isLarger: false,
  isSmaller: false,
}; // Глобальное хранилище состояний экрана

const showImage = (img) => {
  const onLoadOrError = () => {
    img.style.opacity = "1";
  };

  if (img.complete) {
    onLoadOrError();
  } else {
    img.addEventListener("load", onLoadOrError, { once: true });
    img.addEventListener("error", onLoadOrError, { once: true });
  }
}; // Функция для настройки прозрачности изображения
function normalizeString(str) {
  return str
    .normalize("NFD")
    .replace(/[\u0300-\u036f']/g, "")
    .toLowerCase()
    .replace(/[.\s]+/g, "-")
    .replace(/^-+|-+$/g, "");
} // Функция, которая нормализует текст
function lastWord(str) {
  return str.split(" ").pop().toLowerCase();
} // Функция, которая возвращает последнее слово
function formatSeason(year) {
  const yearNum = parseInt(year, 10);
  return `${yearNum - 1}-${year.slice(-2)}`;
} // Функция форматирования сезона в формате ГГГГ-ГГ
function loadImgTeam(el, name, invertJazz = false) {
  el.style.opacity = "0";
  const lastWordName = lastWord(name);
  const fileName =
    invertJazz && lastWordName === "jazz"
      ? `${lastWordName}-white`
      : lastWordName;
  el.src = `${basicLink}teams/${fileName}.png`;
  showImage(el);
} // Изображение команды
function loadImgPlayer(img, name, lastName) {
  let src, alt;

  if (lastName !== undefined) {
    src = `${normalizeString(name)}-${normalizeString(lastName)}`;
    alt = `${name} ${lastName}`;
  } else {
    src = normalizeString(name).replace(" ", "-");
    alt = name;
  }

  img.style.opacity = "0";
  img.src = `${basicLink}players/${src}.png`;
  img.alt = alt;
  showImage(img);
} // Изображение игрока

Object.keys(draft)
  .sort((a, b) => b - a)
  .forEach((year) => {
    const option = document.createElement("option");
    option.value = year;
    option.textContent = year;
    body.select.appendChild(option);
  }); // Добавление годов в select

const showSection = {
  awards: showAwards,
  draft: showDraft,
  playoff: showPlayoff,
}; // Сопоставление data-href с функциями
body.navigation.addEventListener("click", function (e) {
  const link = e.target.closest("a");
  if (!link) return;

  e.preventDefault();

  body.navigation.querySelectorAll("a").forEach((allLink) => {
    allLink.classList.remove("selected");
  });

  link.classList.add("selected");

  const data = link.getAttribute("data-href");
  const handler = showSection[data];
  window.scrollTo(0, 0);
  if (handler) handler();
}); // Обработчик клика по ссылкам навигации
body.select.addEventListener("change", function () {
  const activeLink = body.navigation.querySelector("a.selected");
  if (!activeLink) return;

  const data = activeLink.getAttribute("data-href");
  const handler = showSection[data];
  if (handler) handler();
}); // Обработчик изменения года в select

function getYearAndLink() {
  const selectedLink = body.navigation
    .querySelector("a.selected")
    .getAttribute("data-href");
  const selectedYear = body.select.value;
  // const selectedYear = document.querySelector('.season-filter').value;
  return { selectedLink, selectedYear };
} // Получение ссылки и года
function getPlayoffStructure() {
  const { selectedLink, selectedYear } = getYearAndLink();
  const playoffData = playoff[selectedYear];
  const keys = Object.keys(playoffData);

  return {
    selectedLink,
    selectedYear,
    playoffData,
    keys,
    conferenceKeys: keys.slice(0, 2),
    championshipKey: keys[keys.length - 1],
  };
} // Получение структуры плей-офф

function showPlayoff() {
  const {
    selectedLink,
    selectedYear,
    playoffData,
    conferenceKeys,
    championshipKey,
  } = getPlayoffStructure();

  body.title.textContent = `${formatSeason(selectedYear)} ${
    titles[selectedLink]
  }`;

  body.content.innerHTML = "";

  const playoffDiv = document.createElement("div");
  playoffDiv.className = "playoff";
  body.content.appendChild(playoffDiv);

  const playInData = playIn[selectedYear];
  if (playInData) {
    const playInDiv = createPlayIn(playInData, "playIn");
    body.content.appendChild(playInDiv);
  }

  rebuildPlayoffLayout();
} // Основная функция отображения плей-офф (+ плей-ин)
function createGameCouple(game) {
  const clone = body.templatePlayoff.content.cloneNode(true);
  const couple = clone.querySelector(".games-couple");

  const teamInfoElements = couple.querySelectorAll(".team-information");

  game.teams.forEach((team, index) => {
    const teamInfo = teamInfoElements[index];

    const imgEl = teamInfo.querySelector("img");
    loadImgTeam(imgEl, teamInformation[team].name);

    teamInfo.querySelector(".place").textContent = game.seeds[index];
    teamInfo.querySelector(".name").textContent = team;

    const resultEl = teamInfo.querySelector(".result");
    resultEl.textContent = game.results[index];

    if (game.results[index] === Math.max(...game.results)) {
      resultEl.classList.add("winner");

      const winIndicator = document.createElement("div");
      winIndicator.innerHTML = `
        <svg viewBox="0 0 24 24"><path d="M20.315 23.73c1.025.607 1.976.179 1.976-1.171V1.453c0-1.19-.805-1.868-1.976-1.173L2.535 10.833c-1.087.645-1.087 1.701 0 2.346l17.78 10.553z"/></svg>`;
      teamInfo.appendChild(winIndicator);
    }
  });

  return couple;
} // Создание одной встречи двух команд
function createConferenceStructure(name) {
  const conferenceDiv = document.createElement("div");
  conferenceDiv.className = `conference ${name}`;

  const h3 = document.createElement("h3");
  h3.textContent = name;

  const mainDiv = document.createElement("div");
  mainDiv.className = "main";

  conferenceDiv.appendChild(h3);
  conferenceDiv.appendChild(mainDiv);

  return { conferenceDiv, mainDiv };
} //  Создание структуры конференции
function createConference(conference, data, index = 0) {
  const { conferenceDiv, mainDiv } = createConferenceStructure(conference);

  const roundKeys = Object.keys(data).slice(index);

  for (const key of roundKeys) {
    const roundData = data[key];

    if (Array.isArray(roundData)) {
      const roundDiv = document.createElement("div");
      roundDiv.className = key;

      for (const game of roundData) {
        roundDiv.appendChild(createGameCouple(game));
      }

      mainDiv.appendChild(roundDiv);
    }
  }

  return conferenceDiv;
} // Создание дивизионов (western/eastern)
function createChampionship(key, data) {
  const finalDiv = document.createElement("div");
  finalDiv.className = key;

  if (screenWidth.isLarger) {
    const agnosticDiv = document.createElement("div");
    agnosticDiv.className = "agnostic";
    agnosticDiv.textContent = key;
    finalDiv.prepend(agnosticDiv);
  }

  if (data && data.length > 0) {
    const gameCard = createGameCouple(data[0]);
    finalDiv.appendChild(gameCard);
  }

  return finalDiv;
} // Создание финала

function createPlayIn(data, name) {
  const playInDiv = document.createElement("div");
  playInDiv.className = "play-in";

  const h4 = document.createElement("h4");
  h4.textContent = `${titles[name]}`;
  playInDiv.appendChild(h4);

  for (const [conference, conferenceData] of Object.entries(data)) {
    if (!conferenceData) continue;

    const { conferenceDiv, mainDiv } = createConferenceStructure(conference);

    for (const [round, roundData] of Object.entries(conferenceData)) {
      if (!roundData) continue;

      const roundDiv = document.createElement("div");
      roundDiv.className = round;

      roundData.forEach((game) => {
        const gameCard = createGameCouple(game);

        if (game.overtime) {
          const OT = document.createElement("div");
          OT.className = "second";
          OT.textContent = "OT";
          gameCard.querySelector(".game-wrapper").appendChild(OT);
        }

        roundDiv.appendChild(gameCard);
      });

      mainDiv.appendChild(roundDiv);
    }

    playInDiv.appendChild(conferenceDiv);
  }

  return playInDiv;
} // Создание плей-инн

function addPlayoffNavigation(div) {
  const existing = div.querySelector(".agnostics, .playoff-buttons");
  if (existing) existing.remove();

  const { playoffData, conferenceKeys } = getPlayoffStructure();
  const firstConferenceKey = conferenceKeys[0];
  const roundKeys = Object.keys(playoffData[firstConferenceKey]);
  const allRoundKeys = [...roundKeys, "championship"];

  if (screenWidth.isLarger) {
    const nav = document.createElement("div");
    nav.className = "agnostics";

    const roundTitles = roundKeys.map((key) => titles[key]);

    [...roundTitles, ...roundTitles.reverse()].forEach((title) => {
      const agnostic = document.createElement("div");
      agnostic.className = "agnostic";
      agnostic.textContent = title;
      nav.appendChild(agnostic);
    });
    div.prepend(nav);
  } else {
    const ul = document.createElement("ul");
    ul.className = "playoff-buttons";

    allRoundKeys.forEach((key, index) => {
      const li = document.createElement("li");
      const button = document.createElement("button");

      button.textContent = titles[key] || key;
      button.dataset.roundIndex = index;
      if (index === 0) {
        button.classList.add("selected");
        button.disabled = true;
      }

      li.appendChild(button);
      ul.appendChild(li);
    });

    div.prepend(ul);
    ul.addEventListener("click", handlePlayoffButtonClick);
  }
} // Добавление шапки в плей-офф
function handlePlayoffButtonClick(e) {
  const button = e.target.closest("button");
  if (!button) return;

  const container = document.querySelector(".playoff-buttons");

  container.querySelectorAll("button").forEach((btn) => {
    btn.classList.toggle("selected", btn === button);
    btn.disabled = btn === button;
  });

  const containerLeft = container.getBoundingClientRect().left;
  const buttonLeft = button.getBoundingClientRect().left;
  const newScrollLeft = container.scrollLeft + (buttonLeft - containerLeft);
  container.scrollLeft = newScrollLeft;

  const index = button.dataset.roundIndex;
  updatePlayoffDisplay(index);
} // Обработчик клика по кнопкам в плей-офф
function updatePlayoffDisplay(index) {
  const playoff = document.querySelector(".playoff");
  playoff.innerHTML = "";

  const { playoffData, conferenceKeys, championshipKey } =
    getPlayoffStructure();
  const firstConferenceKey = conferenceKeys[0];
  const length = Object.keys(playoffData[firstConferenceKey]).length;
  const isChampionshipRound = index >= length;

  if (!isChampionshipRound) {
    conferenceKeys.forEach((key) => {
      const conference = createConference(key, playoffData[key], index);
      playoff.appendChild(conference);
    });
  }

  const championship = createChampionship(
    championshipKey,
    playoffData[championshipKey],
  );
  playoff.appendChild(championship);
} // Обновление плей-офф при нажатии на кнопки стадий
function rebuildPlayoffLayout() {
  const playoff = document.querySelector(".playoff");
  if (!playoff) return;

  const { playoffData, conferenceKeys, championshipKey } =
    getPlayoffStructure();

  playoff.innerHTML = "";

  conferenceKeys.forEach((key) => {
    const conference = createConference(key, playoffData[key], 0);
    playoff.appendChild(conference);
  });

  const championship = createChampionship(
    championshipKey,
    playoffData[championshipKey],
  );
  playoff.appendChild(championship);

  addPlayoffNavigation(body.content);
} // Перестройка шапки в плей-офф при изменении ширины экрана

function showAwards() {
  const { selectedLink, selectedYear } = getYearAndLink();

  body.title.textContent = `${formatSeason(selectedYear)} ${
    titles[selectedLink]
  }`;

  const awardsData = awards[selectedYear];
  body.content.innerHTML = "";

  const fragment = document.createDocumentFragment();
  Object.entries(awardsData).forEach(([key, data]) => {
    createAwardCard(key, data, fragment);
  });

  body.content.appendChild(fragment);
} // Основная функция отображения наград
function createAwardCard(key, data, container) {
  const clone = body.templateAwards.content.cloneNode(true);
  const card = clone.querySelector(".player-card");
  const { firstName, lastName, team, position } = data;
  const teamInfo = teamInformation[team];

  card.querySelector(".heading").textContent = titles[key];

  const teamImg = card.querySelector(".team");
  const playerImg = card.querySelector(".player");
  const header = card.querySelector(".header");

  loadImgTeam(teamImg, teamInfo.name);
  loadImgPlayer(playerImg, firstName, lastName);

  header.style.setProperty("--custom-light-color", teamInfo.lightColor);
  header.style.setProperty(
    "--custom-dark-color",
    teamInfo.darkColor || teamInfo.lightColor,
  );

  card.querySelector(".firstName").textContent = firstName;
  card.querySelector(".lastName").textContent = lastName;
  card.querySelector(".bio").textContent = `${position} - ${team}`;

  container.appendChild(clone);
} // Функция создания карточки награды

function showDraft() {
  const { selectedLink, selectedYear } = getYearAndLink();

  body.title.textContent = `${selectedYear} ${titles[selectedLink]}`;

  const draftData = draft[selectedYear];
  body.content.innerHTML = "";

  const fragment = document.createDocumentFragment();
  Object.entries(draftData).forEach(([pick, data]) => {
    createDraftCard(pick, data, fragment);
  });

  body.content.appendChild(fragment);
} // Основная функция отображения драфта
function createDraftCard(pick, data, container) {
  const clone = body.templateDraft.content.cloneNode(true);
  const card = clone.querySelector(".player-card");
  const { name, team } = data;
  const teamInfo = teamInformation[team];

  const pickEl = card.querySelector(".pick");
  const teamImg = card.querySelector(".team");
  const playerImg = card.querySelector(".player");

  pickEl.dataset.pick = pick;
  pickEl.textContent = screenWidth.isSmaller ? `Pick ${pick}` : pick;

  loadImgTeam(teamImg, teamInfo.name, true);
  loadImgPlayer(playerImg, name);

  card.style.setProperty(
    "--custom-color",
    teamInfo.customColor || teamInfo.lightColor,
  );

  card.querySelector(".name").textContent = name;

  container.appendChild(clone);
} // Функция создания карточки драфта
function updateDraftPickDisplay() {
  document.querySelectorAll(".player-card .pick").forEach((el) => {
    const pick = el.dataset.pick;
    el.textContent = screenWidth.isSmaller ? `Pick ${pick}` : pick;
  });
} // Обновление номера пика в зависимости от ширины экрана

document.addEventListener("DOMContentLoaded", () => {
  if (localStorage.getItem("theme") === "dark")
    document.body.classList.add("dark-theme"); // Смена темы

  let isScrolling = false;
  window.addEventListener("scroll", () => {
    if (!isScrolling) {
      window.requestAnimationFrame(() => {
        body.header.classList.toggle("shadow", window.scrollY > 0);
        isScrolling = false;
      });
      isScrolling = true;
    }
  }); // // Функция для управления классом .shadow на header

  body.yahoo.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo(0, 0);
  }); // Скролл наверх при клике на Yahoo Sports

  const templateDiv =
    body.templatePlayoff.content.querySelector(".team-information");
  const template = body.templatePlayoff.content.querySelector(".game");
  template.appendChild(templateDiv.cloneNode(true)); // Копирование '.team-information' для второй команды

  screenWidth.isLarger = window.innerWidth >= breakpointBig;
  screenWidth.isSmaller = window.innerWidth <= breakpointSmall;
  let resizeTimeout;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      const activeLink = body.navigation.querySelector(
        ".sub-navigation a.selected",
      );
      if (!activeLink) return;

      const href = activeLink.getAttribute("data-href");

      if (href === "playoff") {
        const more = window.innerWidth >= breakpointBig;
        if (more !== screenWidth.isLarger) {
          screenWidth.isLarger = more;
          rebuildPlayoffLayout();
        }
      } else if (href === "draft") {
        const less = window.innerWidth <= breakpointSmall;
        if (less !== screenWidth.isSmaller) {
          screenWidth.isSmaller = less;
          updateDraftPickDisplay();
        }
      }
    }, 100);
  }); // resize экрана

  showPlayoff(); // Первый вызов для начальной отрисовки плей-офф
});

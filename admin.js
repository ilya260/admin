const STORAGE_KEY = "intim-donetsk-admin-desktop-v3";
const VIP_LIMIT = 3;
const PAGE_SIZE = 27;

const root = document.querySelector("#admin-root");
const searchInput = document.querySelector("#admin-search");

const totals = {
  accounts: 297,
  profiles: 516,
};

const complaints = [
  {
    id: "c-1",
    profileId: "12785124",
    date: "31.05.2026 14:18",
    email: "ivan@gmail.com",
    text: "Мошенник",
  },
  {
    id: "c-2",
    profileId: "12785124",
    date: "30.05.2026 22:09",
    email: "client77@mail.ru",
    text: "Просит предоплату и не отвечает",
  },
  {
    id: "c-3",
    profileId: "12785124",
    date: "29.05.2026 18:41",
    email: "donetsk-user@yandex.ru",
    text: "В анкете указан другой район",
  },
  {
    id: "c-4",
    profileId: "12785138",
    date: "28.05.2026 11:24",
    email: "check-photo@mail.ru",
    text: "Фото не похоже на реальные",
  },
];

const notifications = [
  {
    id: "n-1",
    unread: true,
    date: "01.06.2026 12:44",
    title: "Новая жалоба на София №12785124 от ivan@gmail.com",
    label: "Текст жалобы",
    text: "Мошенник",
  },
  {
    id: "n-2",
    unread: true,
    date: "01.06.2026 10:12",
    title: "Аккаунт +7 999 111-22-33 пополнил баланс",
    label: "Сумма",
    text: "2 000 ₽",
  },
  {
    id: "n-3",
    unread: true,
    date: "31.05.2026 22:09",
    title: "Анкета Милана №12785138 отправила фото на проверку",
    label: "Действие",
    text: "Проверьте фотографию и выдайте значок",
  },
  {
    id: "n-4",
    unread: false,
    date: "30.05.2026 18:31",
    title: "Новая анкета Ангелина №12785162 создана",
    label: "Статус",
    text: "Ожидает включения",
  },
  {
    id: "n-5",
    unread: false,
    date: "29.05.2026 15:10",
    title: "Аккаунт +7 999 444-55-66 зарегистрирован",
    label: "Источник",
    text: "Личный кабинет",
  },
];

const selectOptions = {
  types: ["Индивидуалка", "Агентство", "Массаж"],
  body: ["Стройное", "Спортивное", "Полное"],
  hair: ["Брюнетка", "Шатенка", "Рыжая", "Русая", "Блондинка"],
  appearance: ["Европейская", "Азиатская", "Африканская", "Кавказская", "Латиноамериканская"],
  bikini: ["Бритая", "Аккуратная", "Натуральная"],
  districts: [
    "Буденновский район",
    "Ворошиловский район",
    "Калининский район",
    "Киевский район",
    "Кировский район",
    "Куйбышевский район",
    "Ленинский район",
    "Петровский район",
    "Пролетарский район",
  ],
};

let accounts = loadAccounts();
let state = {
  view: "home",
  accountId: accounts[0]?.id || "",
  profileId: "",
  page: 1,
};

const icons = {
  back: '<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M11.5 4 6.5 9l5 5M7 9h8" /></svg>',
  arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l7 7-7 7" fill="none" /></svg>',
  location: '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 14s4.7-4.4 4.7-8A4.7 4.7 0 0 0 3.3 6c0 3.6 4.7 8 4.7 8Z" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="8" cy="6" r="1.6" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
  phone: '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M4.2 2.4 6 5.5 4.8 6.7c.8 1.7 2.2 3 4 4l1.2-1.2 3.1 1.8-.8 2.2c-.2.5-.7.8-1.2.7C5.8 13.4 2.6 10.2 1.8 5c-.1-.5.2-1 .7-1.2l1.7-1.4Z" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',
  tg: '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M14 2.5 2 7.2l4.3 1.4L8 13.5l2.2-3.5 3.4-7.5Z" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',
  alert: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2 18 17H2L10 2Z"/><path d="M10 7v5M10 15h.01"/></svg>',
};

parseHash();
render();

searchInput.addEventListener("input", () => {
  state.view = "home";
  state.profileId = "";
  state.page = 1;
  updateHash();
  render();
});

window.addEventListener("hashchange", () => {
  parseHash();
  render();
});

document.addEventListener("click", (event) => {
  const target = event.target.closest("[data-action]");
  if (!target) return;

  const action = target.dataset.action;

  if (action === "open-notifications") {
    event.preventDefault();
    navigate("notifications");
    return;
  }

  if (action === "open-account") {
    navigate("account", { accountId: target.dataset.accountId, profileId: "" });
    return;
  }

  if (action === "open-vip") {
    navigate("vip", { profileId: "" });
    return;
  }

  if (action === "back-home") {
    navigate("home", { profileId: "" });
    return;
  }

  if (action === "back-account") {
    navigate("account", { accountId: target.dataset.accountId || state.accountId, profileId: "" });
    return;
  }

  if (action === "open-complaints") {
    event.preventDefault();
    navigate("complaints", {
      accountId: target.dataset.accountId,
      profileId: target.dataset.profileId,
    });
    return;
  }

  if (action === "open-profile-edit") {
    navigate("profile-edit", {
      accountId: target.dataset.accountId,
      profileId: target.dataset.profileId,
    });
    return;
  }

  if (action === "page") {
    state.page = Number(target.dataset.page) || 1;
    updateHash();
    render();
    return;
  }

  if (action === "top-up") {
    topUpAccount(target.dataset.accountId);
    return;
  }

  if (action === "delete-account") {
    deleteAccount(target.dataset.accountId);
    return;
  }

  if (action === "delete-profile") {
    deleteProfile(target.dataset.profileId);
    return;
  }

  if (action === "add-profile") {
    addProfile(target.dataset.accountId);
    return;
  }

  if (action === "save-profile") {
    navigate("account", { accountId: target.dataset.accountId, profileId: "" });
    return;
  }

  if (action === "confirm-profile-photo") {
    confirmProfilePhoto(target.dataset.profileId);
    return;
  }

  if (action === "make-main-photo") {
    makeMainPhoto(target.dataset.profileId, Number(target.dataset.index));
    return;
  }

  if (action === "remove-photo") {
    removeProfilePhoto(target.dataset.profileId, Number(target.dataset.index));
  }
});

document.addEventListener("input", (event) => {
  const accountField = event.target.closest("[data-account-field]");
  if (accountField) {
    updateAccountField(accountField);
    return;
  }

  const profileField = event.target.closest("[data-profile-field]");
  if (profileField) {
    updateProfileField(profileField);
  }
});

document.addEventListener("change", (event) => {
  const toggle = event.target.closest("[data-toggle]");
  if (toggle) {
    handleToggle(toggle);
    return;
  }

  const photoUpload = event.target.closest("[data-photo-upload]");
  if (photoUpload) {
    handlePhotoUpload(photoUpload);
    return;
  }

  const profileField = event.target.closest("[data-profile-field]");
  if (profileField) {
    updateProfileField(profileField);
  }
});

function loadAccounts() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (Array.isArray(saved) && saved.length && saved.every((account) => account.id && Array.isArray(account.profiles))) {
      return saved;
    }
  } catch (_) {
    return createAccounts();
  }

  return createAccounts();
}

function saveAccounts() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(accounts));
}

function createAccounts() {
  const base = [
    {
      id: "acc-1001",
      owner: "Ирина",
      phone: "+7 999 111-22-33",
      registeredAt: "29.05.2026",
      balance: 4200,
      note: "Аккаунт активный, две анкеты уже проходят модерацию.",
      profiles: [
        createProfile({
          id: "12785124",
          name: "София",
          age: 24,
          district: "Ворошиловский район",
          photo: "assets/images/profile-main.webp",
          vip: true,
          photoVerified: true,
          complaints: 3,
        }),
        createProfile({
          id: "12785138",
          name: "Милана",
          age: 22,
          district: "Калининский район",
          photo: "assets/images/profile-thumb-1.webp",
          photoVerified: false,
          complaints: 1,
        }),
        createProfile({
          id: "12785149",
          name: "Кристина",
          age: 25,
          district: "Киевский район",
          photo: "assets/images/profile-thumb-2.webp",
        }),
      ],
    },
    {
      id: "acc-1002",
      owner: "Алина",
      phone: "+7 999 222-33-44",
      registeredAt: "27.05.2026",
      balance: 1130,
      note: "Просила проверить фото после загрузки.",
      profiles: [
        createProfile({
          id: "12785162",
          name: "Ангелина",
          age: 23,
          type: "Массаж",
          district: "Буденновский район",
          photo: "assets/images/profile-thumb-3.webp",
          vip: true,
        }),
      ],
    },
    {
      id: "acc-1003",
      owner: "Мария",
      phone: "+7 999 444-55-66",
      registeredAt: "24.05.2026",
      balance: 800,
      note: "Низкий баланс. Анкеты можно включить после пополнения.",
      profiles: [
        createProfile({
          id: "12785175",
          name: "Ева",
          age: 26,
          district: "Пролетарский район",
          photo: "assets/images/card-photo.webp",
          enabled: false,
        }),
      ],
    },
  ];

  const owners = ["Анна", "Виктория", "Екатерина", "Дарья", "Ольга", "Наталья", "Полина", "Вероника", "Лилия"];
  const districts = selectOptions.districts;
  const photos = ["assets/images/profile-main.webp", "assets/images/profile-thumb-1.webp", "assets/images/profile-thumb-2.webp", "assets/images/profile-thumb-3.webp"];

  for (let index = base.length; index < 81; index += 1) {
    const owner = owners[index % owners.length];
    const accountNumber = 1001 + index;
    const profileCount = (index % 3) + 1;
    base.push({
      id: `acc-${accountNumber}`,
      owner,
      phone: `+7 999 ${String(100 + index).padStart(3, "0")}-${String(20 + index).padStart(2, "0")}-${String(30 + index).padStart(2, "0")}`,
      registeredAt: `${String(3 + (index % 25)).padStart(2, "0")}.05.2026`,
      balance: 600 + index * 170,
      note: "Комментарий администратора пока не добавлен.",
      profiles: Array.from({ length: profileCount }, (_, profileIndex) =>
        createProfile({
          id: String(12785200 + index * 10 + profileIndex),
          name: ["София", "Милана", "Алина", "Ева", "Лера", "Вика"][profileIndex % 6],
          age: 21 + ((index + profileIndex) % 8),
          district: districts[(index + profileIndex) % districts.length],
          photo: photos[(index + profileIndex) % photos.length],
          enabled: index % 5 !== 0,
          photoVerified: index % 4 !== 0,
        }),
      ),
    });
  }

  return base;
}

function createProfile(overrides = {}) {
  return {
    id: "12785124",
    name: "София",
    age: 24,
    type: "Индивидуалка",
    district: "Ворошиловский район",
    createdAt: "29.05.2026",
    enabled: true,
    photoVerified: true,
    vip: false,
    complaints: 0,
    photo: "assets/images/profile-main.webp",
    gallery: null,
    height: 160,
    weight: 56,
    breast: 3,
    bodyType: "Стройное",
    hairColor: "Блондинка",
    appearance: "Европейская",
    intimHair: "Бритая",
    city: "Донецк",
    phone: "+7 999 999-99-99",
    telegram: "@intim_donetsk",
    prices: {
      express: 6000,
      hour: 12000,
      twoHours: 20000,
      night: 35000,
    },
    ...overrides,
  };
}

function render() {
  document.body.dataset.adminView = state.view;

  if (state.view === "home") renderHome();
  if (state.view === "vip") renderVip();
  if (state.view === "account") renderAccount();
  if (state.view === "profile-edit") renderProfileEdit();
  if (state.view === "complaints") renderComplaints();
  if (state.view === "notifications") renderNotifications();
}

function renderHome() {
  const list = filteredAccounts();
  const pageCount = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  state.page = Math.min(Math.max(1, state.page), pageCount);
  const visibleAccounts = list.slice((state.page - 1) * PAGE_SIZE, state.page * PAGE_SIZE);

  root.className = "admin-root home-view";
  root.innerHTML = `
    <section class="home-page">
      <div class="home-top">
        <h1 class="page-title">Аккаунты</h1>
        <div class="home-stats" aria-label="Сводка">
          <div class="home-stat">
            <strong>${totals.accounts}</strong>
            <span>аккаунтов</span>
          </div>
          <div class="home-stat">
            <strong>${totals.profiles}</strong>
            <span>анкет</span>
          </div>
          <div class="home-stat">
            <button type="button" data-action="open-vip" aria-label="Управление VIP анкетами">
              <strong>${vipCount()}/${VIP_LIMIT}${icons.arrow}</strong>
              <span>vip</span>
            </button>
          </div>
        </div>
      </div>

      <div class="accounts-grid">
        ${visibleAccounts.map(renderAccountCard).join("")}
      </div>

      ${renderPagination(pageCount)}
    </section>
  `;
}

function renderAccountCard(account) {
  return `
    <button class="account-card" type="button" data-action="open-account" data-account-id="${esc(account.id)}">
      <span>
        <span class="account-card__phone">${esc(account.phone)}</span>
        <span class="account-card__owner">${esc(account.owner)}</span>
      </span>
      <span class="account-card__meta">
        <span>${money(account.balance)}</span>
        <span>${account.profiles.length} ${plural(account.profiles.length, "анкета", "анкеты", "анкет")}</span>
      </span>
    </button>
  `;
}

function renderPagination(pageCount) {
  if (pageCount <= 1) return "";

  const pages = Array.from({ length: pageCount }, (_, index) => index + 1);
  return `
    <nav class="pagination" aria-label="Пагинация">
      ${pages
        .map((page) => `<button class="${page === state.page ? "active" : ""}" type="button" data-action="page" data-page="${page}">${page}</button>`)
        .join("")}
    </nav>
  `;
}

function renderVip() {
  const vipGroups = accounts
    .map((account) => ({
      account,
      profiles: account.profiles.filter((profile) => profile.vip),
    }))
    .filter((group) => group.profiles.length);

  root.className = "admin-root flat-view";
  root.innerHTML = `
    <button class="back-link" type="button" data-action="back-home">${icons.back}Все аккаунты</button>
    <h1 class="sub-title">Vip-анкеты <span class="accent">${vipCount()}/${VIP_LIMIT}</span></h1>

    ${
      vipGroups.length
        ? vipGroups
            .map(
              ({ account, profiles }) => `
                <section class="vip-account">
                  <h2 class="vip-account__phone">${esc(account.phone)}</h2>
                  ${profiles.map((profile) => renderProfileRow(account, profile)).join("")}
                </section>
              `,
            )
            .join("")
        : '<div class="empty-admin" style="margin-top: 48px;">VIP-анкеты пока не назначены.</div>'
    }
  `;
}

function renderAccount() {
  const account = selectedAccount();
  if (!account) {
    navigate("home");
    return;
  }

  root.className = "admin-root panel-view";
  root.innerHTML = `
    <article class="panel">
      <div class="account-head">
        <section>
          <button class="back-link" type="button" data-action="back-home">${icons.back}Все аккаунты</button>
          <h1 class="sub-title" data-account-title>${esc(account.phone)}</h1>
          <p class="account-date">Дата регистрации: ${esc(account.registeredAt)}</p>

          <div class="account-fields">
            <label class="field-box">
              <span>Номер телефона</span>
              <input data-account-field="phone" data-account-id="${esc(account.id)}" value="${esc(account.phone)}" />
            </label>
            <label class="field-box field-box--large">
              <span>Комментарий администратора</span>
              <textarea data-account-field="note" data-account-id="${esc(account.id)}">${esc(account.note)}</textarea>
            </label>
          </div>
        </section>

        <span></span>

        <aside class="account-side-actions">
          <div class="balance-box">
            <span>Баланс аккаунта</span>
            <strong>${money(account.balance)}</strong>
          </div>
          <button class="gradient-button" type="button" data-action="top-up" data-account-id="${esc(account.id)}">Пополнить</button>
          <button class="red-text-button" type="button" data-action="delete-account" data-account-id="${esc(account.id)}">Удалить аккаунт</button>
        </aside>
      </div>

      <div class="account-profiles-head">
        <h2>Анкеты</h2>
        <button class="outline-button" type="button" data-action="add-profile" data-account-id="${esc(account.id)}">Добавить анкету</button>
      </div>

      <section class="account-profiles">
        ${account.profiles.length ? account.profiles.map((profile) => renderProfileRow(account, profile)).join("") : '<div class="empty-admin">У аккаунта пока нет анкет.</div>'}
      </section>
    </article>
  `;
}

function renderProfileRow(account, profile) {
  const complaintCount = complaints.filter((item) => item.profileId === profile.id).length || profile.complaints || 0;
  return `
    <article class="profile-admin-row">
      <div class="profile-photo profile-open-area" data-action="open-profile-edit" data-account-id="${esc(account.id)}" data-profile-id="${esc(profile.id)}">
        <img src="${esc(profile.photo)}" alt="${esc(profile.name)}" />
        ${profile.photoVerified ? '<span class="verified-pill">Фото проверено</span>' : ""}
      </div>

      <section class="profile-main profile-open-area" data-action="open-profile-edit" data-account-id="${esc(account.id)}" data-profile-id="${esc(profile.id)}">
        <h3>${esc(profile.name)}</h3>
        <div class="profile-location">${icons.location}${esc(profile.district)}</div>
        <div class="profile-tags">
          <span>${profile.age} года</span>
          <span>${profile.weight} кг</span>
          <span>${profile.height} см</span>
          <span>Грудь ${profile.breast}</span>
        </div>
        <dl class="profile-prices">
          <dt>Экспресс</dt><dd><strong>${money(profile.prices.express)}</strong></dd>
          <dt>1 час</dt><dd><strong>${money(profile.prices.hour)}</strong></dd>
          <dt>2 часа</dt><dd><strong>${money(profile.prices.twoHours)}</strong></dd>
          <dt>Ночь</dt><dd><strong>${money(profile.prices.night)}</strong></dd>
        </dl>
        <div class="profile-contact">
          <span>${icons.phone}${esc(profile.phone)}</span>
          <span>${icons.tg}${esc(profile.telegram)}</span>
        </div>
      </section>

      <span class="profile-separator" aria-hidden="true"></span>

      <section class="profile-admin-side">
        ${renderSwitch("Включить анкету", "enabled", profile.id, profile.enabled)}
        ${renderSwitch("Подтвердить фото", "photo", profile.id, profile.photoVerified)}
        ${renderSwitch("Выставить анкету в Vip", "vip", profile.id, profile.vip, true)}

        <dl class="profile-admin-meta">
          <div>
            <dt>Номер анкеты</dt>
            <dd>№${esc(profile.id)}</dd>
          </div>
          <div>
            <dt>Тип</dt>
            <dd>${esc(profile.type)}</dd>
          </div>
          <div>
            <dt>Создана</dt>
            <dd>${esc(profile.createdAt)}</dd>
          </div>
          <div class="${complaintCount ? "complaint-meta" : ""}">
            <dt>Жалобы</dt>
            <dd>
              ${
                complaintCount
                  ? `<a href="#complaints/${esc(account.id)}/${esc(profile.id)}" data-action="open-complaints" data-account-id="${esc(account.id)}" data-profile-id="${esc(profile.id)}">${complaintCount} ${plural(complaintCount, "жалоба", "жалобы", "жалоб")}</a>`
                  : "0 жалоб"
              }
            </dd>
          </div>
        </dl>

        <div class="profile-buttons">
          <button class="outline-button" type="button" data-action="open-profile-edit" data-account-id="${esc(account.id)}" data-profile-id="${esc(profile.id)}">Редактировать</button>
          <button class="danger-outline" type="button" data-action="delete-profile" data-profile-id="${esc(profile.id)}">Удалить анкету</button>
        </div>
      </section>
    </article>
  `;
}

function renderSwitch(label, type, profileId, checked, isVip = false) {
  return `
    <label class="control-row ${isVip ? "control-row--vip" : ""}">
      <span>${label}</span>
      <span class="switch">
        <input type="checkbox" data-toggle="${type}" data-profile-id="${esc(profileId)}" ${checked ? "checked" : ""} />
        <i aria-hidden="true"></i>
      </span>
    </label>
  `;
}

function renderProfileEdit() {
  const account = selectedAccount();
  const profile = selectedProfile();

  if (!account || !profile) {
    navigate(account ? "account" : "home", { accountId: account?.id || "" });
    return;
  }

  root.className = "admin-root panel-view profile-edit-view";
  root.innerHTML = `
    <article class="panel profile-editor-panel">
      <button class="back-link" type="button" data-action="back-account" data-account-id="${esc(account.id)}">${icons.back}${profile.isNew ? "Добавить анкету" : "Редактировать анкету"}</button>
      <p class="profile-editor-cost">
        Стоимость размещения анкеты: <strong>200₽</strong><br />
        Последующая оплата: <strong>5₽ / час</strong>
      </p>

      <section class="editor-section">
        <h2>Фотографии</h2>
        <p class="editor-help">Нужно добавить минимум 3 фотографии<br />Перетащите фото, чтобы сделать его основным</p>
        <div class="editor-photos">
          ${renderEditorPhotos(profile)}
        </div>
        <label class="editor-upload">
          <input type="file" accept="image/*" data-photo-upload data-profile-id="${esc(profile.id)}" />
          <span>Добавить фото <span>до 4MB</span></span>
        </label>
        <button class="gradient-button editor-confirm-photo" type="button" data-action="confirm-profile-photo" data-profile-id="${esc(profile.id)}">Подтвердить фотографию</button>
        <p class="editor-note">
          Подтвердив фотографию, вы получите значок<br />
          на анкете <span class="verified-pill-inline">Фото проверено</span><br />
          Подтвердив фотографию, вы получите возможность попасть в категорию «Проверенные-Vip»
        </p>
      </section>

      <section class="editor-section">
        <h2>Основное</h2>
        <div class="profile-form-grid">
          ${renderTextField("Имя", "name", profile.name)}
          ${renderTextField("Телефон", "phone", profile.phone)}
          ${renderSelectField("Тип анкеты", "type", profile.type, selectOptions.types)}
          ${renderTextField("Возраст", "age", profile.age, "00 лет", "numeric")}
          ${renderTextField("Рост", "height", profile.height, "000 см", "numeric")}
          ${renderTextField("Вес", "weight", profile.weight, "00 кг", "numeric")}
          ${renderTextField("Грудь", "breast", profile.breast, "0 размер", "numeric")}
          ${renderSelectField("Телосложение", "bodyType", profile.bodyType, selectOptions.body)}
          ${renderSelectField("Цвет волос", "hairColor", profile.hairColor, selectOptions.hair)}
          ${renderSelectField("Внешность", "appearance", profile.appearance, selectOptions.appearance)}
          ${renderSelectField("Интимная стрижка", "intimHair", profile.intimHair, selectOptions.bikini)}
        </div>
      </section>

      <section class="editor-section">
        <h2>Контакты</h2>
        <div class="profile-form-grid profile-form-grid--contacts">
          ${renderTextField("Telegram", "telegram", profile.telegram, "Номер телефона +7 или @ник")}
          ${renderTextField("Город", "city", profile.city)}
          ${renderSelectField("Район", "district", profile.district, selectOptions.districts)}
        </div>
      </section>

      <div class="editor-actions">
        <button class="gradient-button" type="button" data-action="save-profile" data-account-id="${esc(account.id)}">Сохранить изменения</button>
        <button class="outline-button" type="button" data-action="back-account" data-account-id="${esc(account.id)}">Вернуться к аккаунту</button>
      </div>
    </article>
  `;
}

function renderEditorPhotos(profile) {
  const gallery = ensureGallery(profile);
  return gallery
    .map(
      (src, index) => `
        <div class="editor-photo">
          <img src="${esc(src)}" alt="" />
          <button class="editor-photo__remove" type="button" aria-label="Удалить фото" data-action="remove-photo" data-profile-id="${esc(profile.id)}" data-index="${index}">×</button>
          ${
            src === profile.photo
              ? '<span class="editor-photo__main">Основное фото</span>'
              : `<button class="editor-photo__make-main" type="button" aria-label="Сделать основным" data-action="make-main-photo" data-profile-id="${esc(profile.id)}" data-index="${index}"></button>`
          }
        </div>
      `,
    )
    .join("");
}

function renderTextField(label, field, value, placeholder = "", inputMode = "text") {
  return `
    <label class="admin-form-field">
      <span>${label}</span>
      <input data-profile-field="${field}" value="${esc(value)}" placeholder="${esc(placeholder)}" ${inputMode === "numeric" ? 'inputmode="numeric"' : ""} />
    </label>
  `;
}

function renderSelectField(label, field, value, options) {
  return `
    <label class="admin-form-field">
      <span>${label}</span>
      <select data-profile-field="${field}">
        <option value="">Выберите</option>
        ${options.map((option) => `<option value="${esc(option)}" ${option === value ? "selected" : ""}>${esc(option)}</option>`).join("")}
      </select>
    </label>
  `;
}

function renderComplaints() {
  const profile = selectedProfile() || allProfiles().find(({ profile: item }) => item.complaints)?.profile;
  const account = profile ? findProfile(profile.id)?.account : selectedAccount();
  const items = complaints.filter((item) => item.profileId === profile?.id);

  root.className = "admin-root panel-view";
  root.innerHTML = `
    <article class="panel list-panel">
      <button class="back-link" type="button" data-action="back-account" data-account-id="${esc(account?.id || "")}">${icons.back}Назад</button>
      <h1 class="sub-title">Жалобы ${esc(profile?.name || "анкеты")} <span style="opacity:.3">№${esc(profile?.id || "")}</span></h1>

      <section class="admin-list" style="margin-top: 46px;">
        ${items.length ? items.map((item) => renderComplaintItem(item, profile)).join("") : '<div class="empty-admin">По этой анкете жалоб нет.</div>'}
      </section>
    </article>
  `;
}

function renderComplaintItem(item, profile) {
  return `
    <article class="list-item">
      <span class="list-item__icon">${icons.alert}</span>
      <div>
        <time>${esc(item.date)}</time>
        <h3>Жалоба на ${esc(profile?.name || "анкету")} №${esc(item.profileId)} от <span>${esc(item.email)}</span></h3>
        <small>Текст жалобы</small>
        <p>${esc(item.text)}</p>
      </div>
    </article>
  `;
}

function renderNotifications() {
  const unread = notifications.filter((item) => item.unread);
  const read = notifications.filter((item) => !item.unread);

  root.className = "admin-root panel-view";
  root.innerHTML = `
    <article class="panel list-panel notifications-panel">
      <button class="back-link" type="button" data-action="back-home">${icons.back}Назад</button>
      <h1 class="sub-title">Уведомления</h1>

      <h2 class="admin-list-title">Непрочитанные</h2>
      <section class="admin-list">
        ${unread.map(renderNotificationItem).join("")}
      </section>

      <h2 class="admin-list-title">Прочитанные</h2>
      <section class="admin-list">
        ${read.map(renderNotificationItem).join("")}
      </section>
    </article>
  `;
}

function renderNotificationItem(item) {
  return `
    <article class="list-item">
      <span class="list-item__icon">${icons.alert}</span>
      <div>
        <time>${esc(item.date)}</time>
        <h3>${esc(item.title)}</h3>
        <small>${esc(item.label)}</small>
        <p>${esc(item.text)}</p>
      </div>
    </article>
  `;
}

function navigate(view, nextState = {}) {
  state = {
    ...state,
    ...nextState,
    view,
  };
  updateHash();
  render();
}

function parseHash() {
  const [view = "home", first = "", second = ""] = location.hash.replace("#", "").split("/");
  const knownViews = new Set(["home", "vip", "account", "profile-edit", "complaints", "notifications"]);
  state.view = knownViews.has(view) ? view : "home";

  if (state.view === "home") {
    state.page = Number(first) || 1;
    state.profileId = "";
    return;
  }

  if (state.view === "account") {
    state.accountId = first || state.accountId || accounts[0]?.id || "";
    state.profileId = "";
    return;
  }

  if (state.view === "profile-edit" || state.view === "complaints") {
    state.accountId = first || state.accountId || accounts[0]?.id || "";
    state.profileId = second || "";
    return;
  }

  state.profileId = "";
}

function updateHash() {
  let hash = `#${state.view}`;
  if (state.view === "home") hash = `#home/${state.page || 1}`;
  if (state.view === "account") hash = `#account/${state.accountId}`;
  if (state.view === "profile-edit") hash = `#profile-edit/${state.accountId}/${state.profileId}`;
  if (state.view === "complaints") hash = `#complaints/${state.accountId}/${state.profileId}`;
  if (location.hash !== hash) history.pushState(null, "", hash);
}

function selectedAccount() {
  return accounts.find((account) => account.id === state.accountId) || accounts[0] || null;
}

function selectedProfile() {
  if (!state.profileId) return null;
  return findProfile(state.profileId)?.profile || null;
}

function allProfiles() {
  return accounts.flatMap((account) => account.profiles.map((profile) => ({ account, profile })));
}

function findProfile(profileId) {
  return allProfiles().find(({ profile }) => profile.id === profileId) || null;
}

function vipCount() {
  return allProfiles().filter(({ profile }) => profile.vip).length;
}

function filteredAccounts() {
  const query = searchInput.value.trim().toLowerCase();
  if (!query) return accounts;
  return accounts.filter((account) => {
    const profileText = account.profiles.map((profile) => `${profile.id} ${profile.name}`).join(" ");
    return `${account.phone} ${account.owner} ${account.id} ${profileText}`.toLowerCase().includes(query);
  });
}

function updateAccountField(field) {
  const account = accounts.find((item) => item.id === field.dataset.accountId);
  if (!account) return;

  account[field.dataset.accountField] = field.value;

  if (field.dataset.accountField === "phone") {
    const title = document.querySelector("[data-account-title]");
    if (title) title.textContent = field.value;
  }

  saveAccounts();
}

function updateProfileField(field) {
  const profile = selectedProfile();
  if (!profile) return;

  const numericFields = new Set(["age", "height", "weight", "breast"]);
  profile[field.dataset.profileField] = numericFields.has(field.dataset.profileField) ? Number(field.value.replace(/\D/g, "")) || "" : field.value;
  saveAccounts();
}

function handleToggle(input) {
  const found = findProfile(input.dataset.profileId);
  if (!found) return;

  const fieldMap = {
    enabled: "enabled",
    photo: "photoVerified",
    vip: "vip",
  };
  const field = fieldMap[input.dataset.toggle];
  const previousValue = Boolean(found.profile[field]);
  const nextValue = input.checked;

  if (input.dataset.toggle === "vip" && nextValue && !previousValue && vipCount() >= VIP_LIMIT) {
    input.checked = previousValue;
    window.alert("VIP мест уже 3 из 3. Сначала уберите другую анкету из VIP.");
    return;
  }

  if (!confirmToggle(input.dataset.toggle, found.profile, nextValue)) {
    input.checked = previousValue;
    return;
  }

  found.profile[field] = nextValue;
  saveAccounts();
  render();
}

function confirmToggle(type, profile, nextValue) {
  const actions = {
    enabled: nextValue ? "включить анкету" : "выключить анкету",
    photo: nextValue ? "подтвердить фото" : "снять подтверждение фото",
    vip: nextValue ? "выставить анкету в VIP" : "убрать анкету из VIP",
  };
  return window.confirm(`Подтвердите действие: ${actions[type]} ${profile.name} №${profile.id}?`);
}

function topUpAccount(accountId) {
  const account = accounts.find((item) => item.id === accountId);
  if (!account) return;

  const raw = window.prompt("Введите сумму пополнения", "2000");
  if (!raw) return;

  const amount = Number(String(raw).replace(/\D/g, ""));
  if (!amount) return;

  if (!window.confirm(`Пополнить баланс аккаунта ${account.phone} на ${money(amount)}?`)) return;

  account.balance += amount;
  saveAccounts();
  render();
}

function deleteAccount(accountId) {
  const account = accounts.find((item) => item.id === accountId);
  if (!account) return;
  if (!window.confirm(`Удалить аккаунт ${account.phone}?`)) return;

  accounts = accounts.filter((item) => item.id !== accountId);
  state.accountId = accounts[0]?.id || "";
  state.profileId = "";
  saveAccounts();
  navigate("home");
}

function deleteProfile(profileId) {
  const found = findProfile(profileId);
  if (!found) return;
  if (!window.confirm(`Удалить анкету ${found.profile.name} №${found.profile.id}?`)) return;

  found.account.profiles = found.account.profiles.filter((profile) => profile.id !== profileId);
  state.profileId = "";
  saveAccounts();
  render();
}

function addProfile(accountId) {
  const account = accounts.find((item) => item.id === accountId);
  if (!account) return;

  const nextId = String(Math.max(...allProfiles().map(({ profile }) => Number(profile.id))) + 1);
  const profile = createProfile({
    id: nextId,
    name: "Настя",
    phone: account.phone,
    createdAt: new Date().toLocaleDateString("ru-RU"),
    enabled: false,
    photoVerified: false,
    vip: false,
    isNew: true,
    gallery: ["assets/images/profile-main.webp", "assets/images/profile-main.webp", "assets/images/profile-main.webp", "assets/images/profile-main.webp"],
    photo: "assets/images/profile-main.webp",
  });

  account.profiles.unshift(profile);
  state.accountId = account.id;
  state.profileId = profile.id;
  saveAccounts();
  navigate("profile-edit", { accountId: account.id, profileId: profile.id });
}

function confirmProfilePhoto(profileId) {
  const found = findProfile(profileId);
  if (!found) return;
  if (!window.confirm(`Подтвердить фотографию анкеты ${found.profile.name} №${found.profile.id}?`)) return;
  found.profile.photoVerified = true;
  saveAccounts();
  render();
}

function makeMainPhoto(profileId, index) {
  const found = findProfile(profileId);
  if (!found) return;
  const gallery = ensureGallery(found.profile);
  if (!gallery[index]) return;
  found.profile.photo = gallery[index];
  saveAccounts();
  render();
}

function removeProfilePhoto(profileId, index) {
  const found = findProfile(profileId);
  if (!found) return;
  const gallery = ensureGallery(found.profile);
  if (gallery.length <= 1) {
    window.alert("Нельзя удалить последнее фото.");
    return;
  }
  if (!window.confirm("Удалить фотографию из анкеты?")) return;
  const [removed] = gallery.splice(index, 1);
  if (found.profile.photo === removed) found.profile.photo = gallery[0];
  found.profile.gallery = gallery;
  saveAccounts();
  render();
}

function handlePhotoUpload(input) {
  const found = findProfile(input.dataset.profileId);
  const file = input.files?.[0];
  if (!found || !file) return;

  if (file.size > 4 * 1024 * 1024) {
    window.alert("Фото должно быть до 4MB.");
    input.value = "";
    return;
  }

  const reader = new FileReader();
  reader.addEventListener("load", () => {
    const gallery = ensureGallery(found.profile);
    gallery.push(reader.result);
    found.profile.gallery = gallery;
    if (!found.profile.photo) found.profile.photo = reader.result;
    saveAccounts();
    render();
  });
  reader.readAsDataURL(file);
}

function ensureGallery(profile) {
  if (!Array.isArray(profile.gallery) || !profile.gallery.length) {
    profile.gallery = [profile.photo, profile.photo, profile.photo, profile.photo].filter(Boolean);
  }
  return profile.gallery;
}

function money(value) {
  return `${Number(value || 0).toLocaleString("ru-RU")} ₽`;
}

function plural(value, one, few, many) {
  const mod10 = value % 10;
  const mod100 = value % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
}

function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[char];
  });
}

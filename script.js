(() => {
  'use strict';

  const STORE_KEY = 'volta.content.v7';
  const PASS_KEY = 'volta.password.v2';
  const LEADS_KEY = 'volta.leads.v1';
  const DEFAULT_PASSWORD = 'volta2026';
  const MAX_IMAGE_BYTES = 420 * 1024;
  const MAX_AREA = 20000;

  const DEFAULTS = {
    brand: { name: 'ВОЛЬТА' },
    hero: {
      kicker: 'Энергетическая компания · с 2009 года',
      title: 'Энергия, которой <span class="hl">управляют</span>',
      text: 'Проектируем, строим и обслуживаем энергообъекты — от солнечных парков до городских подстанций. Круглосуточно, без сбоев и лишнего шума.',
      primary: 'Рассчитать проект',
      secondary: 'Наши услуги',
      image: 'images/hero/hero.PNG',
      badgeValue: '95,98 %',
      badgeText: 'бесперебойной подачи'
    },
    stats: [
      { value: '1,2 ГВт', label: 'установленной мощности' },
      { value: '148', label: 'объектов в эксплуатации' },
      { value: '17', label: 'регионов присутствия' },
      { value: '24/7', label: 'диспетчерский контроль' }
    ],
    services: [
      {
        image: 'images/services/solar.jpg',
        title: 'Солнечная генерация',
        text: 'Проектируем и строим СЭС от 100 кВт до 50 МВт: наземные парки, кровли, фасады и системы слежения за солнцем.'
      },
      {
        image: 'images/services/substations.jpg',
        title: 'Подстанции и сети',
        text: 'Подстанции 35–330 кВ, реконструкция, техперевооружение и подключение к магистральным сетям — от проекта до ввода.'
      },
      {
        image: 'images/services/storage.jpg',
        title: 'Накопители энергии',
        text: 'Промышленные накопители: сглаживание пиков потребления, резерв мощности и участие в рынке системных услуг.'
      },
      {
        image: 'images/other/team.jpg',
        title: 'Сервис и мониторинг',
        text: 'Круглосуточный диспетчерский контроль, плановое ТО и аварийные выезды бригад в 17 регионах.'
      }
    ],
    process: [
      { title: 'Бриф и заявка', text: 'Созвон на 30 минут, фиксируем задачу, нагрузки и сроки. Без анкет на десять страниц.' },
      { title: 'Аудит объекта', text: 'Инженер выезжает на площадку, снимает реальные параметры и проверяет возможность подключения.' },
      { title: 'Проект и смета', text: 'Готовим рабочую документацию, 3D-модель и фиксированную смету. Согласовываем в вашем темпе.' },
      { title: 'Монтаж и запуск', text: 'Строим, пусконалаживаем, передаём диспетчерам и берём на гарантийное обслуживание.' }
    ],
    advantages: [
      { title: 'Полный EPC-цикл', text: 'Проектирование, поставка, монтаж и пусконаладка — в одном контракте, без субподрядного хаоса.' },
      { title: 'Расчёт, а не шаблон', text: 'Каждый объект считаем по реальным нагрузкам и климату. Переплата за «запас» — не наш метод.' },
      { title: 'Гарантия 25 лет', text: 'На солнечную генерацию и накопители. Обслуживание и мониторинг — на весь срок гарантии.' },
      { title: 'Прозрачная смета', text: 'Фиксируем стоимость на этапе проекта. Дополнительные работы — только по письменному согласованию.' }
    ],
    projects: [
      {
        image: 'images/projects/steppe.jpg',
        title: 'Солнечный парк «Степной»',
        place: 'Оренбургская область',
        power: '42 МВт',
        text: 'Два пусковых комплекса на 24 и 18 МВт. 108 тысяч модулей, трекеры и собственная метеостанция. Станция работает с 2023 года и выдаёт около 52 ГВт·ч в год.'
      },
      {
        image: 'images/projects/north.jpg',
        title: 'Подстанция «Северная»',
        place: 'Вологда',
        power: '110 кВ',
        text: 'Реконструкция действующей подстанции с переводом на 110 кВ: две новые ячейки, современная релейная защита и телемеханика. Ввод выполнен без отключения потребителей.'
      },
      {
        image: 'images/projects/ritm.jpg',
        title: 'Накопитель «Ритм»',
        place: 'Казань',
        power: '20 МВт·ч',
        text: 'Промышленный накопитель для сглаживания пиков на площадке завода. Плата за мощность снизилась на 28%, окупаемость — около шести лет.'
      }
    ],
    news: [
      {
        image: 'images/news/solar.jpg',
        date: '12 ноября 2026',
        title: 'Запустили второй блок «Степного»',
        text: 'Ещё 18 МВт ушли в сеть. Суммарная мощность парка выросла до 42 МВт, а срок окупаемости сократился на два года.'
      },
      {
        image: 'images/news/substation.jpg',
        date: '27 октября 2026',
        title: 'Новая диспетчерская в Вологде',
        text: 'Взяли под контроль 14 подстанций Вологодского узла в режиме реального времени. Время реакции на аварию — четыре минуты.'
      },
      {
        image: 'images/news/team.jpg',
        date: '5 сентября 2026',
        title: 'Партнёрство с ИРЭ РАН',
        text: 'Открыли совместную лабораторию по системам накопления энергии для промышленных объектов.'
      }
    ],
    testimonials: [
      {
        image: 'images/people/anton.jpg',
        text: 'СЭС на 12 МВт запустили на месяц раньше срока. Самое ценное — смета не поплыла ни на рубль после подписания.',
        name: 'Антон Верещагин',
        role: 'Технический директор, «Вологдаэнерго»',
        date: '2026-11-18',
        rating: 4.8
      },
      {
        image: 'images/people/marina.jpg',
        text: 'Перевели три площадки на накопители ВОЛЬТА. Пиковая нагрузка упала на 30%, счёт за мощность — почти вдвое.',
        name: 'Марина Соколова',
        role: 'Финансовый директор, «Северный порт»',
        date: '2026-09-03',
        rating: 4.7
      },
      {
        image: 'images/people/dmitry.jpg',
        text: 'Диспетчерская ВОЛЬТА реально отвечает ночью. Однажды спасли нас за четыре минуты — у конкурентов не отвечали полчаса.',
        name: 'Дмитрий Лаптев',
        role: 'Главный энергетик, «Сибур-Тобольск»',
        date: '2026-10-21',
        rating: 4.5
      }
    ],
    faq: [
      {
        q: 'Сколько занимает проект «под ключ»?',
        a: 'Стандартный объект до 5 МВт — от четырёх до семи месяцев: месяц на проектирование, полтора-два на поставку оборудования, остальное — монтаж и пусконаладка. Точные сроки фиксируем в договоре.'
      },
      {
        q: 'Работаете ли вы в регионах?',
        a: 'Да, у нас бригады в 17 регионах и три инженерных офиса — Вологда, Екатеринбург, Новосибирск. Выезд на объект входит в стоимость предпроектного аудита.'
      },
      {
        q: 'Что входит в гарантию 25 лет?',
        a: 'Гарантия на солнечные модули и накопители — 25 лет, на инверторы и подстанционное оборудование — 10–12 лет, на монтажные работы — 5 лет. Обслуживание и мониторинг в этот период включены в договор.'
      },
      {
        q: 'Можно ли получить субсидию или льготный кредит?',
        a: 'Да, для промышленных объектов действуют программы ДПМ ВИЭ и льготного кредитования. Наши экономисты помогают собрать пакет документов и подготовить обоснование.'
      }
    ],
    calc: {
      wattsPerSqm: 160,
      batteryCostPerKwh: 28000,
      regions: [
        { name: 'Вологда и Вологодская область', yield: 980, tariff: 6.5 },
        { name: 'Москва и МО', yield: 1000, tariff: 7.2 },
        { name: 'Санкт-Петербург', yield: 900, tariff: 6.8 },
        { name: 'Юг России', yield: 1350, tariff: 6.5 },
        { name: 'Сибирь', yield: 950, tariff: 5.8 },
        { name: 'Поволжье', yield: 1100, tariff: 6.2 }
      ],
      types: [
        { name: 'Частный дом', costPerKw: 75000, fixedCost: 150000 },
        { name: 'Коммерческий объект', costPerKw: 62000, fixedCost: 350000 },
        { name: 'Промышленный объект', costPerKw: 52000, fixedCost: 1000000 }
      ],
      batteryOptions: [
        { label: 'Без накопителя', hours: 0 },
        { label: '1 час запаса', hours: 1 },
        { label: '2 часа запаса', hours: 2 },
        { label: '4 часа запаса', hours: 4 }
      ]
    },
    contacts: {
      phone: '+7 8172 50-45-90',
      email: 'hello@volta35.ru',
      site: 'https://funzzik.github.io/Volta35/',
      address: 'Вологда, ул. Мира, 34, офис 12',
      hours: 'Пн–Пт, 9:00–19:00 · диспетчерская 24/7'
    }
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const esc = (value) => String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  const escAttr = (value) => esc(value)
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

  const getPath = (obj, path) => path.split('.').reduce((acc, key) => (acc == null ? acc : acc[key]), obj);

  const setPath = (obj, path, value) => {
    const keys = path.split('.');
    const last = keys.pop();
    const target = keys.reduce((acc, key) => (acc[key] = acc[key] || {}), obj);
    target[last] = value;
  };

  const deepMerge = (base, patch) => {
    if (Array.isArray(patch)) return patch;
    if (patch && typeof patch === 'object') {
      const out = Array.isArray(base) ? [] : { ...base };
      Object.keys(patch).forEach((key) => {
        out[key] = deepMerge(base ? base[key] : undefined, patch[key]);
      });
      return out;
    }
    return patch === undefined ? base : patch;
  };

  const clone = (obj) => JSON.parse(JSON.stringify(obj));

  const fmtNumber = (n) => new Intl.NumberFormat('ru-RU').format(Math.round(n));

  const fmtMoney = (n) => {
    if (!Number.isFinite(n) || n <= 0) return '—';
    if (n >= 1e9) return (n / 1e9).toFixed(2).replace('.', ',') + ' млрд ₽';
    if (n >= 1e6) return (n / 1e6).toFixed(1).replace('.', ',') + ' млн ₽';
    return fmtNumber(n) + ' ₽';
  };

  const fmtShort = (n) => {
    const abs = Math.abs(n);
    if (abs >= 1e9) return (n / 1e9).toFixed(1).replace('.', ',') + ' млрд';
    if (abs >= 1e6) return (n / 1e6).toFixed(1).replace('.', ',') + ' млн';
    if (abs >= 1e3) return (n / 1e3).toFixed(0) + ' тыс.';
    return String(Math.round(n));
  };

  const fmtPower = (kw) => {
    if (kw >= 1000) return (kw / 1000).toFixed(1).replace('.', ',') + ' МВт';
    return Math.round(kw) + ' кВт';
  };

  const fmtEnergy = (kwh) => {
    if (kwh >= 1e6) return (kwh / 1e6).toFixed(1).replace('.', ',') + ' млн кВт·ч';
    if (kwh >= 1e3) return Math.round(kwh / 1e3) + ' тыс. кВт·ч';
    return Math.round(kwh) + ' кВт·ч';
  };

  const paybackLabel = (value) => {
    const n = Math.round(value);
    const word = Math.abs(value - n) >= 0.05
      ? 'года'
      : n % 10 === 1 && n % 100 !== 11
        ? 'год'
        : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20)
          ? 'года'
          : 'лет';
    return value.toFixed(1).replace('.', ',') + ' ' + word;
  };

  const initials = (name) => String(name || '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase() || '—';

  const fmtReviewDate = (value) => {
    const raw = String(value || '').trim();
    if (!raw) return '';
    const date = /^\d{4}-\d{2}-\d{2}$/.test(raw) ? new Date(raw + 'T00:00:00') : new Date(raw);
    if (Number.isNaN(date.getTime())) return raw;
    return date
      .toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })
      .replace(/\s*г\.$/, '');
  };

  const ratingStars = (value) => {
    const rating = Math.max(0, Math.min(5, Number(value) || 0));
    return Array.from({ length: 5 }, (_, index) => {
      const fill = Math.max(0, Math.min(1, rating - index)) * 100;
      return '<span class="testimonial__star" style="--fill:' + fill.toFixed(1) + '%" aria-hidden="true">★</span>';
    }).join('');
  };

  const imageTag = (src, alt) => src
    ? '<img src="' + escAttr(src) + '" alt="' + escAttr(alt) + '" loading="lazy" data-media>'
    : '';

  let content;
  try {
    const raw = localStorage.getItem(STORE_KEY);
    content = raw ? deepMerge(clone(DEFAULTS), JSON.parse(raw)) : clone(DEFAULTS);
  } catch (error) {
    content = clone(DEFAULTS);
  }

  const toastEl = $('#toast');
  let toastTimer;

  const toast = (message, isError = false) => {
    toastEl.textContent = message;
    toastEl.classList.toggle('is-error', isError);
    toastEl.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-show'), 2600);
  };

  const persist = () => {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(content));
      return true;
    } catch (error) {
      toast('Не удалось сохранить: хранилище переполнено', true);
      return false;
    }
  };

  const refreshMedia = (root = document) => {
    $$('img[data-media]', root).forEach((img) => {
      if (!img.complete) return;
      const box = img.closest('.media');
      if (box) box.classList.toggle('is-empty', img.naturalWidth === 0);
    });
  };

  document.addEventListener('error', (event) => {
    const img = event.target;
    if (img instanceof HTMLImageElement && img.matches('img[data-media]')) {
      img.closest('.media')?.classList.add('is-empty');
    }
  }, true);

  document.addEventListener('load', (event) => {
    const img = event.target;
    if (img instanceof HTMLImageElement && img.matches('img[data-media]')) {
      img.closest('.media')?.classList.remove('is-empty');
    }
  }, true);

  const renderStats = () => {
    const grid = $('#statsGrid');
    if (!grid) return;
    const items = Array.isArray(content.stats) ? content.stats : [];
    grid.innerHTML = items.map((item) => (
      '<div class="stat">' +
        '<div class="stat__value">' + esc(item.value) + '</div>' +
        '<div class="stat__label">' + esc(item.label) + '</div>' +
      '</div>'
    )).join('');
  };

  const renderServices = () => {
    const grid = $('#servicesGrid');
    if (!grid) return;
    const items = Array.isArray(content.services) ? content.services : [];
    grid.innerHTML = items.map((item) => (
      '<article class="service">' +
        (item.image
          ? '<div class="media service__media" data-label="Фото услуги">' + imageTag(item.image, item.title) + '</div>'
          : '') +
        '<h3>' + esc(item.title) + '</h3>' +
        '<p>' + esc(item.text) + '</p>' +
        '<a class="service__link" href="#contacts">Обсудить проект <span aria-hidden="true">→</span></a>' +
      '</article>'
    )).join('');
  };

  const renderProcess = () => {
    const grid = $('#processGrid');
    if (!grid) return;
    const items = Array.isArray(content.process) ? content.process : [];
    grid.innerHTML = items.map((item) => (
      '<div class="process__step">' +
        '<h3>' + esc(item.title) + '</h3>' +
        '<p>' + esc(item.text) + '</p>' +
      '</div>'
    )).join('');
  };

  const renderAdvantages = () => {
    const list = $('#whyList');
    if (!list) return;
    const items = Array.isArray(content.advantages) ? content.advantages : [];
    list.innerHTML = items.map((item, index) => (
      '<div class="why__item">' +
        '<span class="why__num">' + String(index + 1).padStart(2, '0') + '</span>' +
        '<div><h4>' + esc(item.title) + '</h4><p>' + esc(item.text) + '</p></div>' +
      '</div>'
    )).join('');
  };

  const renderProjects = () => {
    const grid = $('#projectsGrid');
    if (!grid) return;
    const items = Array.isArray(content.projects) ? content.projects : [];
    grid.innerHTML = items.map((item, index) => (
      '<article class="project" tabindex="0" role="button" aria-label="Открыть проект ' + escAttr(item.title) + '" data-project="' + index + '">' +
        '<div class="media" data-label="Фото проекта">' + imageTag(item.image, item.title) + '</div>' +
        '<span class="project__more" aria-hidden="true">↗</span>' +
        '<div class="project__info">' +
          '<span class="project__power">' + esc(item.power) + '</span>' +
          '<h3>' + esc(item.title) + '</h3>' +
          '<p>' + esc(item.place) + '</p>' +
        '</div>' +
      '</article>'
    )).join('');
  };

  const renderNews = () => {
    const grid = $('#newsGrid');
    if (!grid) return;
    const items = Array.isArray(content.news) ? content.news : [];
    grid.innerHTML = items.map((item) => (
      '<article class="news-card">' +
        (item.image ? '<div class="media" data-label="Фото новости">' + imageTag(item.image, item.title) + '</div>' : '') +
        '<time>' + esc(item.date) + '</time>' +
        '<h3>' + esc(item.title) + '</h3>' +
        '<p>' + esc(item.text) + '</p>' +
      '</article>'
    )).join('');
  };

  const renderTestimonials = () => {
    const grid = $('#testimonialsGrid');
    if (!grid) return;
    const items = Array.isArray(content.testimonials) ? content.testimonials : [];
    grid.innerHTML = items.map((item) => {
      const rating = Math.max(0, Math.min(5, Number(item.rating) || 0));
      const date = fmtReviewDate(item.date);
      const avatar = item.image
        ? '<div class="testimonial__avatar testimonial__avatar--photo"><img src="' + escAttr(item.image) + '" alt="' + escAttr(item.name) + '" loading="lazy"></div>'
        : '<div class="testimonial__avatar">' + esc(initials(item.name)) + '</div>';

      return '<article class="testimonial">' +
        (rating > 0 || date
          ? '<div class="testimonial__meta">' +
              (rating > 0
                ? '<span class="testimonial__rating" aria-label="Оценка ' + rating.toFixed(1).replace('.', ',') + ' из 5"><span class="testimonial__stars" aria-hidden="true">' + ratingStars(rating) + '</span><b>' + rating.toFixed(1).replace('.', ',') + '</b></span>'
                : '') +
              (date ? '<time class="testimonial__date" datetime="' + escAttr(item.date) + '">' + esc(date) + '</time>' : '') +
            '</div>'
          : '') +
        '<p class="testimonial__text">' + esc(item.text) + '</p>' +
        '<div class="testimonial__author">' + avatar +
          '<div>' +
            '<div class="testimonial__name">' + esc(item.name) + '</div>' +
            '<div class="testimonial__role">' + esc(item.role) + '</div>' +
          '</div>' +
        '</div>' +
      '</article>';
    }).join('');
  };

  const renderFaq = () => {
    const box = $('#faqList');
    if (!box) return;
    const items = Array.isArray(content.faq) ? content.faq : [];
    box.innerHTML = items.map((item) => (
      '<details class="faq__item">' +
        '<summary>' + esc(item.q) + '</summary>' +
        '<div class="faq__body">' + esc(item.a) + '</div>' +
      '</details>'
    )).join('');
  };

  const setText = (selector, text) => {
    const el = $(selector);
    if (el) el.textContent = text;
  };

  let chartState = null;

  const drawChart = (cost, savings) => {
    const canvas = $('#calcChart');
    const note = $('#calcChartNote');
    const label = $('#calcChartLabel');
    if (!canvas) return;

    const payback = savings > 0 ? cost / savings : 0;
    const valid = cost > 0 && savings > 0 && Number.isFinite(payback);

    if (!valid) {
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (label) label.textContent = 'Кумулятивный денежный поток';
      if (note) note.textContent = 'Укажите площадь и параметры объекта — построим график окупаемости.';
      chartState = null;
      return;
    }

    let horizon = 15;
    if (payback > 12) horizon = Math.min(30, Math.ceil(payback) + 2);
    if (payback > 30) horizon = 30;

    if (label) label.textContent = 'Кумулятивный денежный поток, ' + horizon + ' лет';
    if (note) {
      if (payback > 30) {
        note.textContent = 'При таких параметрах окупаемость превышает 30 лет. Проверьте площадь, регион и тип объекта.';
      } else if (payback > horizon) {
        note.textContent = 'Окупаемость наступит примерно через ' + paybackLabel(payback) + ' — за пределами графика.';
      } else {
        note.textContent = 'Линия пересекает ноль через ' + paybackLabel(payback) + '. Расчёт без роста тарифов и деградации панелей.';
      }
    }

    const rect = canvas.getBoundingClientRect();
    if (!rect.width) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = rect.width;
    const height = 150;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.height = height + 'px';

    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const css = getComputedStyle(document.documentElement);
    const lime = css.getPropertyValue('--lime').trim() || '#A9C94A';
    const pad = { left: 6, right: 6, top: 14, bottom: 22 };
    const plotW = width - pad.left - pad.right;
    const plotH = height - pad.top - pad.bottom;
    const values = Array.from({ length: horizon + 1 }, (_, index) => -cost + savings * index);
    const min = Math.min(...values, 0);
    const max = Math.max(...values, 0);
    const span = max - min || 1;

    const x = (index) => pad.left + (index / horizon) * plotW;
    const y = (value) => pad.top + plotH - ((value - min) / span) * plotH;
    const zeroY = y(0);

    const drawScaleLabel = (text, xPos, yPos) => {
      ctx.font = '10px Inter, system-ui, sans-serif';
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'left';
      const labelWidth = ctx.measureText(text).width;
      ctx.fillStyle = '#0C1512';
      ctx.fillRect(xPos - 4, yPos - 7, labelWidth + 8, 14);
      ctx.fillStyle = 'rgba(237, 243, 236, .72)';
      ctx.fillText(text, xPos, yPos);
    };

    drawScaleLabel(fmtShort(max), pad.left + 2, Math.min(height - pad.bottom - 10, y(max) + 8));
    drawScaleLabel(fmtShort(min), pad.left + 2, Math.max(pad.top + 8, y(min) - 20));

    ctx.strokeStyle = 'rgba(255,255,255,.16)';
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 4]);
    ctx.beginPath();
    ctx.moveTo(pad.left, zeroY);
    ctx.lineTo(width - pad.right, zeroY);
    ctx.stroke();
    ctx.setLineDash([]);

    const gradient = ctx.createLinearGradient(0, pad.top, 0, height - pad.bottom);
    gradient.addColorStop(0, 'rgba(169,201,74,.28)');
    gradient.addColorStop(1, 'rgba(169,201,74,0)');

    ctx.beginPath();
    ctx.moveTo(x(0), y(values[0]));
    values.forEach((value, index) => ctx.lineTo(x(index), y(value)));
    ctx.lineTo(x(horizon), height - pad.bottom);
    ctx.lineTo(x(0), height - pad.bottom);
    ctx.closePath();
    ctx.fillStyle = gradient;
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(x(0), y(values[0]));
    values.forEach((value, index) => ctx.lineTo(x(index), y(value)));
    ctx.strokeStyle = lime;
    ctx.lineWidth = 2.2;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.stroke();

    for (let year = 5; year <= horizon; year += 5) {
      ctx.fillStyle = 'rgba(237,243,236,.4)';
      ctx.textAlign = 'center';
      ctx.fillText(year + ' г.', x(year), height - 8);
    }
    ctx.textAlign = 'left';
    ctx.fillText('0', pad.left, height - 8);

    for (let year = 1; year <= horizon; year++) {
      if (values[year - 1] < 0 && values[year] >= 0) {
        const t = -values[year - 1] / (values[year] - values[year - 1]);
        const bx = x(year - 1 + t);
        ctx.beginPath();
        ctx.arc(bx, zeroY, 8, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(169,201,74,.18)';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(bx, zeroY, 3.6, 0, Math.PI * 2);
        ctx.fillStyle = lime;
        ctx.fill();
        break;
      }
    }

    chartState = { cost, savings };
  };

  const updateCalc = () => {
    const cfg = content.calc;
    if (!cfg) return;

    const areaEl = $('#calcArea');
    const regionEl = $('#calcRegion');
    const typeEl = $('#calcType');
    const batteryEl = $('#calcBattery');
    if (!areaEl || !regionEl || !typeEl || !batteryEl) return;

    const rawArea = Number(areaEl.value) || 0;
    const area = Math.max(0, Math.min(MAX_AREA, rawArea));
    if (rawArea > MAX_AREA) areaEl.value = String(MAX_AREA);
    else if (rawArea < 0) areaEl.value = '0';
    const region = (cfg.regions || [])[Number(regionEl.value) || 0] || (cfg.regions || [])[0];
    const type = (cfg.types || [])[Number(typeEl.value) || 0] || (cfg.types || [])[0];
    const battery = (cfg.batteryOptions || [])[Number(batteryEl.value) || 0] || { hours: 0 };

    if (!region || !type) return;

    $$('#calcPresets button').forEach((button) => {
      button.classList.toggle('is-active', Number(button.dataset.area) === area);
    });

    if (!area) {
      ['#calcPower', '#calcGen', '#calcCost', '#calcSave', '#calcCo2', '#calcPayback'].forEach((selector) => setText(selector, '—'));
      drawChart(0, 0);
      return;
    }

    const wattsPerSqm = Number(cfg.wattsPerSqm) || 160;
    const power = area * wattsPerSqm / 1000;
    const generation = power * (Number(region.yield) || 0);
    const scale = power <= 100 ? 1.22 : power <= 500 ? 1.08 : power <= 2000 ? 0.96 : 0.88;
    const baseCost = power * (Number(type.costPerKw) || 0) * scale + (Number(type.fixedCost) || 0);
    const dailyGeneration = generation / 365;
    const batteryKwh = battery.hours ? dailyGeneration * (battery.hours / 24) * 1.15 : 0;
    const cost = baseCost + batteryKwh * (Number(cfg.batteryCostPerKwh) || 0);
    const savings = generation * (Number(region.tariff) || 0);
    const payback = savings > 0 ? cost / savings : 0;
    const co2Tons = generation * 0.5 / 1000;

    setText('#calcPower', fmtPower(power));
    setText('#calcGen', fmtEnergy(generation));
    setText('#calcCost', fmtMoney(cost));
    setText('#calcSave', fmtMoney(savings));
    setText('#calcCo2', co2Tons.toFixed(1).replace('.', ',') + ' т');
    setText('#calcPayback', Number.isFinite(payback) && payback > 0 ? paybackLabel(payback) : '—');

    drawChart(cost, savings);
  };

  const renderCalculator = () => {
    const cfg = content.calc;
    if (!cfg) return;
    const regionSel = $('#calcRegion');
    const typeSel = $('#calcType');
    const batterySel = $('#calcBattery');
    if (!regionSel || !typeSel || !batterySel) return;

    const regions = Array.isArray(cfg.regions) ? cfg.regions : [];
    const types = Array.isArray(cfg.types) ? cfg.types : [];
    const batteries = Array.isArray(cfg.batteryOptions) ? cfg.batteryOptions : [];

    const previous = {
      region: regionSel.value,
      type: typeSel.value,
      battery: batterySel.value
    };

    regionSel.innerHTML = regions.map((item, index) => '<option value="' + index + '">' + esc(item.name) + '</option>').join('');
    typeSel.innerHTML = types.map((item, index) => '<option value="' + index + '">' + esc(item.name) + '</option>').join('');
    batterySel.innerHTML = batteries.map((item, index) => '<option value="' + index + '">' + esc(item.label) + '</option>').join('');

    if (previous.region !== '' && regionSel.querySelector('option[value="' + previous.region + '"]')) regionSel.value = previous.region;
    if (previous.type !== '' && typeSel.querySelector('option[value="' + previous.type + '"]')) typeSel.value = previous.type;
    if (previous.battery !== '' && batterySel.querySelector('option[value="' + previous.battery + '"]')) batterySel.value = previous.battery;

    updateCalc();
  };

  const applyContent = () => {
    $$('[data-bind]').forEach((el) => {
      const value = getPath(content, el.dataset.bind);
      if (value == null) return;
      if (el.hasAttribute('data-html')) el.innerHTML = value;
      else el.textContent = value;
    });

    const heroImg = $('#heroImg');
    if (heroImg && content.hero.image) {
      const box = heroImg.closest('.media');
      if (box) box.classList.remove('is-empty');
      if (heroImg.getAttribute('src') !== content.hero.image) heroImg.src = content.hero.image;
    }

    const phone = String(content.contacts.phone || '').replace(/[^\d+]/g, '');
    const email = String(content.contacts.email || '');
    ['#contactPhone', '#footerPhone'].forEach((selector) => {
      const el = $(selector);
      if (el) el.href = 'tel:' + phone;
    });
    ['#contactEmail', '#footerEmail'].forEach((selector) => {
      const el = $(selector);
      if (el) el.href = 'mailto:' + email;
    });

    const site = String(content.contacts.site || '').replace(/^https?:\/\//, '');
    ['#contactSite', '#footerSite'].forEach((selector) => {
      const el = $(selector);
      if (el && site) el.href = 'https://' + site;
    });

    renderStats();
    renderServices();
    renderProcess();
    renderAdvantages();
    renderProjects();
    renderNews();
    renderTestimonials();
    renderFaq();
    renderCalculator();
    refreshMedia();
  };

  const ARRAYS = {
    stats: {
      path: 'stats',
      host: '#admin-stats',
      fields: ['value', 'label'],
      labels: { value: 'Значение', label: 'Подпись' },
      blank: { value: '', label: '' }
    },
    services: {
      path: 'services',
      host: '#admin-services',
      fields: ['image', 'title', 'text'],
      labels: { image: 'Изображение', title: 'Название', text: 'Описание' },
      images: ['image'],
      textareas: ['text'],
      blank: { image: '', title: '', text: '' }
    },
    process: {
      path: 'process',
      host: '#admin-process',
      fields: ['title', 'text'],
      labels: { title: 'Заголовок', text: 'Описание' },
      textareas: ['text'],
      blank: { title: '', text: '' }
    },
    projects: {
      path: 'projects',
      host: '#admin-projects',
      fields: ['image', 'title', 'place', 'power', 'text'],
      labels: { image: 'Изображение', title: 'Название', place: 'Локация', power: 'Мощность', text: 'Описание для карточки' },
      images: ['image'],
      textareas: ['text'],
      blank: { image: '', title: '', place: '', power: '', text: '' }
    },
    news: {
      path: 'news',
      host: '#admin-news',
      fields: ['image', 'date', 'title', 'text'],
      labels: { image: 'Изображение', date: 'Дата', title: 'Заголовок', text: 'Текст' },
      images: ['image'],
      textareas: ['text'],
      blank: { image: '', date: '', title: '', text: '' }
    },
    testimonials: {
      path: 'testimonials',
      host: '#admin-testimonials',
      fields: ['image', 'name', 'role', 'date', 'rating', 'text'],
      labels: { image: 'Фото', name: 'Имя', role: 'Должность, компания', date: 'Дата (ГГГГ-ММ-ДД)', rating: 'Рейтинг (0–5)', text: 'Текст отзыва' },
      images: ['image'],
      numbers: ['rating'],
      textareas: ['text'],
      blank: { image: '', name: '', role: '', date: '', rating: 4.8, text: '' }
    },
    faq: {
      path: 'faq',
      host: '#admin-faq',
      fields: ['q', 'a'],
      labels: { q: 'Вопрос', a: 'Ответ' },
      textareas: ['a'],
      blank: { q: '', a: '' }
    },
    'calc.regions': {
      path: 'calc.regions',
      host: '#admin-calc-regions',
      fields: ['name', 'yield', 'tariff'],
      labels: { name: 'Название', yield: 'кВт·ч / кВт·год', tariff: 'Тариф, ₽ / кВт·ч' },
      numbers: ['yield', 'tariff'],
      blank: { name: '', yield: 1000, tariff: 7 }
    },
    'calc.types': {
      path: 'calc.types',
      host: '#admin-calc-types',
      fields: ['name', 'costPerKw', 'fixedCost'],
      labels: { name: 'Название', costPerKw: 'Стоимость, ₽ / кВт', fixedCost: 'Постоянные затраты, ₽' },
      numbers: ['costPerKw', 'fixedCost'],
      blank: { name: '', costPerKw: 65000, fixedCost: 300000 }
    }
  };

  const updateImagePreview = (input) => {
    const wrap = input.closest('.field-image');
    if (!wrap) return;
    const preview = wrap.querySelector('.field-image__preview');
    if (!preview) return;
    const value = input.value.trim();
    if (value) {
      preview.src = value;
      preview.classList.add('is-visible');
    } else {
      preview.removeAttribute('src');
      preview.classList.remove('is-visible');
    }
  };

  const renderAdminArray = (key) => {
    const cfg = ARRAYS[key];
    const host = $(cfg.host);
    if (!host) return;
    const items = getPath(content, cfg.path) || [];

    if (!items.length) {
      host.innerHTML = '<div class="admin-empty">Пока пусто — добавьте первый элемент кнопкой ниже.</div>';
      return;
    }

    host.innerHTML = items.map((item, index) => {
      const fields = cfg.fields.map((field) => {
        const value = item[field] == null ? '' : item[field];
        const isNumber = cfg.numbers && cfg.numbers.includes(field);
        const isImage = cfg.images && cfg.images.includes(field);
        let control;

        if (cfg.textareas && cfg.textareas.includes(field)) {
          control = '<textarea data-field="' + field + '" rows="3">' + esc(value) + '</textarea>';
        } else if (isImage) {
          control = '<div class="field-image">' +
            '<input data-field="' + field + '" data-image value="' + escAttr(value) + '">' +
            '<img class="field-image__preview" alt="" aria-hidden="true">' +
            '<button type="button" class="field-image__upload" data-upload>Загрузить</button>' +
          '</div>';
        } else {
          control = '<input data-field="' + field + '"' + (isNumber ? ' type="number" step="any"' : '') + ' value="' + escAttr(value) + '">';
        }

        return '<div class="field"><span>' + cfg.labels[field] + '</span>' + control + '</div>';
      }).join('');

      return '<div class="admin-item" data-index="' + index + '">' +
        '<div class="admin-item__tools">' +
          '<button type="button" data-move="up" title="Вверх"' + (index === 0 ? ' disabled' : '') + '>↑</button>' +
          '<button type="button" data-move="down" title="Вниз"' + (index === items.length - 1 ? ' disabled' : '') + '>↓</button>' +
          '<button type="button" data-duplicate title="Дублировать">⧉</button>' +
          '<button type="button" data-remove title="Удалить">✕</button>' +
        '</div>' + fields +
      '</div>';
    }).join('');

    $$('.field-image input', host).forEach(updateImagePreview);
  };

  const fillAdminFields = () => {
    $$('.admin [data-model]').forEach((el) => {
      const value = getPath(content, el.dataset.model);
      el.value = value == null ? '' : value;
      if (el.hasAttribute('data-image')) updateImagePreview(el);
    });
  };

  const renderAdmin = () => {
    fillAdminFields();
    Object.keys(ARRAYS).forEach(renderAdminArray);
    renderLeads();
  };

  const collectArray = (key) => {
    const cfg = ARRAYS[key];
    return $$(cfg.host + ' .admin-item').map((card) => {
      const item = {};
      cfg.fields.forEach((field) => {
        const input = card.querySelector('[data-field="' + field + '"]');
        const raw = input ? input.value.trim() : '';
        item[field] = cfg.numbers && cfg.numbers.includes(field) ? (Number(raw) || 0) : raw;
      });
      return item;
    });
  };

  const getLeads = () => {
    try {
      const raw = localStorage.getItem(LEADS_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      return [];
    }
  };

  const saveLeads = (leads) => {
    try {
      localStorage.setItem(LEADS_KEY, JSON.stringify(leads));
    } catch (error) {
      toast('Не удалось сохранить заявку', true);
    }
  };

  const updateLeadsBadge = () => {
    const badge = $('#leadsBadge');
    if (!badge) return;
    const count = getLeads().length;
    badge.textContent = count;
    badge.classList.toggle('is-on', count > 0);
  };

  const leadContact = (contact) => {
    const value = String(contact || '');
    const href = value.includes('@') ? 'mailto:' + value : 'tel:' + value.replace(/[^\d+]/g, '');
    return '<a href="' + escAttr(href) + '">' + esc(value) + '</a>';
  };

  const renderLeads = () => {
    const host = $('#admin-leads');
    if (!host) return;
    const leads = getLeads();
    updateLeadsBadge();

    if (!leads.length) {
      host.innerHTML = '<div class="admin-empty">Заявок пока нет. Они появятся здесь после отправки формы на сайте.</div>';
      return;
    }

    host.innerHTML = leads.map((lead, index) => {
      const date = lead.date
        ? new Date(lead.date).toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })
        : '';
      return '<article class="lead">' +
        '<button class="lead__remove" type="button" data-lead-remove="' + index + '" aria-label="Удалить заявку">✕</button>' +
        '<div class="lead__head"><span class="lead__name">' + esc(lead.name) + '</span><span class="lead__date">' + esc(date) + '</span></div>' +
        '<div class="lead__contact">' + leadContact(lead.contact) + (lead.country ? ' · ' + esc(lead.country) : '') + '</div>' +
        (lead.message ? '<p class="lead__text">' + esc(lead.message) + '</p>' : '') +
      '</article>';
    }).join('');
  };

  const adminEl = $('#admin');
  const gateEl = $('#gate');
  const saveBtn = $('#saveBtn');
  const savedEl = $('#adminSaved');
  let adminDirty = false;
  let lastSavedAt = 0;

  const updateSavedLabel = () => {
    if (!savedEl) return;
    if (!lastSavedAt) {
      savedEl.textContent = '';
      return;
    }
    const seconds = Math.round((Date.now() - lastSavedAt) / 1000);
    if (seconds < 5) savedEl.textContent = 'Сохранено';
    else if (seconds < 60) savedEl.textContent = 'Сохранено ' + seconds + ' с назад';
    else if (seconds < 3600) savedEl.textContent = 'Сохранено ' + Math.round(seconds / 60) + ' мин назад';
    else savedEl.textContent = 'Сохранено ' + new Date(lastSavedAt).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
  };

  const markDirty = () => {
    if (adminDirty) return;
    adminDirty = true;
    saveBtn?.classList.add('is-dirty');
  };

  const markSaved = () => {
    adminDirty = false;
    lastSavedAt = Date.now();
    saveBtn?.classList.remove('is-dirty');
    updateSavedLabel();
  };

  setInterval(updateSavedLabel, 15000);

  const saveAdmin = () => {
    $$('.admin [data-model]').forEach((el) => {
      const value = el.hasAttribute('data-number') ? Number(el.value) || 0 : el.value.trim();
      setPath(content, el.dataset.model, value);
    });
    Object.keys(ARRAYS).forEach((key) => {
      setPath(content, ARRAYS[key].path, collectArray(key));
    });
    applyContent();
    if (!persist()) {
      markDirty();
      return;
    }
    markSaved();
    toast('Изменения сохранены');
  };

  const getPassword = () => localStorage.getItem(PASS_KEY) || DEFAULT_PASSWORD;

  const openGate = () => {
    gateEl.classList.add('is-open');
    $('#gateError').textContent = '';
    $('#gatePass').value = '';
    setTimeout(() => $('#gatePass').focus(), 50);
  };

  const closeGate = () => gateEl.classList.remove('is-open');

  const openAdmin = () => {
    fillAdminFields();
    Object.keys(ARRAYS).forEach(renderAdminArray);
    renderLeads();
    markSaved();
    adminEl.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    const body = adminEl.querySelector('.admin__body');
    if (body) body.scrollTop = 0;
  };

  const closeAdmin = (force = false) => {
    if (!force && adminDirty && !confirm('Есть несохранённые изменения. Закрыть без сохранения?')) return;
    adminEl.classList.remove('is-open');
    document.body.style.overflow = '';
    markSaved();
  };

  let logoClicks = 0;
  let logoTimer;

  $('#logo').addEventListener('click', (event) => {
    event.preventDefault();
    logoClicks++;
    clearTimeout(logoTimer);
    logoTimer = setTimeout(() => { logoClicks = 0; }, 1200);
    if (logoClicks >= 5) {
      logoClicks = 0;
      openGate();
    }
  });

  $('#gateCancel').addEventListener('click', closeGate);
  gateEl.addEventListener('click', (event) => {
    if (event.target === gateEl) closeGate();
  });

  $('#gateForm').addEventListener('submit', (event) => {
    event.preventDefault();
    if ($('#gatePass').value === getPassword()) {
      closeGate();
      openAdmin();
      return;
    }
    const box = $('.gate__box');
    $('#gateError').textContent = 'Неверный пароль';
    $('#gatePass').value = '';
    box.classList.remove('is-wrong');
    void box.offsetWidth;
    box.classList.add('is-wrong');
    $('#gatePass').focus();
  });

  $$('.admin__tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      $$('.admin__tab').forEach((item) => item.classList.remove('is-active'));
      $$('.admin__panel').forEach((panel) => panel.classList.remove('is-active'));
      tab.classList.add('is-active');
      const panel = $('#' + tab.dataset.panel);
      if (panel) panel.classList.add('is-active');
      $('#adminTitle').textContent = tab.childNodes[0].textContent.trim();
      const body = adminEl.querySelector('.admin__body');
      if (body) body.scrollTop = 0;
      if (tab.dataset.panel === 'panel-leads') renderLeads();
    });
  });

  saveBtn.addEventListener('click', saveAdmin);
  $('#closeBtn').addEventListener('click', () => closeAdmin(false));

  adminEl.addEventListener('input', (event) => {
    const target = event.target;
    if (!target.matches('input, textarea, select')) return;
    markDirty();
    if (target.hasAttribute('data-image')) updateImagePreview(target);
  });

  $('#admin-leads').addEventListener('click', (event) => {
    const button = event.target.closest('[data-lead-remove]');
    if (!button) return;
    const index = Number(button.dataset.leadRemove);
    const leads = getLeads();
    leads.splice(index, 1);
    saveLeads(leads);
    renderLeads();
    toast('Заявка удалена');
  });

  $('#leadsClear').addEventListener('click', () => {
    if (!getLeads().length) {
      toast('Заявок нет');
      return;
    }
    if (!confirm('Удалить все заявки?')) return;
    saveLeads([]);
    renderLeads();
    toast('Заявки очищены');
  });

  const imagePicker = $('#imagePicker');
  let pendingImageInput = null;

  const compressImage = (file) => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const img = new Image();
      img.onerror = reject;
      img.onload = () => {
        const maxSide = 1200;
        const ratio = Math.min(1, maxSide / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * ratio));
        const height = Math.max(1, Math.round(img.height * ratio));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#fff';
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        let quality = 0.84;
        let data = canvas.toDataURL('image/jpeg', quality);
        while (data.length > MAX_IMAGE_BYTES * 1.37 && quality > 0.48) {
          quality -= 0.08;
          data = canvas.toDataURL('image/jpeg', quality);
        }
        resolve(data);
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });

  document.addEventListener('click', (event) => {
    const upload = event.target.closest('[data-upload]');
    if (upload) {
      event.preventDefault();
      const wrap = upload.closest('.field-image');
      pendingImageInput = wrap ? wrap.querySelector('input') : null;
      imagePicker?.click();
      return;
    }

    const add = event.target.closest('[data-add]');
    if (add) {
      const key = add.dataset.add;
      const cfg = ARRAYS[key];
      if (!cfg) return;
      setPath(content, cfg.path, collectArray(key));
      getPath(content, cfg.path).push({ ...cfg.blank });
      renderAdminArray(key);
      markDirty();
      return;
    }

    const remove = event.target.closest('[data-remove]');
    if (remove) {
      remove.closest('.admin-item').remove();
      markDirty();
      return;
    }

    const duplicate = event.target.closest('[data-duplicate]');
    if (duplicate) {
      const card = duplicate.closest('.admin-item');
      const host = card.parentElement;
      const key = Object.keys(ARRAYS).find((name) => ARRAYS[name].host === '#' + host.id);
      if (!key) return;
      setPath(content, ARRAYS[key].path, collectArray(key));
      const items = getPath(content, ARRAYS[key].path);
      const index = Array.prototype.indexOf.call(host.children, card);
      items.splice(index + 1, 0, { ...items[index] });
      renderAdminArray(key);
      markDirty();
      return;
    }

    const move = event.target.closest('[data-move]');
    if (move && !move.disabled) {
      const card = move.closest('.admin-item');
      const host = card.parentElement;
      const key = Object.keys(ARRAYS).find((name) => ARRAYS[name].host === '#' + host.id);
      if (!key) return;
      setPath(content, ARRAYS[key].path, collectArray(key));
      const items = getPath(content, ARRAYS[key].path);
      const index = Array.prototype.indexOf.call(host.children, card);
      const target = move.dataset.move === 'up' ? index - 1 : index + 1;
      if (target < 0 || target >= items.length) return;
      [items[index], items[target]] = [items[target], items[index]];
      renderAdminArray(key);
      markDirty();
    }
  });

  if (imagePicker) {
    imagePicker.addEventListener('change', async () => {
      const file = imagePicker.files && imagePicker.files[0];
      if (!file || !pendingImageInput) {
        imagePicker.value = '';
        return;
      }
      if (!/^image\//.test(file.type)) {
        toast('Выберите изображение', true);
        imagePicker.value = '';
        return;
      }
      if (file.size > 8 * 1024 * 1024) {
        toast('Файл больше 8 МБ', true);
        imagePicker.value = '';
        return;
      }
      try {
        const data = await compressImage(file);
        pendingImageInput.value = data;
        updateImagePreview(pendingImageInput);
        markDirty();
        toast('Изображение загружено');
      } catch (error) {
        toast('Не удалось обработать изображение', true);
      }
      imagePicker.value = '';
    });
  }

  $('#pwdSave').addEventListener('click', () => {
    const oldPassword = $('#pwdOld').value;
    const newPassword = $('#pwdNew').value;
    if (oldPassword !== getPassword()) {
      toast('Текущий пароль неверен', true);
      return;
    }
    if (newPassword.length < 6) {
      toast('Новый пароль — минимум 6 символов', true);
      return;
    }
    localStorage.setItem(PASS_KEY, newPassword);
    $('#pwdOld').value = '';
    $('#pwdNew').value = '';
    toast('Пароль изменён');
  });

  $('#exportBtn').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(content, null, 2)], { type: 'application/json' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'volta-content.json';
    link.click();
    URL.revokeObjectURL(link.href);
  });

  $('#importBtn').addEventListener('click', () => $('#importFile').click());

  $('#importFile').addEventListener('change', (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        content = deepMerge(clone(DEFAULTS), JSON.parse(reader.result));
        persist();
        applyContent();
        renderAdmin();
        markSaved();
        toast('Данные загружены');
      } catch (error) {
        toast('Некорректный JSON-файл', true);
      }
      event.target.value = '';
    };
    reader.readAsText(file);
  });

  $('#resetBtn').addEventListener('click', () => {
    if (!confirm('Сбросить контент, заявки и пароль к исходному состоянию?')) return;
    [STORE_KEY, LEADS_KEY, PASS_KEY].forEach((key) => localStorage.removeItem(key));
    content = clone(DEFAULTS);
    persist();
    applyContent();
    renderAdmin();
    markSaved();
    toast('Всё сброшено');
  });

  const projectModal = $('#projectModal');
  let lastProjectIndex = -1;

  const openProject = (index) => {
    const project = (content.projects || [])[index];
    if (!project) return;
    lastProjectIndex = index;
    const image = $('#projectImage');
    image.style.visibility = 'hidden';
    image.onload = () => { image.style.visibility = 'visible'; };
    image.onerror = () => { image.style.visibility = 'hidden'; };
    image.src = project.image || '';
    image.alt = project.title || '';
    $('#projectPower').textContent = project.power || '';
    $('#projectModalTitle').textContent = project.title || '';
    $('#projectPlace').textContent = project.place || '';
    $('#projectText').textContent = project.text || '';
    projectModal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    $('#projectClose').focus();
  };

  const closeProject = () => {
    projectModal.classList.remove('is-open');
    document.body.style.overflow = '';
    const card = $('[data-project="' + lastProjectIndex + '"]');
    if (card) card.focus();
  };

  $('#projectsGrid').addEventListener('click', (event) => {
    const card = event.target.closest('[data-project]');
    if (card) openProject(Number(card.dataset.project));
  });

  $('#projectsGrid').addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const card = event.target.closest('[data-project]');
    if (!card) return;
    event.preventDefault();
    openProject(Number(card.dataset.project));
  });

  $('#projectClose').addEventListener('click', closeProject);
  projectModal.addEventListener('click', (event) => {
    if (event.target === projectModal) closeProject();
  });
  $('#projectCta').addEventListener('click', () => {
    projectModal.classList.remove('is-open');
    document.body.style.overflow = '';
  });

  const burger = $('#burger');
  const nav = $('#nav');

  const closeNav = () => {
    nav.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Открыть меню');
  };

  burger.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  });

  $$('#nav a').forEach((link) => link.addEventListener('click', closeNav));

  document.addEventListener('click', (event) => {
    if (!nav.classList.contains('is-open')) return;
    if (nav.contains(event.target) || burger.contains(event.target)) return;
    closeNav();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (projectModal.classList.contains('is-open')) closeProject();
      else if (gateEl.classList.contains('is-open')) closeGate();
      else if (adminEl.classList.contains('is-open')) closeAdmin(false);
      else closeNav();
    }
    if ((event.ctrlKey || event.metaKey) && (event.key === 's' || event.key === 'S') && adminEl.classList.contains('is-open')) {
      event.preventDefault();
      saveAdmin();
    }
  });

  const presets = $('#calcPresets');
  if (presets) {
    presets.addEventListener('click', (event) => {
      const button = event.target.closest('button[data-area]');
      if (!button) return;
      const area = $('#calcArea');
      if (area) {
        area.value = button.dataset.area;
        updateCalc();
      }
    });
  }

  ['#calcArea', '#calcRegion', '#calcType', '#calcBattery'].forEach((selector) => {
    const el = $(selector);
    if (!el) return;
    el.addEventListener('input', updateCalc);
    el.addEventListener('change', updateCalc);
  });

  const fallbackCopy = (text) => {
    try {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
      toast('Скопировано: ' + text);
    } catch (error) {
      toast('Не удалось скопировать', true);
    }
  };

  document.addEventListener('click', (event) => {
    const link = event.target.closest('[data-copy]');
    if (!link) return;
    const text = link.textContent.trim();
    if (!text) return;
    event.preventDefault();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => toast('Скопировано: ' + text)).catch(() => fallbackCopy(text));
    } else {
      fallbackCopy(text);
    }
  });

  /* ===== Форма заявки: телефон / e-mail ===== */

  // Страны для телефона. mask: «#» — цифра номера. code — код страны без «+».
  // alt — цифра, с которой номер можно начать вместо «+7» (российское «8»).
  const PHONE_COUNTRIES = {
    RU: { name: 'Россия', code: '7', alt: '8', mask: '(###) ###-##-##' },
    KZ: { name: 'Казахстан', code: '7', alt: '8', mask: '(###) ###-##-##' },
    BY: { name: 'Беларусь', code: '375', mask: '(##) ###-##-##' },
    AM: { name: 'Армения', code: '374', mask: '(##) ###-###' },
    KG: { name: 'Кыргызстан', code: '996', mask: '(###) ###-###' },
    UZ: { name: 'Узбекистан', code: '998', mask: '(##) ###-##-##' }
  };

  const leadContactInput = $('#leadContact');
  const leadCountrySelect = $('#leadCountry');
  const leadMethodRadios = $$('input[name="method"]');
  const leadContactLabel = $('#leadContactLabel');
  const leadContactField = $('#leadContactField');

  // Что сейчас введено в телефон: префикс («+7», «8», «+375») и цифры самого номера
  let phoneState = { prefix: '+7', national: '' };

  const getMethod = () => {
    const checked = leadMethodRadios.find((radio) => radio.checked);
    return checked ? checked.value : 'phone';
  };

  const getCountry = () => PHONE_COUNTRIES[leadCountrySelect.value] || PHONE_COUNTRIES.RU;

  const nationalLength = (country) => (country.mask.match(/#/g) || []).length;

  const isEmailValue = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value).trim());

  const formatPhone = (state, country) => {
    if (!state.national) return state.prefix;
    let out = '';
    let index = 0;
    for (const char of country.mask) {
      if (char === '#') {
        if (index >= state.national.length) break;
        out += state.national[index++];
      } else if (index < state.national.length) {
        out += char;
      }
    }
    return state.prefix + ' ' + out;
  };

  // Разбирает текст из поля. Возвращает новое состояние
  // или null, если ввод недопустим и его нужно откатить.
  const parsePhone = (raw, country, { isDelete = false, isPaste = false } = {}) => {
    const max = nationalLength(country);
    const digits = raw.replace(/\D/g, '');
    const hasPlus = raw.includes('+');
    const plusCode = '+' + country.code;

    const cut = (prefix, national) => {
      // Вставили номер целиком вместе с кодом — убираем лишний код в начале.
      // При обычном наборе цифры не трогаем, иначе номер вроде 8-800 «поедет».
      if (isPaste && national.length > max) {
        const extra = [country.code, country.alt].filter(Boolean).find((item) => national.startsWith(item));
        if (extra) national = national.slice(extra.length);
      }
      return { prefix, national: national.slice(0, max) };
    };

    // Что-то набрали левее «+» — это ломает код страны, откатываем
    if (hasPlus && raw.trim()[0] !== '+') return null;

    if (!digits) {
      // Страны с «8»: поле можно очистить полностью и начать заново.
      // Остальные страны: код удалить нельзя.
      return country.alt ? { prefix: plusCode, national: '', empty: true } : { prefix: plusCode, national: '' };
    }

    if (country.alt && !hasPlus && digits.startsWith(country.alt)) {
      return cut(country.alt, digits.slice(country.alt.length));
    }

    if (digits.startsWith(country.code)) {
      return cut(plusCode, digits.slice(country.code.length));
    }

    // Цифры не начинаются с кода страны
    if (country.alt) {
      // Начать с чужой цифры нельзя; исключение — вставка номера без кода
      return digits.length >= max ? cut(plusCode, digits) : null;
    }
    if (hasPlus || isDelete) return null; // трогают сам код — откатываем
    return cut(plusCode, digits);
  };

  const caretAfterDigits = (text, count) => {
    if (count <= 0) return 0;
    let seen = 0;
    for (let i = 0; i < text.length; i++) {
      if (/\d/.test(text[i]) && ++seen === count) return i + 1;
    }
    return text.length;
  };

  const renderPhone = (caretDigits) => {
    const text = phoneState.empty ? '' : formatPhone(phoneState, getCountry());
    leadContactInput.value = text;
    if (caretDigits == null) return;
    const pos = caretAfterDigits(text, caretDigits);
    try {
      leadContactInput.setSelectionRange(pos, pos);
    } catch (error) { /* поле без выделения — ничего страшного */ }
  };

  const resetPhone = () => {
    phoneState = { prefix: '+' + getCountry().code, national: '' };
  };

  let phoneCountryCode = '7';

  const applyPhoneMode = (keepDigits = true) => {
    if (!leadContactInput || !leadCountrySelect) return;
    const country = getCountry();
    // Номер другой страны не подходит — переносим цифры только при том же коде (RU ↔ KZ)
    if (country.code !== phoneCountryCode) keepDigits = false;
    phoneCountryCode = country.code;
    leadCountrySelect.hidden = false;
    leadContactInput.type = 'tel';
    leadContactInput.inputMode = 'tel';
    leadContactInput.maxLength = 24;
    leadContactInput.placeholder = country.mask.replace(/#/g, '0');
    if (leadContactLabel) leadContactLabel.textContent = 'Телефон';

    const kept = keepDigits ? phoneState.national.slice(0, nationalLength(country)) : '';
    const keepsTrunk = country.alt && phoneState.prefix === country.alt;
    phoneState = { prefix: keepsTrunk ? country.alt : '+' + country.code, national: kept };
    renderPhone();
  };

  const applyEmailMode = () => {
    if (!leadContactInput || !leadCountrySelect) return;
    leadCountrySelect.hidden = true;
    leadContactInput.type = 'email';
    leadContactInput.inputMode = 'email';
    leadContactInput.maxLength = 80;
    leadContactInput.placeholder = 'email@gmail.com';
    if (leadContactLabel) leadContactLabel.textContent = 'E-mail';
    leadContactInput.value = '';
  };

  const syncMethod = (keepDigits = true) => {
    if (getMethod() === 'email') applyEmailMode();
    else applyPhoneMode(keepDigits);
    if (leadContactField) leadContactField.dataset.method = getMethod();
  };

  if (leadContactInput) {
    leadContactInput.addEventListener('input', (event) => {
      if (getMethod() === 'email') {
        // В режиме e-mail оставляем только допустимые символы
        leadContactInput.value = leadContactInput.value.replace(/[^a-zA-Z0-9@._+\-]/g, '');
        return;
      }

      const raw = leadContactInput.value;
      const caret = leadContactInput.selectionStart;
      const atEnd = caret === raw.length;
      const digitsBeforeCaret = raw.slice(0, caret).replace(/\D/g, '').length;
      const type = String(event.inputType || '');
      const isDelete = type.startsWith('delete');
      const isPaste = type === 'insertFromPaste' || type === 'insertFromDrop';

      const next = parsePhone(raw, getCountry(), { isDelete, isPaste });
      if (next) phoneState = next;
      renderPhone(next && !atEnd ? digitsBeforeCaret : phoneState.national.length + phoneState.prefix.replace(/\D/g, '').length);
    });

    leadContactInput.addEventListener('focus', () => {
      if (getMethod() !== 'phone' || leadContactInput.value) return;
      phoneState = { prefix: '+' + getCountry().code, national: '' };
      renderPhone();
    });
  }

  if (leadCountrySelect) {
    leadCountrySelect.addEventListener('change', () => {
      if (getMethod() === 'phone') applyPhoneMode();
    });
  }

  leadMethodRadios.forEach((radio) => {
    radio.addEventListener('change', () => syncMethod());
  });

  syncMethod();

  /* ===== Отправка заявки ===== */

  const clearFieldError = (target) => {
    const box = target.closest('.field, .consent');
    if (!box || !box.classList.contains('has-error')) return;
    box.classList.remove('has-error');
    const error = box.classList.contains('consent') ? box.nextElementSibling : box.querySelector('.field-error');
    if (error && error.classList.contains('field-error')) error.remove();
  };

  $('#leadForm').addEventListener('input', (event) => clearFieldError(event.target));
  $('#leadForm').addEventListener('change', (event) => clearFieldError(event.target));

  $('#leadForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const form = event.target;
    form.querySelectorAll('.field-error').forEach((item) => item.remove());
    form.querySelectorAll('.field.has-error, .consent.has-error').forEach((item) => item.classList.remove('has-error'));

    const nameInput = form.elements.name;
    const contactInput = form.elements.contact;
    const consentInput = form.elements.consent;
    const consentField = $('#leadConsentField');
    const name = nameInput.value.trim();
    const contact = contactInput.value.trim();
    const method = getMethod();
    let hasError = false;

    const fail = (input, message) => {
      const field = input.closest('.field');
      field.classList.add('has-error');
      const error = document.createElement('div');
      error.className = 'field-error';
      error.textContent = message;
      field.appendChild(error);
      hasError = true;
    };

    const failConsent = () => {
      if (!consentField) return;
      consentField.classList.add('has-error');
      const error = document.createElement('div');
      error.className = 'field-error';
      error.textContent = 'Подтвердите согласие на обработку персональных данных';
      consentField.after(error);
      hasError = true;
    };

    if (name.length < 2) fail(nameInput, 'Укажите имя — хотя бы два символа');

    if (method === 'email') {
      if (!isEmailValue(contact)) fail(contactInput, 'Укажите корректный e-mail');
    } else if (phoneState.national.length !== nationalLength(getCountry())) {
      fail(contactInput, 'Введите номер полностью');
    }

    if (!consentInput.checked) failConsent();
    if (hasError) {
      const first = form.querySelector('.has-error input, .has-error textarea');
      if (first) first.focus();
      return;
    }

    const leads = getLeads();
    leads.unshift({
      name,
      contact,
      method,
      country: method === 'phone' ? getCountry().name : '',
      message: form.elements.message.value.trim(),
      date: new Date().toISOString()
    });
    saveLeads(leads);
    updateLeadsBadge();

    const submit = form.querySelector('button[type="submit"]');
    const original = submit.textContent;
    submit.disabled = true;
    submit.textContent = 'Отправляем…';
    setTimeout(() => {
      submit.textContent = 'Отправлено';
      toast('Спасибо, ' + name + '! Заявка отправлена.');
      form.reset();
      phoneState = { prefix: '+7', national: '' };
      syncMethod(false);
      setTimeout(() => {
        submit.textContent = original;
        submit.disabled = false;
      }, 1800);
    }, 600);
  });

  /* ===== Reveal / nav / misc ===== */

  const revealObserver = 'IntersectionObserver' in window
    ? new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12 })
    : null;

  if (revealObserver) {
    $$('.reveal').forEach((el) => revealObserver.observe(el));
    setTimeout(() => {
      $$('.reveal:not(.is-visible)').forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) el.classList.add('is-visible');
      });
    }, 2500);
  } else {
    $$('.reveal').forEach((el) => el.classList.add('is-visible'));
  }

  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        $$('.nav a').forEach((link) => {
          link.classList.toggle('is-active', link.getAttribute('href') === '#' + id);
        });
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    $$('main section[id]').forEach((section) => sectionObserver.observe(section));
  }

  const toTop = $('#toTop');
  window.addEventListener('scroll', () => {
    toTop.classList.toggle('is-show', window.scrollY > 600);
    if (window.scrollY < 200) {
      $$('.nav a').forEach((link) => link.classList.remove('is-active'));
    }
    refreshMedia();
  }, { passive: true });

  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  $$('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const href = link.getAttribute('href');
      if (!href || href === '#' || href.length < 2) return;
      if (link.hasAttribute('data-copy')) return;
      const target = document.querySelector(href);
      if (!target) return;
      event.preventDefault();
      const header = $('#siteHeader');
      const top = href === '#top' ? 0 : target.getBoundingClientRect().top + window.scrollY - (header ? header.offsetHeight + 14 : 90);
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  let resizeFrame = 0;
  window.addEventListener('resize', () => {
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(() => {
      if (chartState) drawChart(chartState.cost, chartState.savings);
    });
  });

  window.addEventListener('load', () => {
    refreshMedia();
    if (chartState) drawChart(chartState.cost, chartState.savings);
  });

  applyContent();
  updateLeadsBadge();
})();
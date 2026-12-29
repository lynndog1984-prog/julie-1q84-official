/* ==========================================================================
   朱莉 · 1Q84 — Interactive Logic (Lookbook, Carousels, Studios, Modals)
   ========================================================================== */

const SPOTLIGHT_SLIDES = [
  {
    bg: 'assets/images/space-vip.jpg',
    preview: 'assets/images/look-18.jpg',
    tag: '2026-12 新春限定 · SIGNATURE',
    title: '白开水酒红法式',
    desc: '白开水猫眼透底配酒红细法式边与菱形雪花钻，克制而高级的冬日节日氛围。',
    price: '¥680 · 原创 4D 本甲工艺'
  },
  {
    bg: 'assets/images/space-double.jpg',
    preview: 'assets/images/look-20.jpg',
    tag: '匠心手绘 · ARTISAN SERIES',
    title: '琥珀金水彩白花',
    desc: '古铜金猫眼配透底水彩手绘白花与金银碎箔，温柔通透，自带东方留白美学。',
    price: '¥680 · 资深技师一对一定制'
  },
  {
    bg: 'assets/images/space-double.jpg',
    preview: 'assets/images/service-bandi-spa.jpg',
    tag: '疗愈护理 · BANDI RITUAL',
    title: 'BANDI 净手 · 净足礼 SPA',
    desc: '严选韩国沙龙级 BANDI Switual 与花维植萃护理体系，在静谧私享包房中完成身心松弛。',
    price: '王牌高复购护理 · 会员专享礼遇'
  }
];

const LOOKBOOK_ITEMS = [
  {
    id: 18,
    name: '白开水酒红法式',
    category: 'red',
    categoryLabel: '新年红韵',
    price: '¥680',
    swatch: '#7a1c28',
    img: 'assets/images/look-18.jpg',
    codes: 'f66 · 白开水猫眼 · 水漾乳白',
    desc: '白开水猫眼底配酒红细法式边与菱形/雪花钻，显白不挑肤色。'
  },
  {
    id: 22,
    name: '红金菱格细闪',
    category: 'red',
    categoryLabel: '新年红韵',
    price: '¥680',
    swatch: '#8f2430',
    img: 'assets/images/look-22.jpg',
    codes: 'x01 · A88 · L314',
    desc: '酒红细闪配香槟金立体菱格纹，低调贵气，适合新春聚会与晚宴。'
  },
  {
    id: 24,
    name: '红棕琉璃猫眼',
    category: 'cat-eye',
    categoryLabel: '猫眼琉璃',
    price: '¥680',
    swatch: '#7c3d3c',
    img: 'assets/images/look-24.jpg',
    codes: 'A68 · A111 · A114',
    desc: '粉棕渐层酒红底配柔光玻璃珠猫眼，随光线流转的通透质感。'
  },
  {
    id: 20,
    name: '琥珀金水彩白花',
    category: 'art',
    categoryLabel: '手绘金箔',
    price: '¥680',
    swatch: '#9c7c48',
    img: 'assets/images/look-20.jpg',
    codes: 'T20 · A115 · A88 · 水彩白',
    desc: '古铜金猫眼配透底水彩白花与金银碎箔，优雅耐看。'
  },
  {
    id: 21,
    name: '香槟猫眼落叶花',
    category: 'cat-eye',
    categoryLabel: '猫眼琉璃',
    price: '¥580',
    swatch: '#cbb89d',
    img: 'assets/images/look-21.jpg',
    codes: 'T05 · A73 · 白 · A115',
    desc: '香槟白猫眼配琥珀棕手绘花瓣晕染，通勤与约会皆宜。'
  },
  {
    id: 26,
    name: '香槟银箔碎钻',
    category: 'cat-eye',
    categoryLabel: '猫眼琉璃',
    price: '¥680',
    swatch: '#dfd2c8',
    img: 'assets/images/look-26.jpg',
    codes: 'm258 · A88 · A125 · 白开水猫眼',
    desc: '香槟粉白开水猫眼配满钻银箔与细闪包边，轻奢清透。'
  },
  {
    id: 33,
    name: '鎏金猫眼贝壳珠',
    category: 'art',
    categoryLabel: '手绘金箔',
    price: '¥580',
    swatch: '#c8ab7c',
    img: 'assets/images/look-33.jpg',
    codes: 'A88 · A115 · A63 · F11',
    desc: '暖金细闪猫眼配奶白晕染金丝与珍珠钻饰，精致温润。'
  },
  {
    id: 1,
    name: '白绿晕染',
    category: 'art',
    categoryLabel: '手绘金箔',
    price: '¥680',
    swatch: '#4c6b58',
    img: 'assets/images/look-01.jpg',
    codes: 'A110 · D260 · D259 · 晕染液99',
    desc: '白色打底配墨绿自然晕染，点缀金属微珠，清冷高级感十足。'
  }
];

const QUOTES = [
  {
    text: '“从进门的一杯热茶，到全程无刺鼻气味的独立包房体验，朱莉·1Q84 把美甲美睫做成了一场真正让人松弛下来的静谧疗愈。”',
    author: '美团 4.9 分金牌门店 · 长沙滨江万科旗舰店 会员真实评价'
  },
  {
    text: '“原创 4D One Colour 的本甲弧度与建构非常惊艳，做完一个月依然服帖透亮。更有 10 天免费售后修补承诺，让人毫无顾虑。”',
    author: '朱莉·1Q84 资深黑钻年卡会员 · 3 年忠实老客'
  },
  {
    text: '“三家直营店 10 个月业绩即超越去年全年，年卡占比 40.2%。总部从选址、空间设计、商学院培训到小程序数字化全链路陪跑，让开店有确定性。”',
    author: '朱莉·1Q84 品牌联营与加盟体系 · 直营标杆实证'
  }
];

const STUDIOS = {
  binjiang: {
    name: '长沙 · 滨江万科旗舰店（直营标杆）',
    tag: '直营旗舰店 · 4D 美甲 / 日式美睫 / BANDI 手足 SPA',
    addr: '湖南省长沙市岳麓区滨江万科商圈（含独立技术总监包房 & 双人私享 SPA 房）',
    hours: '营业时间：10:00 — 21:00（支持提前预约黄金时段）',
    img: 'assets/images/hero-storefront.jpg'
  },
  meixihu: {
    name: '长沙 · 梅溪湖直营店',
    tag: '直营门店 · 高端社区与品质商圈标杆',
    addr: '湖南省长沙市岳麓区梅溪湖核心商圈',
    hours: '营业时间：10:00 — 21:00（三店会员储值与权益卡通用）',
    img: 'assets/images/store-meixihu.jpg'
  },
  beichen: {
    name: '长沙 · 北辰直营店',
    tag: '直营门店 · 静谧侘寂美学空间',
    addr: '湖南省长沙市开福区北辰三角洲核心商圈',
    hours: '营业时间：10:00 — 21:00（全员通过朱莉商学院考核上岗）',
    img: 'assets/images/store-beichen.jpg'
  },
  chongqing: {
    name: '重庆 · 品牌授权门店',
    tag: '全国拓展 · 西南区域标杆店',
    addr: '重庆市核心高端商业综合体（统一空间视觉与总部运营体系）',
    hours: '营业时间：10:00 — 21:00',
    img: 'assets/images/store-chongqing.jpg'
  },
  nanchang: {
    name: '南昌 · 品牌授权门店',
    tag: '全国拓展 · 华中区域标杆店',
    addr: '江西省南昌市核心高端商业综合体',
    hours: '营业时间：10:00 — 21:00',
    img: 'assets/images/store-nanchang.jpg'
  },
  huaian: {
    name: '江苏淮安 · 品牌授权门店',
    tag: '全国拓展 · 华东区域标杆店',
    addr: '江苏省淮安市核心品质商圈（全套总部配货与督导驻店支持）',
    hours: '营业时间：10:00 — 21:00',
    img: 'assets/images/store-huaian.jpg'
  }
};

document.addEventListener('DOMContentLoaded', () => {
  // Sticky header shadow
  const header = document.getElementById('siteHeader');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 24);
  });

  // 1. Spotlight Carousel
  let spotIdx = 0;
  const spotBg = document.getElementById('spotBg');
  const spotPreview = document.getElementById('spotPreview');
  const spotTag = document.getElementById('spotTag');
  const spotTitle = document.getElementById('spotTitle');
  const spotDesc = document.getElementById('spotDesc');
  const spotPrice = document.getElementById('spotPrice');
  const spotDots = document.querySelectorAll('.spotlight-dot');

  function renderSpotlight(idx) {
    spotIdx = idx;
    const s = SPOTLIGHT_SLIDES[idx];
    spotBg.src = s.bg;
    spotPreview.src = s.preview;
    spotTag.textContent = s.tag;
    spotTitle.textContent = s.title;
    spotDesc.textContent = s.desc;
    spotPrice.textContent = s.price;
    spotDots.forEach((d, i) => d.classList.toggle('active', i === idx));
  }

  spotDots.forEach((dot, idx) => {
    dot.addEventListener('click', () => renderSpotlight(idx));
  });
  setInterval(() => renderSpotlight((spotIdx + 1) % SPOTLIGHT_SLIDES.length), 6500);

  // 2. Lookbook Grid & Filter
  const lookGrid = document.getElementById('lookbookGrid');
  const filterBtns = document.querySelectorAll('.filter-pill');

  function renderLookbook(filter = 'all') {
    const items = filter === 'all' ? LOOKBOOK_ITEMS : LOOKBOOK_ITEMS.filter(i => i.category === filter);
    lookGrid.innerHTML = items.map(item => `
      <article class="look-card" data-id="${item.id}">
        <div class="look-thumb">
          <span class="look-badge">${item.categoryLabel}</span>
          <img src="${item.img}" alt="${item.name}" />
        </div>
        <div class="look-meta">
          <div class="look-left">
            <span class="color-swatch" style="background:${item.swatch}"></span>
            <div>
              <div class="look-name">${item.name}</div>
              <div class="look-sub">原创 4D 本甲款</div>
            </div>
          </div>
          <div class="look-price">${item.price}</div>
        </div>
      </article>
    `).join('');

    lookGrid.querySelectorAll('.look-card').forEach(card => {
      card.addEventListener('click', () => {
        const found = LOOKBOOK_ITEMS.find(x => x.id === Number(card.dataset.id));
        if (found) openLookModal(found);
      });
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderLookbook(btn.dataset.filter);
    });
  });
  renderLookbook('all');

  // 3. Services / Membership Tab Switcher
  const setsTabs = document.querySelectorAll('.sets-tab');
  const panelServices = document.getElementById('panelServices');
  const panelMembership = document.getElementById('panelMembership');
  setsTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      setsTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const isMember = tab.dataset.tab === 'membership';
      panelServices.style.display = isMember ? 'none' : 'grid';
      panelMembership.style.display = isMember ? 'grid' : 'none';
    });
  });

  // 4. Quotes Carousel
  const quoteText = document.getElementById('quoteText');
  const quoteAuthor = document.getElementById('quoteAuthor');
  const trustBadges = document.querySelectorAll('.trust-badge');

  trustBadges.forEach((b, i) => {
    b.addEventListener('click', () => {
      const q = QUOTES[i % QUOTES.length];
      quoteText.textContent = q.text;
      quoteAuthor.textContent = q.author;
      trustBadges.forEach(x => x.classList.remove('active'));
      b.classList.add('active');
    });
  });

  // 5. Studios Finder
  const studioChips = document.querySelectorAll('.studio-chip');
  const studioName = document.getElementById('studioName');
  const studioTag = document.getElementById('studioTag');
  const studioAddr = document.getElementById('studioAddr');
  const studioHours = document.getElementById('studioHours');
  const studioImg = document.getElementById('studioImg');

  studioChips.forEach(chip => {
    chip.addEventListener('click', () => {
      const s = STUDIOS[chip.dataset.studio];
      if (!s) return;
      studioChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      studioName.textContent = s.name;
      studioTag.textContent = s.tag;
      studioAddr.textContent = s.addr;
      studioHours.textContent = s.hours;
      studioImg.src = s.img;
    });
  });

  // 6. Modals (Booking & Lookbook Detail)
  const bookModal = document.getElementById('bookModal');
  const lookModal = document.getElementById('lookModal');

  window.openBookModal = (presetService = '') => {
    if (presetService) {
      const sel = document.getElementById('bookService');
      if (sel) sel.value = presetService;
    }
    bookModal.classList.add('open');
  };

  function openLookModal(item) {
    document.getElementById('lookModalImg').src = item.img;
    document.getElementById('lookModalTitle').textContent = `${item.name}  ${item.price}`;
    document.getElementById('lookModalCodes').textContent = `色号配方：${item.codes}`;
    document.getElementById('lookModalDesc').textContent = item.desc;
    lookModal.classList.add('open');
  }

  document.querySelectorAll('[data-open-book]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openBookModal(btn.dataset.openBook || '');
    });
  });

  document.querySelectorAll('.modal-close, .modal-backdrop').forEach(el => {
    el.addEventListener('click', (e) => {
      if (e.target === el) {
        bookModal.classList.remove('open');
        lookModal.classList.remove('open');
      }
    });
  });

  // Toast helper
  const toast = document.getElementById('toast');
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 4200);
  }

  // Booking form submit
  document.getElementById('bookForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const store = document.getElementById('bookStore').value;
    const slot = document.getElementById('bookSlot').value;
    bookModal.classList.remove('open');
    e.target.reset();
    showToast(`预约申请已提交！${store}（${slot}）顾问将尽快与您确认。`);
  });

  // Franchise form submit
  document.getElementById('franchiseForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const city = document.getElementById('fCity').value || '您所在城市';
    e.target.reset();
    showToast(`感谢垂询！朱莉·1Q84 招商总监将在 24 小时内联系您并发送《${city}建店评估与招商手册》。`);
  });
});

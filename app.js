(() => {
  'use strict';

  const FREE_SHIPPING_THRESHOLD = 2000;
  const SHIPPING_RATES = {
    cairo: 65,
    giza: 65,
    alex: 85,
    delta: 85,
    upper: 95,
  };
  const PROMO_CODES = {
    NASEEJ10: { discount: 0.1, label: 'خصم ١٠٪ على طلبك الأول' },
    CAIRO15: { discount: 0.15, label: 'خصم ١٥٪ خاص' },
  };

  const PRODUCTS = [
    {
      id: 'linen-shirt',
      name: 'قميص كتان مصري عاجي',
      category: 'men',
      tags: ['men', 'essentials'],
      price: 1250,
      oldPrice: null,
      badge: 'الأكثر مبيعاً',
      badgeType: 'default',
      isNew: false,
      featuredRank: 1,
      image: 'images/linen-shirt.jpg',
      fabric: 'قطن وكتان مصري ١٠٠٪',
      care: 'غسيل بارد على دورة لطيفة · تجفيف في الظل · كي بحرارة متوسطة مع بخار خفيف.',
      description: 'قميص بقصة مريحة من مزيج الكتان الطبيعي والقطن المصري طويل التيلة، مزوّد بأزرار صدفية ناعمة لتهوية مثالية طوال اليوم.',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: [
        { name: 'عاجي', hex: '#EFECE3' },
        { name: 'رملي', hex: '#CBBBA2' },
        { name: 'زيتوني هادئ', hex: '#6B7259' },
      ],
    },
    {
      id: 'linen-dress',
      name: 'فستان قميص كتان طيني',
      category: 'women',
      tags: ['women'],
      price: 2150,
      oldPrice: null,
      badge: 'وصل حديثاً',
      badgeType: 'default',
      isNew: true,
      featuredRank: 2,
      image: 'images/linen-dress.jpg',
      fabric: 'كتان طبيعي مغسول ١٠٠٪',
      care: 'غسيل لطيف عند ٣٠ درجة · يفضّل التعليق مباشرةً بعد الغسيل للحفاظ على انسيابية القماش.',
      description: 'فستان متوسط الطول بأكمام طويلة وحزام خصر قابل للتعديل من الكتان الطيني الدافئ، مثالي لإطلالة محتشمة وأنيقة في الصباح والمساء.',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: [
        { name: 'طيني', hex: '#B46955' },
        { name: 'كريمي', hex: '#ECE5D8' },
        { name: 'إسبريسو', hex: '#4B3B31' },
      ],
    },
    {
      id: 'olive-overshirt',
      name: 'جاكيت أوفر شيرت زيتوني',
      category: 'men',
      tags: ['men'],
      price: 1890,
      oldPrice: null,
      badge: 'وصل حديثاً',
      badgeType: 'default',
      isNew: true,
      featuredRank: 3,
      image: 'images/overshirt.jpg',
      fabric: 'تويل قطني ثقيل ٣٢٠ جم',
      care: 'غسيل منفصل بماء بارد · لا يُستخدم المبيض · كي مقلوب عند الحاجة.',
      description: 'قطعة عملية متعددة الاستخدامات تُرتدى كقميص خارجي أو جاكيت خفيف، مصنوعة من التويل القطني المتين بجيوب أمامية متناسقة.',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: [
        { name: 'زيتوني', hex: '#5D664B' },
        { name: 'كاكي رملي', hex: '#B6A891' },
        { name: 'فحمي', hex: '#2F2E2C' },
      ],
    },
    {
      id: 'cream-blazer',
      name: 'بليزر مبطّن كريمي',
      category: 'women',
      tags: ['women', 'essentials'],
      price: 2850,
      oldPrice: null,
      badge: 'إصدار محدود',
      badgeType: 'default',
      isNew: true,
      featuredRank: 4,
      image: 'images/cream-blazer.jpg',
      fabric: 'مزيج صوف خفيف وفيسكوز',
      care: 'تنظيف جاف فقط للحفاظ على استقامة الأكتاف وثبات البطانة الداخلية.',
      description: 'بليزر مفصّل بقصة انسيابية ناعمة وبطانة مريحة تسمح بالحركة طوال يوم العمل والمناسبات الخاصة، يتناسق بسهولة مع الإطلالات الحيادية.',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: [
        { name: 'كريمي', hex: '#EAE2D2' },
        { name: 'شوفان', hex: '#C6B9A6' },
      ],
    },
    {
      id: 'knit-sweater',
      name: 'بلوفر محبوك صوف شوفان',
      category: 'essentials',
      tags: ['women', 'men', 'essentials'],
      price: 1650,
      oldPrice: 1950,
      badge: 'خصم ١٥٪',
      badgeType: 'sale',
      isNew: false,
      featuredRank: 5,
      image: 'images/knit-sweater.jpg',
      fabric: 'صوف ميرينو ناعم وقطن',
      care: 'غسيل يدوي بماء فاتر · يُجفف مفروداً على سطح مستوٍ للحفاظ على النسيج.',
      description: 'بلوفر محبوك بغرزة مضلعة دافئة تمنح ملمساً غنياً ودفئاً متوازناً مناسب لليالي الشتاء والربيع دون ثِقَل زائد.',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: [
        { name: 'شوفان', hex: '#CDC2B1' },
        { name: 'بيج دافئ', hex: '#B3A28E' },
        { name: 'رمادي داكن', hex: '#4F4B46' },
      ],
    },
    {
      id: 'pleated-trousers',
      name: 'بنطلون واسع بكسرات رملي',
      category: 'essentials',
      tags: ['men', 'essentials'],
      price: 1480,
      oldPrice: null,
      badge: null,
      badgeType: 'default',
      isNew: false,
      featuredRank: 6,
      image: 'images/trousers.jpg',
      fabric: 'مزيج كتان وصوف بارد',
      care: 'غسيل لطيف أو تنظيف جاف · كي بالبخار لإبراز الكسرة الأمامية.',
      description: 'بنطلون كلاسيكي بكسرات أمامية مزدوجة وقصة مستقيمة واسعة تضمن راحة عالية ومظهراً مصقولاً مع القمصان والتي شيرتات.',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: [
        { name: 'رملي', hex: '#B5A592' },
        { name: 'إسبريسو', hex: '#4A3F37' },
        { name: 'عاجي', hex: '#E9E2D4' },
      ],
    },
  ];

  const SPOTLIGHT_BUNDLE = {
    id: 'sand-linen-bundle',
    name: 'طقم كتان القاهرة الرملي',
    category: 'men',
    tags: ['men', 'essentials'],
    price: 2490,
    oldPrice: 2950,
    image: 'images/sand-linen-set.jpg',
    fabric: '٦٥٪ كتان طبيعي · ٣٥٪ قطن مصري',
    care: 'غسيل بارد منفصل · تجفيف في الظل · يُكوى رطباً قليلاً لأفضل نتيجة.',
    description: 'طقم متكامل يضم الأوفر شيرت الكتاني الرملي والبنطلون المريح وتي شيرت قطن مصري داخلي بتوفير ٤٦٠ ج.م عن الشراء المنفرد.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'رملي متكامل', hex: '#C6B59C' },
      { name: 'عاجي وزيتوني', hex: '#7A8168' },
    ],
  };

  const ALL_ITEMS = [...PRODUCTS, SPOTLIGHT_BUNDLE];

  const STORAGE_KEY = 'naseej_store_state_v1';

  const state = {
    filter: 'all',
    size: 'all',
    sort: 'featured',
    query: '',
    cart: [],
    wishlist: [],
    promoCode: null,
    selectedColors: {},
    governorate: 'cairo',
  };

  // تحميل الحالة المحفوظة بأمان
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (Array.isArray(saved.cart)) state.cart = saved.cart;
      if (Array.isArray(saved.wishlist)) state.wishlist = saved.wishlist;
      if (typeof saved.promoCode === 'string' && PROMO_CODES[saved.promoCode]) {
        state.promoCode = saved.promoCode;
      }
    } catch (_) {
      // تجاهل أخطاء التخزين المحلي في البيئات المقيدة
    }
  }

  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          cart: state.cart,
          wishlist: state.wishlist,
          promoCode: state.promoCode,
        })
      );
    } catch (_) {}
  }

  const formatEGP = (amount) => `${Math.round(amount).toLocaleString('en-US')} ج.م`;

  function findItem(id) {
    return ALL_ITEMS.find((p) => p.id === id);
  }

  function showToast(message) {
    const container = document.getElementById('toast-container');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = 'all 0.25s ease';
      setTimeout(() => el.remove(), 260);
    }, 2600);
  }

  // ===== عرض المنتجات =====
  function getFilteredProducts() {
    let list = [...PRODUCTS];

    if (state.filter !== 'all') {
      list = list.filter((p) => p.tags.includes(state.filter));
    }

    if (state.size !== 'all') {
      list = list.filter((p) => p.sizes.includes(state.size));
    }

    if (state.query.trim()) {
      const q = state.query.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.fabric.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    switch (state.sort) {
      case 'newest':
        list.sort((a, b) => Number(b.isNew) - Number(a.isNew) || a.featuredRank - b.featuredRank);
        break;
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      default:
        list.sort((a, b) => a.featuredRank - b.featuredRank);
    }

    return list;
  }

  function renderProducts() {
    const grid = document.getElementById('products-grid');
    const empty = document.getElementById('empty-state');
    const countEl = document.getElementById('catalog-count');
    const items = getFilteredProducts();

    countEl.textContent = `${items.length} ${items.length === 1 ? 'قطعة' : 'قطع'} متاحة`;

    if (items.length === 0) {
      grid.innerHTML = '';
      empty.hidden = false;
      return;
    }

    empty.hidden = true;
    grid.innerHTML = items
      .map((p) => {
        const wished = state.wishlist.includes(p.id);
        const activeColorIdx = state.selectedColors[p.id] ?? 0;
        const activeColor = p.colors[activeColorIdx] || p.colors[0];

        return `
          <article class="product-card" data-product-id="${p.id}">
            <div class="product-media">
              <img
                src="${p.image}"
                alt="${p.name}"
                class="product-img"
                loading="lazy"
                data-open-qv="${p.id}"
                style="cursor:pointer"
              />
              ${p.badge ? `<span class="product-badge ${p.badgeType === 'sale' ? 'sale' : ''}">${p.badge}</span>` : ''}
              <button
                type="button"
                class="wishlist-toggle ${wished ? 'active' : ''}"
                data-toggle-wish="${p.id}"
                aria-label="${wished ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}"
              >
                <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7">
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </button>
              <div class="quick-add-overlay">
                <span class="quick-size-label">إضافة سريعة — اختر المقاس</span>
                <div class="quick-sizes">
                  ${p.sizes
                    .map(
                      (s) =>
                        `<button type="button" class="quick-size-btn" data-quick-add="${p.id}" data-size="${s}">${s}</button>`
                    )
                    .join('')}
                </div>
              </div>
            </div>

            <div class="product-info">
              <div class="product-top-row">
                <h3 class="product-name" data-open-qv="${p.id}">${p.name}</h3>
                <div class="product-price-group">
                  <span class="price-current">${formatEGP(p.price)}</span>
                  ${p.oldPrice ? `<span class="price-old">${formatEGP(p.oldPrice)}</span>` : ''}
                </div>
              </div>
              <p class="product-fabric">${p.fabric}</p>
              <div class="product-swatches" role="group" aria-label="الألوان المتاحة لـ ${p.name}">
                ${p.colors
                  .map(
                    (c, idx) => `
                      <button
                        type="button"
                        class="swatch ${idx === activeColorIdx ? 'active' : ''}"
                        style="background-color:${c.hex}"
                        title="${c.name}"
                        aria-label="لون ${c.name}"
                        data-swatch-id="${p.id}"
                        data-color-idx="${idx}"
                      ></button>
                    `
                  )
                  .join('')}
                <span class="swatch-name">${activeColor.name}</span>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  // ===== إدارة السلة =====
  function addToCart(id, size, colorName, qty = 1) {
    const product = findItem(id);
    if (!product) return;
    const chosenSize = size || 'M';
    const chosenColor = colorName || product.colors[state.selectedColors[id] ?? 0].name;
    const key = `${id}__${chosenSize}__${chosenColor}`;
    const existing = state.cart.find((item) => item.key === key);
    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({ key, id, size: chosenSize, color: chosenColor, qty });
    }
    saveState();
    renderBadges();
    renderCart();
    showToast(`تمت إضافة «${product.name}» (${chosenSize}) إلى السلة`);
  }

  function updateCartQty(key, delta) {
    const idx = state.cart.findIndex((i) => i.key === key);
    if (idx === -1) return;
    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) {
      state.cart.splice(idx, 1);
    }
    saveState();
    renderBadges();
    renderCart();
  }

  function removeCartItem(key) {
    state.cart = state.cart.filter((i) => i.key !== key);
    saveState();
    renderBadges();
    renderCart();
  }

  function calcTotals(gov = state.governorate) {
    const subtotal = state.cart.reduce((sum, entry) => {
      const p = findItem(entry.id);
      return sum + (p ? p.price * entry.qty : 0);
    }, 0);

    const promo = state.promoCode ? PROMO_CODES[state.promoCode] : null;
    const discount = promo ? subtotal * promo.discount : 0;
    const afterDiscount = Math.max(0, subtotal - discount);
    const shipping = subtotal === 0 || afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_RATES[gov] ?? 65;
    const total = afterDiscount + shipping;
    return { subtotal, discount, afterDiscount, shipping, total, promo };
  }

  function renderBadges() {
    const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
    const cartBadge = document.getElementById('cart-count');
    cartBadge.textContent = totalQty;
    cartBadge.hidden = totalQty === 0;

    const wishBadge = document.getElementById('wishlist-count');
    wishBadge.textContent = state.wishlist.length;
    wishBadge.hidden = state.wishlist.length === 0;
  }

  function renderCart() {
    const container = document.getElementById('cart-items-container');
    const footer = document.getElementById('cart-footer');
    const countLabel = document.getElementById('cart-drawer-count');
    const shipText = document.getElementById('shipping-bar-text');
    const shipFill = document.getElementById('shipping-fill');

    const totalQty = state.cart.reduce((s, i) => s + i.qty, 0);
    countLabel.textContent = totalQty ? `(${totalQty})` : '';

    const { subtotal, discount, afterDiscount, shipping, total } = calcTotals();
    const progress = Math.min(100, (afterDiscount / FREE_SHIPPING_THRESHOLD) * 100);
    shipFill.style.width = `${progress}%`;

    if (afterDiscount >= FREE_SHIPPING_THRESHOLD) {
      shipText.textContent = 'مبروك! طلبك مؤهّل للشحن المجاني داخل مصر.';
    } else if (subtotal > 0) {
      shipText.textContent = `أضف ${formatEGP(FREE_SHIPPING_THRESHOLD - afterDiscount)} أخرى للحصول على شحن مجاني.`;
    } else {
      shipText.textContent = `شحن مجاني للطلبات فوق ${formatEGP(FREE_SHIPPING_THRESHOLD)}.`;
    }

    if (state.cart.length === 0) {
      container.innerHTML = `
        <div class="drawer-empty">
          <p style="font-weight:600;color:var(--ink);margin-bottom:0.35rem">سلة التسوق فارغة حالياً</p>
          <p style="font-size:0.86rem;margin-bottom:1.15rem">استكشف تشكيلتنا الجديدة وأضف قطعك المفضلة.</p>
          <button type="button" class="btn btn-primary" id="cart-browse-btn">تصفح المجموعة</button>
        </div>
      `;
      footer.hidden = true;
      const browseBtn = document.getElementById('cart-browse-btn');
      if (browseBtn) browseBtn.addEventListener('click', closeDrawers);
      return;
    }

    footer.hidden = false;
    container.innerHTML = state.cart
      .map((entry) => {
        const p = findItem(entry.id);
        if (!p) return '';
        return `
          <div class="cart-item">
            <img src="${p.image}" alt="${p.name}" />
            <div class="cart-item-info">
              <div>
                <h4 class="cart-item-title">${p.name}</h4>
                <div class="cart-item-meta">${entry.color} · مقاس ${entry.size}</div>
              </div>
              <div class="cart-item-bottom">
                <div class="qty-control">
                  <button type="button" data-qty-key="${entry.key}" data-delta="-1" aria-label="تقليل الكمية">−</button>
                  <span>${entry.qty}</span>
                  <button type="button" data-qty-key="${entry.key}" data-delta="1" aria-label="زيادة الكمية">+</button>
                </div>
                <strong style="font-size:0.9rem;font-variant-numeric:tabular-nums">${formatEGP(p.price * entry.qty)}</strong>
                <button type="button" class="cart-remove-btn" data-remove-key="${entry.key}">حذف</button>
              </div>
            </div>
          </div>
        `;
      })
      .join('');

    document.getElementById('cart-subtotal').textContent = formatEGP(subtotal);
    const discountRow = document.getElementById('cart-discount-row');
    discountRow.hidden = discount <= 0;
    document.getElementById('cart-discount').innerHTML = `<bdi dir="ltr">−${formatEGP(discount)}</bdi>`;
    document.getElementById('cart-shipping').textContent = shipping === 0 ? 'مجاني' : formatEGP(shipping);
    document.getElementById('cart-total').textContent = formatEGP(total);
  }

  // ===== المفضلة =====
  function toggleWishlist(id) {
    const p = findItem(id);
    if (!p) return;
    if (state.wishlist.includes(id)) {
      state.wishlist = state.wishlist.filter((x) => x !== id);
      showToast(`تمت إزالة «${p.name}» من المفضلة`);
    } else {
      state.wishlist.push(id);
      showToast(`تم حفظ «${p.name}» في المفضلة`);
    }
    saveState();
    renderBadges();
    renderProducts();
    renderWishlist();
  }

  function renderWishlist() {
    const container = document.getElementById('wishlist-items-container');
    if (state.wishlist.length === 0) {
      container.innerHTML = `
        <div class="drawer-empty">
          <p style="font-weight:600;color:var(--ink);margin-bottom:0.35rem">لا توجد قطع في المفضلة</p>
          <p style="font-size:0.86rem">اضغط على أيقونة القلب لحفظ القطع التي تعجبك للرجوع إليها لاحقاً.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = state.wishlist
      .map((id) => {
        const p = findItem(id);
        if (!p) return '';
        return `
          <div class="cart-item">
            <img src="${p.image}" alt="${p.name}" />
            <div class="cart-item-info">
              <div>
                <h4 class="cart-item-title">${p.name}</h4>
                <div class="cart-item-meta">${formatEGP(p.price)} · ${p.fabric}</div>
              </div>
              <div class="cart-item-bottom">
                <button type="button" class="btn btn-outline" style="padding:0.35rem 0.8rem;font-size:0.8rem" data-wish-to-cart="${p.id}">أضف للسلة</button>
                <button type="button" class="cart-remove-btn" data-toggle-wish="${p.id}">إزالة</button>
              </div>
            </div>
          </div>
        `;
      })
      .join('');
  }

  // ===== نافذة معاينة المنتج (Quick View) =====
  let qvSelection = { id: null, size: 'M', colorIdx: 0 };

  function openQuickView(id) {
    const p = findItem(id);
    if (!p) return;
    qvSelection = { id: p.id, size: 'M', colorIdx: state.selectedColors[p.id] ?? 0 };
    renderQuickViewContent(p);
    document.getElementById('product-modal-backdrop').hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function renderQuickViewContent(p) {
    const wished = state.wishlist.includes(p.id);
    const activeColor = p.colors[qvSelection.colorIdx] || p.colors[0];

    document.getElementById('product-modal-content').innerHTML = `
      <div class="qv-grid">
        <div class="qv-media">
          <img src="${p.image}" alt="${p.name}" />
        </div>
        <div class="qv-info">
          <span class="qv-cat">${p.fabric}</span>
          <h2 class="qv-title" id="modal-product-title">${p.name}</h2>
          <div class="qv-price">
            <span class="price-current">${formatEGP(p.price)}</span>
            ${p.oldPrice ? `<span class="price-old">${formatEGP(p.oldPrice)}</span>` : ''}
          </div>
          <p class="qv-desc">${p.description}</p>

          <div>
            <span class="qv-label">اللون: ${activeColor.name}</span>
            <div class="product-swatches">
              ${p.colors
                .map(
                  (c, idx) => `
                    <button
                      type="button"
                      class="swatch ${idx === qvSelection.colorIdx ? 'active' : ''}"
                      style="width:22px;height:22px;background-color:${c.hex}"
                      aria-label="اختيار لون ${c.name}"
                      data-qv-color="${idx}"
                    ></button>
                  `
                )
                .join('')}
            </div>
          </div>

          <div>
            <span class="qv-label">المقاس</span>
            <div class="size-grid">
              ${p.sizes
                .map(
                  (s) =>
                    `<button type="button" class="size-option ${s === qvSelection.size ? 'active' : ''}" data-qv-size="${s}">${s}</button>`
                )
                .join('')}
            </div>
          </div>

          <details class="size-guide-details">
            <summary>دليل المقاسات بالسنتيمتر</summary>
            <table class="size-table">
              <thead>
                <tr><th>المقاس</th><th>الصدر (سم)</th><th>الكتف (سم)</th><th>الطول (سم)</th></tr>
              </thead>
              <tbody>
                <tr><td>S</td><td>96</td><td>44</td><td>70</td></tr>
                <tr><td>M</td><td>102</td><td>46</td><td>72</td></tr>
                <tr><td>L</td><td>108</td><td>48</td><td>74</td></tr>
                <tr><td>XL</td><td>114</td><td>50</td><td>76</td></tr>
              </tbody>
            </table>
          </details>

          <div class="qv-care">
            <strong>إرشادات العناية:</strong> ${p.care}
          </div>

          <div class="qv-actions">
            <button type="button" class="btn btn-primary" style="flex:1" id="qv-add-btn">إضافة للسلة — ${formatEGP(p.price)}</button>
            <button type="button" class="btn btn-outline" id="qv-wish-btn" aria-label="المفضلة">${wished ? '♥' : '♡'}</button>
          </div>
        </div>
      </div>
    `;

    document.getElementById('product-modal-content').querySelectorAll('[data-qv-color]').forEach((btn) => {
      btn.addEventListener('click', () => {
        qvSelection.colorIdx = Number(btn.dataset.qvColor);
        state.selectedColors[p.id] = qvSelection.colorIdx;
        renderQuickViewContent(p);
        renderProducts();
      });
    });

    document.getElementById('product-modal-content').querySelectorAll('[data-qv-size]').forEach((btn) => {
      btn.addEventListener('click', () => {
        qvSelection.size = btn.dataset.qvSize;
        renderQuickViewContent(p);
      });
    });

    document.getElementById('qv-add-btn').addEventListener('click', () => {
      addToCart(p.id, qvSelection.size, activeColor.name);
      closeModals();
      openCart();
    });

    document.getElementById('qv-wish-btn').addEventListener('click', () => {
      toggleWishlist(p.id);
      renderQuickViewContent(p);
    });
  }

  // ===== إتمام الطلب =====
  function renderCheckoutSummary() {
    const gov = document.getElementById('cust-gov').value;
    state.governorate = gov;
    const { subtotal, discount, shipping, total, promo } = calcTotals(gov);
    const itemsCount = state.cart.reduce((s, i) => s + i.qty, 0);
    document.getElementById('checkout-summary').innerHTML = `
      <div class="total-row"><span>عدد القطع</span><span>${itemsCount}</span></div>
      <div class="total-row"><span>المجموع الفرعي</span><span>${formatEGP(subtotal)}</span></div>
      ${promo ? `<div class="total-row discount-row"><span>خصم (${state.promoCode})</span><span><bdi dir="ltr">−${formatEGP(discount)}</bdi></span></div>` : ''}
      <div class="total-row"><span>تكلفة الشحن</span><span>${shipping === 0 ? 'مجاني' : formatEGP(shipping)}</span></div>
      <div class="total-row grand-total"><span>المطلوب دفعه</span><span>${formatEGP(total)}</span></div>
    `;
  }

  function openCart() {
    renderCart();
    document.getElementById('cart-backdrop').hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function openWishlist() {
    renderWishlist();
    document.getElementById('wishlist-backdrop').hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeDrawers() {
    document.getElementById('cart-backdrop').hidden = true;
    document.getElementById('wishlist-backdrop').hidden = true;
    document.body.style.overflow = '';
  }

  function closeModals() {
    document.getElementById('product-modal-backdrop').hidden = true;
    document.getElementById('checkout-backdrop').hidden = true;
    document.body.style.overflow = '';
  }

  function setCategoryFilter(cat) {
    state.filter = cat;
    document.querySelectorAll('.filter-pills .pill').forEach((btn) => {
      const isActive = btn.dataset.filter === cat;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });
    document.querySelectorAll('.main-nav [data-nav-cat]').forEach((link) => {
      link.classList.toggle('active', link.dataset.navCat === cat);
    });
    renderProducts();
  }

  // ===== ربط الأحداث =====
  function bindEvents() {
    // تصفية الفئات
    document.querySelectorAll('.filter-pills .pill').forEach((btn) => {
      btn.addEventListener('click', () => setCategoryFilter(btn.dataset.filter));
    });

    document.querySelectorAll('[data-nav-cat]').forEach((link) => {
      link.addEventListener('click', () => {
        setCategoryFilter(link.dataset.navCat);
        document.getElementById('mobile-nav-drawer').hidden = true;
        document.getElementById('mobile-menu-toggle').setAttribute('aria-expanded', 'false');
      });
    });

    // قائمة الهاتف
    document.getElementById('mobile-menu-toggle').addEventListener('click', (e) => {
      const drawer = document.getElementById('mobile-nav-drawer');
      const open = drawer.hidden;
      drawer.hidden = !open;
      e.currentTarget.setAttribute('aria-expanded', String(open));
    });

    // البحث
    const searchPanel = document.getElementById('search-panel');
    const searchInput = document.getElementById('search-input');
    document.getElementById('search-toggle-btn').addEventListener('click', (e) => {
      const open = searchPanel.hidden;
      searchPanel.hidden = !open;
      e.currentTarget.setAttribute('aria-expanded', String(open));
      if (open) searchInput.focus();
    });

    document.getElementById('search-clear-btn').addEventListener('click', () => {
      searchInput.value = '';
      state.query = '';
      searchPanel.hidden = true;
      renderProducts();
    });

    searchInput.addEventListener('input', (e) => {
      state.query = e.target.value;
      renderProducts();
    });

    // المقاس والترتيب
    document.getElementById('size-filter').addEventListener('change', (e) => {
      state.size = e.target.value;
      renderProducts();
    });

    document.getElementById('sort-select').addEventListener('change', (e) => {
      state.sort = e.target.value;
      renderProducts();
    });

    document.getElementById('reset-filters-btn').addEventListener('click', () => {
      state.query = '';
      state.size = 'all';
      state.sort = 'featured';
      searchInput.value = '';
      document.getElementById('size-filter').value = 'all';
      document.getElementById('sort-select').value = 'featured';
      setCategoryFilter('all');
    });

    // تفويض أحداث شبكة المنتجات
    document.getElementById('products-grid').addEventListener('click', (e) => {
      const qvTarget = e.target.closest('[data-open-qv]');
      if (qvTarget) {
        openQuickView(qvTarget.dataset.openQv);
        return;
      }

      const wishBtn = e.target.closest('[data-toggle-wish]');
      if (wishBtn) {
        toggleWishlist(wishBtn.dataset.toggleWish);
        return;
      }

      const quickBtn = e.target.closest('[data-quick-add]');
      if (quickBtn) {
        addToCart(quickBtn.dataset.quickAdd, quickBtn.dataset.size);
        return;
      }

      const swatchBtn = e.target.closest('[data-swatch-id]');
      if (swatchBtn) {
        state.selectedColors[swatchBtn.dataset.swatchId] = Number(swatchBtn.dataset.colorIdx);
        renderProducts();
      }
    });

    // إطلالة الموسم Spotlight
    document.getElementById('spotlight-add-btn').addEventListener('click', () => {
      addToCart(SPOTLIGHT_BUNDLE.id, 'M');
      openCart();
    });

    document.getElementById('spotlight-view-btn').addEventListener('click', () => {
      openQuickView(SPOTLIGHT_BUNDLE.id);
    });

    // أزرار الهيدر والأدراج
    document.getElementById('cart-open-btn').addEventListener('click', openCart);
    document.getElementById('cart-close-btn').addEventListener('click', closeDrawers);
    document.getElementById('wishlist-open-btn').addEventListener('click', openWishlist);
    document.getElementById('wishlist-close-btn').addEventListener('click', closeDrawers);
    document.getElementById('product-modal-close').addEventListener('click', closeModals);
    document.getElementById('checkout-close-btn').addEventListener('click', closeModals);

    ['cart-backdrop', 'wishlist-backdrop'].forEach((id) => {
      document.getElementById(id).addEventListener('click', (e) => {
        if (e.target.id === id) closeDrawers();
      });
    });

    ['product-modal-backdrop', 'checkout-backdrop'].forEach((id) => {
      document.getElementById(id).addEventListener('click', (e) => {
        if (e.target.id === id) closeModals();
      });
    });

    // داخل درج السلة
    document.getElementById('cart-items-container').addEventListener('click', (e) => {
      const qtyBtn = e.target.closest('[data-qty-key]');
      if (qtyBtn) {
        updateCartQty(qtyBtn.dataset.qtyKey, Number(qtyBtn.dataset.delta));
        return;
      }
      const remBtn = e.target.closest('[data-remove-key]');
      if (remBtn) {
        removeCartItem(remBtn.dataset.removeKey);
      }
    });

    // داخل درج المفضلة
    document.getElementById('wishlist-items-container').addEventListener('click', (e) => {
      const addBtn = e.target.closest('[data-wish-to-cart]');
      if (addBtn) {
        addToCart(addBtn.dataset.wishToCart, 'M');
        closeDrawers();
        openCart();
        return;
      }
      const remBtn = e.target.closest('[data-toggle-wish]');
      if (remBtn) {
        toggleWishlist(remBtn.dataset.toggleWish);
      }
    });

    // تطبيق كود الخصم
    document.getElementById('promo-apply-btn').addEventListener('click', () => {
      const input = document.getElementById('promo-input');
      const feedback = document.getElementById('promo-feedback');
      const code = input.value.trim().toUpperCase();
      feedback.hidden = false;
      if (PROMO_CODES[code]) {
        state.promoCode = code;
        feedback.className = 'promo-feedback ok';
        feedback.textContent = `تم تفعيل الكود: ${PROMO_CODES[code].label}`;
        saveState();
        renderCart();
      } else {
        feedback.className = 'promo-feedback err';
        feedback.textContent = 'الكود غير صالح. جرّب: NASEEJ10';
      }
    });

    // فتح إتمام الطلب
    document.getElementById('checkout-open-btn').addEventListener('click', () => {
      closeDrawers();
      renderCheckoutSummary();
      document.getElementById('checkout-backdrop').hidden = false;
      document.body.style.overflow = 'hidden';
    });

    document.getElementById('cust-gov').addEventListener('change', renderCheckoutSummary);

    // تأكيد الطلب
    const initialCheckoutHTML = document.getElementById('checkout-content').innerHTML;
    document.getElementById('checkout-backdrop').addEventListener('submit', (e) => {
      if (e.target.id !== 'checkout-form') return;
      e.preventDefault();
      const name = document.getElementById('cust-name').value.trim();
      const ref = `NSJ-${Math.floor(100000 + Math.random() * 900000)}`;
      const { total } = calcTotals(document.getElementById('cust-gov').value);

      document.getElementById('checkout-content').innerHTML = `
        <div class="order-success">
          <div class="order-success-mark">✓</div>
          <h2 class="checkout-title">تم استلام طلبك بنجاح</h2>
          <p class="checkout-sub">شكراً لك يا <span id="order-cust-name"></span>، سيتواصل معك فريق نَسِيج لتأكيد موعد التوصيل خلال ساعات قليلة.</p>
          <div class="order-ref">${ref}</div>
          <p style="font-size:0.9rem;color:var(--ink-muted);margin-bottom:1.5rem">إجمالي الطلب: <strong>${formatEGP(total)}</strong></p>
          <button type="button" class="btn btn-primary" id="order-done-btn">العودة للتسوق</button>
        </div>
      `;
      document.getElementById('order-cust-name').textContent = name;

      state.cart = [];
      state.promoCode = null;
      saveState();
      renderBadges();
      renderCart();

      document.getElementById('order-done-btn').addEventListener('click', () => {
        closeModals();
        document.getElementById('checkout-content').innerHTML = initialCheckoutHTML;
        document.getElementById('cust-gov').addEventListener('change', renderCheckoutSummary);
      });
    });

    // النشرة البريدية
    document.getElementById('newsletter-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = document.getElementById('newsletter-email');
      emailInput.value = '';
      showToast('شكراً لاشتراكك! كود الخصم الخاص بك: NASEEJ10');
    });

    // ظل الهيدر عند التمرير وإغلاق النوافذ بزر Escape
    window.addEventListener('scroll', () => {
      document.getElementById('site-header').classList.toggle('scrolled', window.scrollY > 12);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeDrawers();
        closeModals();
      }
    });
  }

  // التهيئة
  loadState();
  bindEvents();
  renderBadges();
  renderProducts();
})();

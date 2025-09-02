/* =========================================================
  株式会社 Sample HP — main.js（マルチページ共通）
  ・SPハンバーガー
  ・現在ページのナビ強調
  ・ホーム限定：ヒーロースライダー
  ・ニュース描画（ホーム6件／一覧全件）
  ・お問い合わせフォームの簡易バリデーション
========================================================= */
(function(){
  const $ = (sel, root=document) => root.querySelector(sel);
  const $$ = (sel, root=document) => Array.from(root.querySelectorAll(sel));

  document.addEventListener('DOMContentLoaded', () => {
    initMenu();
    markActiveNav();
    initHeroSlider();
    renderNewsLists();
    initForm();
  });

  // ===== ハンバーガー =====
  function initMenu(){
    const hamburger = $('#hamburger');
    const nav = $('#global-nav');
    if(!hamburger || !nav) return;
    hamburger.addEventListener('click', ()=>{
      const expanded = hamburger.getAttribute('aria-expanded') === 'true';
      hamburger.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('open');
    });
    $$('#global-nav a').forEach(a=> a.addEventListener('click', ()=>{
      hamburger.setAttribute('aria-expanded','false');
      nav.classList.remove('open');
    }));
  }

  // ===== 現在ページのナビ強調 =====
  function markActiveNav(){
    const here = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
    $$('#global-nav a.nav-link').forEach(a=>{
      const href = (a.getAttribute('href') || '').split('/').pop().toLowerCase();
      if(href === here) a.classList.add('is-active');
    });
  }

  // ===== ヒーロースライダー（ホームだけ存在） =====
  function initHeroSlider(){
    const container = $('#hero-slider');
    if(!container) return;
    const slides = $$('#hero-slider .hero-slide');
    if(slides.length <= 1) return;
    let idx = 0;
    setInterval(()=>{
      slides[idx].classList.remove('is-active');
      idx = (idx + 1) % slides.length;
      slides[idx].classList.add('is-active');
    }, 5200);
  }

  // ===== NEWS描画 =====
  function formatDate(iso){
    const d = new Date(iso + 'T00:00:00');
    const y = d.getFullYear();
    const m = String(d.getMonth()+1).padStart(2,'0');
    const da = String(d.getDate()).padStart(2,'0');
    return `${y}.${m}.${da}`;
  }

  function renderNewsLists(){
    const news = window.NEWS || [];
    const homeList = $('#news-list-home');
    const listPage = $('#news-list');

    if(homeList && news.length){
      const latest = news.slice(0,6);
      homeList.innerHTML = latest.map(item => `
        <li class="news-item">
          <time class="news-date" datetime="${item.date}">${formatDate(item.date)}</time>
          <a class="news-title" href="${item.url}">${item.title}</a>
        </li>
      `).join('');
    }
    if(listPage && news.length){
      listPage.innerHTML = news.map(item => `
        <li class="news-item">
          <time class="news-date" datetime="${item.date}">${formatDate(item.date)}</time>
          <a class="news-title" href="${item.url}">${item.title}</a>
        </li>
      `).join('');
    }
  }

  // ===== お問い合わせフォーム =====
  function initForm(){
    const form = $('#contact-form');
    const status = $('#form-status');
    if(!form) return;
    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      if(!status) return;
      status.textContent = '';

      const data = new FormData(form);
      const name = data.get('name')?.toString().trim();
      const email = data.get('email')?.toString().trim();
      const message = data.get('message')?.toString().trim();
      const agree = data.get('agree');

      if(!name || !email || !message || !agree){
        status.textContent = '必須項目（※）と同意チェックを入力してください。';
        return;
      }
      // 実運用では fetch などで送信
      status.textContent = '送信しました。ご入力ありがとうございます。（サンプルのため実送信は行いません）';
      form.reset();
    });
  }
})();
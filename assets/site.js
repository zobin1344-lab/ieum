// 이음 — 공통 스크립트 (헤더/푸터, 카드, 신청 모달, 폼 제출)

const won = (n) => n.toLocaleString('ko-KR') + '원';

const NAV = [
  { key: 'about', label: '이음 소개', href: 'index.html#about' },
  { key: 'artisans', label: '장인', href: 'artisans.html' },
  { key: 'programs', label: '체험·작품', href: 'programs.html' },
  { key: 'apprentice', label: '전수 신청', href: 'apprentice.html' },
];

function renderHeader() {
  const el = document.getElementById('site-header');
  if (!el) return;
  const active = el.dataset.active;
  const links = NAV.map((n) => `
    <a href="${n.href}" class="relative py-2 text-[15px] font-medium ${active === n.key ? 'text-ink' : 'text-ink-soft hover:text-ink'} focus-visible:outline-2 focus-visible:outline-juhong rounded">
      ${n.label}${active === n.key ? '<span class="absolute -bottom-0.5 left-0 right-0 h-[2px] bg-juhong rounded"></span>' : ''}
    </a>`).join('');

  el.outerHTML = `
  <header class="sticky top-0 z-50 bg-hanji/85 backdrop-blur-md border-b border-ink/10">
    <div class="mx-auto max-w-site px-5 md:px-8 h-16 md:h-[72px] flex items-center justify-between">
      <a href="index.html" class="flex items-center gap-2.5 rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-juhong" aria-label="이음 홈">
        <img src="assets/logo-mark.png" alt="" class="logo-mark h-10 w-auto md:h-11">
        <span class="font-display text-2xl font-bold tracking-tight">이음</span>
        <span class="hidden sm:inline font-display text-sm text-ink-faint pt-1">二音</span>
      </a>
      <nav class="hidden md:flex items-center gap-8" aria-label="주 메뉴">${links}</nav>
      <div class="flex items-center gap-2">
        <a href="match.html" class="btn btn-primary btn-sm hidden sm:inline-flex">나에게 맞는 장인 찾기</a>
        <button id="menu-toggle" class="md:hidden btn btn-ghost btn-sm !px-3" aria-expanded="false" aria-controls="mobile-menu" aria-label="메뉴 열기">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        </button>
      </div>
    </div>
    <div id="mobile-menu" class="md:hidden hidden border-t border-ink/10 bg-hanji">
      <nav class="px-5 py-4 flex flex-col gap-1" aria-label="모바일 메뉴">
        ${NAV.map((n) => `<a href="${n.href}" class="py-3 text-lg font-medium ${active === n.key ? 'text-juhong' : ''}">${n.label}</a>`).join('')}
        <a href="match.html" class="btn btn-primary mt-3">나에게 맞는 장인 찾기</a>
      </nav>
    </div>
  </header>`;

  const toggle = document.getElementById('menu-toggle');
  const menu = document.getElementById('mobile-menu');
  toggle?.addEventListener('click', () => {
    const open = menu.classList.toggle('hidden') === false;
    toggle.setAttribute('aria-expanded', String(open));
  });
}

function renderFooter() {
  const el = document.getElementById('site-footer');
  if (!el) return;
  el.outerHTML = `
  <footer class="mt-24 bg-ink text-hanji/80">
    <div class="mx-auto max-w-site px-5 md:px-8 py-14 grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
      <div>
        <div class="flex items-center gap-3">
          <span class="font-display text-3xl font-bold text-hanji">이음</span>
          <span class="font-display text-hanji/50">二音</span>
        </div>
        <p class="mt-4 max-w-sm leading-relaxed text-[15px]">장인의 손에서 다음 세대의 손으로.<br>사라져 가는 무형유산을 사고, 체험하고, 배우는 곳.</p>
      </div>
      <div>
        <p class="font-semibold text-hanji mb-3">둘러보기</p>
        <ul class="space-y-2 text-[15px]">
          ${NAV.map((n) => `<li><a class="hover:text-hanji focus-visible:outline-2 focus-visible:outline-juhong rounded" href="${n.href}">${n.label}</a></li>`).join('')}
          <li><a class="hover:text-hanji focus-visible:outline-2 focus-visible:outline-juhong rounded" href="match.html">매칭 상담</a></li>
        </ul>
      </div>
      <div>
        <p class="font-semibold text-hanji mb-3">문의</p>
        <ul class="space-y-2 text-[15px]">
          <li>hello@ieum.example</li>
          <li>평일 10:00 – 18:00</li>
        </ul>
      </div>
    </div>
    <div class="border-t border-hanji/10">
      <div class="mx-auto max-w-site px-5 md:px-8 py-5 text-xs text-hanji/50 flex flex-col sm:flex-row gap-2 justify-between">
        <span>© 2026 이음. 무형유산 장인 연결 플랫폼.</span>
        <span>현재 소개된 장인·작품 정보는 예시입니다.</span>
      </div>
    </div>
  </footer>`;
}

/* ---------- 카드 렌더러 ---------- */
function artisanCard(a) {
  return `
  <a href="artisan.html?id=${a.id}" class="card group block reveal">
    <div class="relative aspect-[4/5] overflow-hidden bg-paper">
      <img src="${a.image}" alt="${a.title} ${a.name}" class="card-img w-full h-full object-cover" loading="lazy">
      <span class="absolute top-4 left-4 rounded-full bg-hanji/90 px-3 py-1 text-xs font-semibold">${a.craft}</span>
      ${a.apprentice.open ? `<span class="absolute top-4 right-4 rounded-full bg-juhong px-3 py-1 text-xs font-semibold text-white">전수생 모집 ${a.apprentice.slots}명</span>` : ''}
    </div>
    <div class="p-5 md:p-6">
      <p class="text-sm text-ink-faint">${a.city} · 경력 ${a.years}년</p>
      <h3 class="font-display text-2xl font-bold mt-1">${a.name} <span class="text-base font-semibold text-ink-soft">${a.title}</span></h3>
      <p class="mt-3 text-[15px] leading-relaxed text-ink-soft">${a.tagline}</p>
    </div>
  </a>`;
}

function experienceCard(e) {
  const a = getArtisan(e.artisanId);
  return `
  <article class="card flex flex-col reveal">
    <div class="relative aspect-[4/3] overflow-hidden bg-paper">
      <img src="${e.image}" alt="${e.title}" class="w-full h-full object-cover" loading="lazy">
      <span class="absolute top-4 left-4 rounded-full ${e.kind === 'course' ? 'bg-jjok text-white' : 'bg-hanji/90'} px-3 py-1 text-xs font-semibold">${e.kind === 'course' ? '정규 과정' : '원데이'}</span>
    </div>
    <div class="p-5 md:p-6 flex flex-col flex-1">
      <a href="artisan.html?id=${a.id}" class="text-sm text-ink-faint hover:text-juhong rounded focus-visible:outline-2 focus-visible:outline-juhong">${a.title} ${a.name} · ${a.city}</a>
      <h3 class="font-display text-xl font-bold mt-1">${e.title}</h3>
      <dl class="mt-4 grid grid-cols-2 gap-y-2 text-sm">
        <dt class="text-ink-faint">소요 시간</dt><dd>${e.duration}</dd>
        <dt class="text-ink-faint">일정</dt><dd>${e.schedule}</dd>
        <dt class="text-ink-faint">정원</dt><dd>최대 ${e.capacity}명 · ${e.level}</dd>
      </dl>
      <div class="mt-auto pt-5 flex items-center justify-between gap-3">
        <p class="font-display text-xl font-bold">${won(e.price)}</p>
        <button class="btn btn-ink btn-sm" data-apply="experience" data-item="${e.id}">체험 신청</button>
      </div>
    </div>
  </article>`;
}

function workCard(w) {
  const a = getArtisan(w.artisanId);
  return `
  <article class="card flex flex-col reveal">
    <div class="relative aspect-square overflow-hidden bg-paper">
      <img src="${w.image}" alt="${w.title}" class="w-full h-full object-cover" loading="lazy">
      ${w.madeToOrder ? '<span class="absolute top-4 left-4 rounded-full bg-hanji/90 px-3 py-1 text-xs font-semibold">주문 제작</span>' : ''}
    </div>
    <div class="p-5 md:p-6 flex flex-col flex-1">
      <a href="artisan.html?id=${a.id}" class="text-sm text-ink-faint hover:text-juhong rounded focus-visible:outline-2 focus-visible:outline-juhong">${a.title} ${a.name}</a>
      <h3 class="font-display text-xl font-bold mt-1">${w.title}</h3>
      <p class="mt-2 text-sm text-ink-soft">${w.leadTime}</p>
      <div class="mt-auto pt-5 flex items-center justify-between gap-3">
        <p class="font-display text-xl font-bold">${won(w.price)}</p>
        <button class="btn btn-ink btn-sm" data-apply="order" data-item="${w.id}">주문 신청</button>
      </div>
    </div>
  </article>`;
}

/* ---------- 폼 제출 ----------
   미리보기 모드: 신청 내용을 어디에도 저장·전송하지 않습니다.
   실제 접수를 시작하려면 Supabase 등을 연결하고 PREVIEW_MODE 를 false 로 바꾸세요. */
const PREVIEW_MODE = true;

async function submitApplication(table, payload) {
  // TODO: 실제 저장소(Supabase 등) 연결 시 이 함수만 교체
  await new Promise((r) => setTimeout(r, 700));
  return { ok: true };
}

function formToObject(form) {
  const data = {};
  new FormData(form).forEach((v, k) => {
    if (data[k] !== undefined) data[k] = [].concat(data[k], v);
    else data[k] = v;
  });
  return data;
}

function validateForm(form) {
  let firstInvalid = null;
  form.querySelectorAll('[required]').forEach((f) => {
    const ok = f.type === 'checkbox' ? f.checked : f.checkValidity();
    f.setAttribute('aria-invalid', ok ? 'false' : 'true');
    if (!ok && !firstInvalid) firstInvalid = f;
  });
  if (firstInvalid) firstInvalid.focus();
  return !firstInvalid;
}

/* ---------- 신청 모달 (체험 / 주문) ---------- */
function openApplyModal(type, itemId) {
  const item = type === 'experience' ? EXPERIENCES.find((e) => e.id === itemId) : WORKS.find((w) => w.id === itemId);
  if (!item) return;
  const a = getArtisan(item.artisanId);
  const isExp = type === 'experience';

  const wrap = document.createElement('div');
  wrap.className = 'modal-backdrop flex items-end sm:items-center justify-center p-0 sm:p-6';
  wrap.innerHTML = `
    <div class="modal-panel w-full sm:max-w-lg max-h-[92vh] overflow-y-auto bg-hanji rounded-t-3xl sm:rounded-3xl shadow-lift" role="dialog" aria-modal="true" aria-labelledby="apply-title">
      <div class="sticky top-0 bg-hanji/95 backdrop-blur px-6 pt-6 pb-4 border-b border-ink/10 flex items-start justify-between gap-4">
        <div>
          <p class="text-sm text-juhong font-semibold">${isExp ? '체험 신청' : '주문 신청'}</p>
          <h2 id="apply-title" class="font-display text-2xl font-bold mt-1">${item.title}</h2>
          <p class="text-sm text-ink-soft mt-1">${a.title} ${a.name} · ${won(item.price)}${isExp ? ' / 1인' : ''}</p>
        </div>
        <button type="button" class="btn btn-ghost btn-sm !px-2.5" data-close aria-label="닫기">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>
        </button>
      </div>
      <form class="px-6 py-6 space-y-5" novalidate>
        <div class="grid sm:grid-cols-2 gap-4">
          <div><label class="field-label" for="ap-name">이름<span class="req">*</span></label><input id="ap-name" name="name" class="input" required autocomplete="name"></div>
          <div><label class="field-label" for="ap-phone">연락처<span class="req">*</span></label><input id="ap-phone" name="phone" type="tel" class="input" required placeholder="010-0000-0000" pattern="[0-9\\-\\s]{9,14}" autocomplete="tel"></div>
        </div>
        <div><label class="field-label" for="ap-email">이메일</label><input id="ap-email" name="email" type="email" class="input" autocomplete="email"></div>
        ${isExp ? `
        <div class="grid sm:grid-cols-2 gap-4">
          <div><label class="field-label" for="ap-date">희망 날짜<span class="req">*</span></label><input id="ap-date" name="preferred_date" type="date" class="input" required></div>
          <div><label class="field-label" for="ap-people">인원<span class="req">*</span></label><input id="ap-people" name="people" type="number" min="1" max="${item.capacity}" value="1" class="input" required></div>
        </div>
        <p class="text-xs text-ink-faint -mt-2">${item.schedule} 진행 · 최대 ${item.capacity}명</p>` : `
        <div><label class="field-label" for="ap-qty">수량<span class="req">*</span></label><input id="ap-qty" name="quantity" type="number" min="1" value="1" class="input" required></div>
        <p class="text-xs text-ink-faint -mt-2">${item.leadTime}</p>`}
        <div><label class="field-label" for="ap-msg">${isExp ? '요청 사항' : '요청 사항 (크기, 각인, 배송 희망일 등)'}</label><textarea id="ap-msg" name="message" class="input" placeholder="자유롭게 적어주세요"></textarea></div>
        <label class="flex items-start gap-2.5 text-sm text-ink-soft cursor-pointer">
          <input type="checkbox" name="agree" class="mt-0.5 accent-[#B8432B]" required>
          <span>개인정보 수집·이용(이름, 연락처, 이메일 — 신청 처리 목적, 처리 완료 후 1년 보관)에 동의합니다. <span class="text-juhong">*</span></span>
        </label>
        <div class="rounded-xl bg-paper/70 px-4 py-3 text-sm text-ink-soft leading-relaxed">
          신청서를 확인한 뒤 이음 매니저가 장인님과 일정을 조율해 <b>24시간 안에</b> 연락드립니다. 결제는 확정 후 안내해 드려요.
        </div>
        <button type="submit" class="btn btn-primary w-full !py-4">${isExp ? '체험 신청하기' : '주문 신청하기'}</button>
      </form>
    </div>`;

  document.body.appendChild(wrap);
  document.body.style.overflow = 'hidden';
  requestAnimationFrame(() => wrap.classList.add('is-open'));
  const lastFocus = document.activeElement;
  wrap.querySelector('#ap-name').focus();

  const close = () => {
    wrap.classList.remove('is-open');
    document.body.style.overflow = '';
    setTimeout(() => wrap.remove(), 220);
    lastFocus?.focus();
    document.removeEventListener('keydown', onKey);
  };
  const onKey = (e) => { if (e.key === 'Escape') close(); };
  document.addEventListener('keydown', onKey);
  wrap.addEventListener('click', (e) => { if (e.target === wrap || e.target.closest('[data-close]')) close(); });

  const form = wrap.querySelector('form');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!validateForm(form)) return;
    const btn = form.querySelector('[type=submit]');
    btn.disabled = true; btn.textContent = '보내는 중…';
    const data = formToObject(form);
    delete data.agree;
    const res = await submitApplication(isExp ? 'experience_bookings' : 'orders', {
      ...data, item_id: item.id, item_title: item.title, artisan_id: a.id,
    });
    if (res.ok) {
      form.outerHTML = successBlock(isExp ? '체험 신청이 접수되었어요' : '주문 신청이 접수되었어요', `${a.name} 장인님과 일정을 확인한 뒤 24시간 안에 연락드릴게요.`);
      wrap.querySelector('[data-done]')?.addEventListener('click', close);
    } else {
      btn.disabled = false; btn.textContent = '다시 시도하기';
      alert('전송 중 문제가 생겼어요. 잠시 후 다시 시도해 주세요.');
    }
  });
}

function successBlock(title, body, extra = '') {
  if (PREVIEW_MODE) {
    title = '미리보기 사이트예요';
    body = '작성해 주셔서 고마워요. 지금은 정식 오픈 전이라 <b class="text-ink">신청 내용이 실제로 접수되지 않았어요.</b><br>바로 문의하고 싶으시면 hello@ieum.example 로 연락해 주세요.';
  }
  return `
  <div class="px-6 py-12 text-center">
    <span class="seal mx-auto">${PREVIEW_MODE ? '미리<br>보기' : '접수<br>완료'}</span>
    <h3 class="font-display text-2xl font-bold mt-6">${title}</h3>
    <p class="mt-3 text-ink-soft leading-relaxed">${body}</p>
    ${extra}
    <button type="button" class="btn btn-ink mt-8" data-done>확인</button>
  </div>`;
}

/* ---------- 초기화 ---------- */
function initReveal() {
  const els = document.querySelectorAll('.reveal:not(.is-in)');
  if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('is-in')); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
  }, { rootMargin: '0px 0px -8% 0px' });
  els.forEach((e) => io.observe(e));
}

document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-apply]');
  if (btn) openApplyModal(btn.dataset.apply, btn.dataset.item);
});

document.addEventListener('DOMContentLoaded', () => {
  renderHeader();
  renderFooter();
  initReveal();
});

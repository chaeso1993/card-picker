(() => {
'use strict';

/* ---------- 저장 ---------- */
const KEY = 'cardpicker:data';
const IMG = id => 'cardpicker:img:' + id;
const clone = o => JSON.parse(JSON.stringify(o));
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } },
  del(k) { try { localStorage.removeItem(k); } catch (e) { /* 무시 */ } }
};
function load() {
  const raw = store.get(KEY);
  if (raw) { try { const d = JSON.parse(raw); if (d && d.cards) return d; } catch (e) { /* 기본값 사용 */ } }
  return clone(window.DEFAULT_DATA);
}
let D = load();
// 앱 업데이트로 새 업종이 생기면, 저장된 데이터에도 같은 자리에 넣어준다 (사용자가 바꾼 내용은 유지).
function migrate() {
  let added = false;
  if (!Array.isArray(D.favs)) { D.favs = []; added = true; }
  // 케이뱅크 ONE 혜택을 369 캐시백으로 바꾼 기본값을 한 번 반영 (직접 고친 카드는 건드리지 않음).
  if (!D.patchK369) {
    const c = D.cards.find(x => x.id === 'kbank'), def = window.DEFAULT_DATA.cards.find(x => x.id === 'kbank');
    if (c && def && c.rules.some(r => r.id === 'kbank1')) { ['rules', 'info', 'warn', 'until'].forEach(k => { c[k] = clone(def[k]); }); }
    D.patchK369 = true; added = true;
  }
  // 케이뱅크는 회사에 두고 점심에만 쓰므로 '회사 점심' 업종에서만 추천한다.
  if (!D.patchWork) {
    const c = D.cards.find(x => x.id === 'kbank'), def = window.DEFAULT_DATA.cards.find(x => x.id === 'kbank');
    const r = c && c.rules.find(x => x.id === 'k369');
    if (r && !(r.cats || []).length && !(r.merchants || []).length) { r.cats = ['work']; c.info = clone(def.info); }
    D.patchWork = true; added = true;
  }
  // 혜택을 골라 쓰는 카드(택1)에 선택지를 붙인다. 지금 쓰는 혜택 내용은 그대로 둔다.
  for (const def of window.DEFAULT_DATA.cards) {
    const c = D.cards.find(x => x.id === def.id);
    if (!c || !def.opts || c.opts) continue;
    c.opts = clone(def.opts); c.optSel = def.optSel; syncOpt(c); added = true;
  }
  // 카카오뱅크 혜택팩 가맹점을 한 번 추가 (지운 가맹점을 되살리지 않도록 한 번만).
  if (!D.patchKakaoM) {
    const ids = ['mega', 'paik', 'compose', 'mammoth', 'naverplus', 'cwow', 'bclub', 'daiso', 'oliveyoung', 'market', 'gym', 'hospital', 'academy', 'pharmacy', 'kyobo', 'cgv'];
    for (const m of window.DEFAULT_DATA.merchants) if (ids.includes(m.id) && !D.merchants.some(x => x.id === m.id)) D.merchants.push(clone(m));
    D.patchKakaoM = true; added = true;
  }
  // 추천 대기 화면에 보이는 카드별 한 줄 특징을 한 번 채운다.
  if (!D.patchTags) {
    for (const c of D.cards) {
      const def = window.DEFAULT_DATA.cards.find(x => x.id === c.id);
      if (!def) continue;
      if (!c.tag) c.tag = def.tag || '';
      if (c.opts && def.opts) for (const o of c.opts) { const d = def.opts.find(x => x.id === o.id); if (d && !o.tag) o.tag = d.tag; }
      const cur = c.opts && c.opts.find(o => o.id === c.optSel); if (cur && cur.tag) c.tag = cur.tag;
    }
    D.patchTags = true; added = true;
  }
  // 토스의 기부 캐시백은 쓰지 않으니 선택지에서 뺀다.
  if (!D.patchNoDonate) {
    const t = D.cards.find(x => x.id === 'toss');
    if (t && t.opts) {
      if (t.optSel === 'donate') pickOpt(t, 'online');
      t.opts = t.opts.filter(o => o.id !== 'donate');
    }
    D.patchNoDonate = true; added = true;
  }
  // 토스 오프라인 캐시백: 새 가맹점과 혜택 내용을 한 번 반영한다.
  if (!D.patchTossOff) {
    const ids = ['twosome', 'mcd', 'bk', 'lotteria', 'saladie', 'gsfresh', 'lottedept', 'ssgdept', 'hddept', 'ypbooks', 'aladin', 'photoism', 'photogray', 'monomansion', 'harufilm', 'photosig', 'life4cut', 'dontlookup', 'lottecinema', 'megabox', 'mega', 'compose', 'paik', 'daiso', 'kyobo', 'cgv'];
    for (const m of window.DEFAULT_DATA.merchants) if (ids.includes(m.id) && !D.merchants.some(x => x.id === m.id)) D.merchants.push(clone(m));
    const t = D.cards.find(x => x.id === 'toss'), def = window.DEFAULT_DATA.cards.find(x => x.id === 'toss');
    const o = t && t.opts && t.opts.find(x => x.id === 'offline'), d = def.opts.find(x => x.id === 'offline');
    if (o && !o.rules.length) {
      if (t.optSel === 'offline') { t.optSel = ''; Object.assign(o, clone(d)); pickOpt(t, 'offline'); }
      else Object.assign(o, clone(d));
    }
    D.patchTossOff = true; added = true;
  }
  // 케이뱅크 369를 회사 점심 전용에서 풀어, 금액에 따라 어디서나 추천되게 한다.
  if (!D.patchK369Free) {
    const c = D.cards.find(x => x.id === 'kbank'), def = window.DEFAULT_DATA.cards.find(x => x.id === 'kbank');
    const d369 = def.opts.find(o => o.id === 'k369');
    const free = list => (list || []).forEach(r => { if (r.id === 'k369' && (r.cats || []).join() === 'work') delete r.cats; });
    const fixInfo = info => (info || []).map(l => l === '회사 점심 전용으로 추천 (회사에 두고 쓰는 카드)' ? d369.info[0] : l);
    if (c) {
      free(c.rules); const o = c.opts && c.opts.find(x => x.id === 'k369');
      if (o) { free(o.rules); o.info = fixInfo(o.info); if (o.tag === '회사 점심') o.tag = d369.tag; }
      if (c.optSel === 'k369' || !c.opts) { c.info = fixInfo(c.info); if (c.tag === '회사 점심') c.tag = d369.tag; }
    }
    D.patchK369Free = true; added = true;
  }
  // 케이뱅크 혜택 기간 연장(2027-02-28)에 맞춰 설명 문구의 종료일을 고친다. 계산은 종료일 필드만 본다.
  if (!D.patchKbankDate) {
    const c = D.cards.find(x => x.id === 'kbank');
    if (c && c.until === '2027-02-28') {
      const fix = l => (l || []).map(t => t.replace('2026년 12월 31일 종료', '2027년 2월 28일 종료'));
      c.info = fix(c.info); (c.opts || []).forEach(o => { o.info = fix(o.info); });
    }
    D.patchKbankDate = true; added = true;
  }
  // 카드 이름을 [카드사] 이름 형식으로 바꾼 기본값을 한 번 반영 (직접 바꾼 이름은 유지).
  if (!D.patchNames) {
    const old = { toss: '토스카드', kbank: 'ONE 체크', mcheck: 'M CHECK', lotte: '트래블엔로카', kb: '탄탄대로 올쇼핑', kakao: 'The 체크', woori: 'NU 오하체크' };
    for (const c of D.cards) { const def = window.DEFAULT_DATA.cards.find(x => x.id === c.id); if (def && old[c.id] === c.name) c.name = def.name; }
    D.patchNames = true; added = true;
  }
  window.DEFAULT_DATA.cats.forEach((c, i) => {
    if (D.cats.some(x => x.id === c.id)) return;
    const prev = window.DEFAULT_DATA.cats[i - 1];
    const at = prev ? D.cats.findIndex(x => x.id === prev.id) + 1 : 0;
    D.cats.splice(at, 0, clone(c)); added = true;
  });
  // 업종 순서는 앱에서 바꿀 수 없으니 항상 기본 순서를 따른다.
  const order = window.DEFAULT_DATA.cats.map(c => c.id);
  const pos = id => { const i = order.indexOf(id); return i < 0 ? order.length : i; };
  const before = D.cats.map(c => c.id).join();
  D.cats.sort((a, b) => pos(a.id) - pos(b.id));
  if (added || before !== D.cats.map(c => c.id).join()) store.set(KEY, JSON.stringify(D));
}
migrate();
const imgs = {};
for (const c of D.cards) imgs[c.id] = store.get(IMG(c.id)) || '';
// 택1 카드: 지금 고른 혜택의 내용(편집·한도 표시 포함)을 선택지에 되돌려 저장한다.
function syncOpt(c) {
  const o = c.opts && c.opts.find(x => x.id === c.optSel);
  if (o) { o.rules = clone(c.rules); o.info = clone(c.info || []); o.warn = c.warn || ''; o.tag = c.tag || ''; }
}
function pickOpt(c, id) {
  const o = c.opts && c.opts.find(x => x.id === id);
  if (!o || c.optSel === id) return;
  syncOpt(c); c.optSel = id;
  c.rules = clone(o.rules); c.info = clone(o.info || []); c.warn = o.warn || ''; if (o.tag) c.tag = o.tag;
}
function save() { if (!store.set(KEY, JSON.stringify(D))) toast('저장 공간이 부족해요'); }

/* ---------- 상태 ---------- */
const PAYS = [['card', '실물카드'], ['apple', '애플페이'], ['naver', '네이버페이']];
const INIT = { p: 'pub', ch: 'off', reg: 'dom', m: '', c: '', pay: 'card', amt: 0, q: '' };
const S = { tab: 'rec', shown: false, changed: false, anim: false, draft: null, confirm: '', ...INIT };
const today = () => new Date();
const monthKey = () => { const d = today(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'); };
const localDate = () => { const d = today(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };

/* ---------- 도구 ---------- */
const won = n => Math.round(n).toLocaleString('ko-KR') + '원';
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const cssColor = v => /^#[0-9a-f]{3,8}$/i.test(v || '') ? v : '#888888';
const face = c => imgs[c.id] ? `background-image:url('${imgs[c.id]}')` : `background:${cssColor(c.color)}`;
const catName = id => (D.cats.find(x => x.id === id) || {}).name || '';
const merch = id => D.merchants.find(x => x.id === id);
const expired = c => c.until && c.until < localDate();
const usedNow = r => r.used === monthKey();
const uid = p => p + Math.random().toString(36).slice(2, 8);
let toastT;
function toast(msg) {
  let t = document.querySelector('.toast');
  if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
  t.textContent = msg; t.hidden = false;
  clearTimeout(toastT); toastT = setTimeout(() => { t.hidden = true; }, 2200);
}

/* ---------- 계산 ---------- */
function ruleVal(r, c, amt) {
  if (r.channel && r.channel !== S.ch) return null;
  if ((r.region || 'dom') !== 'any' && S.reg !== 'dom') return null;
  if (r.pays && r.pays.length && !r.pays.includes(S.pay)) return null;
  if (r.nopays && r.nopays.includes(S.pay)) return null;
  const ms = r.merchants || [], cs = r.cats || [];
  if ((ms.length || cs.length) && !(ms.includes(S.m) || cs.includes(S.c))) return null;
  let v = 0;
  if (r.type === 'flat') v = amt >= (r.min || 0) ? +r.value || 0 : 0;
  else {
    if (r.min && amt < r.min) v = 0;
    else if (r.type === 'pct') v = amt * ((c.tier && c.tier.on && r.value2) || +r.value || 0) / 100;
    else if (r.type === 'fuel') v = amt / (D.settings.fuelPrice || 1700) * (+r.value || 0);
  }
  if (r.max) v = Math.min(v, r.max);
  return Math.floor(v * (c.pointValue == null ? 1 : c.pointValue));
}
function evalCard(c, amt) {
  const res = { c, v: 0, r: null, notes: [] };
  if (S.pay === 'apple' && !c.apple) return { ...res, out: '애플페이 불가' };
  if (S.reg === 'ovs' && !c.intl) return { ...res, out: '국내전용 카드라 해외 결제 불가' };
  if (expired(c)) return { ...res, out: '혜택 기간 종료, 내 카드에서 갱신 필요' };
  let best = null, bestUsed = null;
  if (!(c.ex || []).includes(S.c)) {
    for (const r of c.rules) {
      const v = ruleVal(r, c, amt);
      if (v === null) continue;
      if (usedNow(r)) { if (!bestUsed || v > bestUsed.v) bestUsed = { v, r }; continue; }
      if (!best || v > best.v) best = { v, r };
    }
  }
  if (best) { res.v = best.v; res.r = best.r; }
  if (bestUsed && bestUsed.v > res.v) res.notes.push(`${bestUsed.r.label} 이번 달 한도 소진`);
  if (c.met && !c.met.on) return { ...res, out: '전월실적 미달' + (res.v > 0 ? ` (충족 시 ${won(res.v)})` : '') };
  if (S.reg === 'ovs') { res.feeAmt = Math.round(amt * (c.fee || 0) / 100); res.v -= res.feeAmt; }
  if ((c.ex || []).includes(S.c)) res.notes.push(`${catName(S.c)} 결제는 혜택 제외`);
  return res;
}
function summary() {
  const m = merch(S.m);
  const place = m ? m.name : catName(S.c);
  return [S.p === 'pub' ? '가족공금' : '개인용돈', S.ch === 'off' ? '오프라인' : '온라인', S.reg === 'dom' ? '국내' : '해외', place, (PAYS.find(x => x[0] === S.pay) || [])[1], S.amt ? won(S.amt) : ''].filter(Boolean).join(' · ');
}

// 자주 쓰는 조건: 사용자가 직접 저장한 조합만 남긴다 (결제 기록은 저장하지 않음).
const FAVK = ['p', 'ch', 'reg', 'm', 'c', 'pay'];
const sameFav = f => FAVK.every(k => (f[k] || '') === (S[k] || ''));
const curFav = () => D.favs.find(sameFav);
function favLabel(f) {
  const m = merch(f.m);
  const bits = [m ? m.name : catName(f.c) || '업종 미선택'];
  if (f.p === 'own') bits.push('용돈');
  if (f.ch === 'on') bits.push('온라인');
  if (f.reg === 'ovs') bits.push('해외');
  if (f.pay !== 'card') bits.push((PAYS.find(x => x[0] === f.pay) || [])[1]);
  return bits.filter(Boolean).join(' · ');
}

/* ---------- 추천 화면 ---------- */
const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5l2.5 5.3 5.8.7-4.3 4 1.1 5.8L12 16.4l-5.1 2.9 1.1-5.8-4.3-4 5.8-.7z"/></svg>';
const rnd = (n, c) => `<span class="rnd" style="--lc:${cssColor(c.color)}" aria-hidden="true">${n}</span>`;
function result() {
  const amt = S.amt || 10000;
  const all = D.cards.filter(c => c.purpose === S.p).map(c => evalCard(c, amt));
  const ok = all.filter(x => !x.out).sort((a, b) => b.v - a.v || (a.c.fee || 0) - (b.c.fee || 0));
  const out = all.filter(x => x.out);
  const top = ok[0];
  let h = '<section class="res" aria-label="추천 결과">';
  if (top) {
    const c = top.c, img = !!imgs[c.id], fg = img ? '#fff' : c.dark ? '#111' : '#fff';
    let line;
    if (top.r) line = `<b>${esc(top.r.label)}</b>${top.r.cap ? ' · ' + esc(top.r.cap) : ''}`;
    else if (S.reg === 'ovs' && !c.fee) line = '<b>해외 결제 수수료 무료</b> · 다른 카드는 수수료만큼 손해예요';
    else line = '조건에 맞는 혜택이 없어서, 손해가 가장 적은 카드예요';
    const tags = [];
    if (S.reg === 'ovs') tags.push(`<span class="tag">해외 수수료 ${c.fee ? '약 ' + esc(c.fee) + '% 차감' : '무료'}</span>`);
    if (c.until) tags.push(`<span class="tag w">${esc(c.until.slice(5).replace('-', '/'))} 혜택 종료</span>`);
    if (c.warn && top.r) tags.push(`<span class="tag w">${esc(c.warn)}</span>`);
    for (const n of top.notes) tags.push(`<span class="tag w">${esc(n)}</span>`);
    if (!S.amt) tags.push('<span class="tag">금액 미입력이라 1만 원 기준</span>');
    h += `<div class="hero ${img ? 'photo' : 'drawn'} ${S.anim ? 'reveal' : ''}" style="${face(c)};color:${fg}" role="img" aria-label="추천 1위 ${esc(c.bank + ' ' + c.name)} 카드">
      <div class="top">${img ? '' : `<span class="bank">${esc(c.bank)}</span>`}<span class="rnd one" aria-hidden="true">1</span></div>
      ${img ? '' : '<div class="chipico"></div>'}</div>
    <div class="who"><div class="id"><h2 class="nm">${esc(c.name)}</h2></div>
      <div class="gain ${top.v > 0 ? '' : 'zero'}"><b>${top.v > 0 ? won(top.v) : '0원'}</b><small>${top.v > 0 ? '혜택' : '혜택 없음'}</small></div></div>
    <p class="why">${line}</p>`;
    if (tags.length) h += `<div class="tags">${tags.join('')}</div>`;
    const capped = top.r && top.r.cap && top.r.cap !== '한도 없음';
    const canFav = S.c || S.m;
    if (capped || canFav) {
      const f = curFav();
      h += `<div class="acts">${canFav ? `<button class="btn fav" data-act="fav" aria-pressed="${!!f}">${STAR}${f ? '조건 저장됨' : '이 조건 저장'}</button>` : ''}${capped ? `<button class="btn" data-used="${esc(c.id)}|${esc(top.r.id)}">이 혜택 한도 다 씀</button>` : ''}</div>`;
    }
  } else h += '<p class="why">조건에 맞는 카드가 없어요. 결제수단이나 국내/해외 선택을 바꿔보세요.</p>';
  if (ok.length > 1) h += '<div class="runners">' + ok.slice(1).map((x, i) => {
    const sub = x.notes[0] || (x.r && x.v > 0 ? x.r.label : x.r ? '이 금액엔 혜택 없음' : (x.feeAmt ? '해외 수수료 ' + won(x.feeAmt) : '해당 혜택 없음'));
    return `<div class="row">${rnd(i + 2, x.c)}<span class="sw" style="${face(x.c)}"></span><div class="t"><div><span class="vh">${i + 2}위 </span>${esc(x.c.name)}</div><div>${esc(sub)}</div></div><span class="v ${x.v <= 0 ? 'neg' : ''}">${x.v > 0 ? won(x.v) : x.v < 0 ? '−' + won(-x.v) : '0원'}</span></div>`;
  }).join('') + '</div>';
  if (out.length) h += `<details><summary>추천에서 제외된 카드 ${out.length}장</summary>${out.map(x => `<div class="ex"><span>${esc(x.c.name)}</span><span>${esc(x.out)}</span></div>`).join('')}</details>`;
  return h + '</section>';
}
function peek() {
  const cs = D.cards.filter(c => c.purpose === S.p);
  const note = c => expired(c) ? '혜택 기간 종료' : c.met && !c.met.on ? '실적 미달' : '';
  return `<div class="peek"><p>${S.changed ? '<b>조건이 바뀌었어요</b> 추천 보기를 누르면 다시 골라드려요' : `<b>${S.p === 'pub' ? '가족공금' : '개인용돈'} 카드 ${cs.length}장</b>`}</p>
  <ul class="deck">${cs.map(c => { const n = note(c); return `<li class="${n ? 'off' : ''}"><span class="mini" style="${face(c)}" role="img" aria-label="${esc(c.name)}"></span><span class="tg">${esc(n || c.tag || (c.rules[0] || {}).label || '')}</span></li>`; }).join('')}</ul></div>`;
}
// 검색 결과·업종 칩만 다시 그린다. 검색창은 그대로 두어야 한글 조합(iOS 키보드)이 깨지지 않는다.
function qres() {
  const q = S.q.trim().toLowerCase();
  const shown = D.cats.filter(c => !c.hidden);
  const found = q ? D.merchants.filter(x => x.name.toLowerCase().includes(q)) : D.merchants.filter(x => x.cat === S.c);
  return `${q ? '' : `<div class="grid3">${shown.map(c => `<button data-k="c" data-v="${esc(c.id)}" aria-pressed="${S.c === c.id}">${esc(c.name)}</button>`).join('')}</div>`}
      ${q || (S.c && found.length) ? `<div class="subpick"><div class="subh">${q ? '검색 결과' : esc(catName(S.c)) + ' 가맹점'} <span>선택</span></div><div class="chips sub">${found.map(x => `<button data-k="m" data-v="${esc(x.id)}" aria-pressed="${S.m === x.id}">${esc(x.name)}</button>`).join('') || '<span class="tag">검색 결과가 없어요. 업종만 골라도 돼요</span>'}</div></div>` : ''}`;
}
function rec() {
  const seg = (k, opts) => `<div class="seg" style="--n:${opts.length}" role="group">${opts.map(([v, t]) => `<button data-k="${k}" data-v="${v}" aria-pressed="${S[k] === v}">${t}</button>`).join('')}</div>`;
  const pays = PAYS.filter(([v]) => S.ch === 'on' || v !== 'naver');
  const q = S.q.trim().toLowerCase();
  const shown = D.cats.filter(c => !c.hidden);
  const found = q ? D.merchants.filter(x => x.name.toLowerCase().includes(q)) : D.merchants.filter(x => x.cat === S.c);
  const exp = D.cards.filter(expired);
  const how = [S.ch === 'off' ? '오프라인' : '온라인', S.reg === 'dom' ? '국내' : '해외', (PAYS.find(x => x[0] === S.pay) || [])[1]].join(' · ');
  const place = merch(S.m) ? merch(S.m).name : catName(S.c);
  const favs = D.favs;
  return `${exp.length ? `<div class="banner">${exp.map(c => esc(c.bank + ' ' + c.name)).join(', ')} 혜택 기간이 끝났어요. 내 카드에서 새 혜택으로 고쳐주세요.</div>` : ''}
  <div class="head"><h1>어떤 카드로 낼까요?</h1><button class="txtbtn" data-act="reset">처음부터</button></div>
  ${favs.length ? `<div class="favs" role="group" aria-label="자주 쓰는 조건">${favs.map(f => `<button data-fav="${esc(f.id)}" aria-pressed="${S.shown && sameFav(f)}">${STAR}${esc(favLabel(f))}</button>`).join('')}</div>` : ''}
  ${S.shown ? result() : peek()}
  <section class="route" aria-label="결제 조건">
    <div class="stop done line"><span class="lb">어떤 돈으로</span>${seg('p', [['pub', '가족공금'], ['own', '개인용돈']])}</div>
    <div class="stop done"><button class="more" data-act="more" aria-expanded="${!!S.more}"><span class="lb">결제 방법</span><span class="val">${how}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>
      ${S.more ? `<div class="morebox">${seg('ch', [['off', '오프라인'], ['on', '온라인']])}${seg('reg', [['dom', '국내'], ['ovs', '해외']])}${seg('pay', pays)}</div>` : ''}</div>
    <div class="stop xfer ${S.c ? 'done' : ''}"><label class="lb" for="qs">업종 또는 가맹점${place ? ` <span class="val">${esc(place)}</span>` : ''}</label>
      <input id="qs" class="search" type="search" placeholder="가맹점 검색 (예: 쿠팡, CU)" value="${esc(S.q)}" autocomplete="off" enterkeyhint="search">
      <div id="qres">${qres()}</div></div>
    <div class="stop ${S.amt ? 'done' : ''}"><label class="lb" for="amt">금액 <span class="opt">선택 · 비우면 1만 원 기준</span></label><div class="amtbox"><input id="amt" inputmode="numeric" value="${S.amt ? S.amt.toLocaleString('ko-KR') : ''}" placeholder="0" autocomplete="off"><span>원</span></div>
      <div class="chips quick">${[5000, 10000, 30000, 50000, 100000].map(v => `<button data-k="amt" data-v="${v}" aria-pressed="${S.amt === v}">${v >= 10000 ? v / 10000 + '만' : v / 1000 + '천'}</button>`).join('')}</div></div>
  </section>`;
}

/* ---------- 내 카드 ---------- */
function cards() {
  const group = (p, t) => {
    const cs = D.cards.filter(c => c.purpose === p);
    return `<div class="grp">${t} · ${cs.length}장</div>` + cs.map(c => {
      const st = c.met ? `<div class="ctl"><span>${esc(c.met.label)} 충족</span><input type="checkbox" class="tog" data-met="${esc(c.id)}" ${c.met.on ? 'checked' : ''} aria-label="${esc(c.name)} 전월실적 충족"></div>` : '';
      const op = c.opts ? `<div class="optpick"><div class="optlb">사용 중인 혜택</div><div class="seg" style="--n:${c.opts.length}" role="group" aria-label="${esc(c.name)} 혜택 선택">${c.opts.map(o => `<button data-opt="${esc(c.id)}|${esc(o.id)}" aria-pressed="${c.optSel === o.id}">${esc(o.label)}</button>`).join('')}</div></div>` : '';
      const tr = c.tier ? `<div class="ctl"><span>${esc(c.tier.label)}</span><input type="checkbox" class="tog" data-tier="${esc(c.id)}" ${c.tier.on ? 'checked' : ''} aria-label="${esc(c.name)} 상위 구간"></div>` : '';
      const capped = c.rules.filter(r => r.cap && r.cap !== '한도 없음');
      const rl = capped.length ? `<div class="rules">${capped.map(r => `<div class="ctl"><span>${esc(r.label)} <span class="muted">한도 다 씀</span></span><input type="checkbox" class="tog" data-rused="${esc(c.id)}|${esc(r.id)}" ${usedNow(r) ? 'checked' : ''} aria-label="${esc(r.label)} 이번 달 한도 소진"></div>`).join('')}</div>` : '';
      return `<div class="card"><div class="hd"><span class="sw" style="${face(c)}"></span><b>${esc(c.name)}</b><span class="tag">${c.apple ? '애플페이 가능' : '애플페이 불가'}</span></div>
        <ul>${(c.info || []).map(i => `<li>${esc(i)}</li>`).join('')}${expired(c) ? '<li style="color:var(--warn)">혜택 기간이 끝났어요. 편집에서 고쳐주세요</li>' : ''}</ul>
        ${op}${st}${tr}${rl}
        <div class="ctl"><span class="muted">카드 이미지</span><span class="btns">${imgs[c.id] ? `<button class="btn" data-imgdel="${esc(c.id)}">삭제</button>` : ''}<label class="btn">${imgs[c.id] ? '변경' : '사진 등록'}<input type="file" accept="image/*" data-img="${esc(c.id)}"></label><button class="btn" data-edit="${esc(c.id)}">편집</button></span></div></div>`;
    }).join('');
  };
  return `<h1>내 카드</h1><p class="why muted">실적 상태와 한도 소진은 바로 추천에 반영돼요. 한도 소진 표시는 매달 1일에 자동으로 풀려요. 카드 앱의 카드 화면을 캡처해서 등록하면 실제 카드 모양으로 보여요.</p>
  ${group('pub', '가족공금')}${group('own', '개인용돈')}
  <button class="btn wide" data-act="newcard" style="margin-top:8px">카드 추가</button>`;
}

/* ---------- 카드 편집 ---------- */
const field = (label, path, val, type = 'text', extra = '') => `<div class="field"><label for="f-${esc(path)}">${label}</label><input id="f-${esc(path)}" data-path="${esc(path)}" data-type="${type === 'number' ? 'num' : 'str'}" type="${type}" value="${esc(val == null ? '' : val)}" ${type === 'number' ? 'inputmode="decimal" step="any"' : ''} ${extra}></div>`;
const select = (label, path, val, opts) => `<div class="field"><label for="f-${esc(path)}">${label}</label><select id="f-${esc(path)}" data-path="${esc(path)}" data-type="str">${opts.map(([v, t]) => `<option value="${v}" ${(val || '') === v ? 'selected' : ''}>${t}</option>`).join('')}</select></div>`;
const check = (label, path, on) => `<label class="check"><span>${label}</span><input type="checkbox" class="tog" data-path="${esc(path)}" data-type="bool" ${on ? 'checked' : ''}></label>`;
const pick = (path, list, sel) => `<div class="chips sm">${list.map(([v, t]) => `<button type="button" data-arr="${esc(path)}" data-v="${esc(v)}" aria-pressed="${(sel || []).includes(v)}">${esc(t)}</button>`).join('')}</div>`;
function editor() {
  const c = S.draft;
  const catList = D.cats.map(x => [x.id, x.name + (x.hidden ? ' (숨김)' : '')]);
  const rules = c.rules.map((r, i) => {
    const p = 'rules.' + i + '.';
    const byCat = D.cats.map(ct => {
      const ms = D.merchants.filter(m => m.cat === ct.id);
      return ms.length ? `<div class="qh" style="margin:10px 0 6px">${esc(ct.name)}</div>${pick(p + 'merchants', ms.map(m => [m.id, m.name]), r.merchants)}` : '';
    }).join('');
    return `<details class="rule" ${S.openRule === i ? 'open' : ''} data-ri="${i}"><summary>${esc(r.label || '이름 없는 혜택')}</summary>
      ${field('혜택 이름', p + 'label', r.label)}
      <div class="grid2">${select('방식', p + 'type', r.type, [['pct', '퍼센트 (%)'], ['flat', '정액 (원)'], ['fuel', '리터당 (원/L)']])}
      ${field(r.type === 'pct' ? '혜택률 (%)' : r.type === 'fuel' ? '리터당 할인 (원)' : '혜택 금액 (원)', p + 'value', r.value, 'number')}
      ${field('최소 결제금액 (원)', p + 'min', r.min, 'number')}
      ${field('최대 혜택 (원)', p + 'max', r.max, 'number')}</div>
      ${c.tier ? field('상위 구간일 때 혜택률 (%)', p + 'value2', r.value2, 'number') : ''}
      ${field('한도 설명', p + 'cap', r.cap, 'text', 'placeholder="예: 월 2만 원, 한도 없음"')}
      <div class="grid2">${select('온라인/오프라인', p + 'channel', r.channel, [['', '둘 다'], ['on', '온라인만'], ['off', '오프라인만']])}
      ${select('지역', p + 'region', r.region, [['dom', '국내만'], ['any', '국내외']])}</div>
      <div class="field"><span class="qh">이 결제수단일 때만 (선택)</span>${pick(p + 'pays', PAYS, r.pays)}</div>
      <div class="field"><span class="qh">이 결제수단은 제외 (선택)</span>${pick(p + 'nopays', PAYS, r.nopays)}</div>
      <div class="field"><span class="qh">대상 업종 전체 (선택)</span>${pick(p + 'cats', catList, r.cats)}</div>
      <div class="field"><span class="qh">대상 가맹점 (아무것도 안 고르면 모든 가맹점)</span>${byCat}</div>
      <div class="ctl"><span></span><button class="btn danger" data-delrule="${i}">이 혜택 삭제</button></div></details>`;
  }).join('');
  const isNew = !D.cards.some(x => x.id === c.id);
  return `<div class="editbar"><button class="btn" data-act="cancel">취소</button><h1>${isNew ? '카드 추가' : '카드 편집'}</h1><button class="btn primary" data-act="savecard">저장</button></div>
  ${field('카드 이름', 'name', c.name)}${field('카드사·은행', 'bank', c.bank)}${field('한 줄 특징 (추천 화면에 표시)', 'tag', c.tag || '', 'text', 'placeholder="예: 온라인 · 해외" maxlength="14"')}
  <div class="grid2">${select('용도', 'purpose', c.purpose, [['pub', '가족공금'], ['own', '개인용돈']])}
  <div class="field"><label for="f-color">카드 색</label><input id="f-color" data-path="color" data-type="str" type="color" value="${esc(cssColor(c.color))}" style="height:48px;padding:4px"></div></div>
  ${check('카드 색이 밝아서 글자를 검게', 'dark', c.dark)}
  ${check('애플페이 가능', 'apple', c.apple)}
  ${check('해외 결제 가능', 'intl', c.intl)}
  <div class="grid2">${field('해외 수수료 (%)', 'fee', c.fee, 'number')}${field('포인트 1P 가치 (원)', 'pointValue', c.pointValue, 'number')}</div>
  ${field('혜택 종료일 (없으면 비워두기)', 'until', c.until, 'date')}
  ${check('전월실적 조건 있음', 'hasMet', !!c.met)}
  ${c.met ? field('실적 조건 설명', 'met.label', c.met.label, 'text', 'placeholder="예: 전월 30만 원 이상"') : ''}
  ${check('상위 실적 구간 있음 (예: 100만 원 이상이면 1%)', 'hasTier', !!c.tier)}
  ${c.tier ? field('상위 구간 설명', 'tier.label', c.tier.label) : ''}
  <div class="field"><span class="qh">혜택 제외 업종</span>${pick('ex', catList, c.ex)}</div>
  ${field('주의 문구 (추천 결과에 표시)', 'warn', c.warn)}
  <div class="field"><label for="f-info">요약 (한 줄에 하나씩)</label><textarea id="f-info" data-path="info" data-type="lines">${esc((c.info || []).join('\n'))}</textarea></div>
  <h2>혜택 ${c.rules.length}개</h2>${rules}
  <button class="btn wide" data-act="addrule" style="margin-top:12px">혜택 추가</button>
  ${isNew ? '' : `<button class="btn wide danger" data-act="delcard" style="margin-top:24px">${S.confirm === 'delcard' ? '한 번 더 누르면 카드가 삭제돼요' : '카드 삭제'}</button>`}`;
}
function setPath(o, path, v) {
  const ks = path.split('.');
  let t = o;
  for (let i = 0; i < ks.length - 1; i++) t = t[ks[i]];
  t[ks[ks.length - 1]] = v;
}
function getPath(o, path) { return path.split('.').reduce((t, k) => t == null ? t : t[k], o); }

/* ---------- 설정 ---------- */
function sets() {
  const ms = D.merchants;
  return `<h1>설정</h1>
  <h2>자주 쓰는 조건</h2><p class="why muted" style="margin-top:0">추천 결과에서 ‘이 조건 저장’을 누르면 추천 화면 위쪽에 생겨요. 누르면 바로 결과가 떠요.</p>
  ${D.favs.length ? D.favs.map(f => `<div class="set"><span>${esc(favLabel(f))}</span><button class="btn danger" data-delfav="${esc(f.id)}">삭제</button></div>`).join('') : '<p class="why muted">아직 저장한 조건이 없어요.</p>'}
  <h2>업종 표시</h2><p class="why muted" style="margin-top:0">끈 업종은 추천 화면에 안 보여요. 가맹점 검색으로는 찾을 수 있어요.</p>
  ${D.cats.map(c => `<label class="set"><span>${esc(c.name)}</span><input type="checkbox" class="tog" data-catshow="${esc(c.id)}" ${c.hidden ? '' : 'checked'}></label>`).join('')}
  <h2>계산 기준</h2>
  <div class="set"><label for="fuel">유가 (리터당 할인 계산용)</label><span style="display:flex;align-items:center;gap:6px"><input id="fuel" class="search" style="width:110px;margin:0;text-align:right" inputmode="numeric" value="${esc(D.settings.fuelPrice)}">원</span></div>
  <h2>가맹점 ${ms.length}곳</h2>
  <div class="grid2"><div class="field"><label for="nm">가맹점 이름</label><input id="nm" class="search" style="margin:0" placeholder="예: 올리브영"></div>
  <div class="field"><label for="nc">업종</label><select id="nc" class="search" style="margin:0">${D.cats.map(c => `<option value="${esc(c.id)}">${esc(c.name)}</option>`).join('')}</select></div></div>
  <button class="btn wide" data-act="addmerchant" style="margin-top:10px">가맹점 추가</button>
  <details><summary>가맹점 목록 보기</summary>${D.cats.map(c => { const l = ms.filter(m => m.cat === c.id); return l.length ? `<div class="grp">${esc(c.name)}</div>` + l.map(m => `<div class="set"><span>${esc(m.name)}</span><button class="btn danger" data-delm="${esc(m.id)}">삭제</button></div>`).join('') : ''; }).join('')}</details>
  <h2>백업</h2><p class="why muted" style="margin-top:0">카드 정보와 이미지는 이 폰에만 저장돼요. 폰을 바꾸거나 앱을 지우기 전에 백업해두세요.</p>
  <div class="btns" style="justify-content:flex-start"><button class="btn" data-act="export">백업 파일 저장</button><label class="btn">백업 불러오기<input type="file" accept="application/json,.json" id="importf"></label></div>
  <button class="btn wide danger" data-act="reset-all" style="margin-top:24px">${S.confirm === 'reset-all' ? '한 번 더 누르면 처음 상태로 돌아가요' : '기본값으로 되돌리기'}</button>
  <p class="why muted" style="font-size:13px;margin-top:16px">기본 혜택 정보는 2026년 12월 기준이에요. 카드사 사정으로 바뀔 수 있어요.</p>`;
}

/* ---------- 그리기 ---------- */
const scr = document.getElementById('screen'), cta = document.getElementById('cta');
const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
function toTop(smooth) { window.scrollTo({ top: 0, behavior: smooth && !reduce() ? 'smooth' : 'auto' }); }
function render() {
  const y = window.scrollY;
  scr.innerHTML = S.tab === 'rec' ? rec() : S.tab === 'cards' ? cards() : S.tab === 'edit' ? editor() : sets();
  window.scrollTo(0, y);
  S.anim = false;
  cta.hidden = !(S.tab === 'rec' && !S.shown);
  cta.innerHTML = `<button data-act="go">추천 보기<small>${esc(summary())}</small></button>`;
  document.querySelectorAll('#tabs button').forEach(b => b.setAttribute('aria-current', String(b.dataset.tab === S.tab || (S.tab === 'edit' && b.dataset.tab === 'cards'))));
}
function go(tab) { S.tab = tab; S.confirm = ''; render(); toTop(false); }
function changed() { if (S.shown) { S.shown = false; S.changed = true; } }

/* ---------- 이벤트 ---------- */
document.addEventListener('click', e => {
  const t = e.target;
  const act = t.closest('[data-act]');
  if (act) {
    const a = act.dataset.act;
    if (a !== S.confirm) S.confirm = '';
    if (a === 'go') { S.shown = true; S.changed = false; S.anim = true; render(); toTop(true); }
    else if (a === 'more') { S.more = !S.more; render(); }
    else if (a === 'fav') {
      const f = curFav();
      if (f) { D.favs = D.favs.filter(x => x !== f); toast('자주 쓰는 조건에서 뺐어요'); }
      else { const n = { id: uid('f') }; FAVK.forEach(k => { n[k] = S[k]; }); D.favs.push(n); toast('위쪽 자주 쓰는 조건에 저장했어요'); }
      save(); render();
    }
    else if (a === 'reset') { Object.assign(S, INIT, { shown: false, changed: false }); render(); toTop(true); }
    else if (a === 'newcard') { S.draft = { id: uid('c'), name: '', bank: '', purpose: 'pub', apple: false, color: '#555b66', dark: false, intl: true, fee: 1.2, pointValue: 1, until: '', met: null, tier: null, ex: [], warn: '', info: [], rules: [] }; S.openRule = -1; go('edit'); }
    else if (a === 'cancel') go('cards');
    else if (a === 'savecard') {
      const c = S.draft;
      if (!c.name.trim()) { toast('카드 이름을 적어주세요'); return; }
      syncOpt(c);
      const i = D.cards.findIndex(x => x.id === c.id);
      if (i >= 0) D.cards[i] = c; else D.cards.push(c);
      save(); toast('저장했어요'); go('cards');
    }
    else if (a === 'addrule') { S.draft.rules.push({ id: uid('r'), label: '', type: 'pct', value: 1, region: 'dom', cap: '' }); S.openRule = S.draft.rules.length - 1; render(); }
    else if (a === 'delcard') {
      if (S.confirm !== 'delcard') { S.confirm = 'delcard'; render(); return; }
      D.cards = D.cards.filter(x => x.id !== S.draft.id); store.del(IMG(S.draft.id)); delete imgs[S.draft.id];
      save(); toast('카드를 삭제했어요'); go('cards');
    }
    else if (a === 'addmerchant') {
      const n = document.getElementById('nm').value.trim(), c = document.getElementById('nc').value;
      if (!n) { toast('가맹점 이름을 적어주세요'); return; }
      D.merchants.push({ id: uid('m'), name: n, cat: c }); save(); toast(n + ' 추가했어요'); render();
    }
    else if (a === 'export') exportData();
    else if (a === 'reset-all') {
      if (S.confirm !== 'reset-all') { S.confirm = 'reset-all'; render(); return; }
      D = clone(window.DEFAULT_DATA); save(); S.confirm = ''; toast('기본값으로 되돌렸어요'); render();
    }
    return;
  }
  const opt = t.closest('[data-opt]');
  if (opt) {
    const [cid, oid] = opt.dataset.opt.split('|'), c = D.cards.find(x => x.id === cid);
    if (c && c.optSel !== oid) { pickOpt(c, oid); save(); changed(); toast(`'${(c.opts.find(o => o.id === oid) || {}).label}' 혜택으로 추천할게요`); render(); }
    return;
  }
  const fav = t.closest('[data-fav]');
  if (fav) {
    const f = D.favs.find(x => x.id === fav.dataset.fav);
    if (f) { FAVK.forEach(k => { S[k] = f[k] || ''; }); S.amt = 0; S.q = ''; S.shown = true; S.changed = false; S.anim = true; render(); toTop(true); }
    return;
  }
  const delf = t.closest('[data-delfav]');
  if (delf) { D.favs = D.favs.filter(x => x.id !== delf.dataset.delfav); save(); render(); return; }
  const tab = t.closest('#tabs button');
  if (tab) { go(tab.dataset.tab); return; }
  const used = t.closest('[data-used]');
  if (used) { const [cid, rid] = used.dataset.used.split('|'); const r = D.cards.find(c => c.id === cid).rules.find(x => x.id === rid); r.used = monthKey(); save(); toast('이번 달은 이 혜택을 빼고 추천할게요'); render(); return; }
  const edit = t.closest('[data-edit]');
  if (edit) { S.draft = clone(D.cards.find(c => c.id === edit.dataset.edit)); S.openRule = -1; go('edit'); return; }
  const idel = t.closest('[data-imgdel]');
  if (idel) { const id = idel.dataset.imgdel; imgs[id] = ''; store.del(IMG(id)); render(); return; }
  const dm = t.closest('[data-delm]');
  if (dm) { D.merchants = D.merchants.filter(m => m.id !== dm.dataset.delm); save(); render(); return; }
  const dr = t.closest('[data-delrule]');
  if (dr) { e.preventDefault(); S.draft.rules.splice(+dr.dataset.delrule, 1); S.openRule = -1; render(); return; }
  const arr = t.closest('[data-arr]');
  if (arr) {
    e.preventDefault();
    const p = arr.dataset.arr, v = arr.dataset.v;
    const cur = getPath(S.draft, p) || [];
    setPath(S.draft, p, cur.includes(v) ? cur.filter(x => x !== v) : cur.concat(v));
    const ri = arr.closest('[data-ri]'); S.openRule = ri ? +ri.dataset.ri : -1;
    render(); return;
  }
  const b = t.closest('#screen button[data-k]');
  if (!b) return;
  const k = b.dataset.k, v = b.dataset.v;
  if (k === 'amt') S.amt = +v;
  else if (k === 'm') { S.m = S.m === v ? '' : v; if (S.m) S.c = merch(v).cat; }
  else if (k === 'c') { S.c = S.c === v ? '' : v; S.m = ''; }
  else S[k] = v;
  if (k === 'ch' && v === 'off' && S.pay === 'naver') S.pay = 'card';
  changed(); render();
});

scr.addEventListener('toggle', e => {
  const d = e.target.closest && e.target.closest('[data-ri]');
  if (d && d.open) S.openRule = +d.dataset.ri;
}, true);

scr.addEventListener('change', e => {
  const t = e.target;
  const find = id => D.cards.find(c => c.id === id);
  if (t.dataset.met) { find(t.dataset.met).met.on = t.checked; save(); changed(); return; }
  if (t.dataset.tier) { find(t.dataset.tier).tier.on = t.checked; save(); changed(); return; }
  if (t.dataset.rused) { const [cid, rid] = t.dataset.rused.split('|'); const r = find(cid).rules.find(x => x.id === rid); r.used = t.checked ? monthKey() : ''; save(); changed(); return; }
  if (t.dataset.catshow) { const c = D.cats.find(x => x.id === t.dataset.catshow); c.hidden = !t.checked; save(); if (c.hidden && S.c === c.id) { S.c = ''; S.m = ''; } return; }
  if (t.dataset.img && t.files[0]) { openCrop(t.files[0], t.dataset.img); t.value = ''; return; }
  if (t.id === 'importf' && t.files[0]) { importData(t.files[0]); return; }
  if (t.id === 'fuel') { D.settings.fuelPrice = +t.value.replace(/[^0-9]/g, '') || 1700; save(); return; }
  if (t.dataset.path && S.tab === 'edit') { applyField(t); if (t.dataset.type === 'bool' || t.tagName === 'SELECT') render(); }
});

function applyField(t) {
  const p = t.dataset.path, ty = t.dataset.type, c = S.draft;
  const ri = t.closest('[data-ri]'); if (ri) S.openRule = +ri.dataset.ri;
  if (p === 'hasMet') { c.met = t.checked ? { label: '', on: false } : null; return; }
  if (p === 'hasTier') { c.tier = t.checked ? { label: '', on: false } : null; return; }
  let v;
  if (ty === 'bool') v = t.checked;
  else if (ty === 'num') v = t.value === '' ? undefined : +t.value;
  else if (ty === 'lines') v = t.value.split('\n').map(s => s.trim()).filter(Boolean);
  else v = t.value;
  setPath(c, p, v);
}

scr.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'amt') {
    S.amt = +t.value.replace(/[^0-9]/g, '');
    changed(); render();
    const i = document.getElementById('amt'); i.focus(); i.setSelectionRange(i.value.length, i.value.length);
  } else if (t.id === 'qs') {
    S.q = t.value;
    const box = document.getElementById('qres'); if (box) box.innerHTML = qres();
  } else if (t.dataset.path && S.tab === 'edit' && t.dataset.type !== 'bool' && t.tagName !== 'SELECT') {
    applyField(t);
  }
});

/* ---------- 이미지: 카드 영역에 맞춰 자르기 ---------- */
function openCrop(file, id) {
  const fr = new FileReader();
  fr.onload = () => {
    const im = new Image();
    im.onload = () => {
      const k = Math.min(1, 2400 / Math.max(im.width, im.height));
      const cv = document.createElement('canvas');
      cv.width = Math.round(im.width * k); cv.height = Math.round(im.height * k);
      cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height);
      cropUI(cv, id);
    };
    im.onerror = () => toast('이미지를 읽지 못했어요');
    im.src = fr.result;
  };
  fr.readAsDataURL(file);
}
function cropUI(src, id) {
  const R = 1.586;
  const ov = document.createElement('div');
  ov.className = 'crop'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', '카드 영역 맞추기');
  ov.innerHTML = `<div class="cropbar"><button class="btn" data-c="cancel">취소</button><b>카드에 맞춰 자르기</b><button class="btn primary" data-c="done">완료</button></div>
    <div class="stage"><div class="frame"></div></div>
    <div class="cropctl"><input type="range" class="zoom" min="0" max="1000" value="0" aria-label="확대"><div class="btns" style="justify-content:center;margin-top:10px"><button class="btn" data-c="rot">90° 돌리기</button><button class="btn" data-c="orient">세로 카드로</button></div>
    <p>사진을 끌어서 옮기고, 두 손가락이나 막대로 크기를 조절해 카드 테두리를 틀에 맞춰주세요.</p></div>`;
  document.body.appendChild(ov); document.body.style.overflow = 'hidden';
  const stage = ov.querySelector('.stage'), frame = ov.querySelector('.frame'), zoom = ov.querySelector('.zoom');
  let cv = src, portrait = false, s = 1, tx = 0, ty = 0, F = { x: 0, y: 0, w: 1, h: 1 }, smin = 1, smax = 4;
  cv.className = 'cropimg'; stage.prepend(cv);
  function apply() {
    cv.style.transform = `translate(${tx}px,${ty}px) scale(${s})`;
    zoom.value = smax > smin ? Math.round(Math.log(s / smin) / Math.log(smax / smin) * 1000) : 0;
  }
  function layout(reset) {
    const W = stage.clientWidth, H = stage.clientHeight, pad = 24, r = portrait ? 1 / R : R;
    const fw = Math.max(40, Math.min(W - pad * 2, (H - pad * 2) * r)), fh = fw / r;
    const old = F;
    F = { x: (W - fw) / 2, y: (H - fh) / 2, w: fw, h: fh };
    Object.assign(frame.style, { left: F.x + 'px', top: F.y + 'px', width: fw + 'px', height: fh + 'px' });
    const cover = Math.max(fw / cv.width, fh / cv.height);
    smin = Math.min(fw / cv.width, fh / cv.height); smax = cover * 6;
    if (reset) { s = cover; tx = F.x + (fw - cv.width * s) / 2; ty = F.y + (fh - cv.height * s) / 2; }
    else { const k = fw / old.w; tx = F.x + (tx - old.x) * k; ty = F.y + (ty - old.y) * k; s *= k; }
    apply();
  }
  function zoomAt(ns, cx, cy) {
    ns = Math.max(smin, Math.min(smax, ns));
    tx = cx - (cx - tx) * ns / s; ty = cy - (cy - ty) * ns / s; s = ns; apply();
  }
  zoom.addEventListener('input', () => zoomAt(smin * Math.pow(smax / smin, zoom.value / 1000), F.x + F.w / 2, F.y + F.h / 2));
  const pts = new Map(); let last = null;
  stage.addEventListener('pointerdown', e => { stage.setPointerCapture(e.pointerId); pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); last = null; });
  stage.addEventListener('pointermove', e => {
    if (!pts.has(e.pointerId)) return;
    const prev = pts.get(e.pointerId);
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pts.size === 1) { tx += e.clientX - prev.x; ty += e.clientY - prev.y; apply(); }
    else if (pts.size === 2) {
      const [a, b] = [...pts.values()], rc = stage.getBoundingClientRect();
      const d = Math.hypot(a.x - b.x, a.y - b.y), mx = (a.x + b.x) / 2 - rc.left, my = (a.y + b.y) / 2 - rc.top;
      if (last) { zoomAt(s * d / last.d, mx, my); tx += mx - last.mx; ty += my - last.my; apply(); }
      last = { d, mx, my };
    }
  });
  const up = e => { pts.delete(e.pointerId); last = null; };
  stage.addEventListener('pointerup', up); stage.addEventListener('pointercancel', up);
  stage.addEventListener('wheel', e => { e.preventDefault(); const rc = stage.getBoundingClientRect(); zoomAt(s * Math.exp(-e.deltaY * 0.002), e.clientX - rc.left, e.clientY - rc.top); }, { passive: false });
  const onResize = () => layout(false);
  window.addEventListener('resize', onResize);
  function close() { window.removeEventListener('resize', onResize); ov.remove(); document.body.style.overflow = ''; }
  ov.addEventListener('click', e => {
    const b = e.target.closest('[data-c]'); if (!b) return;
    const c = b.dataset.c;
    if (c === 'cancel') close();
    else if (c === 'rot') {
      const n = document.createElement('canvas'); n.width = cv.height; n.height = cv.width;
      const g = n.getContext('2d'); g.translate(n.width, 0); g.rotate(Math.PI / 2); g.drawImage(cv, 0, 0);
      n.className = 'cropimg'; cv.replaceWith(n); cv = n; layout(true);
    }
    else if (c === 'orient') { portrait = !portrait; b.textContent = portrait ? '가로 카드로' : '세로 카드로'; layout(true); }
    else if (c === 'done') {
      const OW = portrait ? 567 : 900, OH = portrait ? 900 : 567, k = OW / F.w;
      const o = document.createElement('canvas'); o.width = OW; o.height = OH;
      const g = o.getContext('2d'); g.fillStyle = '#ffffff'; g.fillRect(0, 0, OW, OH);
      g.drawImage(cv, (tx - F.x) * k, (ty - F.y) * k, cv.width * s * k, cv.height * s * k);
      let out = o;
      if (portrait) { out = document.createElement('canvas'); out.width = 900; out.height = 567; const h = out.getContext('2d'); h.translate(900, 0); h.rotate(Math.PI / 2); h.drawImage(o, 0, 0); }
      const url = out.toDataURL('image/jpeg', 0.88);
      imgs[id] = url;
      if (!store.set(IMG(id), url)) toast('저장 공간이 부족해서 이번에만 보여요'); else toast('카드 이미지를 등록했어요');
      close(); render();
    }
  });
  requestAnimationFrame(() => layout(true));
}

/* ---------- 백업 ---------- */
async function exportData() {
  const data = JSON.stringify({ app: 'card-picker', savedAt: localDate(), data: D, images: imgs });
  const name = `카드추천-백업-${localDate()}.json`;
  const file = new File([data], name, { type: 'application/json' });
  try {
    if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: name }); return; }
  } catch (err) { if (err && err.name === 'AbortError') return; }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(file); a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
function importData(file) {
  const fr = new FileReader();
  fr.onload = () => {
    try {
      const j = JSON.parse(fr.result);
      if (!j || j.app !== 'card-picker' || !j.data || !Array.isArray(j.data.cards)) throw new Error('형식');
      D = j.data; migrate(); save();
      for (const k of Object.keys(imgs)) { imgs[k] = ''; store.del(IMG(k)); }
      for (const [k, v] of Object.entries(j.images || {})) if (typeof v === 'string' && /^data:image\/[a-z]+;base64,[A-Za-z0-9+/=]+$/.test(v)) { imgs[k] = v; store.set(IMG(k), v); }
      toast('백업을 불러왔어요'); render();
    } catch (err) { toast('이 앱의 백업 파일이 아니에요'); }
  };
  fr.readAsText(file);
}

/* ---------- 시작 ---------- */
render();
if ('serviceWorker' in navigator && location.protocol === 'https:') {
  // 새 버전이 설치되면 한 번 새로고침해서 바로 반영하고, 앱으로 돌아올 때마다 업데이트를 확인한다.
  const hadController = !!navigator.serviceWorker.controller;
  let reloading = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController || reloading || S.tab === 'edit') return;
    reloading = true; location.reload();
  });
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(reg => {
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') reg.update().catch(() => {}); });
  }).catch(() => {});
}
})();

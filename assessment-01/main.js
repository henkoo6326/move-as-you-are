// Move as you are — 쇼잉 조립: 로고·심볼은 확정 원본 벡터(a/rwa.json)에서 그대로 그림
(async () => {
  const R = await (await fetch('a/rwa.json')).json();
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const POSES = R.poses.map(p => ({ ch: p[0], grp: p[1], name: p[2], day: p[3], min: p[4] }));
  const GRP = { start: ['Start', '시작', 'start', '몸을 깨우는 세 자세'], rest: ['Rest', '쉼', 'rest', '쉬는 것도 움직임인 세 자세'], return: ['Return', '돌아옴', 'ret', '다시 나가는 세 자세'] };
  const glyph = (ch, style = '') => R.glyph[ch].replace('<svg ', `<svg style="${style}" `);

  // 로고 · 공식 로고 · 글자
  $$('[data-logo]').forEach(e => {
    const k = e.dataset.logo;
    e.innerHTML = k === 'ow' ? R.logo_ow : R.logo_ink;
    if (k === 'ink-s') { const s = e.querySelector('svg'); s.style.height = '28px'; s.style.width = 'auto'; }
    else e.querySelector('svg').style.cssText = 'width:100%;height:auto';
  });
  $$('[data-lulu]').forEach(e => { e.innerHTML = R.lulu.replace(/style="[^"]*"/, `style="width:100%;max-width:260px;height:auto;color:${e.closest('.sf') ? '#FDFDF8' : '#140F0F'}"`); });
  // 히어로 로고: 획이 차례로 그려지고 점이 떨어짐
  $$('.logo.draw path').forEach((p, i) => { p.setAttribute('pathLength', '1'); p.style.animationDelay = (0.15 + i * 0.09) + 's'; });
  $$('[data-g]').forEach(e => { e.innerHTML = glyph(e.dataset.g, `height:${e.style.height || '200px'};width:auto;overflow:visible`); });

  // 04-2 로고 구조: 원본 로고 위에 기준선·x높이·획·점 표시 (viewBox -30 -40 700 320)
  const C = $('#construct');
  if (C) {
    const inner = R.logo_ink.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
    const L = (y, t) => `<line x1="-30" x2="670" y1="${y}" y2="${y}" stroke="#C8102E" stroke-width=".8" stroke-dasharray="3 3"/><text x="-28" y="${y - 4}" font-size="8" fill="#C8102E" font-family="Pretendard">${t}</text>`;
    C.innerHTML = `<svg viewBox="-30 -40 700 320" style="width:100%;height:auto;overflow:visible">
      ${L(8, 'x높이 위 0')}${L(92, '기준선 · x높이 100 (획 중심 8 → 92, 획 16)')}${L(132.8, '둘째 줄 x높이 위')}${L(216.8, '둘째 줄 기준선')}
      <g opacity=".22">${inner}</g>
      <g>${inner}</g>
      <circle cx="645" cy="210" r="22" fill="none" stroke="#C8102E" stroke-width=".8"/>
      <text x="612" y="252" font-size="8" fill="#C8102E" font-family="Pretendard">점 지름 24 = 획 16 × 1.5</text>
      <line x1="8" x2="8" y1="-24" y2="108" stroke="#140F0F" stroke-width=".6"/><line x1="24" x2="24" y1="-24" y2="108" stroke="#140F0F" stroke-width=".6"/>
      <text x="0" y="-28" font-size="8" fill="#140F0F" font-family="Pretendard">획 16 · 끝 둥글게</text>
    </svg>`;
  }

  // 04-3 심볼 판
  const S = $('#sym');
  if (S) S.innerHTML = Object.entries(GRP).map(([k, g]) => `<div class="band ${g[2]}"><div class="nm en">${g[0]}<small>${g[1]} · ${g[3]}</small></div><div class="ps">${POSES.filter(p => p.grp === k).map(p => `<div class="p"><img src="a/cut/t_${p.ch}.webp" alt="${p.name} 자세"><div>${glyph(p.ch, 'height:130px;width:auto;overflow:visible')}<span><b>${p.name}</b><br>${p.day} · ${p.min}</span></div></div>`).join('')}</div></div>`).join('');

  // 05-2 색 판
  const CO = $('#colors');
  if (CO) {
    const pick = { start: ['y', 'Start', '#F5FF8E', '가볍게 깨우는 에너지'], rest: ['u', 'Rest', '#C0DDFF', '긴장이 풀리는 여유'], return: ['a', 'Return', '#FDFDF8', '다시 나갈 준비'] };
    CO.innerHTML = Object.entries(pick).map(([k, [ch, n, hx, d]]) => `<div class="c-${GRP[k][2]}"><p class="hx"><span class="en">${n}</span>${hx} · ${d}</p><div class="fig"><img src="a/cut/t_${ch}.webp" alt="">${glyph(ch, 'height:200px;width:auto;overflow:visible')}</div></div>`).join('');
  }

  // 05-3 무드보드: 줄마다 기준 하나, 두 장
  const MOOD = [
    ['시작하는 순간', '몸이 가볍게 떠오르는 찰나. 과장된 근육이나 땀 대신 자연스러운 동작과 선명한 그림자', 'kv2/RK3_1', 'kv2/RK4_1'],
    ['쉬는 자세', '기대고, 안고, 숨을 고르는 몸. 쉬는 것도 움직임으로 찍습니다', 'kv2/RK8_2', 'kv2/RK10_0'],
    ['빨간 아이템 하나', '선글라스, 리본, 양말처럼 몸에 걸친 작은 아이템 하나만 빨강', 'kv2/RK2_1', 'kv2/RK11_1'],
    ['실제 공간과 자연광', '단색 하늘과 실제 건물, 해가 만든 긴 그림자', 'kv2/RQ5_2', 'mj/963a7b99_2'],
    ['의상과 소재', '오프화이트와 연청의 부드러운 저지, 꾸미지 않은 스타일링', 'mj/bd5c5be4_1', 'mj/59980643_0'],
    ['AI 이미지에서 키비주얼로', '생성한 사진(왼쪽)에서 사람만 오려 캠페인 색 위에 놓고, 글자와 점을 더해 스토리가 됩니다(오른쪽)', 'kv2/U_cover', 'social/S2'],
  ];
  const M = $('#mood');
  if (M) M.innerHTML = MOOD.map(([t, d, a, b], i) => `<div class="two ${i ? 'blk' : ''} top"><div class="pn fit sm mo" style="background:#F4F3EE"><button class="zoom" data-z="a/${a}.webp"><img loading="lazy" src="a/${a}.webp" alt="${t}"></button></div><div class="pn fit sm mo" style="background:#F4F3EE"><button class="zoom" data-z="a/${b}.webp"><img loading="lazy" src="a/${b}.webp" alt="${t}"></button></div></div><p class="cap"><b>${t}</b> · ${d}</p>`).join('');

  // 05-4 아이콘
  const I = $('#icons');
  if (I) I.innerHTML = Object.entries(R.icon).map(([n, p]) => `<div><svg viewBox="0 0 24 24">${p}</svg>${n}</div>`).join('');

  // 06-2 세 방향 키비주얼 (Remotion 정지 이미지)
  const K = $('#kv3');
  if (K) K.innerHTML = [['start', 'Start', '가볍게 시작하는 신체의 에너지. 한 발로 서서 팔을 뻗는 y 자세가 라임 위로 솟습니다.'], ['rest', 'Rest', '몸의 긴장이 풀리는 여유. 푹 기대는 u 자세가 연청 위에 내려앉습니다.'], ['return', 'Return', '다시 움직일 준비가 되는 순간. 공을 안고 일어서는 a 자세가 오프화이트 위에서 일어납니다.']]
    .map(([k, n, d], i) => `<div class="two ${i ? 'blk' : ''}"><div class="pn fit sm ${GRP[k][2]}"><button class="zoom" data-z="a/kv3/KV_${k}.png"><img loading="lazy" src="a/kv3/KV_${k}.png" alt="${n} 키비주얼"></button></div><div class="pn bare txt" style="display:flex;flex-direction:column;justify-content:flex-end"><span class="k en" style="font-size:40px;color:var(--ink)">${n}</span><p>${d}</p></div></div>`).join('');

  // 07-1 세로 포스터 여섯 장
  const PV = $('#pv');
  const PN = { P1: '몸 글자 · v 다리 들고 앉기', P2: '낱말 넷 · 눕는 것도 오늘의 움직임이에요', P3: '아홉 칸 · 아홉 자세 중 오늘 하나', P4: '생활 사진 · 쉬었다 돌아오는 것도 움직임이에요', P5: '다이얼 · 점을 돌려 오늘의 자세 고르기', P6: '걱정에 답하기 · 입던 옷 그대로 오세요' };
  if (PV) PV.innerHTML = [['P1', 'P2'], ['P3', 'P4'], ['P5', 'P6']].map(r => `<div class="two blk top">${r.map(p => `<div><div class="pn white fit sm"><button class="zoom" data-z="a/poster/${p}.webp"><img loading="lazy" src="a/poster/${p}.webp" alt="세로 포스터 ${p}"></button></div><p class="cap"><b>${p}</b> · ${PN[p]}</p></div>`).join('')}</div>`).join('');

  // 07-3 피드
  const F = $('#feed');
  if (F) F.innerHTML = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<button data-z="a/social/F${i}.webp" aria-label="피드 ${i} 크게 보기"><img loading="lazy" src="a/social/F${i}.webp" alt="피드 ${i}"></button>`).join('');

  // 07-4 릴스 콘티
  const SB = [['1.6', '오늘 몸은 어때요', '검은 판에 빨간 점이 떨어집니다'], ['4.8', '아홉 자세 중 오늘 하나', '점이 v → o → u로 옮겨 갑니다'], ['6.5', '푹 기대기 10분', '점이 u의 머리가 되고 사람이 들어섭니다'], ['9.5', '시작 · 쉼 · 돌아옴', '세 묶음 사진이 1초씩'], ['12.3', 'move as you are', '로고 선이 그려지고 점이 문장 끝에'], ['14.5', '오늘 하나 골라 볼까요', '로고와 lululemon']];
  const RB = $('#reelsb');
  if (RB) RB.innerHTML = `<span class="k">릴스 15초 · 9:16 · 장면 순서</span>` + SB.map(([t, h, d]) => `<div style="display:grid;grid-template-columns:64px 1fr;gap:12px;padding:12px 0;border-top:1px solid rgba(20,15,15,.12)"><b style="font-variant-numeric:tabular-nums">${t}초</b><p><b>${h}</b><br><span style="color:var(--sub)">${d}</span></p></div>`).join('');

  // 07-5 모바일 네 단계 (두 쌍)
  const MB = [['A1', '고르기', '사람을 옆으로 넘기며 오늘의 자세 하나'], ['A2', '알아보기', '시간 · 장소 · 준비물을 미리'], ['A3', '따라 하기', '3–10분, 나의 속도로'], ['A4', '남기기', '오늘의 글자를 남기고 다음 자리 예약']];
  const MO = $('#mob');
  const ph = (src, alt) => `<div class="phone"><div class="scr"><img loading="lazy" src="${src}" alt="${alt}"></div><img class="fr" src="a/iphone-17-pro-silver.png" alt=""></div>`;
  if (MO) MO.innerHTML = [[0, 1], [2, 3]].map((r, j) => `<div class="two ${j ? 'blk' : ''}">${r.map(i => `<div class="pn ${i % 2 ? 'start' : 'rest'} fit" style="flex-direction:column;gap:24px">${ph(`a/mob2/c4_mob_${MB[i][0]}.webp`, `모바일 ${MB[i][1]}`)}<p class="cap" style="margin:0;color:var(--ink)"><b>0${i + 1} ${MB[i][1]}</b> · ${MB[i][2]}</p></div>`).join('')}</div>`).join('');

  // 크게 보기
  const lb = $('#lb'), li = $('img', lb); let list = [], at = 0;
  const show = () => { li.src = list[at]; };
  document.addEventListener('click', e => {
    const z = e.target.closest('[data-z]'); if (!z) return;
    list = $$('[data-z]').map(x => x.dataset.z); at = list.indexOf(z.dataset.z); show(); lb.showModal();
  });
  lb.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (b && b.dataset.d) { at = (at + +b.dataset.d + list.length) % list.length; show(); return; }
    lb.close();
  });
  document.addEventListener('keydown', e => { if (!lb.open) return; if (e.key === 'ArrowRight') { at = (at + 1) % list.length; show(); } if (e.key === 'ArrowLeft') { at = (at - 1 + list.length) % list.length; show(); } });

  // 영상: 화면에 들어온 것만 소리 없이 재생, 벗어나면 정지
  const io = new IntersectionObserver(es => es.forEach(en => { const v = en.target; if (en.isIntersecting) { if (v.preload === 'none') v.preload = 'auto'; v.play().catch(() => {}); } else v.pause(); }), { threshold: .35 });
  const watch = () => $$('video[data-auto]').forEach(v => { v.muted = true; io.observe(v); });
  watch(); window.__watch = watch;
  // 소리 있는 영상은 하나만
  document.addEventListener('play', e => { if (!e.target.muted) $$('video').forEach(v => { if (v !== e.target) v.muted = true; }); }, true);

  // 메뉴 현재 위치
  const secs = ['overview', 'planning', 'language', 'logo', 'guide', 'kv', 'content'].map(id => document.getElementById(id));
  const navs = $$('#nav a');
  const onScroll = () => { const y = scrollY + innerHeight * .3; let k = -1; secs.forEach((s, i) => { if (s.offsetTop <= y) k = i; }); navs.forEach((a, i) => a.classList.toggle('on', i === k)); };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
})();

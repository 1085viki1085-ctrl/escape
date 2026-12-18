{
const $ = id => document.getElementById(id);
const EMO = ['평소', '기쁨', '슬픔', '분노', '부끄러움'];
const src = (k, i) => `assets/emo/${k}_${i}.webp`;

const NATIONS = [
 ['arbela','EMPIRE OF ARBELA','아르벨라 제국','붉은 깃발의 해양 제국','붉은 깃발이 휘날리는 석조 황궁과 대성당, 해안을 두른 방벽과 군항. 다섯 나라 중 가장 강한 해군으로 해외 항로를 거머쥐었다.','레온 · 라파엘 · 녹턴 · 가브리엘'],
 ['lucien','KINGDOM OF LUCIEN','루시엔 왕국','항해사의 나라','흰 벽과 파란 타일, 주황 기와가 언덕을 따라 흘러내리는 항구 도시. 조선과 항해술, 해도 제작으로 이름난 항해의 강국.','루카'],
 ['belgrant','KINGDOM OF BELGRANT','벨그란트 왕국','북부의 군사 강국','회색 석조 도시 위로 고딕 첨탑과 시계탑이 솟고, 거대한 군항에 군함이 늘어선다. 아르벨라와 바다의 패권을 다투는 북쪽의 강자.','에드윈 · 카일'],
 ['rosenia','KINGDOM OF ROSENIA','로제니아 왕국','장밋빛 궁정의 나라','장미가 흐드러진 대리석 궁전과 정원, 화려한 사교와 외교. 예술과 향수, 비단 같은 고급품이 이곳에서 바다로 나간다.','세드릭'],
 ['elden','REPUBLIC OF ELDEN','엘덴 상업공화국','운하와 금화의 공화국','운하를 따라 높은 벽돌 건물이 늘어서고, 아치형 다리 아래로 범선이 오간다. 왕 대신 상인 의회가 다스리는 금융과 무역의 심장.','카시안 · 펠릭스'],
];
const ISLES = [
 ['santera','Santera · Naval Fortress','산테라섬','절벽 위 흰 요새와 등대. 아르벨라 해군의 기지로, 지나는 배는 모두 검문을 받는다.'],
 ['saffran','Saffran · Isle of Spice','사프란섬','야자수와 꽃, 약초밭과 향신료 농장. 스텔라호가 즐겨 들르는 따뜻한 보급지.'],
 ['belaluna','Belaluna · Isle of Roses','벨라루나섬','장미 정원과 흰 저택, 에메랄드빛 해변. 귀족과 거상이 사교와 밀담을 나누는 휴양지.'],
 ['morva','Morva · Isle of Wrecks','모르바섬','안개와 암초, 난파선의 무덤. 크라켄이 자주 출몰해 선원들이 가장 꺼리는 바다.'],
 ['torva','Torva · Haven of Outlaws','토르바섬','절벽과 밀림 사이에 숨은 무법의 항구. 붉은 등불 아래 장물과 소문이 오가는 블랙 로즈호의 거점.'],
];

// k, ko, en, epithet, meta[], role, reward, crime, short, look, trait, crop
const P = (k,ko,en,ep,meta,role,rw,crime,short,look,trait,pos='50% 28%') => ({k,ko,en,ep,meta,role,rw,crime,short,look,trait,pos});
const GROUPS = [
 {g:'stella', ko:'스텔라호', en:'STELLA', tag:'독립 항해선 · 당신이 탄 배', img:'stella', rows:[
  [P('leon','레온 카스티야','Leon Castilla','탈영한 선장',['34세','192cm','아르벨라'],'선장','1,200,000','탈영 · 명령 불복','6년 전 아르벨라 해군의 함장. 난민선을 격침하라는 명령을 거부하고 난민을 호송한 뒤, 군법회의 전날 밤 홀로 탈영했다.','구릿빛 피부, 뒤로 넘긴 밤갈색 머리, 호박색 눈. 금테와 남색 깃털을 단 검은 삼각모, 금색 자수의 남색 선장 코트.','호탕함 · 능글맞음 · 대범함 · 책임감. 그날을 후회하지 않지만, 옛 부관 녹턴의 이야기가 나오면 농담을 멈춘다. 에드윈과는 오랜 동료.','50% 30%')],
  [P('edwin','에드윈 블레이크','Edwin Blake','스텔라호의 오른팔',['31세','188cm','벨그란트'],'부선장','450,000','공문서 위조 · 세관 장부 조작','전직 벨그란트 세관 감찰관. 상관의 밀수를 고발했다가 누명을 썼고, 레온이 탈영하자 스텔라호의 서류를 위조해 어느 깃발에도 속하지 않는 배로 만들었다.','회청색 눈, 창백한 피부, 한쪽 눈가까지 내려오는 흑발. 검은 가죽 장갑, 목까지 여민 회색 셔츠, 검은 조끼와 코트.','냉철함 · 현실주의 · 까칠함 · 세심함. 배의 장부와 서류를 모두 쥔 레온의 오른팔. 장갑은 잉크 얼룩을 가리려고 낀다.'),
   P('luca','루카 페레이라','Luca Pereira','별을 읽는 자',['25세','181cm','루시엔'],'항해사','350,000','왕립 해도 절도','루시엔 왕립 해도국의 최연소 견습 제도사. 왕국이 금고에 봉인한 미발견 항로 해도를 베껴 들고 달아났다. 그 해도 속 섬들을 직접 밟는 것이 꿈.','헝클어진 은백색 머리, 하늘색 눈, 입가의 작은 점. 흰 셔츠와 남색 조끼, 가슴에 매단 회중 나침반.','낙천적 · 호기심 · 장난기 · 친화력. 가슴의 회중 나침반은 해도국 스승의 유품. 카일과 사고를 치다 에드윈에게 혼나는 일이 잦다.')],
  [P('cedric','세드릭 로웰','Cedric Lowell','독설의 주치의',['32세','186cm','로제니아'],'선의','900,000','왕자 독살 혐의 (누명)','로제니아 왕실 주치의 시절, 어린 왕자의 죽음을 독살이라 진단했다가 진실을 덮으려는 귀족들에게 범인으로 몰려 나라를 떠났다.','뒤로 빗어 넘긴 밤갈색 반장발, 연보라색 눈, 둥근 은테 안경. 아이보리 셔츠, 검은 새틴 조끼와 크라바트.','나른함 · 우아함 · 독설 · 은근한 다정함. 그날 지키지 못한 환자 때문에 지시를 어기는 환자를 극도로 싫어한다. 약초와 치유 마법에 능하다.','50% 25%'),
   P('kyle','카일 애쉬포드','Kyle Ashford','투기장의 검',['27세','190cm','벨그란트'],'갑판장 겸 전투대장','600,000','투기장 탈주 · 경비병 폭행','아버지의 빚 때문에 열여섯에 투기장에 팔려 간 검투사. 쓰러진 상대를 죽이라는 명령을 거부해 처형될 뻔했고, 관중석의 레온이 그를 빼내 바다로 달아났다.','헝클어진 짙은 갈색 머리, 그을린 피부, 두꺼운 어깨. 단추를 푼 먹색 셔츠, 가슴을 가로지르는 낡은 가죽 하네스.','솔직함 · 직진형 · 장난기 · 은근한 질투심. 그 뒤로 레온의 등 뒤는 자기 몫이라 여긴다. 검술과 선상 격투, 갑판 관리를 맡는다.')],
  [P('pico','피코','Pico','갑판의 수다쟁이',['금강앵무','스텔라호'],'마스코트','간식 한 줌','간식 절도 · 잔소리 표절','스텔라호에서 기르는 금강앵무. 레온의 어깨와 갑판 난간을 좋아하고, 에드윈이 자리를 비우면 “일해라! 일해라!”를 외친다.','선명한 붉은 깃털, 황금색과 코발트블루 날개, 길고 푸른 꼬리깃, 영리한 황금빛 눈, 크게 굽은 상아색 부리.','사람 말을 흉내 내며 특히 에드윈의 잔소리를 기막히게 따라 한다. 선원들의 간식을 훔치고 분위기 파악 없이 대화에 끼어든다.','38% 35%')],
 ]},
 {g:'rose', ko:'블랙 로즈호', en:'BLACK ROSE', tag:'해적선 · 해군 추적 중', img:'rose', rows:[
  [P('raphael','라파엘 몬테로','Raphael Montero','붉은 장미',['36세','195cm','아르벨라'],'해적 선장','5,000,000','해상 약탈 · 해군 함대 격파','왕실 허가를 받은 사략선장이던 아버지가 종전 후 해적으로 몰려 교수형을 당했다. 열여섯의 라파엘은 아버지의 배와 선원을 데리고 달아나 돛을 검게 물들였다.','가슴 아래까지 물결치는 흑색 장발, 붉은 갈색 눈. 깊게 열린 검은 셔츠, 붉은 장미 장식의 검붉은 선장 코트.','오만함 · 대담함 · 지배적 · 강한 독점욕. 그래서 국가와 귀족을 증오하고 배신을 가장 무거운 죄로 다루며, 자기 사람은 끝까지 지킨다. 녹턴과는 숙적.','50% 25%')],
  [P('cassian','카시안 베르너','Cassian Werner','장미의 혀',['33세','190cm','엘덴'],'부선장 · 책략가','1,800,000','사기 · 밀수 · 의회 기밀 탈취','엘덴 상인의회 의원 가문의 장남. 가문이 정쟁에 밀려 몰락한 밤, 의회의 비밀 장부를 품고 블랙 로즈호에 올랐다.','매끄럽게 넘긴 백금발, 황금빛 녹갈색 눈, 여우상. 검은 실크 셔츠, 버건디 조끼, 가슴의 금빛 체인.','교활함 · 능청스러움 · 지략가 · 포커페이스. 그 장부는 지금도 블랙 로즈호가 엘덴 항을 드나드는 비밀 무기. 라파엘에게만은 계산 없이 웃는다.','50% 25%'),
   P('nicholas','니콜라스 크로우','Nicholas Crow','안개 속의 까마귀',['27세','184cm','출신 불명'],'항해사','900,000','해군 추격 따돌림 다수','모르바섬 해역의 난파선 잔해 위에서 홀로 살아남은 아기로 발견되어 등대지기 노인 손에 자랐다. 노인이 죽은 뒤에도 혼자 등대에 불을 켜던 소년을 라파엘이 데려갔다.','남빛 도는 흑발, 자줏빛 분홍 눈, 창백하고 중성적인 얼굴. 러플과 벌룬 소매의 검은 레이스업 셔츠, 은 장신구.','무심함 · 신비로움 · 예민함 · 은근한 장난기. 안개와 기상을 읽는 감각은 그 등대에서 익힌 것.','50% 25%')],
 ]},
 {g:'abyss', ko:'어비스호', en:'ABYSS', tag:'마도공학 잠수함 · 소속 없음', img:'abyss', rows:[
  [P('nemo','네모','Nemo','심해의 유령',['39세','194cm','출신 불명'],'잠수함 선장','측정 불가','신원 불명 · 무허가 잠항','15년 전 북부의 왕립 마도공학원이 원인 불명의 폭발로 사라졌고, 같은 해 어비스호가 처음 목격됐다. 그 일과 네모의 관계는 알렉세이만 일부 안다.','청록빛 도는 검은 장발을 낮게 묶음, 깊은 청록색 눈, 짙은 갈색 피부. 검은 하이칼라 제복, 청록 보석 브로치.','지적 · 고독함 · 냉소적 · 신비주의. 여러 나라가 어비스호의 설계를 노리지만, 마력석 기술이 전쟁에 쓰이는 것을 끝까지 거부한다.','50% 25%')],
  [P('alexei','알렉세이 루덴','Alexei Ruden','심해의 방패',['34세','191cm','북부 변경'],'부선장','700,000','탈영 · 무허가 잠항 협조','북부 왕립 마도공학원 경비대의 최연소 병사였다. 폭발이 일어난 밤, 불길 속에서 네모를 끌어내 함께 바다로 달아났다.','차가운 은백색 머리, 선명한 청색 눈, 창백한 피부. 검은 하이넥 셔츠, 은빛 단추의 어두운 잠수함 제복.','침착함 · 절제 · 무뚝뚝함 · 충성심. 그날 공학원에서 무엇이 있었는지 아는 유일한 사람이지만 누구에게도 말하지 않는다.','50% 25%'),
   P('felix','펠릭스 하르트','Felix Hart','마력석 광인',['28세','178cm','엘덴'],'기관장','400,000','마력석 무단 개조 · 공장 폭파','엘덴 무역회사의 견습 기관공 시절, 몰래 개조한 마력석 기관이 폭주해 공장을 날려 먹었다. 고발당해 도망치다 바다에 빠졌고, 어비스호에 건져졌다.','불꽃 같은 적발, 황금빛 호박색 눈. 머리 위 황동 고글, 걷어 올린 셔츠 소매, 갈색 작업 조끼와 가죽 장갑.','괴짜 · 열정적 · 수다스러움 · 몰입형. 네모의 설계도를 보자마자 눈을 빛내며 자진해서 남았다.','50% 30%')],
 ]},
 {g:'navy', ko:'아르벨라 제국 해군', en:'IMPERIAL NAVY', tag:'국가 군사 조직 · 기지 산테라섬', img:'navy', navy:true, rows:[
  [P('nocturne','녹턴 헤이즈','Nocturne Haze','제국의 외눈',['33세','191cm','아르벨라'],'함장','','블랙 로즈호 추적','실력으로 젊은 나이에 함장이 된 원칙주의자. 블랙 로즈호를 쫓으며, 규율이 깨지는 것을 가장 경계한다.','짙은 금갈색 머리, 왼쪽 눈의 검은 가죽 안대, 오른쪽 회청색 눈. 금색 견장의 짙은 남색 해군 제복, 검은 장갑.','원칙주의 · 금욕적 · 자존심 · 완벽주의. 6년 전 레온의 부관이었고, 레온이 탈영한 뒤 그 함을 물려받았다. 가장 존경하던 사람이 규율을 버린 그날 이후 규율을 더 고집한다. 라파엘과 숙적.','50% 25%')],
  [P('gabriel','가브리엘 오르티스','Gabriel Ortiz','온화한 칼',['29세','185cm','아르벨라'],'부함장','','블랙 로즈호 추적','해안 어촌의 어부 아들. 열 살 때 해적의 습격으로 마을이 불탈 때 해군은 끝내 오지 않았다. 그래서 가장 먼저 도착하는 해군이 되겠다며 평민으로서 장교까지 올라왔다.','부드러운 연분홍색 머리, 회녹색 눈, 온화한 이목구비. 금빛 견장의 짙은 남색 해군 제복, 검은 장갑.','신사적 · 다정함 · 포용력 · 외유내강. 군율보다 민간인의 목숨을 앞에 두며, 6년 전 난민을 지킨 레온을 남몰래 존경한다.','50% 25%')],
 ]},
];

$('nationList').innerHTML = NATIONS.map(([k,en,ko,t,p,w]) => `
 <div class="nation"><div class="frame"><img src="assets/img/${k}.webp" alt="${ko}" loading="lazy"></div>
 <div class="nm"><div class="en">${en}</div><h3>${ko}</h3><span class="tagr">${t}</span><p>${p}</p><div class="who">출신 · <b>${w}</b></div></div></div>`).join('');

$('isleList').innerHTML = ISLES.map(([k,en,ko,p]) => `
 <div class="isle"><div class="frame"><img src="assets/img/${k}.webp" alt="${ko}" loading="lazy"></div>
 <div class="cap"><div class="k">${en}</div><h3>${ko}</h3><p>${p}</p></div></div>`).join('');

const ALL = {};
const num = s => /^\d/.test(s);
const poster = (c, navy, lead) => {
 ALL[c.k] = {c, navy};
 const amt = navy ? c.role : c.rw;
 return `<button class="wp${navy?' nv':''}${lead?' lead':''}" data-k="${c.k}" aria-label="${c.ko} 자세히 보기">
  <span class="pin"></span>
  ${lead?`<span class="ribbon">${navy?'COMMANDER':'CAPTAIN'}</span>`:''}
  <div class="w">${navy?'NAVY':'WANTED'}</div><div class="doa">${navy?'IMPERIAL ARBELA · 제국 해군':'DEAD OR ALIVE · 생사불문'}</div>
  <div class="por"><img src="${src(c.k,0)}" alt="" loading="lazy" style="object-position:${c.pos}"></div>
  <h4>${c.ko}</h4><div class="en">${c.en}</div><div class="ep">“${c.ep}”</div>
  <div class="rw">${navy?'RANK':'REWARD'}</div>
  <div class="amt${navy||!num(amt)?' txt':''}">${amt}${!navy&&num(amt)?'<span>G</span>':''}</div>
  <div class="meta">${c.meta.map(m=>`<span>${m}</span>`).join('')}${navy?'':`<span>${c.role}</span>`}</div>
  <div class="crime">${navy?'임무':'죄목'} · ${c.crime}</div>
  ${navy?'<span class="seal">ARBELA</span>':''}
 </button>`;
};

$('crewList').innerHTML = GROUPS.map(G => `
 <div class="grp" data-g="${G.g}">
  <div class="banner"><img src="assets/img/${G.img}.webp" alt="" loading="lazy"><div class="bt"><div class="ben">${G.en}</div><h3>${G.ko}</h3><div class="btag">${G.tag}</div></div></div>
  ${G.rows.map((r,i) => `<div class="prow${i===0?' first':''}">${r.map(c => poster(c, G.navy, i===0)).join('')}</div>`).join('')}
 </div>`).join('');

// tabs
const tabs = document.querySelectorAll('.crewtabs button');
tabs.forEach(b => b.addEventListener('click', () => {
 tabs.forEach(t => t.setAttribute('aria-pressed', t === b));
 document.querySelectorAll('.grp').forEach(g => g.hidden = !(b.dataset.g === 'all' || g.dataset.g === b.dataset.g));
}));

// dialog
const dlg = $('dlg'), main = $('dlgImg'), thumbs = $('dlgThumbs');
let cur = null;
const setActive = i => thumbs.querySelectorAll('button').forEach((b,j) => b.setAttribute('aria-pressed', i === j));

async function show(i, from) {
 const m0 = main.getBoundingClientRect();
 main.src = src(cur, i); main.alt = `${ALL[cur].c.ko} · ${EMO[i]}`;
 setActive(i);
 if (!from || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
 try { await main.decode(); } catch (e) {}
 const t = from.getBoundingClientRect(), m = main.getBoundingClientRect();
 main.style.transition = 'none';
 main.style.transformOrigin = '0 0';
 main.style.transform = `translate(${t.left - m.left}px,${t.top - m.top}px) scale(${t.width / m.width},${t.height / m.height})`;
 requestAnimationFrame(() => requestAnimationFrame(() => {
  main.style.transition = 'transform .5s cubic-bezier(.2,.75,.2,1)';
  main.style.transform = 'none';
 }));
}

document.addEventListener('click', e => {
 const p = e.target.closest('.wp'); if (!p) return;
 const {c, navy} = ALL[p.dataset.k];
 cur = c.k;
 $('dlgEn').textContent = c.en; $('dlgName').textContent = c.ko; $('dlgEp').textContent = c.ep;
 $('dlgRole').textContent = c.role;
 const rows = [['정보', c.meta.join(' · ')]];
 if (!navy) rows.push(['현상금', num(c.rw) ? c.rw + ' G' : c.rw], ['죄목', c.crime]); else rows.push(['임무', c.crime]);
 rows.push(['외형', c.look], ['성격', c.trait]);
 $('dlgMeta').innerHTML = rows.map(([a,b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('');
 $('dlgDesc').textContent = c.short;
 thumbs.innerHTML = EMO.map((n,i) => `<button type="button" data-i="${i}" aria-pressed="${i===0}"><img src="${src(c.k,i)}" alt="${n}"></button>`).join('');
 dlg.classList.toggle('navy', !!navy);
 main.style.transform = 'none';
 show(0);
 if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open','');
 dlg.querySelector('.dl').scrollTop = 0;
});
thumbs.addEventListener('click', e => {
 const b = e.target.closest('button'); if (!b) return;
 show(+b.dataset.i, b);
});
$('dlgClose').addEventListener('click', () => dlg.close());
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
}

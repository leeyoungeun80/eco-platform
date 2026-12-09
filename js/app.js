/* 사고유형별 썸네일 자동 생성 색상 + 아이콘 */
const CAT_STYLE = {
"추락":   { grad:"linear-gradient(150deg,#4D86FF,#3FC9EA)", icon:"M12 3v10m0 0l-4-4m4 4l4-4M5 19h14" },
"협착":   { grad:"linear-gradient(150deg,#6E78F5,#4D86FF)", icon:"M4 12h6m4 0h6M10 8l-2 4 2 4m4-8l2 4-2 4" },
"낙하물": { grad:"linear-gradient(150deg,#3E97FF,#3BDCA4)", icon:"M12 3v8m0 0l-3-3m3 3l3-3M6 16l6 5 6-5" },
"감전":   { grad:"linear-gradient(150deg,#3FC9EA,#4D86FF)", icon:"M13 2L5 13h6l-1 9 8-11h-6l1-9z" },
"전도":   { grad:"linear-gradient(150deg,#38BBDD,#3BDCA4)", icon:"M5 19h14M7 19l4-12 6 8" },
"질식":   { grad:"linear-gradient(150deg,#3BDCA4,#38B5D2)", icon:"M12 4a5 5 0 015 5c0 3-2 4-2 7H9c0-3-2-4-2-7a5 5 0 015-5zm-2 15h4" },
"맞음":   { grad:"linear-gradient(150deg,#F59E6E,#E05252)", icon:"M12 2a10 10 0 100 20 10 10 0 000-20zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" },
};
const DEFAULT_STYLE = { grad:"linear-gradient(150deg,#4D86FF,#3BDCA4)", icon:"M12 3l8 4v5c0 4.5-3.4 7.6-8 9-4.6-1.4-8-4.5-8-9V7l8-4z" };

function thumbHTML(item){
if(item.thumb){
return '<img src="${item.thumb}" alt="${item.title} 썸네일" loading="lazy">';
}
const s = CAT_STYLE[item.category] || DEFAULT_STYLE;
return <span class="thumb-fill" style="background:${s.grad}" aria-hidden="true">   <svg viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,.9)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${s.icon}"/></svg>   </span>;
}

/* ===================== 히어로(이번 주) 렌더 ===================== */
const latest = SHORTS[0];
const phone = document.getElementById("heroPhone");
phone.href = latest.url;
document.getElementById("heroPlayBtn").href = latest.url;
phone.innerHTML =   '${thumbHTML(latest)}   <span class="phone-overlay" aria-hidden="true"></span>   <span class="phone-top">   <span class="week-badge">${latest.week}</span>   <span class="dur-badge">${latest.duration}</span>   </span>   <span class="play-fab" aria-hidden="true">   <svg viewBox="0 0 24 24" fill="#0C1B2E"><path d="M8 5.5v13l11-6.5-11-6.5z"/></svg>   </span>  ';

/* ===================== 아카이브 그리드 ===================== */
const grid = document.getElementById("grid");
function renderGrid(){
const list = SHORTS.slice(1);
if(!list.length){
grid.innerHTML = '<div class="empty">아직 지난 사례가 없습니다. 다음 주를 기대해 주세요.</div>';
return;
}
grid.innerHTML = list.map(s=>   <a class="card" href="${s.url}" target="_blank" rel="noopener">   <div class="card-thumb">   ${thumbHTML(s)}   <span class="card-shade" aria-hidden="true"></span>   <span class="card-week">${s.week}</span>   <span class="card-dur">${s.duration}</span>   <span class="card-play" aria-hidden="true">   <svg viewBox="0 0 24 24" fill="#0C1B2E"><path d="M8 5.5v13l11-6.5-11-6.5z"/></svg>   </span>   </div>   <div class="card-body">   <div class="card-title">${s.title}</div>   </div>   </a>).join("");
}
renderGrid();

/* ===================== 아카이브 토글 ===================== */
const archiveToggle = document.getElementById("archiveToggle");
const archiveSection = document.getElementById("archive");
archiveToggle.addEventListener("click", () => {
const isOpen = archiveSection.classList.toggle("open");
archiveToggle.textContent = isOpen ? "지난 사례 접기" : "지난 사례 모아보기";
if(isOpen) setTimeout(() => archiveSection.scrollIntoView({behavior:"smooth", block:"start"}), 50);
});
'use strict';
const publications = [
  {year:2026,journal:'npj Precision Oncology',title:'Development and validation of artificial intelligence-based model for bladder cancer immunophenotyping using whole slide images',authors:'<strong>Zheng Q</strong>, Mei H, Weng X, et al.',doi:'10.1038/s41698-026-01443-9',roleZh:'共同第一作者',roleEn:'Co-first author'},
  {year:2026,journal:'Redox Biology',title:'The G9a-TRIM21 axis exacerbates diabetic renal ischemia-reperfusion injury by inducing methylation-dependent ubiquitination and degradation of FoxO3a to promote oxidative stress and pyroptosis',authors:'<strong>Zheng Q</strong>, Qin X, Huang S, et al.',doi:'10.1016/j.redox.2025.103964',roleZh:'第一作者',roleEn:'First author',noteZh:'2026 卷期 · 2025 年 12 月在线发表',noteEn:'2026 volume · Published online in December 2025'},
  {year:2025,journal:'Annals of Surgical Oncology',title:'Artificial Intelligence-Assisted Segmentation of Prostate Tumors and Neurovascular Bundles: Applications in Precision Surgery for Prostate Cancer',authors:'Mei H, Yang R, Huang J, et al., <strong>Zheng Q</strong>.',doi:'10.1245/s10434-025-17659-1',roleZh:'通讯作者',roleEn:'Corresponding author'},
  {year:2025,journal:'Annals of Surgical Oncology',title:'Deep Learning Predicts Lymphovascular Invasion Status in Muscle Invasive Bladder Cancer Histopathology',authors:'Jiao P, Wu S, Yang R, et al., <strong>Zheng Q</strong>.',doi:'10.1245/s10434-024-16422-2',roleZh:'通讯作者',roleEn:'Corresponding author',noteZh:'2025 卷期 · 2024 年 10 月在线发表',noteEn:'2025 volume · Published online in October 2024'},
  {year:2024,journal:'Cancer Medicine',title:'Predicting tumor mutation burden and VHL mutation from renal cancer pathology slides with self-supervised deep learning',authors:'<strong>Zheng Q</strong>, Wang X, Yang R, et al.',doi:'10.1002/cam4.70112',roleZh:'第一作者',roleEn:'First author'},
  {year:2022,journal:'Cancers',title:'Accurate Diagnosis and Survival Prediction of Bladder Cancer Using Deep Learning on Histological Slides',authors:'<strong>Zheng Q</strong>, Yang R, Ni X, et al.',doi:'10.3390/cancers14235807',roleZh:'第一作者',roleEn:'First author'}
];
let language = 'en';
let selectedYear = 'all';
const list = document.getElementById('publication-list');
const search = document.getElementById('publication-search');
function renderPublications() {
  const query = search.value.trim().toLocaleLowerCase();
  const matching = publications.filter(p => (selectedYear === 'all' || (selectedYear === 'earlier' ? p.year <= 2024 : p.year === Number(selectedYear))) && [p.title,p.journal,p.authors.replace(/<[^>]+>/g,''),p.doi,p.year].join(' ').toLocaleLowerCase().includes(query));
  list.innerHTML = matching.map((p,i) => `<article class="publication-item ${p.journal === 'npj Precision Oncology' ? 'featured' : ''}"><div class="publication-year">${p.year}</div><div class="publication-body"><div class="publication-meta"><span class="publication-journal">${p.journal}</span><span class="publication-role">${language === 'zh' ? p.roleZh : p.roleEn}</span></div><h3><a href="https://doi.org/${p.doi}" target="_blank" rel="noopener noreferrer">${p.title}</a></h3><p class="publication-authors">${p.authors}</p>${p.noteZh ? `<p class="publication-note">${language === 'zh' ? p.noteZh : p.noteEn}</p>` : ''}</div><a class="publication-arrow" href="https://doi.org/${p.doi}" target="_blank" rel="noopener noreferrer" aria-label="${language === 'zh' ? '阅读论文：' : 'Read paper: '}${p.title}">↗</a></article>`).join('');
  document.getElementById('no-results').hidden = matching.length !== 0;
  document.getElementById('publication-count').textContent = language === 'zh' ? `显示 ${matching.length} / ${publications.length} 篇精选论文` : `Showing ${matching.length} of ${publications.length} selected publications`;
}
document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
  selectedYear = button.dataset.filter;
  document.querySelectorAll('[data-filter]').forEach(other => { const active = other === button; other.classList.toggle('active', active); other.setAttribute('aria-pressed', String(active)); });
  renderPublications();
}));
search.addEventListener('input', renderPublications);
function setLanguage(next) {
  language = next;
  document.documentElement.lang = next === 'zh' ? 'zh-CN' : 'en';
  document.querySelectorAll('[data-zh][data-en]').forEach(element => {element.textContent = element.dataset[next];});
  search.placeholder = next === 'zh' ? search.dataset.placeholderZh : search.dataset.placeholderEn;
  const toggle = document.getElementById('language-toggle');
  toggle.innerHTML = `${next === 'zh' ? 'EN' : '中文'} <span aria-hidden="true">↗</span>`;
  toggle.setAttribute('aria-label', next === 'zh' ? 'Switch to English' : '切换至中文');
  document.querySelector('nav').setAttribute('aria-label',next === 'zh' ? '主要导航' : 'Main navigation');
  document.querySelector('.filter-group').setAttribute('aria-label',next === 'zh' ? '按年份筛选' : 'Filter by year');
  document.querySelector('.hero-portrait img').alt = next === 'zh' ? '郑庆源个人肖像' : 'Portrait of Qingyuan Zheng';
  document.getElementById('copy-status').textContent = '';
  updateMenuLabel();
  renderPublications();
  try { localStorage.setItem('qz-language-v2',next); } catch {}
}
document.getElementById('language-toggle').addEventListener('click', () => setLanguage(language === 'zh' ? 'en' : 'zh'));
const menu = document.getElementById('menu-toggle');
const navigation = document.getElementById('navigation');
function updateMenuLabel() { const open = menu.getAttribute('aria-expanded') === 'true'; menu.setAttribute('aria-label',language === 'zh' ? (open ? '关闭导航' : '展开导航') : (open ? 'Close navigation' : 'Open navigation')); }
function closeMenu() {navigation.classList.remove('open');menu.setAttribute('aria-expanded','false');updateMenuLabel();}
menu.addEventListener('click', () => { const open = navigation.classList.toggle('open'); menu.setAttribute('aria-expanded',String(open)); updateMenuLabel(); });
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click',closeMenu));
document.addEventListener('keydown', e => {if(e.key === 'Escape')closeMenu();});
document.getElementById('copy-email').addEventListener('click', async () => {
  const address = 'zqy710890394@whu.edu.cn';
  try {
    if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(address);
    else {const input = document.createElement('textarea');input.value = address;input.style.position='fixed';input.style.opacity='0';document.body.append(input);input.select();const copied = document.execCommand('copy');input.remove();if(!copied)throw Error('Clipboard unavailable');}
    document.getElementById('copy-status').textContent = language === 'zh' ? '已复制' : 'Copied';
  } catch {document.getElementById('copy-status').textContent = language === 'zh' ? '请选中上方邮箱手动复制' : 'Please select the email address to copy it.';}
});
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {for(const entry of entries)if(entry.isIntersecting){navigation.querySelectorAll('a').forEach(a=>a.classList.toggle('current',a.hash===`#${entry.target.id}`));}}, {rootMargin:'-15% 0px -60% 0px',threshold:0});
  document.querySelectorAll('main section[id]').forEach(section=>observer.observe(section));
}
let initialLanguage = 'en';
try {if(localStorage.getItem('qz-language-v2') === 'zh')initialLanguage='zh';}catch{}
setLanguage(initialLanguage);

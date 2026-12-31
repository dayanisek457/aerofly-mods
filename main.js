'use strict';
const catalog = window.MOD_CATALOG;
const byId = id => document.getElementById(id);
const esc = value => String(value ?? '').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const params = new URLSearchParams(location.search);
const mod = catalog.find(item => item.id === params.get('mod')) || catalog.find(item=>item.featured) || catalog[0];
const latest = mod.releases[0];
const shots = mod.gallery || [];
const dialog = byId('lightbox');
let current = 0, returnFocus = null;
const text = (id, value) => { byId(id).textContent = value; };
const urlFor = id => '?mod='+encodeURIComponent(id);
const v = release => 'v'+release.version;
const locked = release => Boolean(release.availableFrom && Date.now() < Date.parse(release.availableFrom));
const launchLabel = release => new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',timeZone:'Europe/Paris',timeZoneName:'short'}).format(new Date(release.availableFrom));
function refreshHero(){
  text('hero-download',locked(latest)?'Coming '+launchLabel(latest):'Download '+v(latest));
  text('featured-label',locked(latest)?'COMING SOON':mod.featured?'FEATURED MOD':'AVAILABLE NOW');
}

document.title = 'Aerofly Mods by Yanis' + (params.has('mod') ? ' | '+mod.name : '');
byId('hero-img').src = mod.hero.src;
byId('hero-img').alt = mod.hero.alt;
if(mod.hero.position) byId('hero-img').style.objectPosition = mod.hero.position;
byId('hero-title').innerHTML = mod.headline.map(esc).join('<br>') + '<span>.</span>';
text('hero-description',mod.description);
text('hero-release',v(latest).toUpperCase());
refreshHero();
text('mod-aircraft',mod.aircraft);
text('mod-simulator',mod.simulator);
text('mod-version','Version '+latest.version);
text('mod-format',mod.format);
text('gallery-description','Actual screenshots from the '+mod.name+' project. Explore the effects in close detail.');

function renderCatalog(query=''){
  const q=query.trim().toLowerCase();
  const results=catalog.filter(item=>[item.name,item.aircraft,item.category,item.summary].join(' ').toLowerCase().includes(q));
  byId('mod-grid').innerHTML=results.map(item=>`<a class="mod-card ${item.id===mod.id?'selected':''}" href="${esc(urlFor(item.id))}" ${item.id===mod.id?'aria-current="page"':''}><img src="${esc(item.hero.src)}" alt="" loading="lazy"><div class="mod-card-body"><div class="mod-card-kicker"><span>${esc(item.category)}</span><span>${esc(v(item.releases[0]))}${locked(item.releases[0])?' · Soon':''}</span></div><h3>${esc(item.name)}</h3><p>${esc(item.summary)}</p><span class="mod-card-link">${item.id===mod.id?'Current mod':'Explore mod'} <span aria-hidden="true">→</span></span></div></a>`).join('');
  byId('empty-state').hidden=results.length>0;
}
byId('search-wrap').hidden=catalog.length<3;
byId('mod-search').addEventListener('input',e=>renderCatalog(e.target.value));
renderCatalog();

function renderRelease(release){
  const pending=locked(release);
  text('download-release',pending?'Coming '+launchLabel(release)+' · '+v(release):'Public release · '+v(release)+(release===latest?' · Latest':''));
  text('release-description',pending?release.description+' Downloads will unlock automatically at launch.':release.description);
  text('release-hosting',pending?'Downloads open on 1 January 2027 at 11:00 CET (10:00 UTC).':release.hosting||'Files are hosted directly on GitHub Pages.');
  byId('release-notes').hidden=!release.changelog;
  text('release-compat',release.compatibility||'');
  byId('release-changes').innerHTML=(release.changelog||[]).map(x=>'<li>'+esc(x)+'</li>').join('');
  const resources=pending?[]:(release.resources||[]);
  byId('release-resources').hidden=!resources.length;
  byId('release-resources').innerHTML=resources.map(r=>`<a class="button outline" href="${esc(r.url)}" ${r.download?'download':'target="_blank" rel="noopener noreferrer"'}>${esc(r.label)}</a>`).join(' ');
  byId('editions').innerHTML=release.editions.map(e=>`<article class="edition ${e.recommended?'featured-edition':''}"><div class="edition-top"><div class="edition-symbol ${esc(e.symbol||'full')}-symbol" aria-hidden="true"><i></i><i></i><i></i></div>${e.recommended?'<span class="edition-tag">Recommended</span>':''}</div><h3>${esc(e.name)}</h3><p>${esc(e.description)}</p><div class="edition-bottom"><div class="file-meta"><span>${esc(v(release))}</span><span>${esc(e.format)}</span>${e.size?'<span>'+esc(e.size)+'</span>':''}</div>${pending?`<button class="button outline release-locked" type="button" disabled>Available at launch</button>`:`<a class="button ${e.recommended?'primary':'outline'}" href="${esc(e.url)}" ${e.direct?'download':'target="_blank" rel="noopener noreferrer"'}>Download ${esc(e.name)}</a>`}</div></article>`).join('');
  byId('release-folder').hidden=pending||!release.folder;
  if(!pending&&release.folder)byId('release-folder').href=release.folder;
  else byId('release-folder').removeAttribute('href');
}
byId('release-select').innerHTML=mod.releases.map(r=>`<option value="${esc(r.version)}">${esc(v(r))}${r===latest?' (latest)':''}</option>`).join('');
byId('release-picker').hidden=mod.releases.length<2;
byId('release-select').addEventListener('change',e=>renderRelease(mod.releases.find(r=>r.version===e.target.value)||latest));
const initialRelease=mod.releases.find(r=>r.version===params.get('version'))||latest;
byId('release-select').value=initialRelease.version;
renderRelease(initialRelease);
// Re-render exactly when the selected release changes from scheduled to available.
let releaseTimer;
function scheduleReleaseUnlock(){
  clearTimeout(releaseTimer);
  const selected=mod.releases.find(r=>r.version===byId('release-select').value)||latest;
  const next=[latest,selected].filter(locked).map(r=>Date.parse(r.availableFrom)-Date.now());
  if(next.length)releaseTimer=setTimeout(()=>{refreshHero();renderRelease(mod.releases.find(r=>r.version===byId('release-select').value)||latest);renderCatalog(byId('mod-search').value);scheduleReleaseUnlock();},Math.max(1,Math.min(...next,2147483647)+25));
}
byId('release-select').addEventListener('change',scheduleReleaseUnlock);
scheduleReleaseUnlock();
document.addEventListener('visibilitychange',()=>{if(!document.hidden){refreshHero();renderRelease(mod.releases.find(r=>r.version===byId('release-select').value)||latest);scheduleReleaseUnlock();}});

byId('faq').innerHTML=(mod.faq||[]).map((item,i)=>`<details ${i===0?'open':''}><summary>${esc(item.question)}<span aria-hidden="true"></span></summary><div class="answer">${item.answer.map(p=>'<p>'+esc(p)+'</p>').join('')}</div></details>`).join('');
const buttons = [];
if(!shots.length){
  byId('showcase').hidden=true;
  document.querySelectorAll('[data-gallery-nav]').forEach(x=>x.hidden=true);
}else{
  byId('thumbnails').innerHTML=shots.map((s,i)=>`<button class="thumb" data-shot="${i}" aria-pressed="false" type="button"><img src="${esc(s.src)}" alt="" loading="lazy"><span><strong>${esc(s.title)}</strong><small>${esc(s.context||'')}</small></span><i></i></button>`).join('');
  buttons.push(...document.querySelectorAll('.thumb'));
  buttons.forEach((b,i)=>b.addEventListener('click',()=>showShot(i)));
  if(shots.length===1){byId('prev').hidden=true;byId('next').hidden=true;}
  showShot(0);
}
function showShot(i){
  current=(i+shots.length)%shots.length;
  const shot=shots[current], featured=byId('featured-img');
  featured.src=shot.src;
  featured.alt=shot.alt;
  featured.style.objectPosition=shot.position||'center';
  byId('open-image').setAttribute('aria-label','View '+shot.title+' screenshot full size');
  text('shot-title',shot.title);
  text('shot-detail',shot.detail);
  text('shot-index',String(current+1).padStart(2,'0')+' / '+String(shots.length).padStart(2,'0'));
  buttons.forEach((b,j)=>{b.classList.toggle('active',j===current);b.setAttribute('aria-pressed',String(j===current));});
  if(dialog.open)updateDialog();
}
function updateDialog(){
  const s=shots[current];
  byId('dialog-img').src=s.src;
  byId('dialog-img').alt=s.alt;
  text('dialog-title',s.title);
  text('dialog-caption',s.detail);
  text('dialog-count',(current+1)+' of '+shots.length);
}
function openDialog(e){returnFocus=e.currentTarget;updateDialog();dialog.showModal();byId('close-lightbox').focus();}
byId('open-image').addEventListener('click',openDialog);
byId('expand').addEventListener('click',openDialog);
byId('close-lightbox').addEventListener('click',()=>dialog.close());
byId('prev').addEventListener('click',()=>showShot(current-1));
byId('next').addEventListener('click',()=>showShot(current+1));
dialog.addEventListener('click',e=>{if(e.target===dialog){const rect=dialog.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)dialog.close();}});
dialog.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();showShot(current+1);}else if(e.key==='ArrowLeft'){e.preventDefault();showShot(current-1);}});
dialog.addEventListener('close',()=>{if(returnFocus)returnFocus.focus();});

// Native same-origin download links keep the page open. Never fetch or preload TME files.
// Acknowledges the click, not completion (native downloads expose no completion event).
const thanks = byId('download-thanks');
let thanksShown = false, thanksTimer;
try { thanksShown = sessionStorage.getItem('amy-download-thanks') === '1'; } catch (_) {}
function dismissThanks(){ clearTimeout(thanksTimer); thanks.hidden = true; }
byId('dismiss-thanks').addEventListener('click',dismissThanks);
thanks.querySelector('.thanks-support').addEventListener('click',dismissThanks);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!thanks.hidden)dismissThanks();});
byId('editions').addEventListener('click',e=>{
  const link=e.target.closest('a[download]');
  if(!link||e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||thanksShown)return;
  thanksShown=true;
  try { sessionStorage.setItem('amy-download-thanks','1'); } catch (_) {}
  // Do not prevent default or delay the actual download.
  thanks.hidden=false;
  byId('download-thanks-title').textContent='Thanks for downloading! ♡';
  thanksTimer=setTimeout(dismissThanks,18000);
});
thanks.addEventListener('pointerenter',()=>clearTimeout(thanksTimer));
thanks.addEventListener('focusin',()=>clearTimeout(thanksTimer));

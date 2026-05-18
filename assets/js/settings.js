document.addEventListener('DOMContentLoaded',()=>{
  const u=requireAuth();
  if(!u) return;

  qs('#username').value=u.username||'';
  qs('#email').value=u.email||'';
  qs('#bio').value=u.bio||'';
  qs('#prefs').value=(u.preferences||[]).join(', ');
  qs('#avatarBox').innerHTML=avatar(u,'avatar');

  let newAvatar=u.avatar||'';

  qs('#avatarInput').addEventListener('change',async e=>{
    newAvatar=await fileToData(e.target.files[0]);
    if(newAvatar) qs('#avatarBox').innerHTML=`<div class="avatar"><img src="${newAvatar}" alt=""></div>`;
  });

  qs('#profileForm').addEventListener('submit',e=>{
    e.preventDefault();
    let us=users();
    const i=us.findIndex(x=>x.id===u.id);
    const updated={
      ...u,
      username:qs('#username').value.trim(),
      email:qs('#email').value.trim(),
      bio:qs('#bio').value.trim(),
      preferences:qs('#prefs').value.split(',').map(x=>x.trim()).filter(Boolean),
      avatar:newAvatar
    };
    if(!updated.username||!updated.email) return msg('error',t('nameEmailRequired'));
    if(us.some(x=>x.id!==u.id&&x.email===updated.email)) return msg('error',t('emailUsed'));
    us[i]=updated;
    setUsers(us);
    setCurrentUser(updated);
    msg('notice',t('profileUpdated'));
    setTimeout(()=>location.reload(),450);
  });

  qs('#passwordForm').addEventListener('submit',e=>{
    e.preventDefault();
    const old=qs('#oldPassword').value;
    const pass=qs('#newPassword').value;
    const confirm=qs('#confirmPassword').value;
    if(old!==u.password) return msg('error',t('currentPasswordWrong'));
    if(pass.length<6) return msg('error',t('newPasswordShort'));
    if(pass!==confirm) return msg('error',t('newPasswordsMismatch'));
    let us=users();
    const i=us.findIndex(x=>x.id===u.id);
    us[i]={...u,password:pass};
    setUsers(us);
    setCurrentUser(us[i]);
    qs('#passwordForm').reset();
    msg('notice',t('passwordChanged'));
  });

  renderEasterSettingsPanel();
  renderThemes();
  if(location.hash==='#themes'){
    setTimeout(()=>qs('#themesSection')?.scrollIntoView({behavior:'smooth',block:'start'}),80);
  }
});

function renderThemes(){
  const root=qs('#themesGrid');
  if(!root || !window.THEME_LIBRARY) return;

  const current=currentTheme();
  const active=window.THEME_LIBRARY[current];
  const themes=window.THEME_ORDER
    .filter(id=>id!=='windows-10'||localStorage.getItem('windowsEasterActive')==='yes')
    .map(id=>({id,...window.THEME_LIBRARY[id]}));

  root.innerHTML=`
    <div class="theme-compact-layout">
      <div class="theme-current-card compact-current">
        <div class="theme-current-preview theme-swatch" data-theme="${current}" aria-hidden="true">
          <div class="theme-swatch-top"><span></span><span></span><span></span></div>
          <div class="theme-swatch-title"></div>
          <div class="theme-swatch-lines"><span></span><span></span><span></span></div>
          <div class="theme-swatch-cards"><i></i><i></i></div>
        </div>
        <div class="theme-current-info">
          <span class="theme-pill">${esc(active.category)}</span>
          <h3 id="currentThemeTitle">${esc(active.name)}</h3>
          <p id="currentThemeDesc">${t('themeCompactHint')}</p>
        </div>
      </div>
      <div class="theme-list-panel">
        <div class="theme-list-head">
          <strong><i class="bi bi-palette2"></i> ${t('chooseTheme')}</strong>
          <span>${t('themeListHint')}</span>
        </div>
        <div class="theme-compact-list">
          ${themes.map(item=>themeMenuItem(item,current)).join('')}
        </div>
      </div>
    </div>`;

  qsa('[data-theme-option]').forEach(option=>option.addEventListener('click',()=>{
    const id=option.dataset.themeOption;
    setTheme(id);
    updateThemeChooser(id);
    msg('notice',t('themeChanged',{theme:window.THEME_LIBRARY[id].name}));
  }));
}

function themeMenuItem(item,current){
  return `
    <button type="button" class="theme-menu-item ${item.id===current?'selected':''}" data-theme-option="${item.id}" title="${esc(item.name)}">
      <span class="theme-option-preview theme-swatch" data-theme="${item.id}" aria-hidden="true"><i></i><b></b></span>
      <span class="theme-option-copy">
        <strong>${esc(item.name)}</strong>
        <small>${esc(item.category)}</small>
      </span>
      <i class="bi bi-check-circle-fill theme-option-check"></i>
    </button>`;
}

function updateThemeChooser(id){
  const item=window.THEME_LIBRARY[id];
  const preview=qs('.theme-current-preview');
  if(preview) preview.dataset.theme=id;
  const title=qs('#currentThemeTitle');
  const desc=qs('#currentThemeDesc');
  if(title) title.textContent=item.name;
  if(desc) desc.textContent=t('themeCompactHint');
  const pill=qs('.theme-current-info .theme-pill');
  if(pill) pill.textContent=item.category;
  qsa('[data-theme-option]').forEach(x=>x.classList.toggle('selected',x.dataset.themeOption===id));
}

function msg(type,text){
  const b=qs('#settingsMsg');
  b.className=type;
  b.textContent=text;
}


function renderEasterSettingsPanel(){
  const root=qs('#easterSettingsPanel');
  if(!root) return;
  const winActive=localStorage.getItem('windowsEasterActive')==='yes';
  const animeActive=!!activeAnimeMode();
  if(!winActive && !animeActive){
    root.innerHTML='';
    return;
  }
  root.innerHTML=`${winActive?`<section class="panel easter-fix-panel"><div><h2><i class="bi bi-windows"></i> ${t('windowsModeTitle')}</h2><p class="muted">${t('windowsModeText')}</p></div><button id="resetWindowsBtn" class="btn primary" type="button" data-help-key="helpResetWindows"><i class="bi bi-magic"></i><span>${t('fixEverything')}</span></button></section>`:''}${animeActive?`<section class="panel easter-fix-panel"><div><h2><i class="bi bi-stars"></i> ${t('animeModeTitle')}</h2><p class="muted">${t('animeModeText')}</p></div><div class="row wrap" style="gap:10px"><button id="openAnimeBtn" class="btn soft" type="button">${t('animeOpenAnime')}</button><button id="openMangaBtn" class="btn soft" type="button">${t('animeOpenManga')}</button><button id="openSakuraBtn" class="btn soft" type="button">${t('animeOpenSakura')}</button><button id="resetAnimeBtn" class="btn primary" type="button">${t('animeBack')}</button></div></section>`:''}`;
  qs('#resetWindowsBtn')?.addEventListener('click',()=>{ const previous=localStorage.getItem('preWindowsTheme')||'paper-classic'; localStorage.removeItem('windowsEasterActive'); localStorage.removeItem('preWindowsTheme'); setTheme(previous); renderEasterSettingsPanel(); renderThemes(); msg('notice',t('easterThanks'));});
  qs('#openAnimeBtn')?.addEventListener('click',()=>activateAnimeEasterMode('anime'));
  qs('#openMangaBtn')?.addEventListener('click',()=>activateAnimeEasterMode('manga'));
  qs('#openSakuraBtn')?.addEventListener('click',()=>activateAnimeEasterMode('sakura'));
  qs('#resetAnimeBtn')?.addEventListener('click',()=>{ clearAnimeEasterMode(); renderEasterSettingsPanel(); msg('notice',t('animeBack'));});
}


/* ===== ver53 settings easter controls override ===== */
function renderEasterSettingsPanel(){
  const root=qs('#easterSettingsPanel'); if(!root) return;
  const winActive=localStorage.getItem('windowsEasterActive')==='yes';
  const matrixActive=localStorage.getItem('matrixEasterActive')==='yes';
  if(!winActive && !matrixActive){root.innerHTML='';return;}
  root.innerHTML=`${winActive?`<section class="panel easter-fix-panel"><div><h2><i class="bi bi-windows"></i> ${t('windowsModeTitle')}</h2><p class="muted">${t('windowsModeText')}</p></div><button id="resetWindowsBtn" class="btn primary" type="button" data-help-key="helpResetWindows"><i class="bi bi-magic"></i><span>${t('fixEverything')}</span></button></section>`:''}${matrixActive?`<section class="panel easter-fix-panel"><div><h2><i class="bi bi-terminal"></i> ${t('matrixModeTitle')}</h2><p class="muted">${t('matrixModeText')}</p></div><button id="resetMatrixBtn" class="btn primary" type="button"><i class="bi bi-x-circle"></i><span>${t('matrixBack')}</span></button></section>`:''}`;
  qs('#resetWindowsBtn')?.addEventListener('click',()=>{const previous=localStorage.getItem('preWindowsTheme')||'paper-classic';localStorage.removeItem('windowsEasterActive');localStorage.removeItem('preWindowsTheme');setTheme(previous);renderEasterSettingsPanel();renderThemes();msg('notice',t('easterThanks'));});
  qs('#resetMatrixBtn')?.addEventListener('click',()=>{deactivateMatrix();renderEasterSettingsPanel();msg('notice',t('matrixBack'));});
}

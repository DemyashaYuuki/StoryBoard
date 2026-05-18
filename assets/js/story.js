let story;
let user;
let imgFiles=[];
const openCommentBoxes=new Set();

const STORY_EVENTS={bound:false};

document.addEventListener('DOMContentLoaded',()=>{
  user=requireAuth();
  if(!user)return;
  story=findStory(getParam('id'));
  if(!story){
    qs('main').innerHTML=`<div class="container page"><div class="error">${t('storyNotFound')}</div></div>`;
    return;
  }
  normalizeStoryData();
  renderStory();
  bindParagraphEvents();
  setupEditor();
  setupChat();
});

function normalizeStoryData(){
  story.paragraphs=Array.isArray(story.paragraphs)?story.paragraphs:[];
  story.paragraphs.forEach(p=>normalizeParagraph(p));
  story.chat=Array.isArray(story.chat)?story.chat:[];
  story.participants=Array.isArray(story.participants)?story.participants:[];
}
function normalizeParagraph(p){
  p.id=String(p.id||uid());
  p.authorId=String(p.authorId||'');
  p.reactions=p.reactions||{};
  ['heart','spark','idea'].forEach(k=>{
    p.reactions[k]=Array.isArray(p.reactions[k])?p.reactions[k].map(String):[];
  });
  p.comments=Array.isArray(p.comments)?p.comments:[];
  p.comments.forEach(c=>{c.id=String(c.id||uid());c.authorId=String(c.authorId||'')});
  p.images=Array.isArray(p.images)?p.images:[];
  return p;
}
function refreshStoryFromStorage(){
  const fresh=findStory(story.id);
  if(fresh){
    story=fresh;
    normalizeStoryData();
  }
  return story;
}
function persistStory(){
  normalizeStoryData();
  saveStory(story);
  refreshStoryFromStorage();
}
function paraKey(id){return String(id)}
function findParagraph(pid){return (story.paragraphs||[]).find(x=>String(x.id)===String(pid))}
function totalReactions(p){const r=p.reactions||{};return ['heart','spark','idea'].reduce((s,k)=>s+(r[k]||[]).length,0)}
function commentsCount(p){return (p.comments||[]).length}
function getByData(attr,value){return qsa(`[${attr}]`).find(x=>String(x.getAttribute(attr))===String(value))}

function renderStory(){
  normalizeStoryData();
  qs('#storyTitle').textContent=story.title;
  qs('#storyDesc').textContent=story.description||t('noDescription');
  qs('#storyGenre').textContent=story.genre||t('story');
  const cover=qs('#storyCover');
  cover.className='story-cover story-cover-large '+(story.cover?'has-img':'');
  cover.style.backgroundImage=story.cover?`url('${story.cover}')`:'';
  cover.innerHTML=`<div><span class="chip genre-badge cover-genre"><i class="bi bi-bookmark-fill"></i>${esc(story.genre||t('story'))}</span><h1>${esc(story.title)}</h1><p>${esc(story.description||'')}</p></div>`;
  renderParagraphs();
}
function renderParagraphs(){
  const root=qs('#paragraphs');
  root.innerHTML=story.paragraphs.length?story.paragraphs.map(paragraphHTML).join(''):`<div class="empty panel" data-empty-paragraphs>${t('noParagraphs')}</div>`;
}
function renderSingleParagraph(pid){
  const p=findParagraph(pid);
  const old=getByData('data-paragraph-id',pid);
  if(!p){old?.remove();return}
  if(old) old.outerHTML=paragraphHTML(p);
  else qs('#paragraphs')?.insertAdjacentHTML('beforeend',paragraphHTML(p));
}

function paragraphHTML(p){
  normalizeParagraph(p);
  const au=users().find(u=>String(u.id)===String(p.authorId));
  const canDelete=String(story.creatorId)===String(user.id)||String(p.authorId)===String(user.id);
  const reactions=p.reactions||{heart:[],spark:[],idea:[]};
  const pid=esc(String(p.id));
  const reactionItems=[['heart','bi-heart-fill','❤'],['spark','bi-stars','✨'],['idea','bi-lightbulb-fill','💡']];
  const reactsTotal=totalReactions(p);
  const cCount=commentsCount(p);
  const commentsOpen=openCommentBoxes.has(String(p.id));
  return `<section class="paragraph" data-paragraph-id="${pid}">
    <div class="row between paragraph-headline">
      <div class="row">${avatar(au)}<div><strong><a class="profile-link" href="profile.html?id=${encodeURIComponent(String(p.authorId))}">${esc(userName(p.authorId))}</a></strong><div class="muted small">${new Date(p.createdAt||Date.now()).toLocaleString()}</div></div></div>
      <div class="paragraph-actions">
        <div class="reaction-menu" data-help="${esc(t('helpReactionMenu')||'Choose a reaction')}">
          <button type="button" class="reaction-menu-btn" aria-haspopup="true" aria-label="${esc(t('helpReactionMenu')||'Choose a reaction')}"><i class="bi bi-emoji-smile"></i><span data-reaction-total>${reactsTotal}</span><i class="bi bi-list"></i></button>
          <div class="reaction-menu-list">
            ${reactionItems.map(([k,ic,label])=>`<button type="button" class="reaction ${(reactions[k]||[]).some(id=>String(id)===String(user.id))?'active':''}" data-pid="${pid}" data-react="${k}" title="${label}"><i class="bi ${ic}"></i><span>${(reactions[k]||[]).length}</span></button>`).join('')}
          </div>
        </div>
        <button type="button" class="btn soft comments-toggle-btn" data-comments-toggle="${pid}" aria-expanded="${commentsOpen}"><i class="bi bi-chat-left-text"></i><span>${t('addComment')}</span>${cCount?`<b>${cCount}</b>`:''}</button>
        ${canDelete?`<button type="button" class="btn danger" data-delete-para="${pid}"><i class="bi bi-trash"></i><span>${t('delete')}</span></button>`:''}
      </div>
    </div>
    <div class="paragraph-text">${esc(p.text)}</div>
    ${p.images?.length?`<div class="para-images">${p.images.map(src=>`<img src="${src}" alt="paragraph image">`).join('')}</div>`:''}
    <div class="comments-drawer ${commentsOpen?'':'hidden'}" data-comments-box="${pid}">
      <div class="comments-list">${commentsListHTML(p)}</div>
      <form class="row comment-form" data-comment-form="${pid}">
        <input class="input" name="comment" autocomplete="off" placeholder="${t('addComment')}">
        <button type="submit" class="btn primary"><i class="bi bi-send"></i><span>${t('send')}</span></button>
      </form>
    </div>
  </section>`;
}
function commentsListHTML(p){
  return (p.comments||[]).length?(p.comments||[]).map(c=>`<div class="comment"><strong><a class="profile-link" href="profile.html?id=${encodeURIComponent(String(c.authorId))}">${esc(userName(c.authorId))}</a></strong> <span class="muted small">${new Date(c.createdAt||Date.now()).toLocaleString()}</span><br>${esc(c.text)}</div>`).join(''):`<div class="muted small comments-empty">${t('noCommentsYet')||''}</div>`;
}

function bindParagraphEvents(){
  if(STORY_EVENTS.bound)return;
  STORY_EVENTS.bound=true;
  const root=qs('#paragraphs');
  root?.addEventListener('click',e=>{
    const reactBtn=e.target.closest('[data-react]');
    if(reactBtn){
      e.preventDefault();
      e.stopPropagation();
      toggleReaction(reactBtn.dataset.pid,reactBtn.dataset.react);
      return;
    }
    const commentsBtn=e.target.closest('[data-comments-toggle]');
    if(commentsBtn){
      e.preventDefault();
      toggleCommentsBox(commentsBtn.dataset.commentsToggle);
      return;
    }
    const delBtn=e.target.closest('[data-delete-para]');
    if(delBtn){
      e.preventDefault();
      deleteParagraph(delBtn.dataset.deletePara);
    }
  });
  root?.addEventListener('submit',e=>{
    const form=e.target.closest('[data-comment-form]');
    if(form){
      e.preventDefault();
      e.stopPropagation();
      addComment(form.dataset.commentForm,form);
    }
  });
}

function toggleCommentsBox(pid){
  const id=String(pid);
  const box=getByData('data-comments-box',id);
  const btn=getByData('data-comments-toggle',id);
  if(!box)return;
  const willOpen=box.classList.contains('hidden');
  box.classList.toggle('hidden',!willOpen);
  btn?.setAttribute('aria-expanded',String(willOpen));
  willOpen?openCommentBoxes.add(id):openCommentBoxes.delete(id);
}

function setupEditor(){
  if(story.status==='completed'){
    qs('#editorCard')?.classList.add('hidden');
    return;
  }
  const draftKey='draft_'+story.id+'_'+user.id;
  const textArea=qs('#paragraphText');
  textArea.value=localStorage.getItem(draftKey)||'';
  updateCounter();
  textArea.addEventListener('input',()=>{localStorage.setItem(draftKey,textArea.value);updateCounter()});
  qs('#imageInput').addEventListener('change',async e=>{
    imgFiles=[];
    for(const file of e.target.files)imgFiles.push(await fileToData(file));
    qs('#imagePreview').innerHTML=imgFiles.map(src=>`<img src="${src}" alt="preview">`).join('');
  });
  qs('#paragraphForm').addEventListener('submit',e=>{
    e.preventDefault();
    publishParagraph();
  });
  qs('#finishBtn').onclick=()=>{
    if(String(story.creatorId)!==String(user.id))return alert(t('onlyCreatorFinish'));
    let act=activeStories().filter(s=>String(s.id)!==String(story.id));
    setActiveStories(act);
    story.status='completed';
    let comp=completedStories();
    comp.unshift(({status,...clean})=>clean)(story);
    setCompletedStories(comp);
    location.href='stories.html';
  };
  qs('#deleteStoryBtn').onclick=()=>{
    if(String(story.creatorId)!==String(user.id))return alert(t('onlyCreatorDelete'));
    if(!confirm(t('deleteStoryConfirm')))return;
    setActiveStories(activeStories().filter(s=>String(s.id)!==String(story.id)));
    location.href='stories.html';
  };
}
function publishParagraph(){
  const form=qs('#paragraphForm');
  const text=qs('#paragraphText').value.trim();
  if(!text)return;
  const newParagraph=normalizeParagraph({
    id:String(uid()),
    authorId:String(user.id),
    text,
    images:[...imgFiles],
    createdAt:Date.now(),
    reactions:{heart:[],spark:[],idea:[]},
    comments:[]
  });
  story.paragraphs=story.paragraphs||[];
  story.paragraphs.push(newParagraph);
  story.participants=[...new Set([...(story.participants||[]).map(String),String(user.id)])];
  persistStory();

  qs('[data-empty-paragraphs]')?.remove();
  qs('#paragraphs').insertAdjacentHTML('beforeend',paragraphHTML(newParagraph));
  imgFiles=[];
  form.reset();
  qs('#imagePreview').innerHTML='';
  localStorage.removeItem('draft_'+story.id+'_'+user.id);
  updateCounter();
  const added=getByData('data-paragraph-id',newParagraph.id);
  added?.scrollIntoView({behavior:'smooth',block:'center'});
}
function updateCounter(){
  const area=qs('#paragraphText');
  if(!area || !qs('#wordCounter'))return;
  const n=countWords(area.value);
  qs('#wordCounter').textContent=`${n} ${t('words')}`;
}

function toggleReaction(pid,k){
  refreshStoryFromStorage();
  const p=findParagraph(pid);
  if(!p)return;
  p.reactions=p.reactions||{};
  p.reactions[k]=Array.isArray(p.reactions[k])?p.reactions[k].map(String):[];
  const uidStr=String(user.id);
  const exists=p.reactions[k].some(id=>String(id)===uidStr);
  p.reactions[k]=exists?p.reactions[k].filter(id=>String(id)!==uidStr):[...p.reactions[k],uidStr];
  persistStory();
  renderSingleParagraph(pid);
}
function addComment(pid,form){
  refreshStoryFromStorage();
  const inp=form.querySelector('input[name="comment"]');
  const text=(inp?.value||'').trim();
  if(!text)return false;
  const p=findParagraph(pid);
  if(!p)return false;
  p.comments=Array.isArray(p.comments)?p.comments:[];
  p.comments.push({id:String(uid()),authorId:String(user.id),text,createdAt:Date.now()});
  openCommentBoxes.add(String(pid));
  persistStory();

  const freshP=findParagraph(pid);
  const box=getByData('data-comments-box',String(pid));
  if(box){
    box.classList.remove('hidden');
    const list=box.querySelector('.comments-list');
    if(list) list.innerHTML=commentsListHTML(freshP||p);
    const toggle=getByData('data-comments-toggle',String(pid));
    if(toggle){
      toggle.setAttribute('aria-expanded','true');
      const count=commentsCount(freshP||p);
      const old=toggle.querySelector('b');
      if(old) old.textContent=String(count);
      else if(count) toggle.insertAdjacentHTML('beforeend',`<b>${count}</b>`);
    }
  }else{
    renderSingleParagraph(pid);
  }
  inp.value='';
  inp.focus();
  return false;
}
function deleteParagraph(pid){
  if(!confirm(t('deleteParagraphConfirm')))return;
  refreshStoryFromStorage();
  const p=findParagraph(pid);
  if(!p)return;
  if(!(String(story.creatorId)===String(user.id)||String(p.authorId)===String(user.id)))return alert(t('deleteParagraphDenied'));
  story.paragraphs=story.paragraphs.filter(x=>String(x.id)!==String(pid));
  openCommentBoxes.delete(String(pid));
  story.participants=[...new Set([String(story.creatorId),...story.paragraphs.map(p=>String(p.authorId))])];
  persistStory();
  getByData('data-paragraph-id',String(pid))?.remove();
  if(!story.paragraphs.length) qs('#paragraphs').innerHTML=`<div class="empty panel" data-empty-paragraphs>${t('noParagraphs')}</div>`;
}
function setupChat(){
  const btn=qs('#chatBtn'),drawer=qs('#chatDrawer');
  btn.onclick=()=>drawer.classList.toggle('hidden');
  qs('#chatForm').onsubmit=e=>{
    e.preventDefault();
    const text=e.target.message.value.trim();
    if(!text)return;
    refreshStoryFromStorage();
    story.chat=story.chat||[];
    story.chat.push({id:String(uid()),authorId:String(user.id),text,createdAt:Date.now()});
    persistStory();
    e.target.reset();
    renderChat();
  };
  renderChat();
}
function renderChat(){
  qs('#chatBox').innerHTML=(story.chat||[]).length?(story.chat||[]).map(m=>`<div class="chat-message"><strong>${esc(userName(m.authorId))}</strong><br>${esc(m.text)}</div>`).join(''):`<div class="muted small">${t('noMessages')}</div>`;
}

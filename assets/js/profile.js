document.addEventListener('DOMContentLoaded',()=>{if(!requireAuth())return;renderPublicProfile();});

function renderPublicProfile(){
  const targetId=getParam('id')||String(currentUser()?.id||'');
  const u=users().find(x=>String(x.id)===String(targetId));
  if(!u){qs('main').innerHTML=`<div class="container page"><div class="error">${t('profileNotFound')}</div></div>`;return;}
  const me=currentUser(); const isMe=String(me?.id)===String(u.id);
  const stories=allStories();
  const created=stories.filter(s=>String(s.creatorId)===String(u.id));
  const participated=stories.filter(s=>(s.paragraphs||[]).some(p=>String(p.authorId)===String(u.id)) && String(s.creatorId)!==String(u.id));
  const paragraphCount=stories.reduce((sum,s)=>sum+(s.paragraphs||[]).filter(p=>String(p.authorId)===String(u.id)).length,0);
  const completedCount=created.filter(s=>s.status==='completed').length;
  const prefs=(u.preferences||[]).length?(u.preferences||[]):[t('story')];
  qs('#profileHero').innerHTML=`<div class="profile-hero-main">${avatar(u,'avatar xl')}<div class="profile-hero-copy"><span class="eyebrow"><i class="bi bi-person-badge"></i> ${isMe?t('yourProfile'):t('profile')}</span><h1>${esc(u.username||'Writer')}</h1><p class="muted profile-bio">${esc(u.bio||t('profileBioEmpty'))}</p><div class="chips profile-pref-chips">${prefs.map(p=>`<span class="chip"><i class="bi bi-bookmark-heart"></i>${esc(p)}</span>`).join('')}</div><div class="profile-hero-actions">${profileActionsHTML(me,u,isMe)}<a class="btn soft" href="stories.html"><i class="bi bi-book"></i><span>${t('stories')}</span></a></div><div id="profileMsg" class="profile-inline-msg"></div></div></div>`;
  bindProfileActions(me,u);
  qs('#profileStats').innerHTML=`<article class="panel stat-card"><strong>${created.length}</strong><span>${t('profileStoriesCreated')}</span></article><article class="panel stat-card"><strong>${paragraphCount}</strong><span>${t('profileParagraphsWritten')}</span></article><article class="panel stat-card"><strong>${participated.length}</strong><span>${t('profileCollaborations')}</span></article><article class="panel stat-card"><strong>${completedCount}</strong><span>${t('profileFinishedStories')}</span></article>`;
  qs('#createdStories').innerHTML=created.length?created.map(profileStoryCard).join(''):`<div class="empty panel">${t('profileNoCreatedStories')}</div>`;
  qs('#participatedStories').innerHTML=participated.length?participated.map(profileStoryCard).join(''):`<div class="empty panel">${t('profileNoParticipatedStories')}</div>`;
}
function profileActionsHTML(me,u,isMe){
  if(isMe) return `<a class="btn primary" href="settings.html"><i class="bi bi-gear"></i><span>${t('settings')}</span></a><a class="btn soft" href="friends.html"><i class="bi bi-people"></i><span>${t('friends')}</span></a><a class="btn soft" href="messenger.html"><i class="bi bi-chat-dots"></i><span>${t('messages')}</span></a>`;
  const st=friendshipStatus(me.id,u.id);
  if(st==='friends') return `<button id="friendBtn" class="btn danger" type="button" data-action="remove"><i class="bi bi-person-dash"></i><span>${t('removeFriend')}</span></button><a class="btn primary" href="messenger.html?user=${encodeURIComponent(String(u.id))}"><i class="bi bi-send"></i><span>${t('sendMessage')}</span></a>`;
  if(st==='outgoing') return `<button id="friendBtn" class="btn soft" type="button" data-action="cancel"><i class="bi bi-clock"></i><span>${t('requestSent')}</span></button><button class="btn soft" type="button" disabled><i class="bi bi-lock"></i><span>${t('chatRequiresFriend')}</span></button>`;
  if(st==='incoming') return `<button id="friendBtn" class="btn primary" type="button" data-action="accept"><i class="bi bi-check2-circle"></i><span>${t('acceptFriend')}</span></button><button id="declineFriendBtn" class="btn soft" type="button"><i class="bi bi-x-circle"></i><span>${t('declineFriend')}</span></button>`;
  return `<button id="friendBtn" class="btn primary" type="button" data-action="send"><i class="bi bi-person-plus"></i><span>${t('sendFriendRequest')}</span></button><button class="btn soft" type="button" disabled><i class="bi bi-lock"></i><span>${t('chatRequiresFriend')}</span></button>`;
}
function bindProfileActions(me,u){
  const btn=qs('#friendBtn');
  btn?.addEventListener('click',()=>{
    const action=btn.dataset.action;
    if(action==='send'){sendFriendRequest(me.id,u.id);profileMsg(t('friendRequestSent'));}
    if(action==='cancel'){const req=outgoingFriendRequestTo(me.id,u.id);if(req)cancelFriendRequest(req.id);profileMsg(t('friendRequestCancelled'));}
    if(action==='accept'){const req=incomingFriendRequestFrom(me.id,u.id);if(req)acceptFriendRequest(req.id);profileMsg(t('friendRequestAccepted'));}
    if(action==='remove'){removeFriendship(me.id,u.id);profileMsg(t('friendRemoved'));}
    renderPublicProfile();
  });
  qs('#declineFriendBtn')?.addEventListener('click',()=>{const req=incomingFriendRequestFrom(me.id,u.id);if(req)declineFriendRequest(req.id);profileMsg(t('friendRequestDeclined'));renderPublicProfile();});
}
function profileMsg(text){const m=qs('#profileMsg');if(m){m.className='notice profile-inline-msg';m.textContent=text;}}
function profileStoryCard(s){return `<article class="story-card card"><div class="story-cover ${s.cover?'has-img':''}" ${s.cover?`style="background-image:url('${s.cover}')"`:''}><div><span class="chip genre-badge"><i class="bi bi-bookmark-fill"></i>${esc(s.genre||t('story'))}</span><h3>${esc(s.title)}</h3></div></div><div class="story-body"><p class="muted">${esc(s.description||t('noDescription'))}</p><div class="chips"><span class="chip"><i class="bi bi-text-paragraph"></i>${s.paragraphs?.length||0} ${t('paragraphs')}</span><span class="chip"><i class="bi bi-people"></i>${s.participants?.length||1} ${t('writers')}</span></div><a class="btn primary" href="story.html?id=${s.id}"><i class="bi bi-arrow-right-circle"></i><span>${s.status==='completed'?t('read'):t('open')}</span></a></div></article>`}

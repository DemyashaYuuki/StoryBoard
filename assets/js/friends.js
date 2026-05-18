let friendsMe;
let FRIENDS_EVENTS_BOUND=false;
document.addEventListener('DOMContentLoaded',()=>{friendsMe=requireAuth();if(!friendsMe)return;renderFriendsPage();qs('#friendSearch')?.addEventListener('input',renderAllUsers);});
function fmsg(text,type='notice'){const box=qs('#friendsMsg');if(!box)return;box.className=type;box.textContent=text;}
function userRow(u,actions=''){
  return `<article class="friend-row">${avatar(u)}<div class="friend-row-copy"><strong><a class="profile-link" href="profile.html?id=${encodeURIComponent(String(u.id))}">${esc(u.username||'Writer')}</a></strong><span>${esc(u.bio||u.email||'')}</span></div><div class="friend-row-actions">${actions}</div></article>`;
}
function requestRow(req,type){
  const other=getUserById(type==='incoming'?req.from:req.to); if(!other)return '';
  const actions=type==='incoming'
    ? `<button class="btn primary" data-accept-request="${esc(req.id)}"><i class="bi bi-check2"></i><span>${t('acceptFriend')}</span></button><button class="btn soft" data-decline-request="${esc(req.id)}"><i class="bi bi-x"></i><span>${t('declineFriend')}</span></button>`
    : `<button class="btn soft" data-cancel-request="${esc(req.id)}"><i class="bi bi-x"></i><span>${t('cancelRequest')}</span></button>`;
  return userRow(other,actions);
}
function renderFriendsPage(){renderRequestLists();renderFriendsList();renderAllUsers();bindFriendActions();}
function renderRequestLists(){
  const incoming=incomingFriendRequests(friendsMe.id);
  const outgoing=outgoingFriendRequests(friendsMe.id);
  qs('#incomingRequests').innerHTML=incoming.length?incoming.map(r=>requestRow(r,'incoming')).join(''):`<div class="empty compact-empty">${t('noIncomingRequests')}</div>`;
  qs('#outgoingRequests').innerHTML=outgoing.length?outgoing.map(r=>requestRow(r,'outgoing')).join(''):`<div class="empty compact-empty">${t('noOutgoingRequests')}</div>`;
}
function renderFriendsList(){
  const list=(getUserById(friendsMe.id)?.friends||[]).map(getUserById).filter(Boolean);
  qs('#friendsList').innerHTML=list.length?list.map(u=>userRow(u,`<a class="btn primary" href="messenger.html?user=${encodeURIComponent(String(u.id))}"><i class="bi bi-chat-dots"></i><span>${t('messages')}</span></a><button class="btn danger" data-remove-friend="${esc(String(u.id))}"><i class="bi bi-person-dash"></i><span>${t('removeFriend')}</span></button>`)).join(''):`<div class="empty compact-empty">${t('noFriendsYet')}</div>`;
}
function renderAllUsers(){
  const q=(qs('#friendSearch')?.value||'').trim().toLowerCase();
  const list=users().filter(u=>String(u.id)!==String(friendsMe.id)).filter(u=>!q||`${u.username||''} ${u.email||''}`.toLowerCase().includes(q));
  qs('#allUsersList').innerHTML=list.length?list.map(u=>{
    const st=friendshipStatus(friendsMe.id,u.id);
    let actions='';
    if(st==='friends') actions=`<a class="btn primary" href="messenger.html?user=${encodeURIComponent(String(u.id))}"><i class="bi bi-chat-dots"></i><span>${t('messages')}</span></a><button class="btn danger" data-remove-friend="${esc(String(u.id))}"><i class="bi bi-person-dash"></i><span>${t('removeFriend')}</span></button>`;
    else if(st==='outgoing') actions=`<button class="btn soft" data-cancel-user-request="${esc(String(u.id))}"><i class="bi bi-clock"></i><span>${t('requestSent')}</span></button>`;
    else if(st==='incoming') actions=`<button class="btn primary" data-accept-user-request="${esc(String(u.id))}"><i class="bi bi-check2"></i><span>${t('acceptFriend')}</span></button>`;
    else actions=`<button class="btn primary" data-send-request="${esc(String(u.id))}"><i class="bi bi-person-plus"></i><span>${t('sendFriendRequest')}</span></button>`;
    return userRow(u,actions);
  }).join(''):`<div class="empty compact-empty">${t('nothingFound')}</div>`;
}
function bindFriendActions(){
  if(FRIENDS_EVENTS_BOUND)return;
  FRIENDS_EVENTS_BOUND=true;
  document.addEventListener('click',e=>{
    const accept=e.target.closest('[data-accept-request]');
    const decline=e.target.closest('[data-decline-request]');
    const cancel=e.target.closest('[data-cancel-request]');
    const send=e.target.closest('[data-send-request]');
    const remove=e.target.closest('[data-remove-friend]');
    const acceptUser=e.target.closest('[data-accept-user-request]');
    const cancelUser=e.target.closest('[data-cancel-user-request]');
    if(accept){acceptFriendRequest(accept.dataset.acceptRequest);fmsg(t('friendRequestAccepted'));renderFriendsPage();}
    if(decline){declineFriendRequest(decline.dataset.declineRequest);fmsg(t('friendRequestDeclined'),'notice');renderFriendsPage();}
    if(cancel){cancelFriendRequest(cancel.dataset.cancelRequest);fmsg(t('friendRequestCancelled'),'notice');renderFriendsPage();}
    if(send){sendFriendRequest(friendsMe.id,send.dataset.sendRequest);fmsg(t('friendRequestSent'));renderFriendsPage();}
    if(remove){removeFriendship(friendsMe.id,remove.dataset.removeFriend);fmsg(t('friendRemoved'),'notice');renderFriendsPage();}
    if(acceptUser){const req=incomingFriendRequestFrom(friendsMe.id,acceptUser.dataset.acceptUserRequest);if(req)acceptFriendRequest(req.id);fmsg(t('friendRequestAccepted'));renderFriendsPage();}
    if(cancelUser){const req=outgoingFriendRequestTo(friendsMe.id,cancelUser.dataset.cancelUserRequest);if(req)cancelFriendRequest(req.id);fmsg(t('friendRequestCancelled'),'notice');renderFriendsPage();}
  },{once:false});
}

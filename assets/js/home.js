document.addEventListener('DOMContentLoaded',()=>{
  const u=currentUser();
  if(!u){
    renderGuestHome();
    return;
  }
  qs('#welcomeName').textContent=u.username;
  qs('#heroWelcome').innerHTML=t('heroText',{name:`<strong>${esc(u.username)}</strong>`});
  renderRecent();
});

function renderRecent(){
  const root=qs('#recentStories');
  const items=activeStories().slice(0,2);
  root.innerHTML=items.length?items.map(storyCard).join(''):`<div class="empty panel">${t('noStories')}</div>`;
}

function storyCard(s){
  return `<article class="story-card card"><div class="story-cover ${s.cover?'has-img':''}" ${s.cover?`style="background-image:url('${s.cover}')"`:''}><div><span class="chip genre-badge"><i class="bi bi-bookmark-fill"></i>${esc(s.genre||t('story'))}</span><h3>${esc(s.title)}</h3></div></div><div class="story-body"><p class="muted">${esc(s.description||t('noDescription'))}</p><p class="story-author-line">${t('byAuthor')} <a class="profile-link" href="profile.html?id=${encodeURIComponent(String(s.creatorId||''))}">${esc(userName(s.creatorId))}</a></p><a class="btn primary" href="story.html?id=${s.id}"><i class="bi bi-arrow-right-circle"></i><span>${t('open')}</span></a></div></article>`;
}

function renderGuestHome(){
  const main=qs('main');
  main.className='container page guest-home stack';
  main.innerHTML=`
    <section class="guest-hero panel">
      <div class="guest-hero-copy">
        <span class="eyebrow"><i class="bi bi-stars"></i> <span>${t('guestKicker')}</span></span>
        <h1>${t('guestTitle')}</h1>
        <p>${t('guestText')}</p>
        <div class="hero-actions">
          <a class="btn primary" href="register.html"><i class="bi bi-person-plus"></i><span>${t('guestStart')}</span></a>
          <a class="btn soft" href="login.html"><i class="bi bi-box-arrow-in-right"></i><span>${t('login')}</span></a>
        </div>
      </div>
      <div class="guest-book-preview" aria-hidden="true">
        <div class="book-cover-demo">
          <span>${t('guestBookLabel')}</span>
          <strong>${t('guestBookTitle')}</strong>
          <i class="bi bi-book-half"></i>
        </div>
      </div>
    </section>

    <section class="guest-carousel-section panel">
      <div class="section-head compact">
        <div>
          <h2>${t('guestFeaturesTitle')}</h2>
          <p class="muted">${t('guestFeaturesSubtitle')}</p>
        </div>
        <div class="carousel-controls">
          <button class="icon-btn" id="guestPrev" aria-label="Previous"><i class="bi bi-chevron-left"></i></button>
          <button class="icon-btn" id="guestNext" aria-label="Next"><i class="bi bi-chevron-right"></i></button>
        </div>
      </div>
      <div class="guest-carousel" id="guestCarousel">
        <div class="guest-carousel-track" id="guestCarouselTrack">
          ${guestFeatureCards().map(card=>`
            <article class="feature-slide">
              <div class="feature-icon"><i class="bi bi-${card.icon}"></i></div>
              <h3>${card.title}</h3>
              <p>${card.text}</p>
            </article>`).join('')}
        </div>
      </div>
      <div class="carousel-dots" id="guestDots"></div>
    </section>

    <section class="guest-cta panel">
      <div>
        <h2>${t('guestCtaTitle')}</h2>
        <p class="muted">${t('guestCtaText')}</p>
      </div>
      <a class="btn primary" href="register.html"><i class="bi bi-arrow-right-circle"></i><span>${t('guestCreateAccount')}</span></a>
    </section>`;
  applyI18n();
  setupGuestCarousel();
}

function guestFeatureCards(){
  return [
    {icon:'pen',title:t('featureWriteTitle'),text:t('featureWriteText')},
    {icon:'people',title:t('featureCollabTitle'),text:t('featureCollabText')},
    {icon:'chat-dots',title:t('featureChatTitle'),text:t('featureChatText')},
    {icon:'heart',title:t('featureReactTitle'),text:t('featureReactText')},
    {icon:'image',title:t('featureImagesTitle'),text:t('featureImagesText')},
    {icon:'palette2',title:t('featureThemesTitle'),text:t('featureThemesText')},
    {icon:'shield-check',title:t('featureProfilesTitle'),text:t('featureProfilesText')},
    {icon:'save2',title:t('featureDraftsTitle'),text:t('featureDraftsText')}
  ];
}

function setupGuestCarousel(){
  const track=qs('#guestCarouselTrack');
  const dots=qs('#guestDots');
  const slides=qsa('.feature-slide');
  if(!track||!dots||!slides.length) return;

  let page=0;
  let timer=null;
  const perPage=()=>window.matchMedia('(max-width: 700px)').matches?1:2;
  const pageCount=()=>Math.max(1,Math.ceil(slides.length/perPage()));

  function renderDots(){
    const count=pageCount();
    if(page>=count) page=count-1;
    dots.innerHTML=Array.from({length:count},(_,i)=>`<button class="carousel-dot ${i===page?'active':''}" data-slide="${i}" aria-label="Slide group ${i+1}"></button>`).join('');
    qsa('.carousel-dot').forEach(dot=>dot.addEventListener('click',()=>{setSlide(Number(dot.dataset.slide));start();}));
  }

  function setSlide(next){
    const count=pageCount();
    page=(next+count)%count;
    const first=slides[Math.min(page*perPage(),slides.length-1)];
    track.style.transform=`translateX(-${first.offsetLeft}px)`;
    qsa('.carousel-dot').forEach((dot,i)=>dot.classList.toggle('active',i===page));
  }

  function start(){
    stop();
    timer=setInterval(()=>setSlide(page+1),4600);
  }
  function stop(){ if(timer) clearInterval(timer); }

  renderDots();
  setSlide(0);
  qs('#guestPrev')?.addEventListener('click',()=>{setSlide(page-1);start();});
  qs('#guestNext')?.addEventListener('click',()=>{setSlide(page+1);start();});
  qs('#guestCarousel')?.addEventListener('mouseenter',stop);
  qs('#guestCarousel')?.addEventListener('mouseleave',start);
  window.addEventListener('resize',()=>{renderDots();setSlide(page);},{passive:true});
  start();
}

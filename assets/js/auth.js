document.addEventListener('DOMContentLoaded',()=>{
  const login=qs('#loginForm'), reg=qs('#registerForm');
  let avatarData='';

  qs('#avatarInput')?.addEventListener('change',async e=>{
    avatarData=await fileToData(e.target.files[0]);
    if(avatarData) qs('#avatarPreview').innerHTML=`<img src="${avatarData}" alt="">`;
  });

  const birthInput=qs('input[name="birthdate"]');
  const emailInput=qs('input[name="email"]');
  const registerBtn=qs('#registerSubmit');
  const birthField=qs('#birthField');
  const emailField=qs('#emailField');
  const ageError=qs('#ageError');
  const emailError=qs('#emailError');

  let birthLocked=false;
  let emailLocked=false;

  if(birthInput){
    birthInput.max=new Date().toISOString().slice(0,10);
    birthInput.addEventListener('input',()=>validateBirthdateLive());
    birthInput.addEventListener('change',()=>validateBirthdateLive());
    validateBirthdateLive();
  }

  if(emailInput){
    emailInput.addEventListener('input',()=>validateEmailLive());
    emailInput.addEventListener('change',()=>validateEmailLive());
    validateEmailLive();
  }

  login?.addEventListener('submit',e=>{
    e.preventDefault();
    const f=new FormData(login);
    const id=f.get('identity')?.trim();
    const pass=f.get('password');
    const u=users().find(x=>(x.username===id||x.email===id)&&x.password===pass);
    if(!u) return showMsg('error',t('wrongLogin'));
    setCurrentUser(u);
    location.href='index.html';
  });

  reg?.addEventListener('submit',e=>{
    e.preventDefault();
    const f=new FormData(reg);
    const username=f.get('username').trim();
    const email=f.get('email').trim();
    const birthdate=f.get('birthdate');
    const password=f.get('password');
    const confirm=f.get('confirm');

    const ageCheck=validateBirthdateLive(true);
    const emailCheck=validateEmailLive(true);

    if(!username||!email||!birthdate||!password) return showMsg('error',t('fillRequired'));
    if(!ageCheck.valid){
      showMsg('error',ageCheck.message);
      birthInput?.focus();
      return;
    }
    if(!emailCheck.valid){
      showMsg('error',emailCheck.message);
      emailInput?.focus();
      return;
    }

    if(password!==confirm) return showMsg('error',t('passwordsDoNotMatch'));

    const u={id:uid(),username,email,birthdate,password,avatar:avatarData,bio:'',preferences:[]};
    const list=users();
    list.push(u);
    setUsers(list);
    setCurrentUser(u);
    localStorage.removeItem('tutorialSeen');
    location.href='index.html';
  });

  function validateBirthdateLive(force=false){
    if(!birthInput) return {valid:true,message:''};
    const value=birthInput.value;

    if(!value){
      clearFieldError(birthField,birthInput,ageError);
      birthLocked=false;
      updateRegisterState();
      return {valid:!force,message:force?t('fillRequired'):''};
    }

    const age=getAgeFromBirthdate(value);

    if(age===null){
      birthLocked=true;
      setFieldError(birthField,birthInput,ageError,t('invalidBirthDate'));
      updateRegisterState();
      return {valid:false,message:t('invalidBirthDate')};
    }

    if(age<14){
      birthLocked=true;
      setFieldError(birthField,birthInput,ageError,t('underAgeBlocked'));
      updateRegisterState();
      return {valid:false,message:t('underAgeBlocked')};
    }

    if(age>120){
      birthLocked=true;
      setFieldError(birthField,birthInput,ageError,t('elderlyAgeBlocked'));
      updateRegisterState();
      return {valid:false,message:t('elderlyAgeBlocked')};
    }

    birthLocked=false;
    clearFieldError(birthField,birthInput,ageError);
    updateRegisterState();
    return {valid:true,message:''};
  }

  function validateEmailLive(force=false){
    if(!emailInput) return {valid:true,message:''};
    const value=emailInput.value.trim().toLowerCase();

    if(!value){
      clearFieldError(emailField,emailInput,emailError);
      emailLocked=false;
      updateRegisterState();
      return {valid:!force,message:force?t('fillRequired'):''};
    }

    if(users().some(u=>String(u.email||'').trim().toLowerCase()===value)){
      emailLocked=true;
      setFieldError(emailField,emailInput,emailError,t('emailUsedInline'));
      updateRegisterState();
      return {valid:false,message:t('emailUsedInline')};
    }

    emailLocked=false;
    clearFieldError(emailField,emailInput,emailError);
    updateRegisterState();
    return {valid:true,message:''};
  }

  function setFieldError(field,input,errorEl,text){
    field?.classList.add('field-invalid');
    input?.setAttribute('aria-invalid','true');
    if(errorEl){
      errorEl.textContent=text;
      errorEl.classList.remove('hidden');
    }
  }

  function clearFieldError(field,input,errorEl){
    field?.classList.remove('field-invalid');
    input?.removeAttribute('aria-invalid');
    if(errorEl) errorEl.classList.add('hidden');
  }

  function updateRegisterState(){
    if(!registerBtn) return;
    const locked=birthLocked||emailLocked;
    const title=birthLocked?t('registrationBlockedByAge'):(emailLocked?t('emailUsedInline'):'');
    registerBtn.disabled=locked;
    registerBtn.classList.toggle('is-disabled',locked);
    registerBtn.setAttribute('aria-disabled',locked?'true':'false');
    registerBtn.title=title;
  }
});

function showMsg(type,text){
  const box=qs('#formMsg');
  if(box){
    box.className=type;
    box.textContent=text;
  }
}

function getAgeFromBirthdate(value){
  const birth=new Date(value+'T00:00:00');
  if(!value||Number.isNaN(birth.getTime())) return null;
  const today=new Date();
  if(birth>today) return null;
  let age=today.getFullYear()-birth.getFullYear();
  const m=today.getMonth()-birth.getMonth();
  if(m<0||(m===0&&today.getDate()<birth.getDate())) age--;
  return age;
}

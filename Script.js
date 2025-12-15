const STORAGE = {
  users:'cas_users',
  complaints:'cas_complaints',
  authorities:'cas_auths',
  session:'cas_session'
};

const load = k => JSON.parse(localStorage.getItem(k) || '[]');
const save = (k,v) => localStorage.setItem(k,JSON.stringify(v));
const uid = p => p+'_'+Date.now().toString(36);

const sections = [
  'home','register','login','staffPanel',
  'complaints','authorityPanel','adminPanel'
];

function show(id){
  sections.forEach(s=>{
    document.getElementById(s).style.display = (s===id?'block':'none');
  });
}

function buildNav(){
  const nav=document.getElementById('topnav');
  nav.innerHTML='';
  const s=JSON.parse(localStorage.getItem(STORAGE.session));
  const add=(t,f)=>{const b=document.createElement('button');b.textContent=t;b.onclick=f;nav.appendChild(b);};

  add('Home',()=>show('home'));
  add('Register',()=>show('register'));
  add('Login',()=>show('login'));
  add('Complaints',()=>show('complaints'));

  if(s?.role==='staff') add('Staff',()=>show('staffPanel'));
  if(s?.role==='authority') add('Authority',()=>show('authorityPanel'));
  if(s?.role==='admin') add('Admin',()=>show('adminPanel'));
}

buildNav();

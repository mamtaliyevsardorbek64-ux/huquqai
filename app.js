(function(){
const L={uz:{home:'Bosh sahifa',docs:'Hujjatlar',ai:'AI maslahat',saved:'Saqlangan',search:'Hujjat qidirish…',all:'Barcha hujjatlar →',sub:'Ishonchli huquqiy yordamchi',save:'💾 Saqlash',empty:'Hali saqlangan hujjat yo‘q',note:'Hujjat matnlari o‘zbek tilida.',c:['Qarz shartnomasi','Uy-joy ijarasi','Oldi-sotdi','Ariza'],done:'Saqlandi',del:'O‘chirish'},
ru:{home:'Главная',docs:'Документы',ai:'AI помощник',saved:'Сохранённые',search:'Поиск (название на узбекском)…',all:'Все документы →',sub:'Надёжный правовой помощник',save:'💾 Сохранить',empty:'Пока нет сохранённых документов',note:'Тексты документов — на узбекском языке.',c:['Договор займа','Аренда жилья','Купля-продажа','Заявление'],done:'Сохранено',del:'Удалить'},
en:{home:'Home',docs:'Documents',ai:'AI assistant',saved:'Saved',search:'Search (names in Uzbek)…',all:'All documents →',sub:'Your trusted legal helper',save:'💾 Save',empty:'No saved documents yet',note:'Document texts are in Uzbek.',c:['Loan agreement','Housing lease','Sale contract','Application'],done:'Saved',del:'Delete'}};
const $=id=>document.getElementById(id), el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e;};
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}}, put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}};
let lang=get('hq_lang','uz'), view='home';
const box=document.querySelector('.container'), head=box.querySelector('header'), sel=$('docType');
head.innerHTML='<div class="app-top"><h1>HuquqAI</h1><div id="langs"></div></div><p id="appSub"></p>';
const home=el('div'), docs=el('div'), saved=el('div'), nav=el('nav','app-nav');
box.append(home,docs,saved,nav);
const search=el('input','app-search'), list=el('div'); docs.append(search,list);
const saveBtn=el('button','btn btn-secondary'); $('resultCard').append(saveBtn);
function open(v){view=v;const m={home:home,docs:docs,saved:saved,form:$('constructor'),ai:$('ai-chat')};
 Object.keys(m).forEach(k=>m[k].classList.toggle('hidden',k!==v));draw();window.scrollTo(0,0);}
function pick(type){sel.value=type;window.renderFields();open('form');}
function row(text,fn){const b=el('button','app-row',text);b.onclick=fn;return b;}
function fill(){const q=search.value.toLowerCase();list.replaceChildren(...[...sel.options].filter(o=>o.text.toLowerCase().includes(q)).map(o=>row(o.text,()=>pick(o.value))));}
search.oninput=fill;
function draw(){const t=L[lang];document.documentElement.lang=lang;$('appSub').textContent=t.sub;const pl=document.querySelector('a[href="/privacy.html"]');if(pl)pl.textContent={uz:'Maxfiylik siyosati',ru:'Политика конфиденциальности',en:'Privacy Policy'}[lang];search.placeholder=t.search;saveBtn.textContent=t.save;
 $('langs').replaceChildren(...['uz','ru','en'].map(k=>{const b=el('button',k===lang?'on':'',k.toUpperCase());b.onclick=()=>{lang=k;put('hq_lang',k);draw();};return b;}));
 const grid=el('div','app-grid');['qarz','ijara','oldisotdi','ariza'].forEach((k,i)=>{const b=el('button','app-card',t.c[i]);b.onclick=()=>pick(k);grid.append(b);});
 home.replaceChildren(grid,row(t.all,()=>open('docs')),row(t.ai,()=>open('ai')),el('p','app-note',t.note));
 const s=get('hq_saved',[]);saved.replaceChildren(...(s.length?s.map((d,i)=>{const c=el('div','card');const p=el('div','app-text',d);const x=row(t.del,()=>{s.splice(i,1);put('hq_saved',s);draw();});c.append(p,x);return c;}):[el('p','app-note',t.empty)]));
 nav.replaceChildren(...['home','docs','ai','saved'].map(k=>{const b=el('button',k===view?'on':'',t[k]);b.onclick=()=>open(k);return b;}));fill();}
saveBtn.onclick=()=>{const s=get('hq_saved',[]);s.unshift($('docResult').textContent);if(put('hq_saved',s.slice(0,30))){saveBtn.textContent=L[lang].done;}};
open('home');
if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>{});
})();

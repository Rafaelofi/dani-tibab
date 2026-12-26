const translations=[["HERITAGE • STYLE • CELEBRATION", "ባህል • ውበት • በዓል"], ["Our Culture, Our Beauty", "ባህላችን ውበታችን"], ["Explore Habesha fashion for everyday elegance and life's special occasions.", "ለዕለት ተዕለት እና ለልዩ ዝግጅቶች የሚሆኑ የሐበሻ ልብሶችን ያግኙ።"], ["Explore the collection", "ስብስቡን ይመልከቱ"], ["THE COLLECTION", "የልብስ ስብስብ"], ["Find your style", "የሚስማማዎትን ይምረጡ"], ["Search designs", "ልብስ ይፈልጉ"], ["Celebrate your heritage", "ባህላችንን እናክብር"], ["Discover traditional and contemporary Habesha clothing, from embroidered shirts to ceremonial dresses and coordinated outfits.", "ባህላዊ እና ዘመናዊ የሐበሻ ልብሶችን ያግኙ።"], ["Contact us for prices, availability and orders.", "ለዋጋ፣ ለትዕዛዝ እና ለተጨማሪ መረጃ ያግኙን።"], ["Contact Dani Tibab", "ዳኒ ጥበብን ያግኙ"], ["Message us on Telegram", "በቴሌግራም ያግኙን"], ["Scan or tap to open Telegram", "ቴሌግራምን ለመክፈት ይቃኙ ወይም ይጫኑ"], ["Collection", "ስብስብ"], ["About", "ስለ እኛ"], ["Contact", "ያግኙን"]];

const grid=document.querySelector('#grid'), filters=document.querySelector('#filters'), search=document.querySelector('#search'), dialog=document.querySelector('#preview');
const cats=['All','Women','Men','Bridal','Couples'], am=['ሁሉም','የሴቶች','የወንዶች','የሙሽራ','የጥንዶች'];
let category='All', lang='am', selected=null;
const label=c=>lang==='am'?am[cats.indexOf(c)]:c;
const name=p=>lang==='am'?label(p.category)+' ልብስ':p.name;
function render(){
filters.replaceChildren();
for(const c of cats){const b=document.createElement('button');b.textContent=label(c);b.setAttribute('aria-pressed',c===category);b.onclick=()=>{category=c;render()};filters.append(b)}
grid.replaceChildren();const q=search.value.toLowerCase().trim();
const list=products.filter(p=>(category==='All'||p.category===category)&&[p.name,p.category,am[cats.indexOf(p.category)]].some(s=>s.toLowerCase().includes(q)));
document.querySelector('#count').textContent=list.length+(lang==='am'?' ልብሶች':' designs');
for(const p of list){const b=document.createElement('button');b.className='product';const img=document.createElement('img');img.src=p.image;img.alt=name(p);img.loading='lazy';const caption=document.createElement('span');caption.textContent=name(p);b.append(img,caption);b.onclick=()=>{selected=p;const large=document.querySelector('#large');large.src=p.image;large.alt=name(p);document.querySelector('#caption').textContent=name(p);dialog.showModal()};grid.append(b)}}
function translate(){document.documentElement.lang=lang;document.querySelectorAll('[data-t]').forEach(el=>el.textContent=translations[Number(el.dataset.t)][lang==='am'?1:0]);document.querySelector('#language').textContent=lang==='am'?'English':'አማርኛ';search.placeholder=lang==='am'?'በስብስብ ይፈልጉ':'Search by collection';if(selected)document.querySelector('#caption').textContent=name(selected);render()}
document.querySelector('#language').onclick=()=>{lang=lang==='am'?'en':'am';translate()};search.addEventListener('input',render);document.querySelector('#close').onclick=()=>dialog.close();dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});translate();

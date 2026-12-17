(()=>{
const SUPABASE_URL='https://vnkxhmvjsgaogxwpwgla.supabase.co';
const KEY='sb_publishable_pHSDyJPe_fR83Jk6_c82JQ_J2o-rhhZ';
const SEED=[{"id": "p1", "name": "СВЕТ-108", "contractor": "Первый ключ", "technology": "Газоблок", "area": 108.0, "floors": 1.0, "bedrooms": 3.0, "style": "современный", "priceWarmMin": 80.0, "priceWarmMax": 85.0, "priceWhiteMin": 100.0, "priceWhiteMax": 120.0, "priceTurnkeyMin": 145.0, "priceTurnkeyMax": 160.0, "photo": "svet108/1.jpg, svet108/2.jpg", "description": "Дом со вторым светом — много воздуха и естественного освещения.\n\n- 3 спальни\n- Кухня-гостиная\n- 2 санузла\n- Терраса 12 м²\n\nФасад: баварская кладка, штукатурка.", "contact": "", "status": "published"}, {"id": "p2", "name": "Монреаль", "contractor": "Армада", "technology": "Каркас", "area": 169.0, "floors": 1.0, "bedrooms": 3.0, "style": "артдеко", "priceWarmMin": 60.0, "priceWarmMax": 70.0, "priceWhiteMin": 80.0, "priceWhiteMax": 90.0, "priceTurnkeyMin": 100.0, "priceTurnkeyMax": 120.0, "photo": "https://a-psk.ru/upload/resize_cache/iblock/890/dm661tv07v30sqs3eotku40tj6hh2km2/1806_710_1/monreal.jpg", "description": "Просторный одноэтажный коттедж «Монреаль» для семьи из 3–5 человек.\n\n- 4 спальни (одна — мастер-спальня)\n- 2 санузла\n- Гардеробная\n- Просторная прихожая\n- Бойлерная\n- Холл\n- Кухня-гостиная с кладовой и выходом на террасу\n\nКаркасный дом строится из строганой древесины камерной сушки — стропильная система и перекрытия выполнены из того же материала.\n\nПланировку можно адаптировать под клиента: архитектор вносит изменения уже на первой встрече.", "contact": "", "status": "published"}, {"id": "p3", "name": "Тип 86", "contractor": "Каскад Дом", "technology": "Каркас", "area": 87.5, "floors": 1.0, "bedrooms": 3.0, "style": "барнхаус", "priceWarmMin": 60.0, "priceWarmMax": 70.0, "priceWhiteMin": 80.0, "priceWhiteMax": 90.0, "priceTurnkeyMin": 100.0, "priceTurnkeyMax": 120.0, "photo": "kaskad87/1.webp, kaskad87/2.webp, kaskad87/4.avif, kaskad87/3.avif", "description": "Барнхаус с продуманной планировкой — компактный и функциональный формат для семьи из двух-трёх человек.\n\n- 87,5 м²\n- 1 этаж\n- 2 спальни\n- 2 санузла\n- Бойлерная\n\nФасад: планкен, кликфальц, клинкер", "contact": "", "status": "published"}, {"id": "p4", "name": "Lampi", "contractor": "Первый ключ", "technology": "Газоблок, Керамический кирпич", "area": 156.52, "floors": 1.0, "bedrooms": 4.0, "style": "райт", "priceWarmMin": 80.0, "priceWarmMax": 85.0, "priceWhiteMin": 100.0, "priceWhiteMax": 120.0, "priceTurnkeyMin": 145.0, "priceTurnkeyMax": 160.0, "photo": "lampi/1.webp, lampi/2.webp, lampi/3.webp, lampi/4.png", "description": "Lampi — современный одноэтажный дом в стиле райт с четырьмя спальнями, спроектированный по принципам органической архитектуры.\n\n- Размер 15,5 × 14,2 м\n- 2 санузла", "contact": "", "status": "published"}, {"id": "p5", "name": "Феникс", "contractor": "Промвек", "technology": "Газоблок", "area": 84.0, "floors": 2.0, "bedrooms": 4.0, "style": "классика", "priceWarmMin": 74.0, "priceWarmMax": 77.0, "priceWhiteMin": 90.0, "priceWhiteMax": 99.0, "priceTurnkeyMin": 102.0, "priceTurnkeyMax": 110.0, "photo": "fenix/1.jpg, fenix/2.jpg, fenix/3.png, fenix/4.png, fenix/5.png", "description": "", "contact": "", "status": "published"}, {"id": "p6", "name": "Хайтек Хаус", "contractor": "Промвек", "technology": "Газоблок", "area": 71.6, "floors": 2.0, "bedrooms": 4.0, "style": "классика", "priceWarmMin": 74.0, "priceWarmMax": 77.0, "priceWhiteMin": 90.0, "priceWhiteMax": 99.0, "priceTurnkeyMin": 102.0, "priceTurnkeyMax": 110.0, "photo": "hitechhouse/1.png, hitechhouse/2.png, hitechhouse/3.png, hitechhouse/4.png, hitechhouse/5.png", "description": "", "contact": "", "status": "published"}, {"id": "p7", "name": "Калипсо", "contractor": "Промвек", "technology": "Газоблок", "area": 84.0, "floors": 2.0, "bedrooms": 4.0, "style": "классика", "priceWarmMin": 74.0, "priceWarmMax": 77.0, "priceWhiteMin": 90.0, "priceWhiteMax": 99.0, "priceTurnkeyMin": 102.0, "priceTurnkeyMax": 110.0, "photo": "", "description": "", "contact": "", "status": "published"}, {"id": "p8", "name": "Анахата", "contractor": "Промвек", "technology": "Газоблок", "area": 84.0, "floors": 2.0, "bedrooms": 4.0, "style": "классика", "priceWarmMin": 74.0, "priceWarmMax": 77.0, "priceWhiteMin": 90.0, "priceWhiteMax": 99.0, "priceTurnkeyMin": 102.0, "priceTurnkeyMax": 110.0, "photo": "", "description": "", "contact": "", "status": "published"}, {"id": "p9", "name": "Паллантис", "contractor": "Промвек", "technology": "Каркас", "area": 63.0, "floors": 1.0, "bedrooms": 2.0, "style": "классика", "priceWarmMin": 84.0, "priceWarmMax": 93.5, "priceWhiteMin": 104.5, "priceWhiteMax": 110.0, "priceTurnkeyMin": 114.0, "priceTurnkeyMax": 121.0, "photo": "", "description": "", "contact": "", "status": "published"}, {"id": "p10", "name": "Тор", "contractor": "Промвек", "technology": "Каркас", "area": 69.0, "floors": 1.0, "bedrooms": 3.0, "style": "хай-тек", "priceWarmMin": 84.0, "priceWarmMax": 93.5, "priceWhiteMin": 104.5, "priceWhiteMax": 110.0, "priceTurnkeyMin": 114.0, "priceTurnkeyMax": 121.0, "photo": "", "description": "", "contact": "", "status": "published"}];
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fields=['name','contractor','technology','style','floors','bedrooms','area','description','contact','priceWarmMin','priceWarmMax','priceWhiteMin','priceWhiteMax','priceTurnkeyMin','priceTurnkeyMax'];

/* Categorized multi-select dictionaries; preserve existing custom/legacy values. */
const HOUSE_TECH_GROUPS=[
 ['Каменные и блочные',['Газобетон','Газосиликат','Пенобетон','Керамический блок','Кирпич','Силикатный кирпич','Керамзитобетонные блоки','Арболит','Полистиролбетон','Теплоблоки']],
 ['Деревянные',['Деревянный каркас','Каркасно-панельная (префаб)','SIP-панели','CLT-панели','Клеёный брус','Профилированный брус','Брус естественной влажности','Оцилиндрованное бревно','Рубленое бревно','Стоечно-балочная (Post & Beam)']],
 ['Бетон и металл',['Монолитный железобетон','Сборный железобетон (ЖБИ)','Несъёмная опалубка (ICF)','ЛСТК (металлокаркас)']],
 ['Модульные и комбинированные',['Модульное строительство','Комбинированная технология']]
];
const HOUSE_STYLE_GROUPS=[
 ['Современные',['Современный','Минимализм','Хай-тек','Барнхаус','Скандинавский','Финский','Джапанди','Эко-стиль','Органическая архитектура','Футуризм']],
 ['Загородная архитектура',['Шале','Фахверк','Стиль Райта (прерий)','A-frame','Бунгало','Ранчо','Американский коттедж','Английский коттедж','Русская усадьба']],
 ['Классические и региональные',['Классика','Неоклассика','Модерн (ар-нуво)','Прованс','Средиземноморский','Тосканский','Кантри','Лофт']]
];
const houseSplitMulti=value=>Array.isArray(value)?value.filter(Boolean):String(value||'').split(/\s*[,;|]\s*/).map(v=>v.trim()).filter(Boolean);
const houseMultiHas=(value,needle)=>houseSplitMulti(value).includes(needle);
function houseMultiSync(kind){
 const box=$(kind==='technology'?'housesTechnologyChecklist':'housesStyleChecklist');
 const field=$(kind==='technology'?'housesTechnologyValue':'housesStyleValue');
 const values=[...box.querySelectorAll('input[type="checkbox"]:checked')].map(el=>el.value);
 field.value=values.join(', ');
 const summary=$(kind==='technology'?'housesTechSelected':'housesStyleSelected');if(summary)summary.textContent='Выбрано: '+values.length;const tabCount=$(kind==='technology'?'housesTechCount':'housesStyleCount');if(tabCount)tabCount.textContent=String(values.length);
}
function houseMultiFill(kind,value){
 const box=$(kind==='technology'?'housesTechnologyChecklist':'housesStyleChecklist');
 const groups=kind==='technology'?HOUSE_TECH_GROUPS:HOUSE_STYLE_GROUPS;
 const known=new Set(groups.flatMap(g=>g[1]));
 const current=houseSplitMulti(value);
 const extras=current.filter(v=>!known.has(v));
 const toOptions=(names)=>names.map(name=>'<label class="houses-multi-option"><input type="checkbox" value="'+esc(name)+'" '+(current.includes(name)?'checked':'')+'><span>'+esc(name)+'</span></label>').join('');
 box.innerHTML=groups.map(([group,names])=>'<div class="houses-multi-group"><div class="houses-multi-group-name">'+esc(group)+'</div><div class="houses-multi-items">'+toOptions(names)+'</div></div>').join('')+(extras.length?'<div class="houses-multi-group"><div class="houses-multi-group-name">Сохранённые значения</div><div class="houses-multi-items">'+toOptions(extras)+'</div></div>':'');
 houseMultiSync(kind);
}
const houseMultiStyle=document.createElement('style');houseMultiStyle.textContent=`
.houses-multi-section{min-width:0;margin:6px 0;padding:16px;border:1px solid #e0e7eb;border-radius:14px;background:#fbfcfd}
.houses-multi-heading{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:12px}
.houses-multi-heading strong{font-size:14px;color:#213744}
.houses-multi-heading small{font-size:11px;color:#74838d}
.houses-multi-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:15px}
.houses-multi-group{background:#fff;border:1px solid #edf1f3;border-radius:11px;padding:12px}
.houses-multi-group-name{font-size:11px;font-weight:800;letter-spacing:.025em;color:#a35b17;margin-bottom:9px}
.houses-multi-items{display:flex;flex-wrap:wrap;gap:7px}
.houses-multi-option{position:relative;display:inline-flex!important;align-items:center!important;gap:7px!important;margin:0!important;padding:7px 10px!important;border:1px solid #dfe7ed;border-radius:9px;cursor:pointer;background:#fff;user-select:none;line-height:1.3}
.houses-multi-option:has(input:checked){background:#fff2e5;border-color:#ff8001;color:#925000;font-weight:700}
.houses-multi-option input{appearance:auto!important;width:15px!important;height:15px!important;accent-color:#ff8001;margin:0!important;flex:none}
.houses-multi-option span{font-size:12px}
@media(max-width:600px){.houses-multi-grid{grid-template-columns:1fr}.houses-multi-section{padding:10px}}
`;document.head.appendChild(houseMultiStyle);
const dbmap={priceWarmMin:'price_warm_min',priceWarmMax:'price_warm_max',priceWhiteMin:'price_white_min',priceWhiteMax:'price_white_max',priceTurnkeyMin:'price_turnkey_min',priceTurnkeyMax:'price_turnkey_max'};
let sb,session=null,isAdmin=false,houses=[],currentId=null,editImages=[],newFiles=[],editPlans=[],newPlans=[],authDialog;
const imgUrl=p=>{if(!p)return '';if(/^https?:|^blob:|^data:/.test(p))return p;return 'assets/images/'+p.replace(/^images\//,'')};
const photoList=p=>Array.isArray(p.images)?p.images:[];
const planList=p=>Array.isArray(p.plans)?p.plans:[];
const error=e=>{throw new Error(e?.message||String(e))};
async function rpcAdmin(){const {data,error:e}=await sb.rpc('is_hub_admin');if(e)error(e);return data===true}
function authUI(){let b=$('housesAdminOpen');b.style.display=isAdmin?'inline-flex':'none';$('hub5AuthButton').textContent=session?'Профиль':'Войти';$('hub5Status').textContent=session?(isAdmin?'Администратор':'Агент'):'Каталог открыт для просмотра'}
async function login(){let email=$('hub5Email').value.trim(),password=$('hub5Password').value;if(!email||!password)return alert('Укажи почту и пароль');$('hub5Login').disabled=true;try{const {error:e}=await sb.auth.signInWithPassword({email,password});if(e)error(e);authDialog.close();await refreshAuth()}catch(e){alert('Не удалось войти: '+e.message)}finally{$('hub5Login').disabled=false}}
async function refreshAuth(){const {data:{session:s}}=await sb.auth.getSession();session=s;isAdmin=false;if(session){try{isAdmin=await rpcAdmin()}catch(e){console.warn('HUB admin role check failed',e)}}authUI();if(!session||!document.documentElement.classList.contains('hub5102-allowed')){housesLoadSeq++;return}await load()}
function modalAuth(){authDialog.showModal()}
function num(v){return v===''||v===null||v===undefined?null:Number(v)}
function fromDB(p,images,variants=[]){let x={id:p.id,public_code:p.public_code||"",name:p.name,contractor:p.contractor,technology:p.technology,style:p.style,floors:p.floors,bedrooms:p.bedrooms,area:p.area,description:p.description,contact:p.contact,status:p.is_published?'published':'hidden',images:images.filter(i=>i.kind!=='floorplan').map(i=>i.url),plans:images.filter(i=>i.kind==='floorplan').map(i=>i.url),variants:variants.map(v=>({...v,plans:images.filter(i=>i.kind==='floorplan'&&i.variant_id===v.id).sort((a,b)=>a.sort_order-b.sort_order).map(i=>i.url)})),imageRows:images};for(let [a,b] of Object.entries(dbmap))x[a]=p[b];return x}
function toDB(p){let x={};for(let k of fields)x[dbmap[k]||k]=['area','floors','bedrooms',...Object.keys(dbmap)].includes(k)?num(p[k]):p[k]||null;x.is_published=p.status==='published';return x}
function publicHouseImage(path){return sb.storage.from('house-images').getPublicUrl(path).data.publicUrl}
async function signedImage(path){return publicHouseImage(path)}
let housesLoadSeq=0;async function load(attempt=0){if(!session||!document.documentElement.classList.contains('hub5102-allowed'))return;const seq=++housesLoadSeq;$('housesGrid').innerHTML='<div class="houses-loading" role="status">Загружаем проекты домов…</div>';try{const {data:projects,error:e}=await sb.from('house_projects').select('*').order('created_at',{ascending:false});if(e)error(e);const {data:images,error:ie}=await sb.from('project_images').select('*').order('sort_order');if(ie)error(ie);const {data:variants,error:ve}=await sb.from('house_plan_variants').select('*').order('sort_order');if(ve)error(ve);if(seq!==housesLoadSeq)return;let by={},variantsBy={};for(let i of images||[])(by[i.project_id]??=[]).push(i);for(let v of variants||[])(variantsBy[v.project_id]??=[]).push(v);let all=[];for(let p of projects||[]){let pics=[];for(let i of by[p.id]||[]){try{pics.push({...i,url:await signedImage(i.storage_path)})}catch(e){console.warn(e)}}all.push(fromDB(p,pics,variantsBy[p.id]||[]))}houses=all;render();hcUpdateButton();if(isAdmin)adminList()}catch(e){if(seq!==housesLoadSeq)return;console.warn('HUB projects loading error',e);if(attempt<1&&session&&document.documentElement.classList.contains('hub5102-allowed')&&!/permission denied|unauthorized|jwt|401|403/i.test(String(e.message))){await new Promise(resolve=>setTimeout(resolve,900));if(seq===housesLoadSeq)await load(attempt+1);return;}$('housesGrid').innerHTML='<div class="error-state">Не удалось загрузить проекты: '+esc(e.message)+' <button type="button" id="housesRetry">Повторить загрузку</button></div>';$('housesRetry').onclick=()=>load();}}
function options(){for(let [id,key,title] of [['housesTech','technology','Все технологии'],['housesBeds','bedrooms','Спальни: любые'],['housesFloors','floors','Этажи: любые']]){let el=$(id),old=el.value;el.innerHTML='<option value="">'+title+'</option>'+[...new Set(houses.filter(p=>p.status==='published').flatMap(p=>key==='technology'?houseSplitMulti(p[key]):[p[key]]).filter(v=>v!==null&&v!==undefined&&v!==''))].sort().map(v=>'<option value="'+esc(v)+'">'+esc(v)+'</option>').join('');el.value=old}}
function selected(p){try{return (JSON.parse(localStorage.getItem('izhs_session')||'{}').selectedHouseProjects||[]).some(x=>x.name===p.name)}catch(e){return false}}
function toggle(p){let s={};try{s=JSON.parse(localStorage.getItem('izhs_session')||'{}')}catch(e){}let a=s.selectedHouseProjects||[],i=a.findIndex(x=>x.name===p.name);if(i>=0)a.splice(i,1);else a.push({name:p.name,contractor:p.contractor,technology:p.technology,area:p.area,style:p.style,photo:photoList(p)[0]||'',description:p.description});s.selectedHouseProjects=a;s.updatedAt=Date.now();localStorage.setItem('izhs_session',JSON.stringify(s));window.postMessage({type:'izhs_session_update',session:s},location.origin);render();hcUpdateButton()}
function render(){options();let q=$('housesSearch').value.toLowerCase(),tech=$('housesTech').value,beds=$('housesBeds').value,floors=$('housesFloors').value,max=Number($('housesAreaMax').value)||Infinity,fin=$('housesFinish').value;let list=houses.filter(p=>p.status==='published'&&(!q||[p.name,p.contractor,p.description].join(' ').toLowerCase().includes(q))&&(!tech||houseMultiHas(p.technology,tech))&&(!beds||String(p.bedrooms)===beds)&&(!floors||String(p.floors)===floors)&&Number(p.area)<=max);$('housesCount').textContent=`Найдено проектов: ${list.length}`;$('housesGrid').innerHTML=list.length?list.map(p=>{let im=photoList(p)[0],price=p['price'+({warm:'Warm',white:'White',turnkey:'Turnkey'}[fin])+'Min'];return `<article class="house-card" data-house-detail="${esc(p.id)}" tabindex="0" role="button" aria-label="Открыть проект ${esc(p.name)}"><div class="house-card-image">${im?`<img src="${esc(imgUrl(im))}" alt="${esc(p.name)}" data-house-gallery="${esc(p.id)}">`:'🏠'}<span class="house-card-images">${photoList(p).length} фото</span></div><div class="house-card-body"><div class="house-contractor">${esc(p.contractor||'Подрядчик не указан')}</div><h3>${esc(p.name)}</h3><div class="house-features"><span>${esc(p.area||'—')} м²</span><span>${esc(p.bedrooms??'—')} спален</span><span>${esc(p.floors??'—')} этажей</span><span>${esc(p.technology||'—')}</span></div><div class="house-price">${price&&p.area?'от '+Math.round(price*1000*p.area).toLocaleString('ru-RU')+' ₽':'Цена по запросу'} </div><div class="house-finish-label">Комплектация: ${esc(({warm:'Тёплый контур',white:'White Box',turnkey:'Под ключ'})[fin]||'Уточняется')}</div><button class="house-pick ${selected(p)?'active':''}" data-house-pick="${esc(p.id)}">${selected(p)?'✓ В подборке':'Добавить в подборку'}</button></div></article>`}).join(''):'<div class="empty-results">Проектов пока нет. Администратор может загрузить их из исходного каталога.</div>'}
function adminList(){$('housesAdminList').innerHTML=houses.map(p=>`<div class="houses-admin-row"><strong>${esc(p.name)} <span class="hub-id-chip">${esc(p.public_code||"ID не присвоен")}</span></strong><small>${p.status==='published'?'Опубликован':'Скрыт'} · ${esc(p.area)} м²</small><button data-edit="${esc(p.id)}">Изменить</button><button data-toggle="${esc(p.id)}">${p.status==='published'?'Скрыть':'Опубликовать'}</button><button data-del="${esc(p.id)}">Удалить</button></div>`).join('')}

/* Editable planning alternatives: one variant holds up to two floor drawings. */
let planVariants=[],activePlanVariant=0;
const planVariantsStyle=document.createElement('style');planVariantsStyle.textContent="\n.houses-variants-admin{background:#f7faff;border:1px solid #dfeaf1;border-radius:16px;padding:17px;margin-top:18px}\n.houses-variants-title{display:flex;justify-content:space-between;align-items:center;gap:10px}\n.houses-variants-title button,#housesVariantRemove{border:1px solid #d7e1e9;border-radius:9px;padding:9px 12px;background:white;cursor:pointer}\n.houses-variants-help{color:#60717d;font-size:12px}\n.houses-variant-tabs{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}\n.houses-variant-tabs button{border:1px solid #d9e3ea;border-radius:999px;background:white;color:#334753;padding:10px 14px;cursor:pointer}\n.houses-variant-tabs button.active{background:#fff1e2;border-color:#ff8001;color:#9e4c00;font-weight:800}\n.houses-variants-admin .houses-long{display:block;margin:10px 0}\n.houses-variants-admin .houses-long input,.houses-variants-admin .houses-long textarea{display:block;width:100%;margin-top:5px;border:1px solid #d7e1e9;border-radius:8px;padding:10px;font:inherit}\n#housesVariantRemove{color:#b42318;margin-top:10px}\n#housesVariantRemove:disabled{opacity:.4;cursor:not-allowed}\n";document.head.appendChild(planVariantsStyle);
function planActive(){return planVariants[activePlanVariant]}
function planRemember(){
 const v=planActive();if(!v)return;
 v.title=$('housesVariantTitle').value.trim();
 v.description=$('housesVariantDescription').value.trim();
 v.editPlans=editPlans;v.newPlans=newPlans;
}
function planSetActive(index){
 planRemember();activePlanVariant=index;
 const v=planActive();if(!v)return;
 editPlans=v.editPlans;newPlans=v.newPlans;
 $('housesVariantTitle').value=v.title||'';
 $('housesVariantDescription').value=v.description||'';
 planVariantTabs();preview();
}
function planVariantTabs(){
 $('housesVariantTabs').innerHTML=planVariants.map((v,i)=>'<button type="button" class="'+(i===activePlanVariant?'active':'')+'" data-variant-tab="'+i+'">'+esc(v.title||'Вариант '+(i+1))+'</button>').join('');
 $('housesVariantRemove').disabled=planVariants.length<=1;
}
function planVariantAdd(){
 planRemember();planVariants.push({id:null,title:'Вариант '+(planVariants.length+1),description:'',editPlans:[],newPlans:[]});
 planSetActive(planVariants.length-1);planStatus('Создан вариант. Добавьте планировку и сохраните проект.');
}
function planVariantRemove(){
 if(planVariants.length<=1)return;
 const item=planVariants[activePlanVariant];
 if(item.editPlans.length&&!confirm('Удалить вариант и его планировки после сохранения проекта?'))return;
 for(let f of item.newPlans)URL.revokeObjectURL(f.preview);
 planVariants.splice(activePlanVariant,1);activePlanVariant=Math.min(activePlanVariant,planVariants.length-1);
 const v=planActive();editPlans=v.editPlans;newPlans=v.newPlans;
 $('housesVariantTitle').value=v.title;$('housesVariantDescription').value=v.description;
 planVariantTabs();preview();
}
/* Compact, accessible tabs for the project editor. */
function housesEditorTab(which,focusTab=false){
 const form=$('housesForm');if(!form)return;
 const tabs=[...form.querySelectorAll('[data-houses-tab]')];
 const target=tabs.find(t=>t.dataset.housesTab===which)||tabs[0];
 if(!target)return;
 tabs.forEach(tab=>{
  const active=tab===target;tab.classList.toggle('active',active);
  tab.setAttribute('aria-selected',String(active));tab.tabIndex=active?0:-1;
 });
 form.querySelectorAll('[data-houses-panel]').forEach(panel=>{panel.hidden=panel.dataset.housesPanel!==target.dataset.housesTab});
 if(focusTab)target.focus();
 const body=$('housesAdminModal').querySelector('.houses-modal-body');
 if(body&&body.scrollTop>135)body.scrollTo({top:65,behavior:'smooth'});
}
function housesEditorInvalid(e){
 const panel=e.target.closest('[data-houses-panel]');if(panel&&panel.hidden)housesEditorTab(panel.dataset.housesPanel);
}
function openForm(p){
 currentId=p?.id||null;newFiles=[];const f=$('housesForm');f.reset();
 for(const [k,v] of Object.entries(p||{}))if(f.elements.namedItem(k))f.elements.namedItem(k).value=v??'';
 houseMultiFill('technology',p?.technology);houseMultiFill('style',p?.style);
 editImages=(p?.imageRows||[]).filter(i=>i.kind!=='floorplan').map(i=>({...i}));
 const variants=p?.variants?.length?p.variants:[{id:null,title:'Основной вариант',description:''}];
 planVariants=variants.map(v=>({id:v.id||null,title:v.title,description:v.description||'',editPlans:(p?.imageRows||[]).filter(i=>i.kind==='floorplan'&&(i.variant_id===v.id||!i.variant_id&&!v.id)).map(i=>({...i})),newPlans:[]}));
 // Preserve unmatched legacy drawings in the initial alternative.
 const legacy=(p?.imageRows||[]).filter(i=>i.kind==='floorplan'&&!i.variant_id);
 if(legacy.length&&planVariants[0]&&planVariants[0].id)planVariants[0].editPlans.push(...legacy.map(i=>({...i})));
 activePlanVariant=0;editPlans=planVariants[0].editPlans;newPlans=planVariants[0].newPlans;
 $('housesVariantTitle').value=planVariants[0].title;$('housesVariantDescription').value=planVariants[0].description;
 planVariantTabs();planStatus('Планировки сохраняются вместе с проектом.');
 $('housesAdminList').classList.add('hidden');$('housesAdminModal').querySelector('.houses-admin-actions').classList.add('hidden');
 f.classList.remove('hidden');housesEditorTab('main');$('housesModalTitle').textContent=p?'Редактировать проект':'Добавить проект';preview();
}
function closeForm(){planVariants=[];activePlanVariant=0;$('housesForm').classList.add('hidden');$('housesAdminList').classList.remove('hidden');$('housesAdminModal').querySelector('.houses-admin-actions').classList.remove('hidden');$('housesModalTitle').textContent='Проекты домов';newFiles=[];newPlans=[];planStatus('');adminList()}
function preview(){let all=[...editImages.map(x=>({url:x.url})),...newFiles.map(x=>({url:x.preview}))];$('housesImagePreview').innerHTML=all.map((p,i)=>`<div class="houses-preview"><img src="${esc(p.url)}" alt="Фото"><b>${i===0?'★ Главное фото':''}</b><button type="button" data-main="${i}">Главное ↑</button><button type="button" data-remove="${i}">Удалить ✕</button></div>`).join('');
let plans=[...editPlans.map(x=>({url:x.url})),...newPlans.map(x=>({url:x.preview}))];$('housesPlanPreview').innerHTML=plans.map((x,i)=>`<div class="houses-preview houses-plan-preview"><img src="${esc(x.url)}" alt="Планировка этажа ${i+1}"><b>Этаж ${i+1}</b><button type="button" data-plan-remove="${i}">Удалить ✕</button></div>`).join('')||'<span class="houses-plan-empty">Планировок пока нет</span>'}
function filesAdd(files){for(let f of files){if(!['image/jpeg','image/png','image/webp'].includes(f.type)){alert('Допустимы JPG, PNG, WebP: '+f.name);continue}if(f.size>10*1024*1024){alert('Максимум 10 МБ: '+f.name);continue}newFiles.push({file:f,preview:URL.createObjectURL(f)})}preview()}
function planStatus(message,isError=false){const el=$('housesPlanStatus');if(el){el.textContent=message;el.style.color=isError?'#b42318':'#187446'}}
function planFilesAdd(files){
 let count=0;
 for(const f of files){
  if(!['image/jpeg','image/png','image/webp'].includes(f.type)){
   planStatus('Файл «'+f.name+'» не поддерживается. Нужен JPG, PNG или WebP. PDF пока не принимается.',true);continue;
  }
  if(f.size>10*1024*1024){planStatus('«'+f.name+'» больше 10 МБ. Уменьшите файл.',true);continue}
  if(editPlans.length+newPlans.length>=2){planStatus('Максимум две планировки. Удалите ненужную, чтобы добавить другую.',true);break}
  newPlans.push({file:f,preview:URL.createObjectURL(f)});
  count++;
 }
 preview();
 if(count)planStatus('Выбрано новых планировок: '+newPlans.length+'. Нажмите «Сохранить проект», чтобы загрузить их в облако.');
}
async function upload(projectId,file){let ext=(file.name.split('.').pop()||'jpg').toLowerCase();let path=projectId+'/'+crypto.randomUUID()+'.'+ext;let {error:e}=await sb.storage.from('house-images').upload(path,file,{contentType:file.type,upsert:false});if(e)error(e);return path}
async function saveProject(e){
 e.preventDefault();if(!isAdmin)return;
 const btn=$('housesForm').querySelector('[type=submit]');btn.disabled=true;btn.textContent='Сохраняем…';
 planRemember();
 try{
  if(planVariants.some(v=>!v.title.trim()))throw new Error('Укажите название каждого варианта планировки');
  houseMultiSync('technology');houseMultiSync('style');
  const fd=new FormData(e.target),p=Object.fromEntries(fd.entries()),row=toDB(p);
  let id=currentId,created=false;
  if(!id){const {data,error:e}=await sb.from('house_projects').insert(row).select('id').single();if(e)error(e);id=data.id;created=true}
  // Persist variant names before attaching their images; never remove existing images on upload failure.
  for(let i=0;i<planVariants.length;i++){
   const v=planVariants[i],payload={project_id:id,title:v.title.trim(),description:v.description||null,sort_order:i};
   if(v.id){const {error:e}=await sb.from('house_plan_variants').update(payload).eq('id',v.id);if(e)error(e)}
   else{const {data,error:e}=await sb.from('house_plan_variants').insert(payload).select('id').single();if(e)error(e);v.id=data.id}
  }
  let order=0;
  for(const im of editImages){const {error:e}=await sb.from('project_images').update({kind:'photo',sort_order:order++}).eq('id',im.id);if(e)error(e)}
  for(const entry of newFiles){const path=await upload(id,entry.file);const {error:e}=await sb.from('project_images').insert({project_id:id,storage_path:path,kind:'photo',sort_order:order++});if(e)error(e)}
  for(const v of planVariants){
   let floor=0;
   for(const im of v.editPlans){const {error:e}=await sb.from('project_images').update({kind:'floorplan',variant_id:v.id,sort_order:floor++}).eq('id',im.id);if(e)error(e)}
   for(const entry of v.newPlans){
    planStatus('Загружаем «'+entry.file.name+'»…');
    const path=await upload(id,entry.file);
    const {error:e}=await sb.from('project_images').insert({project_id:id,storage_path:path,kind:'floorplan',variant_id:v.id,sort_order:floor++});
    if(e)error(e)
   }
  }
  if(!created){const {error:e}=await sb.from('house_projects').update(row).eq('id',id);if(e)error(e)}
  const original=houses.find(x=>x.id===id);
  const old=original?.imageRows||[];
  const keep=new Set([...editImages,...planVariants.flatMap(v=>v.editPlans)].map(x=>x.storage_path));
  // Delete old image records only once all new metadata and uploads succeeded.
  for(const im of old){if(keep.has(im.storage_path))continue;const {error:e}=await sb.from('project_images').delete().eq('id',im.id);if(e)error(e);const {error:se}=await sb.storage.from('house-images').remove([im.storage_path]);if(se)console.warn('Old file cleanup',se)}
  const retained=new Set(planVariants.map(v=>v.id));
  for(const v of original?.variants||[]){if(retained.has(v.id))continue;const {error:e}=await sb.from('house_plan_variants').delete().eq('id',v.id);if(e)error(e)}
  for(const entry of [...newFiles,...planVariants.flatMap(v=>v.newPlans)])URL.revokeObjectURL(entry.preview);
  planStatus('Варианты сохранены.');closeForm();await load();alert('Проект и варианты планировок сохранены!');
 }catch(err){console.error('Save house project',err);planStatus('Ошибка: '+(err.message||String(err)),true);alert('Ошибка сохранения: '+(err.message||String(err)))}
 finally{btn.disabled=false;btn.textContent='Сохранить проект'}
}
async function importSeed(){if(!isAdmin)return;if(houses.length&&!confirm('В базе уже есть проекты. Импорт может создать дубликаты. Продолжить?'))return;if(!confirm('Загрузить исходные проекты и их изображения в Supabase? Это может занять несколько минут.'))return;let b=$('housesSeedImport');b.disabled=true;let ok=0,failed=[];for(let p of SEED){b.textContent='Импорт '+(ok+1)+'/'+SEED.length+' · '+p.name;try{let row=toDB({...p,status:'hidden'});let {data,error:e}=await sb.from('house_projects').insert(row).select('id').single();if(e)error(e);let files=(p.images||p.photo?.split(',')||[]).filter(Boolean);let order=0;for(let name of files){try{let path='assets/images/'+name.replace(/^images\//,'');let res=await fetch(encodeURI(path));if(!res.ok)throw Error('Нет файла '+path);let blob=await res.blob();let mime=blob.type||({'png':'image/png','jpg':'image/jpeg','jpeg':'image/jpeg','webp':'image/webp'}[name.split('.').pop().toLowerCase()]||'');if(!['image/png','image/jpeg','image/webp'].includes(mime))continue;let file=new File([blob],name.split('/').pop(),{type:mime});if(file.size>10*1024*1024)continue;let sp=await upload(data.id,file);let {error:ie}=await sb.from('project_images').insert({project_id:data.id,storage_path:sp,sort_order:order++});if(ie)error(ie)}catch(imErr){failed.push(p.name+': '+imErr.message)}}ok++}catch(err){failed.push(p.name+': '+err.message)}}b.disabled=false;b.textContent='⇧ Загрузить исходные проекты';await load();alert('Импортировано проектов: '+ok+'. Созданы как черновики. Ошибок изображений/проектов: '+failed.length+(failed.length?'\n'+failed.slice(0,10).join('\n'):''))}
function gallery(p){hdOpen(p)}
async function importPhotosZip(file){
 if(!isAdmin||!session){alert('Войди как администратор');return}
 if(!file)return;
 const label=$('housesPhotoZip').closest('label');const original=label.firstChild.textContent;
 const status=document.createElement('div');status.style.cssText='padding:12px;margin:8px 0;border:1px solid #ffcf99;background:#fff8ee;border-radius:9px;font-size:12px;white-space:pre-wrap;line-height:1.6';
 label.parentElement.insertAdjacentElement('afterend',status);
 const setStatus=t=>{status.textContent=t;};
 label.style.pointerEvents='none';label.style.opacity='.55';
 try{
  if(!window.JSZip){setStatus('Загружаю модуль чтения ZIP…');await new Promise((resolve,reject)=>{let x=document.createElement('script');x.src='https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js';x.onload=resolve;x.onerror=()=>reject(Error('Не удалось загрузить JSZip. Проверь интернет.'));document.head.appendChild(x)})}
  setStatus('Читаю архив…');const zip=await window.JSZip.loadAsync(file);
  const mappings=SEED.map(p=>({name:p.name,paths:(p.photo||'').split(',').map(x=>x.trim()).filter(x=>x&&!/^https?:/i.test(x))})).filter(x=>x.paths.length);
  const tasks=[],notFound=[];
  for(const m of mappings){
   const project=houses.find(h=>h.name.trim().toLocaleLowerCase('ru')===m.name.trim().toLocaleLowerCase('ru'));
   if(!project){notFound.push(m.name+' — проекта нет в базе');continue}
   if(project.imageRows?.length){notFound.push(m.name+' — уже есть фотографии, пропущен во избежание дубликатов');continue}
   for(let i=0;i<m.paths.length;i++){
    const wanted='images/'+m.paths[i].replace(/^images\//,'');
    const entry=Object.values(zip.files).find(f=>!f.dir&&(f.name.toLowerCase().endsWith('/'+wanted.toLowerCase())||((wanted.toLowerCase().endsWith('.avif')||wanted.toLowerCase().endsWith('.jpg'))&&f.name.toLowerCase().endsWith('/'+wanted.replace(/\.(avif|jpg)$/i,'.webp').toLowerCase()))));
    if(entry)tasks.push({project,entry,order:i});else notFound.push(m.name+': '+wanted+' отсутствует в ZIP');
   }
  }
  if(!tasks.length){setStatus('Подходящих новых фотографий не найдено.\n'+notFound.join('\n'));return}
  const names=[...new Set(tasks.map(t=>t.project.name))];
  if(!confirm('Найдено '+tasks.length+' фото для '+names.length+' проектов:\n'+names.join(', ')+'\n\nЗагрузить в Supabase? Существующие фото не затрагиваем.')){setStatus('Импорт отменён.');return}
  let ok=0;const errors=[];
  for(let i=0;i<tasks.length;i++){
   const t=tasks[i];setStatus('Загружаю '+(i+1)+'/'+tasks.length+' · '+t.project.name+' · '+t.entry.name+'\nУспешно: '+ok+'; ошибок: '+errors.length);
   let storagePath=null;
   try{
    const data=await t.entry.async('uint8array');
    let ext=t.entry.name.split('.').pop().toLowerCase();
    const mime=ext==='jpg'||ext==='jpeg'?'image/jpeg':ext==='png'?'image/png':ext==='webp'?'image/webp':null;
    if(!mime)throw Error('Формат '+ext+' не поддерживается хранилищем');
    if(data.byteLength>10*1024*1024)throw Error('Файл больше 10 МБ');
    const f=new File([data],t.entry.name.split('/').pop(),{type:mime});
    storagePath=await upload(t.project.id,f);
    const {error:e}=await sb.from('project_images').insert({project_id:t.project.id,storage_path:storagePath,sort_order:t.order});
    if(e)error(e);ok++;
   }catch(e){errors.push(t.project.name+': '+t.entry.name+' — '+e.message);if(storagePath)await sb.storage.from('house-images').remove([storagePath]).catch(()=>{})}
  }
  await load();adminList();
  setStatus('Готово! Загружено: '+ok+' из '+tasks.length+'. Ошибок: '+errors.length+'.\n'+(errors.length?'Ошибки:\n'+errors.join('\n')+'\n':'')+(notFound.length?'Пропущено:\n'+notFound.join('\n'):'')+'\n\nСтатус публикации домов не менялся.');
 }catch(e){setStatus('Ошибка импорта: '+e.message)}finally{label.style.pointerEvents='';label.style.opacity='';$('housesPhotoZip').value=''}
}

const hdCSS='.hd-overlay{position:fixed;inset:0;z-index:15000;background:#10202bca;display:grid;place-items:center;padding:16px}.hd-dialog{width:min(1000px,100%);max-height:95dvh;overflow:auto;border-radius:19px;background:#fff;color:#263540}.hd-head{position:sticky;top:0;background:#fff;z-index:2;padding:15px 22px;border-bottom:1px solid #e9eef1;display:flex;justify-content:space-between;align-items:center}.hd-head button,.hd-nav button{cursor:pointer;border:0;background:#f1f3f5;padding:10px 14px;border-radius:10px}.hd-main{padding:22px;display:grid;gap:18px}.hd-hero{height:380px;background:#f2f5f6;border-radius:12px;display:flex;align-items:center;justify-content:center;position:relative}.hd-hero img{width:100%;height:100%;object-fit:contain}.hd-nav{position:absolute;inset:0;display:flex;align-items:center;justify-content:space-between;pointer-events:none;padding:12px}.hd-nav button{pointer-events:auto}.hd-thumbs{display:flex;gap:8px;overflow-x:auto}.hd-thumbs button{height:70px;width:94px;flex:none;overflow:hidden;border:2px solid transparent;border-radius:8px;padding:0;cursor:pointer}.hd-thumbs button.active{border-color:#ff8001}.hd-thumbs img{width:100%;height:100%;object-fit:cover}.hd-facts,.hd-prices{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.hd-facts div,.hd-prices div{background:#f5f7f8;border-radius:10px;padding:13px}.hd-facts small,.hd-prices small{display:block;color:#74838c;margin-bottom:5px}.hd-desc{white-space:pre-line;line-height:1.65}.hd-actions{display:flex;gap:10px;flex-wrap:wrap}.hd-actions button{border:0;background:#ff8001;color:#fff;border-radius:10px;padding:12px 16px;font-weight:700;cursor:pointer}.hd-actions .secondary{background:#edf2f4;color:#273945}@media(max-width:650px){.hd-overlay{padding:0}.hd-dialog{height:100dvh;max-height:100dvh;border-radius:0}.hd-main{padding:14px}.hd-hero{height:270px}.hd-facts{grid-template-columns:repeat(2,1fr)}.hd-prices{grid-template-columns:1fr}}';
const hdStyle=document.createElement('style');hdStyle.textContent=hdCSS;document.head.appendChild(hdStyle);
let hdOverlay=null,hdIndex=0,hdFocus=null,hdVariantId=null;
function hdPrice(value,area){return Number(value)>0&&Number(area)>0?'от '+Math.round(value*1000*area).toLocaleString('ru-RU')+' ₽':'По запросу'}
function hdImages(p){return photoList(p).map(imgUrl).filter(x=>/^https?:\/\//i.test(x))}
function hdPlans(p,variantId){const variants=p.variants||[];if(variants.length){const v=variants.find(v=>v.id===variantId)||variants[0];return (v.plans||[]).map(imgUrl).filter(x=>/^https?:\/\//i.test(x))}return planList(p).map(imgUrl).filter(x=>/^https?:\/\//i.test(x))}

hdStyle.textContent += '.hd-dialog{width:min(1240px,98vw)}.hd-main{padding:24px 32px}.hd-hero{height:min(70vh,720px);min-height:420px}.hd-hero img{object-fit:contain}.hd-thumbs button{width:135px;height:94px}.hd-plan-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px}.hd-plan-grid figure{margin:0;background:#f6f8f9;padding:10px;border-radius:12px}.hd-plan-grid img{width:100%;height:340px;object-fit:contain}.hd-plan-grid figcaption{text-align:center;font-size:12px;color:#657581;padding:9px}.houses-plan-preview{width:180px}.houses-plan-preview img{height:140px;object-fit:contain}.houses-plan-empty{font-size:12px;color:#85939b;padding:10px}.houses-plan-drop{margin-top:18px;background:#f7faff;border-color:#b9d3e3}@media(max-width:650px){.hd-dialog{width:100vw}.hd-main{padding:14px}.hd-hero{height:370px;min-height:300px}.hd-plan-grid img{height:270px}}';

/* Refined gallery: image fills the available stage rather than floating in grey bars. */
hdStyle.textContent += `
.hd-overlay{background:rgba(14,26,38,.68);backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px)}
.hd-dialog{width:min(1120px,96vw);border-radius:26px;box-shadow:0 28px 90px rgba(10,25,40,.28);background:#fff;overflow:auto}
.hd-head{padding:20px 28px;border-bottom:0}
.hd-head strong{font-size:23px;letter-spacing:-.03em}
.hd-head>button{width:42px;height:42px;border-radius:50%;font-size:19px;display:grid;place-items:center;box-shadow:0 4px 14px rgba(0,0,0,.08)}
.hd-main{padding:0 28px 28px;gap:22px}
.hd-hero{height:auto;min-height:0;aspect-ratio:16/9;overflow:hidden;border-radius:22px;background:#fff;box-shadow:0 6px 24px rgba(0,0,0,.08)}
.hd-hero img{display:block;width:100%;height:100%;object-fit:cover;object-position:center}
.hd-nav{padding:16px}
.hd-nav button{width:48px;height:48px;border-radius:50%;font-size:26px;background:rgba(255,255,255,.82);backdrop-filter:blur(8px);box-shadow:0 3px 14px rgba(0,0,0,.16);line-height:1}
.hd-nav button:hover{background:#fff}
.hd-thumbs{justify-content:center;gap:12px;padding:3px 2px 9px}
.hd-thumbs button{width:146px;height:94px;border:2px solid #fff;border-radius:14px;box-shadow:0 4px 11px rgba(22,39,51,.12);transition:transform .15s, border-color .15s}
.hd-thumbs button:hover{transform:translateY(-2px)}
.hd-thumbs button.active{border-color:#ff8001;outline:1px solid #ff8001;outline-offset:1px}
@media(max-width:650px){.hd-dialog{width:100vw;border-radius:0}.hd-head{padding:16px}.hd-main{padding:0 12px 20px;gap:16px}.hd-hero{height:auto;min-height:0;aspect-ratio:4/3;border-radius:16px}.hd-thumbs{justify-content:flex-start}.hd-thumbs button{width:92px;height:66px}.hd-nav button{width:38px;height:38px;font-size:21px}}
`;
hdStyle.textContent+="\n.hd-variant-switch{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}\n.hd-variant-switch button{cursor:pointer;border:1px solid #dfe6eb;border-radius:999px;background:#fff;color:#425460;padding:10px 14px;font-weight:650}\n.hd-variant-switch button.active{border-color:#ff8001;background:#fff2e4;color:#a55300}\n.hd-variant-desc{color:#647782;font-size:13px;line-height:1.55}\n";
function hdMarkup(p){
 const pics=hdImages(p),plans=hdPlans(p,hdVariantId),active=pics[hdIndex];const variant=p.variants?.find(v=>v.id===hdVariantId)||p.variants?.[0];
 const facts=[['Площадь',p.area?p.area+' м²':'—'],['Этажи',p.floors||'—'],['Спальни',p.bedrooms||'—'],['Технология',p.technology||'—'],['Стиль',p.style||'—'],['Код проекта',p.public_code||'—']];
 const prices=[['Тёплый контур',p.priceWarmMin],['White Box',p.priceWhiteMin],['Под ключ',p.priceTurnkeyMin]];
 return '<div class="hd-dialog" role="dialog" aria-modal="true" aria-label="Детали проекта"><div class="hd-head"><strong>'+esc(p.name)+'</strong><button data-hd-close aria-label="Закрыть">✕</button></div><div class="hd-main">'
 +'<div class="hd-hero">'+(active?'<img src="'+esc(active)+'" alt="'+esc(p.name)+'">':'Фотографий пока нет')+(pics.length>1?'<div class="hd-nav"><button data-hd-prev aria-label="Назад">‹</button><button data-hd-next aria-label="Вперёд">›</button></div>':'')+'</div>'
 +(pics.length>1?'<div class="hd-thumbs">'+pics.map((src,i)=>'<button data-hd-img="'+i+'" class="'+(i===hdIndex?'active':'')+'" aria-label="Фото '+(i+1)+'"><img src="'+esc(src)+'" alt="" loading="lazy"></button>').join('')+'</div>':'')
 +'<div><small>'+esc(p.contractor||'Подрядчик не указан')+'</small><h2>'+esc(p.name)+'</h2></div>'
 +'<div class="hd-facts">'+facts.map(([a,b])=>'<div><small>'+esc(a)+'</small><strong>'+esc(b)+'</strong></div>').join('')+'</div>'
 +'<section class="hd-floorplans"><h3>Планировка дома</h3>'+(p.variants?.length>1?'<div class="hd-variant-switch" role="group" aria-label="Вариант планировки">'+p.variants.map(v=>'<button type="button" class="'+(v.id===(variant?.id)?'active':'')+'" data-hd-variant="'+esc(v.id)+'">'+esc(v.title)+'</button>').join('')+'</div>':'')+(variant?.description?'<p class="hd-variant-desc">'+esc(variant.description)+'</p>':'')+(plans.length?'<div class="hd-plan-grid">'+plans.map((src,i)=>'<figure><button type="button" class="hd-plan-open" data-hd-plan="'+i+'" aria-label="Увеличить планировку этажа '+(i+1)+'"><img src="'+esc(src)+'" alt="Планировка этажа '+(i+1)+'"></button><figcaption>Этаж '+(i+1)+' · нажмите для увеличения</figcaption></figure>').join('')+'</div>':'<p>Планировки не загружены</p>')+'</section>'
 +'<section><h3>Описание и особенности</h3><div class="hd-desc">'+esc(p.description||'Подробное описание пока не добавлено.')+'</div></section>'
 +'<section><h3>Комплектации и стоимость</h3><div class="hd-prices">'+prices.map(([a,b])=>'<div><small>'+esc(a)+'</small><strong>'+hdPrice(b,p.area)+'</strong><p style="font-size:11px;color:#74838c">Цена ориентировочная. Состав работ уточняйте у подрядчика.</p></div>').join('')+'</div></section>'
 +'<div class="hd-actions"><button data-hd-pdf>Скачать презентацию PDF</button><button class="secondary" data-hd-pick>'+(selected(p)?'✓ В подборке':'Добавить в подборку')+'</button></div>'
 +'<small style="color:#77848c">Без брендинга. В документ попадут доступные фотографии и планировки, если они загружены.</small></div></div>';
}

/* In-place plan viewer, without navigating to a separate browser tab. */
let hdPlanViewer=null,hdPlanIndex=0,hdPlanScale=1,hdPlanFocus=null;
hdStyle.textContent+="\n.hd-plan-open{display:block;width:100%;padding:0;border:0;background:transparent;cursor:zoom-in;border-radius:10px;overflow:hidden}\n.hd-plan-open img{display:block;width:100%;height:340px;object-fit:contain;transition:transform .18s ease}\n.hd-plan-open:hover img{transform:scale(1.025)}\n.hd-zoom-backdrop{position:fixed;inset:0;z-index:15500;background:rgba(14,26,38,.85);backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:18px}\n.hd-zoom-dialog{width:min(1320px,100%);height:min(92dvh,960px);background:#fff;border-radius:20px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 24px 70px #0005}\n.hd-zoom-head{display:flex;align-items:center;gap:12px;padding:12px 18px;border-bottom:1px solid #e8edf0}\n.hd-zoom-head strong{flex:1;font-size:16px}\n.hd-zoom-head button{border:0;border-radius:9px;background:#eef2f5;color:#23313b;padding:9px 13px;cursor:pointer;font:700 15px Inter,Arial,sans-serif}\n.hd-zoom-head button:disabled{opacity:.35;cursor:not-allowed}\n.hd-zoom-head .hd-zoom-close{font-size:20px}\n.hd-zoom-stage{min-height:0;flex:1;overflow:auto;background:#fff;overscroll-behavior:contain}\n.hd-zoom-stage img{display:block;margin:auto;width:100%;height:auto;max-height:100%;object-fit:contain;user-select:none;-webkit-user-drag:none}\n.hd-zoom-stage img.is-enlarged{max-height:none;max-width:none;object-fit:contain}\n.hd-zoom-footer{padding:10px 18px;color:#6b7983;font-size:12px;text-align:center;border-top:1px solid #edf1f3}\n@media(max-width:650px){.hd-zoom-backdrop{padding:0}.hd-zoom-dialog{width:100%;height:100dvh;border-radius:0}.hd-zoom-head{gap:6px;padding:10px}.hd-zoom-head button{padding:8px}.hd-zoom-footer{font-size:11px}}\n";
function hdPlanRender(){
 if(!hdPlanViewer)return;
 const img=hdPlanViewer.querySelector('[data-hd-plan-image]');
 img.style.width=(hdPlanScale*100)+'%';
 img.classList.toggle('is-enlarged',hdPlanScale>1);
 hdPlanViewer.querySelector('[data-hd-scale]').textContent=Math.round(hdPlanScale*100)+'%';
 hdPlanViewer.querySelector('[data-hd-minus]').disabled=hdPlanScale<=1;
 hdPlanViewer.querySelector('[data-hd-plus]').disabled=hdPlanScale>=3;
 hdPlanViewer.querySelector('[data-hd-floor]').textContent='Этаж '+(hdPlanIndex+1);
 const p=houses.find(x=>String(x.id)===hdOverlay?.dataset.project);
 const plans=p?hdPlans(p,hdVariantId):[];
 img.src=plans[hdPlanIndex]||'';
 img.alt='Планировка этажа '+(hdPlanIndex+1);
 hdPlanViewer.querySelector('[data-hd-prior]').disabled=hdPlanIndex===0;
 hdPlanViewer.querySelector('[data-hd-follow]').disabled=hdPlanIndex>=plans.length-1;
}
function hdPlanOpen(p,index){
 const plans=hdPlans(p);
 if(!plans[index]||hdPlanViewer)return;
 hdPlanFocus=document.activeElement;
 hdPlanIndex=index;hdPlanScale=1;
 hdPlanViewer=document.createElement('div');
 hdPlanViewer.className='hd-zoom-backdrop';
 hdPlanViewer.innerHTML='<div class="hd-zoom-dialog" role="dialog" aria-modal="true" aria-label="Увеличенная планировка"><div class="hd-zoom-head"><strong data-hd-floor></strong><button type="button" data-hd-prior aria-label="Предыдущий этаж">‹</button><button type="button" data-hd-follow aria-label="Следующий этаж">›</button><button type="button" data-hd-minus aria-label="Уменьшить">−</button><span data-hd-scale aria-live="polite"></span><button type="button" data-hd-plus aria-label="Увеличить">+</button><button type="button" class="hd-zoom-close" data-hd-zoom-close aria-label="Закрыть увеличенную планировку">✕</button></div><div class="hd-zoom-stage"><img data-hd-plan-image alt=""></div><div class="hd-zoom-footer">Масштаб: кнопки + / − · Перемещайтесь по крупному плану прокруткой · Esc — закрыть</div></div>';
 document.body.appendChild(hdPlanViewer);
 hdPlanRender();
 hdPlanViewer.querySelector('[data-hd-zoom-close]').focus();
}
function hdPlanClose(){
 if(!hdPlanViewer)return;
 hdPlanViewer.remove();hdPlanViewer=null;
 if(hdPlanFocus&&hdPlanFocus.isConnected)hdPlanFocus.focus();
 hdPlanFocus=null;
}
function hdPlanClick(e){
 if(!hdPlanViewer)return false;
 if(e.target===hdPlanViewer||e.target.closest('[data-hd-zoom-close]')){hdPlanClose();return true}
 const controls=['[data-hd-prior]','[data-hd-follow]','[data-hd-minus]','[data-hd-plus]'];
 if(!controls.some(c=>e.target.closest(c)))return true;
 const p=houses.find(x=>String(x.id)===hdOverlay?.dataset.project);
 if(!p)return true;
 if(e.target.closest('[data-hd-prior]')){hdPlanIndex=Math.max(0,hdPlanIndex-1);hdPlanScale=1}
 if(e.target.closest('[data-hd-follow]')){hdPlanIndex=Math.min(hdPlans(p).length-1,hdPlanIndex+1);hdPlanScale=1}
 if(e.target.closest('[data-hd-minus]'))hdPlanScale=Math.max(1,Math.round((hdPlanScale-.25)*100)/100);
 if(e.target.closest('[data-hd-plus]'))hdPlanScale=Math.min(3,Math.round((hdPlanScale+.25)*100)/100);
 hdPlanRender();return true;
}

function hdClose(userInitiated=false){hdPlanClose();if(hdOverlay){const closedProjectId=hdOverlay.dataset.project;hdOverlay.remove();hdOverlay=null;document.body.style.overflow='';if(hdFocus&&hdFocus.isConnected)hdFocus.focus();if(userInitiated)window.dispatchEvent(new CustomEvent('hub:house-detail-closed',{detail:{projectId:closedProjectId}}))}}
function hdOpen(p){if(!p||p.status!=='published'||!session||!document.documentElement.classList.contains('hub5102-allowed'))return;hdClose();hdFocus=document.activeElement;hdIndex=0;hdVariantId=p.variants?.[0]?.id||null;hdOverlay=document.createElement('div');hdOverlay.className='hd-overlay';hdOverlay.dataset.project=p.id;hdOverlay.innerHTML=hdMarkup(p);document.body.appendChild(hdOverlay);document.body.style.overflow='hidden';hdOverlay.querySelector('[data-hd-close]').focus()}
function hdRefresh(p){if(hdOverlay)hdOverlay.innerHTML=hdMarkup(p)}
function hdPrint(p){
 if(!session||!document.documentElement.classList.contains('hub5102-allowed'))return;
 const w=window.open('','_blank');
 if(!w){alert('Разрешите всплывающее окно для подготовки PDF');return}
 const photos=hdImages(p).slice(0,16),plans=hdPlans(p,hdVariantId),chosenVariant=p.variants?.find(v=>v.id===hdVariantId)||p.variants?.[0];
 const safe=x=>esc(x===null||x===undefined?'':x);
 const features=[
  ['Площадь',p.area?p.area+' м²':null],
  ['Этажей',p.floors||null],
  ['Спален',p.bedrooms??null],
  ['Технология',p.technology||null],
  ['Стиль',p.style||null]
 ].filter(x=>x[1]!==null&&x[1]!=='');
 const prices=[
  ['Тёплый контур',p.priceWarmMin,p.priceWarmMax],
  ['White Box',p.priceWhiteMin,p.priceWhiteMax],
  ['Под ключ',p.priceTurnkeyMin,p.priceTurnkeyMax]
 ].filter(x=>Number(x[1])>0&&Number(p.area)>0);
 const total=rate=>Math.round(Number(rate)*1000*Number(p.area)).toLocaleString('ru-RU')+' ₽';
 const priceText=(from,to)=>'от '+total(from)+(Number(to)>Number(from)?' до '+total(to):'');
 const facts=features.map(([label,value])=>'<div class="metric"><span>'+safe(label)+'</span><strong>'+safe(value)+'</strong></div>').join('');
 const cells=features.map(([label,value])=>'<div class="fact"><span>'+safe(label)+'</span><strong>'+safe(value)+'</strong></div>').join('');
 const priceCards=prices.map(([label,from,to])=>'<div class="price-item"><span>'+safe(label)+'</span><strong>'+safe(priceText(from,to))+'</strong></div>').join('');
 const photosMarkup=photos.length>1?'<section class="section photos-section"><h2>Фотографии дома</h2><div class="photo-grid">'+photos.slice(1).map((src,i)=>'<figure class="photo-item"><img src="'+safe(src)+'" alt="Вид дома '+(i+2)+'"></figure>').join('')+'</div></section>':'';
 const plansMarkup=plans.length?'<section class="plans-section"><div class="plan-intro"><div class="eyebrow">АРХИТЕКТУРНЫЕ РЕШЕНИЯ</div><h2>Планировка дома</h2><p>'+safe(chosenVariant?.title||'Основной вариант')+' · '+safe(p.name)+'</p>'+(chosenVariant?.description?'<p>'+safe(chosenVariant.description)+'</p>':'')+'</div>'+plans.map((src,i)=>'<figure class="plan-sheet"><figcaption>Этаж '+(i+1)+'</figcaption><div class="plan-image"><img src="'+safe(src)+'" alt="Планировка этажа '+(i+1)+'"></div></figure>').join('')+'</section>':'';
 const style=[
  '@page{size:A4;margin:13mm 14mm 15mm}',
  '*{box-sizing:border-box}',
  'html{background:#edf0f2}',
  'body{font-family:Inter,Arial,Helvetica,sans-serif;font-size:12px;line-height:1.55;color:#1d2931;margin:0}',
  '.sheet{max-width:980px;margin:26px auto;background:#fff;padding:44px 48px;box-shadow:0 12px 45px #1a2e3b1a}',
  '.toolbar{max-width:980px;margin:25px auto 0;display:flex;align-items:center;justify-content:space-between;gap:14px;color:#586b77}',
  '.print{background:#ff8001;border:0;border-radius:10px;color:white;font:700 13px Inter,Arial,sans-serif;padding:13px 20px;cursor:pointer}',
  '.head{border-bottom:1px solid #dfe5e8;padding-bottom:16px;display:flex;justify-content:space-between;align-items:center;letter-spacing:.11em;font-size:10px;font-weight:800}',
  '.head span:first-child{color:#f07800}.head span:last-child{color:#65737c}',
  '.eyebrow{color:#e97500;letter-spacing:.16em;font-size:9px;font-weight:850;margin:30px 0 8px}',
  'h1{font-size:clamp(35px,5vw,56px);line-height:1.12;letter-spacing:-.05em;margin:0 0 11px;color:#17252e;font-weight:800}',
  '.subtitle{display:flex;flex-wrap:wrap;align-items:center;gap:13px;color:#63717b;font-size:13px;margin:0 0 24px}',
  '.subtitle:before{content:"";width:4px;height:20px;background:#ff8001;border-radius:4px}',
  '.subtitle strong{font-weight:750;color:#25323b}',
  '.hero{height:400px;border-radius:16px;overflow:hidden;background:#fff;break-inside:avoid}',
  '.hero img{display:block;width:100%;height:100%;object-fit:cover;object-position:center}',
  '.metric-row{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;padding:24px 0 22px;border-bottom:1px solid #e8edef}',
  '.metric{min-width:0;border-left:2px solid #ff8001;padding-left:13px;overflow-wrap:anywhere}',
  '.metric span,.price-item span{display:block;font-size:10px;color:#71808a;margin-bottom:5px}',
  '.metric strong{font-size:15px;line-height:1.25;color:#1d2931}',
  '.section{margin-top:30px}',
  'h2{font-size:22px;letter-spacing:-.035em;color:#1d2931;margin:0 0 17px;font-weight:800}',
  '.section h2:after,.plan-intro h2:after{content:"";display:block;width:43px;height:3px;border-radius:3px;background:#ff8001;margin-top:8px}',
  '.body-grid{display:grid;grid-template-columns:1.08fr 1fr;gap:35px}',
  '.description{white-space:pre-line;font-size:12px;line-height:1.85;color:#40505b;overflow-wrap:anywhere}',
  '.fact{display:flex;align-items:baseline;justify-content:space-between;gap:16px;padding:9px 10px;border-bottom:1px solid #edf0f2}',
  '.fact:nth-child(even){background:#f7f9fa}',
  '.fact span{color:#70808a}.fact strong{text-align:right;font-size:12px}',
  '.pricing{margin-top:27px}',
  '.price-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}',
  '.price-item{padding:14px;background:#fff8f1;border:1px solid #ffe4c7;border-radius:10px;overflow-wrap:anywhere}',
  '.price-item strong{display:block;color:#a95200;font-size:14px;line-height:1.35}',
  '.muted{font-size:10px;color:#71808a;margin-top:12px}',
  '.photo-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px}',
  '.photo-item{margin:0;break-inside:avoid;page-break-inside:avoid}',
  '.photo-item img{display:block;width:100%;height:255px;object-fit:cover;border-radius:12px}',
  '.photo-item:nth-child(3n){grid-column:span 2}',
  '.photo-item:nth-child(3n) img{height:320px}',
  '.plans-section{break-before:page;page-break-before:always;margin-top:30px}',
  '.plan-intro p{color:#647580;margin:0 0 24px}',
  '.plan-sheet{margin:0 0 27px;break-inside:avoid;page-break-inside:avoid}',
  '.plan-sheet+ .plan-sheet{break-before:page;page-break-before:always;padding-top:5px}',
  '.plan-sheet figcaption{font-size:15px;font-weight:800;margin:0 0 12px}',
  '.plan-image{width:100%;background:#fff;text-align:center}',
  '.plan-image img{display:block;max-width:100%;max-height:900px;width:auto;height:auto;object-fit:contain;margin:auto}',
  '.footer{margin-top:36px;border-top:1px solid #e2e8eb;padding-top:14px;color:#71808a;font-size:10px}',
  '@media(max-width:700px){.sheet{margin:0;padding:24px 16px}.toolbar{margin:12px 16px}.hero{height:280px}.body-grid{grid-template-columns:1fr;gap:0}.metric-row{grid-template-columns:repeat(2,minmax(0,1fr))}.price-grid{grid-template-columns:1fr}.photo-item img{height:200px}}',
  '@media print{html{background:#fff}body{font-size:11px;-webkit-print-color-adjust:exact;print-color-adjust:exact}.toolbar{display:none}.sheet{margin:0;padding:0;max-width:none;box-shadow:none}.head{padding-bottom:10px}.eyebrow{margin-top:16px}h1{font-size:38px}.subtitle{margin-bottom:18px}.hero{height:86mm}.metric-row{padding:13px 0;gap:7px}.metric strong{font-size:12px}.section{margin-top:20px}h2{font-size:17px;margin-bottom:10px}.body-grid{gap:20px}.description{font-size:10px;line-height:1.65}.fact{padding:5px 7px}.fact strong{font-size:10px}.pricing{margin-top:16px}.price-item{padding:9px}.price-item strong{font-size:11px}.photo-grid{gap:8px}.photo-item img{height:61mm}.photo-item:nth-child(3n) img{height:81mm}.plan-image img{max-height:215mm}.plans-section{margin-top:0}.plan-intro .eyebrow{margin-top:0}.plan-sheet{margin-bottom:10mm}.footer{margin-top:18px}}'
 ].join('');
 const body='<div class="sheet"><header class="head"><span>КАТАЛОГ ПРОЕКТОВ ДОМОВ</span><span>ПРОЕКТ ДОМА</span></header>'
  +'<div class="eyebrow">ЗАГОРОДНАЯ НЕДВИЖИМОСТЬ</div><h1>'+safe(p.name)+'</h1>'
  +'<div class="subtitle"><strong>'+safe(p.contractor||'Строительная компания не указана')+'</strong></div>'
  +(photos[0]?'<div class="hero"><img src="'+safe(photos[0])+'" alt="'+safe(p.name)+'"></div>':'')
  +'<div class="metric-row">'+facts+'</div>'
  +'<div class="body-grid"><section class="section"><h2>Описание</h2><div class="description">'+safe(p.description||'Описание проекта пока не добавлено.')+'</div></section>'
  +'<section class="section"><h2>Характеристики</h2>'+cells+'</section></div>'
  +(prices.length?'<section class="section pricing"><h2>Комплектации и стоимость</h2><div class="price-grid">'+priceCards+'</div><p class="muted">Ориентировочная стоимость. Состав работ, сроки и актуальные условия уточняйте у подрядчика.</p></section>':'')
  +photosMarkup+plansMarkup
  +'<footer class="footer">Информация предоставлена для ознакомления. Характеристики, комплектация и стоимость требуют подтверждения перед заключением договора.</footer></div>';
 const html='<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+safe(p.name)+' — презентация проекта дома</title><style>'+style+'</style></head><body>'
  +'<div class="toolbar"><span>Презентация проекта · '+safe(p.name)+'</span><button type="button" class="print" onclick="window.print()">Печать / Сохранить как PDF</button></div>'
  +body+'</body></html>';
 w.document.open();w.document.write(html);w.document.close();w.focus();
}
function hdGridClick(e){if(e.target.closest('[data-house-pick]'))return;const card=e.target.closest('.house-card[data-house-detail]');if(!card)return;const p=houses.find(x=>String(x.id)===card.dataset.houseDetail);if(p){e.preventDefault();e.stopImmediatePropagation();hdOpen(p)}}
function hdGridKey(e){if(e.target.closest('[data-house-pick]'))return;const card=e.target.closest('.house-card[data-house-detail]');if(card&&(e.key==='Enter'||e.key===' ')){e.preventDefault();const p=houses.find(x=>String(x.id)===card.dataset.houseDetail);hdOpen(p)}}
function hdEvents(e){if(hdPlanViewer){hdPlanClick(e);return}if(!hdOverlay)return;if(e.target===hdOverlay||e.target.closest('[data-hd-close]'))return hdClose(true);const p=houses.find(x=>String(x.id)===hdOverlay.dataset.project);if(!p)return;const variantButton=e.target.closest('[data-hd-variant]');if(variantButton){hdVariantId=variantButton.dataset.hdVariant;return hdRefresh(p)}const planButton=e.target.closest('[data-hd-plan]');if(planButton)return hdPlanOpen(p,Number(planButton.dataset.hdPlan));const n=hdImages(p).length;if(e.target.closest('[data-hd-prev]'))hdIndex=(hdIndex-1+n)%n;else if(e.target.closest('[data-hd-next]'))hdIndex=(hdIndex+1)%n;else if(e.target.closest('[data-hd-img]'))hdIndex=Number(e.target.closest('[data-hd-img]').dataset.hdImg);else if(e.target.closest('[data-hd-pdf]'))return hdPrint(p);else if(e.target.closest('[data-hd-pick]')){toggle(p)}hdRefresh(p)}
function hdKeys(e){if(hdPlanViewer){if(e.key==='Escape'){e.preventDefault();hdPlanClose();return}if(e.key==='+'||e.key==='='){e.preventDefault();hdPlanScale=Math.min(3,hdPlanScale+.25);hdPlanRender()}if(e.key==='-'){e.preventDefault();hdPlanScale=Math.max(1,hdPlanScale-.25);hdPlanRender()}if(e.key==='Tab'){const items=[...hdPlanViewer.querySelectorAll('button:not(:disabled)')],first=items[0],last=items[items.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}return}if(!hdOverlay)return;if(e.key==='Escape'){e.preventDefault();hdClose(true)}else if(e.key==='Tab'){let items=[...hdOverlay.querySelectorAll('button')],first=items[0],last=items[items.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}}


/* Combined client proposal: all data is taken from current published catalog. */
const hcStyle=document.createElement('style');hcStyle.textContent="\n.hc-open{border:0;border-radius:12px;background:#ff8001;color:white;padding:11px 15px;font:750 13px Inter,Arial,sans-serif;cursor:pointer;white-space:nowrap}\n.hc-open:disabled{opacity:.5;cursor:not-allowed}\n.hc-overlay{position:fixed;inset:0;z-index:16000;background:#152733b8;display:grid;place-items:center;padding:18px}\n.hc-dialog{width:min(720px,100%);max-height:90dvh;overflow:auto;background:white;border-radius:20px;padding:24px;box-shadow:0 25px 85px #0004}\n.hc-head{display:flex;justify-content:space-between;align-items:center;gap:15px;margin-bottom:8px}.hc-head h2{margin:0;font:800 24px Inter,Arial,sans-serif}.hc-close{border:0;border-radius:9px;padding:10px 13px;cursor:pointer;background:#eef2f4}\n.hc-desc{font-size:13px;color:#667783;margin:12px 0 20px}\n.hc-list{display:grid;gap:10px}.hc-item{display:flex;align-items:center;gap:12px;border:1px solid #e3e9ee;border-radius:12px;padding:10px}\n.hc-item img{width:93px;height:68px;object-fit:cover;border-radius:8px;background:#f2f5f6}\n.hc-info{flex:1;min-width:0}.hc-info strong{display:block;font:800 14px Inter,Arial,sans-serif}.hc-info small{color:#71818b}\n.hc-move{display:grid;gap:4px}.hc-move button,.hc-remove{border:1px solid #e3e9ee;border-radius:7px;background:white;cursor:pointer;padding:7px 10px}.hc-move button:disabled{opacity:.3;cursor:not-allowed}\n.hc-footer{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:22px;flex-wrap:wrap}\n.hc-export{border:0;background:#ff8001;color:white;border-radius:10px;padding:13px 19px;font-weight:800;cursor:pointer}\n.hc-export:disabled{opacity:.5;cursor:not-allowed}\n@media(max-width:600px){.hc-overlay{padding:0}.hc-dialog{max-height:100dvh;height:100dvh;border-radius:0;padding:16px}.hc-item img{width:72px;height:55px}.hc-item{gap:7px}.hc-remove{padding:7px}}\n";document.head.appendChild(hcStyle);
hcStyle.textContent+="\n.hc-plan-select-label{display:flex;align-items:center;gap:7px;margin-top:8px;font-size:11px;color:#667783}\n.hc-plan-select-label select{max-width:230px;min-width:100px;border:1px solid #dfe6ea;background:#fff;border-radius:8px;padding:6px;color:#23323b}\n";
let hcDialog=null,hcItems=[],hcLastFocus=null,hcVariantSelections={};
function hcGet(){
 let saved=[];
 try{saved=JSON.parse(localStorage.getItem('izhs_session')||'{}').selectedHouseProjects||[]}catch(err){}
 const result=[],used=new Set();
 for(const x of saved){
  const p=houses.find(p=>p.status==='published'&&(x.id&&String(p.id)===String(x.id)||p.name===x.name&&(!x.contractor||p.contractor===x.contractor)));
  if(p&&!used.has(p.id)){used.add(p.id);result.push(p)}
 }
 return result;
}
function hcUpdateButton(){
 let button=$('hcOpen');
 if(!button)return;
 const count=hcGet().length;
 button.textContent='Создать единое КП · '+count;
 button.disabled=!session||!document.documentElement.classList.contains('hub5102-allowed')||count===0;
}
function hcClose(){if(hcDialog){hcDialog.remove();hcDialog=null;document.body.style.overflow='';hcLastFocus?.focus?.()}}
function hcRows(){
 if(!hcDialog)return;
 const area=hcDialog.querySelector('.hc-list');
 area.innerHTML=hcItems.map((p,i)=>'<div class="hc-item"><img src="'+esc(hdImages(p)[0]||'')+'" alt=""><div class="hc-info"><strong>'+esc(p.name)+'</strong><small>'+esc(p.area||'—')+' м² · '+esc(p.contractor||'Подрядчик не указан')+'</small>'+(p.variants?.length>1?'<label class="hc-plan-select-label">Планировка<select data-hc-variant="'+esc(p.id)+'">'+p.variants.map(v=>'<option value="'+esc(v.id)+'" '+((hcVariantSelections[p.id]||p.variants[0].id)===v.id?'selected':'')+'>'+esc(v.title)+'</option>').join('')+'</select></label>':(p.variants?.length?'<small>Планировка: '+esc(p.variants[0].title)+'</small>':''))+'</div><div class="hc-move"><button type="button" data-hc-up="'+i+'" '+(i===0?'disabled':'')+' aria-label="Выше">↑</button><button type="button" data-hc-down="'+i+'" '+(i===hcItems.length-1?'disabled':'')+' aria-label="Ниже">↓</button></div><button type="button" class="hc-remove" data-hc-remove="'+i+'" aria-label="Убрать из КП">✕</button></div>').join('')||'<p class="hc-desc">Добавьте проекты в подборку, чтобы сформировать КП.</p>';
 hcDialog.querySelector('[data-hc-count]').textContent='Выбрано: '+hcItems.length;
 hcDialog.querySelector('[data-hc-generate]').disabled=!hcItems.length;
}
function hcOpen(){
 if(!session||!document.documentElement.classList.contains('hub5102-allowed'))return;
 hcItems=hcGet();hcVariantSelections=Object.fromEntries(hcItems.map(p=>[p.id,p.variants?.[0]?.id||null]));
 hcLastFocus=document.activeElement;
 if(hcDialog)return;
 hcDialog=document.createElement('div');hcDialog.className='hc-overlay';
 hcDialog.innerHTML='<div class="hc-dialog" role="dialog" aria-modal="true" aria-label="Подготовка общего КП"><div class="hc-head"><h2>Единое КП для клиента</h2><button class="hc-close" data-hc-close aria-label="Закрыть">✕</button></div><p class="hc-desc">Поменяйте порядок проектов стрелками или исключите ненужные. В презентацию войдут фотографии, описание, доступные цены и планировки.</p><div class="hc-list"></div><div class="hc-footer"><small data-hc-count></small><button type="button" class="hc-export" data-hc-generate>Создать презентацию PDF</button></div></div>';
 document.body.appendChild(hcDialog);document.body.style.overflow='hidden';hcRows();hcDialog.querySelector('[data-hc-close]').focus();
}
function hcVariantChange(e){const control=e.target.closest('[data-hc-variant]');if(control)hcVariantSelections[control.dataset.hcVariant]=control.value}
function hcInteraction(e){
 if(!hcDialog)return;
 if(e.target===hcDialog||e.target.closest('[data-hc-close]')){hcClose();return}
 const btn=e.target.closest('button');
 if(!btn)return;
 for(const [key,direction] of [['hcUp',-1],['hcDown',1]]){
  if(btn.dataset[key]!==undefined){
   const i=Number(btn.dataset[key]),j=i+direction;
   if(j>=0&&j<hcItems.length){[hcItems[i],hcItems[j]]=[hcItems[j],hcItems[i]];hcRows()}
   return;
  }
 }
 if(btn.dataset.hcRemove!==undefined){hcItems.splice(Number(btn.dataset.hcRemove),1);hcRows();return}
 if(btn.dataset.hcGenerate!==undefined)hcPrint();
}
function hcKey(e){
 if(!hcDialog)return;
 if(e.key==='Escape'){e.preventDefault();hcClose();return}
 if(e.key==='Tab'){
  const items=[...hcDialog.querySelectorAll('button:not(:disabled)')],first=items[0],last=items[items.length-1];
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
  else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
 }
}
function hcPrint(){
 if(!hcItems.length)return;
 const w=window.open('','_blank');if(!w){alert('Разрешите всплывающие окна для подготовки PDF');return}
 const items=hcItems.slice();
 const safe=x=>esc(x===null||x===undefined?'':x);
 const price=p=>Number(p.priceWarmMin)>0&&Number(p.area)>0?'от '+Math.round(p.priceWarmMin*1000*p.area).toLocaleString('ru-RU')+' ₽':'По запросу';
 const metric=(name,value)=>'<div class="stat"><span>'+safe(name)+'</span><b>'+safe(value)+'</b></div>';
 const compare=items.map((p,i)=>'<tr><td>'+String(i+1)+'. '+safe(p.name)+'</td><td>'+safe(p.area||'—')+' м²</td><td>'+safe(p.floors||'—')+'</td><td>'+safe(p.bedrooms??'—')+'</td><td>'+safe(price(p))+'</td></tr>').join('');
 const pages=items.map((p,index)=>{
  const images=hdImages(p).slice(0,8),plans=hdPlans(p,hcVariantSelections[p.id]);const picked=p.variants?.find(v=>v.id===hcVariantSelections[p.id])||p.variants?.[0];
  const props=[['Площадь',p.area?p.area+' м²':'—'],['Этажей',p.floors||'—'],['Спален',p.bedrooms??'—'],['Технология',p.technology||'—']].map(([a,b])=>metric(a,b)).join('');
  const prices=[['Тёплый контур',p.priceWarmMin],['White Box',p.priceWhiteMin],['Под ключ',p.priceTurnkeyMin]].filter(x=>Number(x[1])>0).map(([label,rate])=>'<div class="price"><span>'+safe(label)+'</span><b>'+safe('от '+Math.round(rate*1000*p.area).toLocaleString('ru-RU')+' ₽')+'</b></div>').join('');
  const gallery=images.length>1?'<section><h2>Фотографии дома</h2><div class="photos">'+images.slice(1).map(src=>'<img src="'+safe(src)+'" alt="Фото проекта">').join('')+'</div></section>':'';
  const floorplans=plans.length?'<section class="plans"><h2>Планировка: '+safe(picked?.title||'Основной вариант')+'</h2>'+(picked?.description?'<p>'+safe(picked.description)+'</p>':'')+plans.map((src,i)=>'<figure class="plan"><figcaption>Этаж '+(i+1)+'</figcaption><img src="'+safe(src)+'" alt="Планировка '+(i+1)+' этажа"></figure>').join('')+'</section>':'';
  return '<article class="project"><div class="eyebrow">ПРОЕКТ '+(index+1)+' / '+items.length+'</div><h1>'+safe(p.name)+'</h1><p class="contractor">'+safe(p.contractor||'')+'</p>'+(images[0]?'<img class="hero" src="'+safe(images[0])+'" alt="'+safe(p.name)+'">':'')+'<div class="stats">'+props+'</div><section><h2>Описание</h2><p class="description">'+safe(p.description||'Описание не указано')+'</p></section>'+(prices?'<section><h2>Ориентировочная стоимость</h2><div class="prices">'+prices+'</div></section>':'')+gallery+floorplans+'</article>';
 }).join('');
 const style=[
  '@page{size:A4;margin:13mm 14mm 15mm}','*{box-sizing:border-box}',
  'body{margin:0;font:12px/1.6 Arial,sans-serif;background:#eff2f4;color:#23323b}',
  '.toolbar{max-width:950px;margin:22px auto 0;display:flex;justify-content:space-between;align-items:center;gap:16px}',
  '.toolbar button{border:0;border-radius:10px;background:#ff8001;color:#fff;padding:12px 18px;font-weight:800;cursor:pointer}',
  '.sheet{max-width:950px;margin:20px auto;background:#fff;padding:45px 48px;box-shadow:0 10px 35px #17283317}',
  '.eyebrow{font-size:10px;letter-spacing:.15em;font-weight:800;color:#e87500;margin:0 0 14px}',
  'h1{font-size:42px;line-height:1.13;letter-spacing:-.04em;margin:0 0 10px}h2{font-size:20px;letter-spacing:-.025em;margin:0 0 16px}h2:after{content:"";display:block;width:40px;height:3px;background:#ff8001;margin-top:8px}',
  '.cover{min-height:230mm;display:flex;flex-direction:column;justify-content:center;page-break-after:always;break-after:page}',
  '.cover h1{font-size:54px}.cover p{font-size:16px;color:#5a6c76}.cover .line{height:5px;width:68px;background:#ff8001;margin:30px 0}',
  '.compare{page-break-after:always;break-after:page}.compare table{width:100%;border-collapse:collapse;font-size:12px}.compare th{text-align:left;color:#6b7981;font-weight:700;background:#f3f6f7}.compare td,.compare th{padding:12px 7px;border-bottom:1px solid #e3eaee}',
  '.project{page-break-before:always;break-before:page}.project .contractor{font-size:14px;color:#73818b;margin:0 0 20px}',
  '.hero{display:block;width:100%;height:330px;object-fit:cover;border-radius:14px}',
  '.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:20px 0 26px}.stat{border-left:3px solid #ff8001;padding-left:9px}.stat span,.price span{display:block;font-size:10px;color:#71818b}.stat b{font-size:15px}',
  'section{margin-top:24px}.description{white-space:pre-line;overflow-wrap:anywhere;color:#465762;font-size:12px}',
  '.prices{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.price{border-radius:11px;background:#fff6ed;padding:12px}.price b{display:block;font-size:13px;color:#a85100;margin-top:5px}',
  '.photos{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}.photos img{width:100%;height:230px;object-fit:cover;border-radius:9px;break-inside:avoid}',
  '.plans{page-break-before:always;break-before:page}.plan{break-inside:avoid;page-break-inside:avoid;margin:0 0 20px}.plan+.plan{page-break-before:always;break-before:page}.plan figcaption{font-size:14px;font-weight:800;margin-bottom:12px}.plan img{display:block;max-width:100%;max-height:750px;margin:auto;object-fit:contain}',
  '.foot{font-size:10px;color:#6d7f88;margin-top:22px;border-top:1px solid #e4e9ec;padding-top:12px}',
  '@media print{body{background:#fff;print-color-adjust:exact;-webkit-print-color-adjust:exact}.toolbar{display:none}.sheet{margin:0;padding:0;max-width:none;box-shadow:none}.cover{min-height:245mm}.cover h1{font-size:42px}h1{font-size:32px}.hero{height:83mm}.compare table{font-size:10px}.compare td,.compare th{padding:8px 5px}.stats{margin:14px 0}.stat b{font-size:12px}.photos img{height:60mm}.plans img{max-height:215mm}}'
 ].join('');
 const html='<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Подборка проектов домов</title><style>'+style+'</style></head><body><div class="toolbar"><strong>Единое коммерческое предложение · '+items.length+' проектов</strong><button onclick="window.print()">Печать / Сохранить как PDF</button></div><main class="sheet"><section class="cover"><div class="eyebrow">ИНДИВИДУАЛЬНАЯ ПОДБОРКА</div><h1>Проекты домов для вашего выбора</h1><div class="line"></div><p>Подобрано проектов: '+items.length+'</p></section><section class="compare"><div class="eyebrow">СРАВНЕНИЕ ВАРИАНТОВ</div><h1>Ваши варианты</h1><table><thead><tr><th>Проект</th><th>Площадь</th><th>Этажей</th><th>Спален</th><th>Тёплый контур</th></tr></thead><tbody>'+compare+'</tbody></table><p class="foot">Цены ориентировочные. Стоимость и состав комплектации уточняйте у подрядчика.</p></section>'+pages+'<p class="foot">Документ сформирован по опубликованным данным каталога. Условия и цены необходимо подтвердить перед заключением договора.</p></main></body></html>';
 w.document.open();w.document.write(html);w.document.close();w.focus();
}

async function init(){const editor=$('housesForm');editor.querySelector('.houses-editor-tabs').addEventListener('click',e=>{const tab=e.target.closest('[data-houses-tab]');if(tab)housesEditorTab(tab.dataset.housesTab)});editor.querySelector('.houses-editor-tabs').addEventListener('keydown',e=>{const tabs=[...editor.querySelectorAll('[data-houses-tab]')];const current=tabs.findIndex(t=>t===document.activeElement);if(current<0)return;let next=current;if(e.key==='ArrowRight')next=(current+1)%tabs.length;else if(e.key==='ArrowLeft')next=(current+tabs.length-1)%tabs.length;else if(e.key==='Home')next=0;else if(e.key==='End')next=tabs.length-1;else return;e.preventDefault();housesEditorTab(tabs[next].dataset.housesTab,true)});editor.addEventListener('invalid',housesEditorInvalid,true);for(const kind of ['technology','style']){const el=$(kind==='technology'?'housesTechnologyChecklist':'housesStyleChecklist');el.addEventListener('change',()=>houseMultiSync(kind))}const header=$('panelHouses').querySelector('.houses-header');const hcButton=document.createElement('button');hcButton.id='hcOpen';hcButton.className='hc-open';hcButton.type='button';hcButton.textContent='Создать единое КП · 0';hcButton.disabled=true;hcButton.onclick=hcOpen;header.appendChild(hcButton);document.addEventListener('click',hcInteraction);document.addEventListener('change',hcVariantChange);document.addEventListener('keydown',hcKey);const grid=$('housesGrid');grid.addEventListener('click',hdGridClick,true);grid.addEventListener('keydown',hdGridKey,true);document.addEventListener('click',hdEvents);document.addEventListener('keydown',hdKeys);window.addEventListener('hub:access-revoked',hdClose);if(!window.supabase){alert('Не загрузилась библиотека Supabase. Проверь подключение к интернету.');return}sb=window.hubSupabaseClient(SUPABASE_URL,KEY);authDialog=$('hub5AuthDialog');$('hub5AuthButton').onclick=async()=>{if(session){await sb.auth.signOut();await refreshAuth()}else modalAuth()};$('hub5AuthForm').addEventListener('submit',e=>{e.preventDefault();login()});$('hub5Cancel').onclick=()=>authDialog.close();document.querySelectorAll('#hubTopnav button[data-go="projects"]').forEach(btn=>btn.addEventListener('click',e=>{e.stopImmediatePropagation();document.querySelectorAll('#hubTopnav button[data-go]').forEach(b=>b.classList.remove('active'));btn.classList.add('active');showPanel('panelHouses');render()},true));['housesSearch','housesTech','housesBeds','housesFloors','housesAreaMax','housesFinish'].forEach(id=>$(id).addEventListener('input',render));$('housesReset').onclick=()=>{['housesSearch','housesTech','housesBeds','housesFloors','housesAreaMax'].forEach(id=>$(id).value='');$('housesFinish').value='warm';render()};$('housesGrid').onclick=e=>{let b=e.target.closest('[data-house-pick]');if(b){let p=houses.find(x=>x.id===b.dataset.housePick);if(p)toggle(p)}let im=e.target.closest('[data-house-gallery]');if(im){let p=houses.find(x=>x.id===im.dataset.houseGallery);if(p)gallery(p)}};$('housesAdminOpen').onclick=()=>{if(!isAdmin)return;$('housesAdminModal').classList.remove('hidden');adminList()};$('housesAdminClose').onclick=()=>{$('housesAdminModal').classList.add('hidden');closeForm()};$('housesNew').onclick=()=>openForm();$('housesCancel').onclick=closeForm;$('housesForm').onsubmit=saveProject;$('housesSeedImport').style.display='none';$('housesSeedImport').onclick=importSeed;window.addEventListener('hub:access-granted',()=>{refreshAuth()});$('housesPhotoZip').onchange=e=>importPhotosZip(e.target.files[0]);$('housesAdminList').onclick=async e=>{let b=e.target.closest('button');if(!b||!isAdmin)return;let id=b.dataset.edit||b.dataset.toggle||b.dataset.del,p=houses.find(x=>x.id===id);if(!p)return;if(b.dataset.edit)return openForm(p);try{if(b.dataset.toggle){let {error:e}=await sb.from('house_projects').update({is_published:p.status!=='published'}).eq('id',id);if(e)error(e)}else if(b.dataset.del&&confirm('Удалить проект «'+p.name+'»?')){let {error:e}=await sb.from('house_projects').delete().eq('id',id);if(e)error(e);let paths=(p.imageRows||[]).map(i=>i.storage_path);if(paths.length)await sb.storage.from('house-images').remove(paths)}await load()}catch(e){alert(e.message)}};$('housesImages').onchange=e=>{filesAdd(e.target.files);e.target.value=''};$('housesPlans').onchange=e=>{planFilesAdd(e.target.files);e.target.value=''};$('housesVariantAdd').onclick=planVariantAdd;$('housesVariantRemove').onclick=planVariantRemove;$('housesVariantTabs').onclick=e=>{const b=e.target.closest('[data-variant-tab]');if(b)planSetActive(Number(b.dataset.variantTab))};$('housesVariantTitle').oninput=e=>{const v=planActive();if(v)v.title=e.target.value;planVariantTabs()};$('housesVariantDescription').oninput=e=>{const v=planActive();if(v)v.description=e.target.value};$('housesPlanPreview').onclick=e=>{let b=e.target.closest('[data-plan-remove]');if(!b)return;let i=Number(b.dataset.planRemove),all=[...editPlans.map(x=>({old:x})),...newPlans.map(x=>({fresh:x}))],removed=all.splice(i,1)[0];if(removed?.fresh)URL.revokeObjectURL(removed.fresh.preview);editPlans=all.filter(x=>x.old).map(x=>x.old);newPlans=all.filter(x=>x.fresh).map(x=>x.fresh);preview()};let drop=$('housesDrop');drop.ondragover=e=>{e.preventDefault();drop.classList.add('drag')};drop.ondragleave=()=>drop.classList.remove('drag');drop.ondrop=e=>{e.preventDefault();drop.classList.remove('drag');filesAdd(e.dataTransfer.files)};$('housesImagePreview').onclick=e=>{let b=e.target.closest('button');if(!b)return;let i=Number(b.dataset.main??b.dataset.remove),all=[...editImages.map(x=>({old:x})),...newFiles.map(x=>({fresh:x}))];if(b.dataset.remove!==undefined)all.splice(i,1);else if(b.dataset.main!==undefined)all.unshift(all.splice(i,1)[0]);editImages=all.filter(x=>x.old).map(x=>x.old);newFiles=all.filter(x=>x.fresh).map(x=>x.fresh);preview()};$('housesExport').onclick=()=>{let blob=new Blob([JSON.stringify(houses.map(p=>({...p,images:[],imageRows:[]})),null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='hub-projects-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};$('housesImport').closest('label').style.display='none';$('housesAdminModal').querySelector('.houses-admin-note').textContent='Облачный режим Supabase. Изменения видны всем авторизованным агентам. Публикация доступна только администратору.';await refreshAuth()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
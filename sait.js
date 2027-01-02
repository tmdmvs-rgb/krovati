/* Кнопки «3D» для каталога кроватей. Подключение: <script src="https://tmdmvs-rgb.github.io/krovati/sait.js" defer></script> */
(function(){
if(window.__krovati3d)return;window.__krovati3d=1;
var BASE='https://tmdmvs-rgb.github.io/krovati/';
var M={"геометрия": "geometriya", "геометрия люкс": "geometriya-lux", "вертикаль": "vertikal", "вертикаль люкс": "vertikal-lux", "солнышко": "solnyshko", "v линии": "v-linii", "корсика 4": "korsika-4", "корсика 6": "korsika-6", "милла": "milla", "диагональ": "diagonal", "елочка": "yolochka", "феррара": "ferrara", "мозаика": "mozaika", "доминик": "dominik", "флоренция со швом": "florenciya", "вертикаль лайт": "vertikal-layt", "вертикаль 2 лайт": "vertikal-2-layt", "вертикаль мини": "vertikal-mini", "диагональ лайт": "diagonal-layt", "горизонталь лайт": "gorizontal-layt", "корсика мини": "korsika-mini", "корсика мини люкс": "korsika-mini-lux", "подиум": "podium", "версаль": "versal", "версаль мини": "versal-mini", "версаль люкс": "versal-lux", "берлин": "berlin", "берлин люкс": "berlin-lux", "калининград": "kaliningrad", "пермь": "perm", "мадрид мини": "madrid-mini", "наоми": "naomi", "донтика премиум": "dontika-premium", "венеция": "veneciya", "екатеринбург мини": "ekaterinburg-mini", "барселона мини": "barselona-mini", "челябинск": "chelyabinsk", "донтика": "dontika", "берлин премиум": "berlin-premium", "венеция премиум": "veneciya-premium", "версаль премиум": "versal-premium", "фелиция": "feliciya", "нягань": "nyagan", "саксония": "saksoniya"};
var CUBE='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.8 20 7.3v9.4l-8 4.5-8-4.5V7.3zM4 7.3l8 4.5 8-4.5M12 11.8v9.4"/></svg>';
var css=document.createElement('style');
css.textContent='.k3d-tag{position:absolute;left:10px;bottom:10px;z-index:3;display:flex;align-items:center;gap:6px;height:36px;padding:0 13px 0 10px;border:0;border-radius:99px;background:#fffcf5;color:#4b3225;font-family:inherit;font-size:14px;line-height:1;font-weight:600;cursor:pointer;box-shadow:0 2px 8px rgba(50,30,20,.22)}'+
'.k3d-tag:after{content:"";position:absolute;inset:-6px}.k3d-tag:hover{background:#5a3d2e;color:#fff}'+
'.k3d-btn{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;height:50px;margin:0 0 10px;border:0;border-radius:12px;background:#f3e6da;color:#5a3d2e;font-family:inherit;font-size:16px;line-height:1;font-weight:600;cursor:pointer}.k3d-btn:hover{background:#ead8c7}'+
'.k3d-tag:focus-visible,.k3d-btn:focus-visible,.k3d-x:focus-visible{outline:2px solid #8e6e4a;outline-offset:2px}'+
'.k3d{position:fixed;inset:0;z-index:2147483200;display:flex;flex-direction:column;background:#f4f1ea}'+
'.k3d-bar{flex:none;display:flex;align-items:center;justify-content:space-between;gap:12px;height:52px;padding:0 8px 0 18px;padding-top:env(safe-area-inset-top);box-sizing:content-box;background:#fffcf5;color:#3a2a20;font:600 16px/1.2 Manrope,"Open Sans",Arial,sans-serif;border-bottom:1px solid #e6dccd}'+
'.k3d-x{height:44px;padding:0 14px;border:0;background:none;color:#5a3d2e;font:inherit;cursor:pointer}'+
'.k3d-in{position:relative;flex:1;min-height:0}.k3d-in iframe{position:absolute;inset:0;width:100%;height:100%;border:0}'+
'.k3d-wait{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#665d51;font:16px Manrope,"Open Sans",Arial,sans-serif}';
document.head.appendChild(css);
function key(s){return String(s||'').toLowerCase().replace(/\([^)]*\)/g,'').replace(/["«»“”„]/g,'').replace(/ё/g,'е').replace(/^\s*кровать\s+/,'').replace(/\s+/g,' ').trim()}
function slug(s){var k=key(s);return Object.prototype.hasOwnProperty.call(M,k)?M[k]:''}
function title(s){return String(s).replace(/\([^)]*\)/g,'').replace(/["«»]/g,'').replace(/\s+/g,' ').trim()}
function open3d(id,name){
  if(document.querySelector('.k3d'))return;
  try{window.ym&&ym(115230275,'reachGoal','open_3d')}catch(e){}
  var back=document.activeElement,flow=document.documentElement.style.overflow,d=document.createElement('div');
  d.className='k3d';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label',name+' в 3D');
  d.innerHTML='<div class="k3d-bar"><span></span><button type="button" class="k3d-x">Закрыть</button></div><div class="k3d-in"><div class="k3d-wait">Загружаем модель…</div><iframe allow="fullscreen" allowfullscreen></iframe></div>';
  d.querySelector('span').textContent=name;
  var f=d.querySelector('iframe');f.title=name+' в 3D';f.src=BASE+id+'.html';
  f.onload=function(){var w=d.querySelector('.k3d-wait');w&&w.remove()};
  function close(){document.removeEventListener('keydown',esc,true);document.documentElement.style.overflow=flow;d.remove();try{back&&back.focus({preventScroll:true})}catch(e){}}
  function esc(e){if(e.key==='Escape'){e.stopPropagation();close()}}
  d.addEventListener('click',function(e){e.stopPropagation();if(e.target.className==='k3d-x')close()});
  document.addEventListener('keydown',esc,true);
  document.documentElement.style.overflow='hidden';document.body.appendChild(d);d.querySelector('.k3d-x').focus();
}
function button(cls,text){
  var b=document.createElement('button');b.type='button';b.className=cls;b.innerHTML=CUBE+'<span>'+text+'</span>';
  ['mousedown','pointerdown','touchstart'].forEach(function(t){b.addEventListener(t,function(e){e.stopPropagation()},{passive:true})});
  b.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();run();if(b.parentNode)open3d(b.getAttribute('data-id'),b.getAttribute('data-name'))});return b}
function set(b,id,name){if(b.getAttribute('data-id')!==id){b.setAttribute('data-id',id);b.setAttribute('data-name',name);b.setAttribute('aria-label',name+': посмотреть в 3D')}}
function run(){
  document.querySelectorAll('.product-item').forEach(function(c){
    var n=c.querySelector('.product-card__name'),b=c.querySelector('.k3d-tag'),id=n&&slug(n.textContent);
    if(!id){b&&b.remove();return}
    if(!b){var img=c.querySelector('img'),box=c.querySelector('[class*="product-card__image"],[class*="product-card__img"],[class*="product-card__gallery"],[class*="product-card__photo"]')||(img&&img.parentElement);
      if(!box)return;if(getComputedStyle(box).position==='static')box.style.position='relative';b=button('k3d-tag','3D');box.appendChild(b)}
    set(b,id,title(n.textContent))});
  var p=document.querySelector('.product-popup');if(!p)return;
  var s=p.querySelector('.product-popup__sku'),h=p.querySelector('.product-popup__name'),t=h||s,id=t&&slug(t.textContent),b=p.querySelector('.k3d-btn');
  if(!id){b&&b.remove();return}
  var a=p.querySelector('.stz-card__btns')||p.querySelector('.product-popup__modifiers')||p.querySelector('.product-popup__product-info');if(!a)return;
  if(!b)b=button('k3d-btn','Посмотреть в 3D');
  if(a.className.indexOf('stz-card__btns')>=0){if(a.firstChild!==b)a.insertBefore(b,a.firstChild)}else if(!b.parentNode)a.parentNode.insertBefore(b,a.nextSibling);
  set(b,id,title(t.textContent));
}
var w;function later(){if(!w)w=setTimeout(function(){w=0;run()},80)}
function start(){new MutationObserver(later).observe(document.body,{childList:true,subtree:true,characterData:true});run()}
document.body?start():document.addEventListener('DOMContentLoaded',start);
})();

/* اشتراک استوریو: قبل از </body> اضافه شود: <script src="sub.js"></script> */
(function(){
var d=document,q=function(x){return d.querySelector(x)};
var st=d.createElement('style');st.textContent="\n.es-card{display:block;width:100%;box-sizing:border-box;margin:0 0 12px;padding:16px;border-radius:22px;background:var(--glass);border:1px solid var(--border);box-shadow:var(--shadow);backdrop-filter:blur(14px);color:var(--text);font:inherit;text-align:start}\n.es-home{display:flex;justify-content:space-between;align-items:center;margin-top:12px}.es-home small,#page-sub p{color:var(--muted)}\n.es-hero{display:flex;gap:16px;align-items:center}.es-hero p{margin:6px 0 0;font-size:12px;line-height:2}\n.es-ring{--p:100%;width:96px;height:96px;flex:none;border-radius:50%;display:grid;place-items:center;background:radial-gradient(closest-side,var(--surface) 80%,transparent 82%),conic-gradient(var(--accent-2) var(--p),var(--accent-soft) 0);font-size:17px}\n.es-plan{display:flex;justify-content:space-between;align-items:center;gap:10px}\n.es-plan button{border:0;border-radius:14px;padding:10px 14px;background:var(--grad);color:#fff;font:inherit;transition:transform .15s}\n.es-plan button:active{transform:scale(.95)}.es-plan button:disabled{opacity:.45}\n#app[data-page=\"sub\"] .live-music-btn{display:none!important}.es-restore{text-align:center}.es-msg{min-height:1.6em;text-align:center}#page-sub .es-msg.ok{color:var(--ok)}#page-sub .es-msg.bad{color:var(--danger)}.es-id{font-size:11px;text-align:center;word-break:break-all}\n";d.head.appendChild(st);
q('#tabs').insertAdjacentHTML('beforeend',"<section id=\"page-sub\" class=\"view-panel\">\n <header class=\"page-head\"><button class=\"rbtn\" type=\"button\" onclick=\"Nav.to('home')\" aria-label=\"بازگشت\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 5l7 7-7 7\"/></svg></button><h2></h2></header>\n <h2 class=\"big-h\">اشتراک استوریو</h2><p class=\"big-p\">استوریو پرو: ویرایشگر فونت، ریلزارو و ابزارها</p>\n <div class=\"es-card es-hero\"><div class=\"es-ring\" id=\"esRing\"><b id=\"esLeft\">…</b></div><div><strong id=\"esState\">در حال بررسی</strong><p id=\"esDates\"></p></div></div>\n <p class=\"es-msg\" id=\"esMsg\" role=\"status\"></p>\n <div id=\"esPlans\"></div>\n <button type=\"button\" class=\"es-card es-restore\" id=\"esRestore\">بازیابی خریدهای قبلی</button>\n <p class=\"es-id\" id=\"esId\"></p>\n</section>");
var cal=q('#hmCal'),hm=q('.hm')||q('#page-home');
if(cal)cal.insertAdjacentHTML('beforebegin',"<button type=\"button\" class=\"es-card es-home\" onclick=\"Nav.to('sub')\"><span>👑 اشتراک استوریو</span><small id=\"esHome\"></small></button>");else hm.insertAdjacentHTML('beforeend',"<button type=\"button\" class=\"es-card es-home\" onclick=\"Nav.to('sub')\"><span>👑 اشتراک استوریو</span><small id=\"esHome\"></small></button>");
var clr=q('#page-settings [onclick="Settings.clear()"]');
if(clr)clr.insertAdjacentHTML('beforebegin',"<div class=\"setting-row\" style=\"cursor:pointer\" onclick=\"Nav.to('sub')\"><div><div class=\"setting-title\">اشتراک استوریو</div><div class=\"setting-sub\">وضعیت، خرید و بازیابی</div></div><span>👑</span></div>");else if(q('#page-settings'))q('#page-settings').insertAdjacentHTML('beforeend',"<div class=\"setting-row\" style=\"cursor:pointer\" onclick=\"Nav.to('sub')\"><div><div class=\"setting-title\">اشتراک استوریو</div><div class=\"setting-sub\">وضعیت، خرید و بازیابی</div></div><span>👑</span></div>");
})();

(function(){
/* رابط کاربری فقط؛ اعتبار اشتراک در Java تعیین می‌شود */
var N=window.EstorioNative,st=null,busy=false,KEY='es_sub_ui';
function $(i){return document.getElementById(i)}
function locked(){return !!N&&(!st||!st.access)}
function date(t){return t?new Date(t).toLocaleString('fa-IR',{dateStyle:'medium',timeStyle:'short'}):'—'}
function left(ms){var s=Math.ceil(ms/1000),d=Math.floor(s/86400);if(d)return d.toLocaleString('fa-IR')+' روز';return (Math.floor(s/3600)?Math.floor(s/3600)+':':'')+('0'+Math.floor(s/60)%60).slice(-2)+':'+('0'+s%60).slice(-2)}
function msg(t,c){$('esMsg').textContent=t||'';$('esMsg').className='es-msg '+(c||'')}
var NAMES={active:'اشتراک ویژه فعال است',trial:'دوره آزمایشی',expired:'نسخه رایگان: مهلت تمام شده',tampered:'ساعت گوشی عقب رفته است',error:'ارتباط با برنامه برقرار نشد'};
var EV={AUTO_TIME:['برای خرید دوباره، «تاریخ و ساعت خودکار» گوشی را روشن کنید','bad'],SUCCESS:['خرید موفق بود','ok'],FAILED:['خرید ناموفق بود','bad'],CANCELED:['خرید لغو شد',''],RESTORED:['خرید شما بازیابی شد','ok'],NOT_FOUND:['خرید فعالی پیدا نشد','bad'],CONNECTION_ERROR:['اتصال به مایکت برقرار نشد. مایکت را نصب و وارد حساب شوید.','bad']};
function render(){
  if(!st)return;
  var paid=st.status==='active',ms=Math.max(0,paid?st.end-st.now:st.trialLeftMs||0),total=(st.end-st.start)||1;
  $('esState').textContent=NAMES[st.status]||NAMES.error;
  $('esLeft').textContent=st.access?left(ms):'۰';
  $('esRing').style.setProperty('--p',(st.access?Math.min(100,ms/total*100):0)+'%');
  $('esDates').textContent=st.start?'شروع: '+date(st.start)+'\nپایان: '+date(st.end):'';
  $('esDates').style.whiteSpace='pre-line';
  $('esHome').textContent=paid?'ویژه':st.status==='trial'?'آزمایشی، '+left(ms):'رایگان';
  [].forEach.call(document.querySelectorAll('.es-plan button'),function(b){b.disabled=paid||busy});
}
function plans(list){
  if($('esPlans').children.length)return;
  (list||[]).forEach(function(p){
    var d=document.createElement('div');d.className='es-card es-plan';
    d.innerHTML='<span><b>اشتراک '+Number(p.days).toLocaleString('fa-IR')+' روزه</b><br><small>قیمت در پنجره مایکت</small></span><button type="button">خرید از مایکت</button>';
    d.querySelector('button').onclick=function(){busy=true;render();msg('در حال اتصال به مایکت…');N.buySubscription(p.id)};
    $('esPlans').appendChild(d);
  });
}
function apply(s){
  st=s;plans(s.plans);
  try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}
  render();
  if(locked()){
    var a=$('app').dataset.page,t=$('tl'),open=t&&t.classList.contains('on');
    if(open)t.classList.remove('on');
    if(a==='f'||a==='g'||open)Nav.to('sub');
  }
}
function refresh(){
  var s=null;try{s=JSON.parse(N.getSubscriptionStatus())}catch(e){}
  apply(s&&s.status?s:{status:'error',access:false});
}
window.onEstorioSub=function(ev,s){busy=false;if(EV[ev])msg(EV[ev][0],EV[ev][1]);apply(s)};
var to=Nav.to;
Nav.to=function(id,btn,back){if((id==='f'||id==='g')&&locked()){id=back?'home':'sub';btn=null}return to.call(this,id,btn,back)};
document.addEventListener('click',function(e){if(locked()&&e.target.closest('.tl-b,.tl-bn')){e.preventDefault();e.stopImmediatePropagation();Nav.to('sub')}},true);
if(!N){ /* APK قدیمی یا مرورگر: قفل نمی‌کنیم */
  $('esState').textContent='خرید فقط در نسخه جدید برنامه';$('esLeft').textContent='—';$('esRestore').hidden=true;return;
}
$('esRestore').onclick=function(){msg('در حال بررسی خریدها…');N.restorePurchases()};
try{$('esId').textContent='شناسه دستگاه: '+N.getDeviceId()}catch(e){}
refresh();
if(locked())Nav.to('sub');
setInterval(function(){if(!document.hidden)refresh()},1000);
})();

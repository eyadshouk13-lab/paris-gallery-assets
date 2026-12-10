/* باريس جاليري — صفحة "صمّم ستارتك" + روابط الصفحة الرئيسية
   مكانه: محرر الثيم > تخصيص متقدم > JavaScript. الكود كله هنا، ما يحتاج أي قسم إضافي.
   رابط الصفحة المباشر: https://paris-sa.com/?design=type   |   حجز زيارة مباشر: https://paris-sa.com/?design=general */
(function(){
if(window.__pgd)return;window.__pgd=1;


/* ===== الإعدادات ===== */
var CFG={
  visitProduct:381673779,   /* منتج "احجز زيارة منزلية" 50 ريال */
  depositProduct:1246748277, /* منتج "عربون طلب تفصيل ستائر" */
  depositAmount:100,         /* مبلغ العربون: غيّره هنا وفي سعر المنتج */
  wa:'966553562193'
};
var PGA='';
var PG_CATS={roll:'',tieback:'',embroidery:'',rings:'',tape:'',tassels:'',holders:'',accessories:'',pipe:'',track:'',story:''}; /* ما فيه روابط لتصنيفات سلة بالنسخة المحلية */
/* الصور الحقيقية: حط رابط الصورة مكان الرسمة. أمثلة المفاتيح:
   'type:بلاك أوت'  'model:بلاك أوت:01'  'color:شفافة:أبيض'  'install:ماصورة'  'head:ويفي'  'acc:مربط' */
var IMG={};

var TYPES=[
  {v:'بلاك أوت',d:'يحجب الضوء بالكامل ويعطيك خصوصية تامة، مثالي لغرف النوم.'},
  {v:'شفافة',d:'تدخّل ضوء النهار بنعومة وتعطي المكان إحساس خفيف وراقي.'},
  {v:'لنن',d:'ملمس كتان طبيعي وانسدال فخم، يناسب المجالس والصالات.'}
];
var MODELS={'بلاك أوت':['001','002','8670'],'شفافة':['كتان 1100','شيفون 004'],'لنن':['003','300','1300']};
function nums(a){return a.map(function(c,i){return ['لون '+(i+1),c]})}
var COLORS={
  'بلاك أوت':nums(['#EFE8DA','#DCCBA8','#C7AA7C','#A88C64','#8A7A68','#5E554C']),
  'شفافة':nums(['#FFFFFF','#FBF6EC','#F3EBDB','#EADFC8']),
  'لنن':nums(['#E6DAC2','#D8C6A2','#C6AF86','#B3A68E','#9A8E7C'])
};
var MODEL_TONES={'بلاك أوت':['#8A8178','#A89A86','#6F6A66','#B8A78C','#5F5A56'],'شفافة':['#FFFFFF','#F1E9DA'],'لنن':['#DCCCAE','#CDBB98']};
var INSTALL=[
  {v:'ماصورة',k:'rod',d:'ماصورة معدنية ظاهرة بأطراف ديكورية.'},
  {v:'مجرى',k:'track',d:'مجرى في السقف، شكل نظيف وحركة ناعمة.'},
  {v:'غير متأكد',k:'none',d:'مختصنا يساعدك تختار الأنسب لمكانك.'}
];
var HEAD={'ماصورة':['شريط','حلقات','كالونات'],'مجرى':['شريط','كالونات','ويفي'],'غير متأكد':['شريط','حلقات','كالونات','ويفي']};
var HEAD_D={'شريط':'كسرات ناعمة متقاربة، كلاسيكية وعملية.','حلقات':'حلقات معدنية على الماصورة، حركة سهلة وشكل عصري.','كالونات':'كسرات مخيطة ومرتبة، فخامة فندقية.','ويفي':'موجات منتظمة وانسدال حديث، تمشي مع المجرى.','غير متأكد':'نختار لك الأنسب وقت الزيارة.'};
var HEAD_K={'شريط':'tape','حلقات':'rings','كالونات':'pleat','ويفي':'wave','غير متأكد':'?'};
var ACC=[
  {v:'مربط',d:'يجمع الستارة على الجنب بشكل أنيق.'},
  {v:'مسّاكات',d:'مسّاكات جدارية تثبّت الستارة مفتوحة.'},
  {v:'تطريز',d:'تطريز على الحواف أو على القماش.'}
];
var CITIES=['الدمام','الخبر','الظهران','القطيف'];
var SLOTS=['الفترة الصباحية (9ص – 12م)','الفترة المسائية (4م – 9م)'];
var DAYS=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
var MONTHS=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
var TP={'بلاك أوت':{col:'#8A8178',mode:'closed',dim:1},'شفافة':{col:'#FFFFFF',op:.62,mode:'closed'},'لنن':{col:'#D9C8A8',mode:'open',tex:1}};

/* ===== الحالة ===== */
function nwin(){return {layers:[{}],install:'',head:'',acc:[],measure:'',w:'',h:''}}
function fresh(){return {win:[nwin()],wi:0,li:0,path:'',city:'',date:'',slot:'',name:'',email:'',mobile:'',address:'',map:'',notes:''}}
var S;try{S=JSON.parse(localStorage.getItem('pgd2'))}catch(e){}
if(!S||!S.win)S=fresh();
function save(){try{localStorage.setItem('pgd2',JSON.stringify(S))}catch(e){}}
function fix(){if(!S.win[S.wi])S.wi=0;if(!S.win[S.wi])S.win=[nwin()];if(!cw().layers[S.li])S.li=0}
function cw(){return S.win[S.wi]}
function cl(){return cw().layers[S.li]}
function esc(x){return String(x==null?'':x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}
function colHex(type,name){var c=(COLORS[type]||[]).filter(function(x){return x[0]===name})[0];return c?c[1]:(TP[type]||{}).col||'#D9C8A8'}
function designed(w){return !!(w.layers[0]&&w.layers[0].type)}
function anyDesign(){return S.win.some(designed)}
function needVisit(){return S.win.some(function(w){return w.measure==='visit'})||!anyDesign()}


/* ===== الرسومات ===== */
var gid=0;
function svg(s,vb){return '<svg viewBox="'+vb+'" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">'+s+'</svg>'}
function shade(hex,a){var n=parseInt(hex.slice(1),16),r=n>>16,g=n>>8&255,b=n&255;function f(c){return Math.max(0,Math.min(255,Math.round(a<0?c*(1+a):c+(255-c)*a)))}return '#'+((1<<24)+(f(r)<<16)+(f(g)<<8)+f(b)).toString(16).slice(1)}
function panel(x,w,y1,y2,col,op,n,tex,head){
  var s='',sw=w/n,i;
  for(i=0;i<n;i++)s+='<rect x="'+(x+i*sw).toFixed(1)+'" y="'+y1+'" width="'+(sw+.5).toFixed(1)+'" height="'+(y2-y1)+'" fill="'+(i%2?shade(col,-.12):shade(col,.1))+'"/>';
  if(tex)for(var y=y1+4;y<y2;y+=4)s+='<line x1="'+x+'" y1="'+y+'" x2="'+(x+w)+'" y2="'+y+'" stroke="'+shade(col,-.25)+'" stroke-width=".4" opacity=".5"/>';
  if(head==='tape')s+='<rect x="'+x+'" y="'+y1+'" width="'+w+'" height="6" fill="'+shade(col,-.18)+'"/>';
  if(head==='pleat')for(i=0;i<n;i+=2)s+='<rect x="'+(x+i*sw+sw*.3).toFixed(1)+'" y="'+y1+'" width="'+(sw*.4).toFixed(1)+'" height="12" fill="'+shade(col,-.3)+'"/>';
  if(head==='wave'){var d='M'+x+' '+(y1+6);for(i=0;i<n;i++)d+=' q'+(sw/2).toFixed(1)+' '+(i%2?6:-6)+' '+sw.toFixed(1)+' 0';s+='<path d="'+d+'" fill="none" stroke="'+shade(col,-.3)+'" stroke-width="1.2"/>'}
  return '<g opacity="'+(op||1)+'">'+s+'</g>'}
function room(o){
  var id='pgs'+(++gid),col=o.col||'#D9C8A8';
  var s='<defs><linearGradient id="'+id+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#DCE9EF"/><stop offset="1" stop-color="#FBFCF9"/></linearGradient></defs>';
  s+='<rect width="240" height="170" fill="#F6F0E5"/><rect y="148" width="240" height="22" fill="#EADFCB"/><rect y="147" width="240" height="1.5" fill="#D9C8A6"/>';
  s+='<rect x="74" y="36" width="92" height="100" fill="url(#'+id+')"/><g stroke="#D3C2A0" fill="none"><rect x="74" y="36" width="92" height="100" stroke-width="4"/><line x1="120" y1="36" x2="120" y2="136" stroke-width="3"/><line x1="74" y1="84" x2="166" y2="84" stroke-width="3"/></g>';
  var top=o.mount==='track'?15:24;
  if(o.mount==='track')s+='<rect width="240" height="9" fill="#EFE6D6"/><rect x="40" y="9" width="160" height="6" rx="1.5" fill="#C9B68F"/>';
  var P=o.mode==='open'?[[40,42],[158,42]]:[[46,74],[120,74]];
  if(!o.q)P.forEach(function(p){s+=panel(p[0],p[1],top,147,col,o.op,o.mode==='open'?5:7,o.tex,o.head)});
  if(o.mount!=='track'&&o.mount!=='none')s+='<rect x="36" y="20" width="168" height="4" rx="2" fill="#B8955A"/><circle cx="35" cy="22" r="5.5" fill="#C6A46A"/><circle cx="205" cy="22" r="5.5" fill="#C6A46A"/>';
  if(o.head==='rings'&&o.mount!=='track')P.forEach(function(p){for(var x=p[0]+4;x<p[0]+p[1];x+=10)s+='<circle cx="'+x+'" cy="24" r="3.2" fill="none" stroke="#A8834A" stroke-width="1.4"/>'});
  if(o.dim)s+='<rect width="240" height="170" fill="#2A2420" opacity=".07"/>';
  if(o.q)s+='<circle cx="120" cy="86" r="26" fill="#fff" stroke="#C6A46A" stroke-width="2"/><text x="120" y="98" text-anchor="middle" font-size="32" font-weight="700" fill="#A8834A" font-family="Almarai,sans-serif">?</text>';
  return svg(s,'0 0 240 170')}
function swatch(col,tex,sheer){
  var s='<rect width="240" height="150" fill="'+(sheer?'#E4ECEF':'#F6F0E5')+'"/>',n=9,sw=240/n;
  for(var i=0;i<n;i++)s+='<rect x="'+(i*sw).toFixed(1)+'" y="0" width="'+(sw+.5).toFixed(1)+'" height="150" fill="'+(i%2?shade(col,-.12):shade(col,.1))+'" opacity="'+(sheer?.72:1)+'"/>';
  if(tex)for(var y=3;y<150;y+=3)s+='<line x1="0" y1="'+y+'" x2="240" y2="'+y+'" stroke="'+shade(col,-.3)+'" stroke-width=".4" opacity=".45"/>';
  return svg(s,'0 0 240 150')}
function headPic(h,col){
  col=col||'#E4D6BC';
  if(h==='?')return room({mount:'none',q:1});
  var s='<rect width="240" height="150" fill="#F6F0E5"/>',rod=h==='rings',top=rod?34:24,i;
  if(!rod)s+='<rect width="240" height="12" fill="#EFE6D6"/><rect x="10" y="12" width="220" height="8" rx="2" fill="#C9B68F"/>';
  var n=h==='tape'?16:h==='wave'?8:10,sw=220/n;
  for(i=0;i<n;i++){var c=h==='wave'?(i%2?shade(col,-.22):shade(col,.14)):(i%2?shade(col,-.14):shade(col,.1));s+='<rect x="'+(10+i*sw).toFixed(1)+'" y="'+top+'" width="'+(sw+.5).toFixed(1)+'" height="'+(150-top)+'" fill="'+c+'"/>'}
  if(h==='tape'){s+='<rect x="10" y="'+top+'" width="220" height="14" fill="'+shade(col,-.08)+'"/>';for(var x=14;x<226;x+=8)s+='<line x1="'+x+'" y1="'+(top+4)+'" x2="'+(x+4)+'" y2="'+(top+4)+'" stroke="#A8834A"/><line x1="'+x+'" y1="'+(top+10)+'" x2="'+(x+4)+'" y2="'+(top+10)+'" stroke="#A8834A"/>'}
  if(h==='pleat')for(i=0;i<n;i+=2)s+='<path d="M'+(10+i*sw+sw*.2).toFixed(1)+' '+top+' h'+(sw*1.6).toFixed(1)+' l-'+(sw*.5).toFixed(1)+' 30 h-'+(sw*.6).toFixed(1)+' z" fill="'+shade(col,-.28)+'" opacity=".6"/>';
  if(h==='wave'){var d='M10 '+(top+2);for(i=0;i<n;i++)d+=' q'+(sw/2).toFixed(1)+' '+(i%2?10:-10)+' '+sw.toFixed(1)+' 0';s+='<path d="'+d+' V'+(top-14)+' H10 z" fill="#F6F0E5"/><path d="'+d+'" fill="none" stroke="'+shade(col,-.35)+'" stroke-width="1.5"/>'}
  if(rod){s+='<rect x="6" y="26" width="228" height="6" rx="3" fill="#B8955A"/><circle cx="7" cy="29" r="7" fill="#C6A46A"/><circle cx="233" cy="29" r="7" fill="#C6A46A"/>';for(var r=10+sw/2;r<230;r+=sw*2)s+='<circle cx="'+r.toFixed(1)+'" cy="'+(top+4)+'" r="7" fill="#F6F0E5" stroke="#A8834A" stroke-width="2.5"/>'}
  return svg(s,'0 0 240 150')}
function accPic(a){
  var s='<rect width="240" height="150" fill="#F6F0E5"/>',g='#C6A46A',gd='#A8834A',c='#E4D6BC';
  if(a==='مربط')s+='<path d="M90 0 H150 L136 70 Q150 110 160 150 H80 Q90 110 104 70 Z" fill="'+c+'"/><path d="M96 0 L108 70 M120 0 V70 M144 0 L132 70" stroke="'+shade(c,-.15)+'"/><rect x="98" y="63" width="44" height="13" rx="6.5" fill="'+g+'"/><circle cx="120" cy="69.5" r="5" fill="'+gd+'"/>';
  if(a==='شرابات'){s+='<line x1="120" y1="8" x2="120" y2="48" stroke="'+gd+'" stroke-width="2"/><circle cx="120" cy="57" r="10" fill="'+g+'"/><rect x="112" y="65" width="16" height="10" fill="'+gd+'"/><path d="M110 75 H130 L144 138 H96 Z" fill="'+g+'"/>';for(var x=100;x<142;x+=5)s+='<line x1="'+(120+(x-120)*.45).toFixed(1)+'" y1="78" x2="'+x+'" y2="136" stroke="'+gd+'" stroke-width=".8"/>'}
  if(a==='مسّاكات')s+='<path d="M60 0 H122 Q110 60 116 150 H52 Q66 70 60 0Z" fill="'+c+'"/><path d="M72 0 Q80 70 70 150 M96 0 Q100 70 94 150" stroke="'+shade(c,-.15)+'" fill="none"/><circle cx="164" cy="78" r="13" fill="'+g+'"/><path d="M164 78 C164 58 138 54 126 70" stroke="'+gd+'" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="164" cy="78" r="5" fill="'+gd+'"/>';
  if(a==='تطريز')s+='<rect x="40" y="20" width="160" height="110" rx="6" fill="'+c+'"/><g fill="none" stroke="'+gd+'" stroke-width="2"><circle cx="120" cy="75" r="13"/><path d="M120 46 Q133 61 120 61 Q107 61 120 46Z M120 104 Q133 89 120 89 Q107 89 120 104Z M91 75 Q106 62 106 75 Q106 88 91 75Z M149 75 Q134 62 134 75 Q134 88 149 75Z"/><path d="M52 32 H188 M52 118 H188" stroke-dasharray="4 4"/></g>';
  return svg(s,'0 0 240 150')}
function measPic(){
  var s='<rect width="240" height="170" fill="#FBF8F3"/><rect y="150" width="240" height="20" fill="#F1E9DD"/><rect x="0" y="0" width="240" height="8" fill="#F1E9DD"/>';
  s+='<rect x="78" y="46" width="84" height="80" fill="#1A2227" stroke="#A0643A" stroke-width="3"/><line x1="120" y1="46" x2="120" y2="126" stroke="#A0643A" stroke-width="2"/>';
  s+='<g stroke="#A0643A" stroke-width="1.6" fill="#A0643A"><line x1="12" y1="22" x2="206" y2="22"/><path d="M12 22 l8 -4 v8z M206 22 l-8 -4 v8z"/><line x1="222" y1="10" x2="222" y2="148"/><path d="M222 10 l-4 8 h8z M222 148 l-4 -8 h8z"/></g>';
  s+='<rect x="80" y="13" width="64" height="18" rx="9" fill="#F6F1E9" stroke="#A0643A"/><text x="112" y="26" text-anchor="middle" font-size="10" font-weight="700" fill="#5B4636" font-family="IBM Plex Sans Arabic,sans-serif">عرض الجدار</text>';
  s+='<rect x="168" y="72" width="46" height="18" rx="9" fill="#F6F1E9" stroke="#A0643A"/><text x="191" y="85" text-anchor="middle" font-size="10" font-weight="700" fill="#5B4636" font-family="IBM Plex Sans Arabic,sans-serif">الارتفاع</text>';
  return svg(s,'0 0 240 170').replace('slice','meet')}
function pic(key,fallback){return IMG[key]?'<img src="'+esc(IMG[key])+'" alt="" loading="lazy">':fallback}

/* ===== الخطوات ===== */
var ST={
  type:{ph:1,t:'نوع الستارة',s:'اختر القسم اللي يناسبك'},
  model:{ph:1,t:'الموديل',s:'اختر الموديل اللي يعجبك'},
  color:{ph:1,t:'اللون',s:'اختر لون القماش'},
  more:{ph:1,t:'طبقة ثانية',s:'تبي تضيف طبقة ثانية لنفس الشباك؟'},
  install:{ph:1,t:'طريقة التركيب',s:'وش طريقة التركيب اللي تناسبك؟'},
  head:{ph:1,t:'شكل التفصيل',s:'اختر شكل تفصيل أعلى الستارة'},
  acc:{ph:1,t:'الإكسسوارات',s:'تبي تضيف إكسسوارات؟'},
  measure:{ph:1,t:'مقاسات الشباك',s:'اكتب مقاسات الجدار بالسنتيمتر'},
  windows:{ph:1,t:'شبابيك ثانية',s:'تحب تضيف شباك ثاني؟'},
  general:{ph:2,t:'كيف تكمل طلبك',s:'ثلاث أسئلة سريعة ونجهّز طلبك'},
  info:{ph:2,t:'بياناتك',s:'عشان نتواصل معك ونوصل لك'},
  review:{ph:3,t:'المراجعة والدفع',s:'راجع طلبك قبل التأكيد'}
};
var cur='type',root,T={};
function valid(k){
  var w=cw(),l=cl();
  if(k==='type')return l.type?'':'اختر نوع الستارة';
  if(k==='model')return l.model?'':'اختر الموديل';
  if(k==='color')return l.color?'':'اختر اللون';
  if(k==='more')return T.more?'':'اختر نعم أو لا';
  if(k==='install')return w.install?'':'اختر طريقة التركيب';
  if(k==='head')return w.head?'':'اختر شكل التفصيل';
  if(k==='measure'&&w.measure!=='visit'&&+w.h>MAXH)return 'أقصى ارتفاع '+MAXH+' سم. إذا تبغى أكثر تواصل معنا عبر الواتساب';
  if(k==='measure')return w.measure==='visit'||(+w.w>=30&&+w.h>=30)?'':'اكتب عرض الجدار وارتفاعه بالسنتيمتر عشان تكمل';
  if(k==='windows')return T.win?'':'اختر وحدة من الخيارات';
  if(k==='general'){if(!S.path)return 'اختر كيف تحب تكمل طلبك';if(S.path==='visit'){if(!S.city)return 'اختر مدينتك';if(!S.date)return 'اختر يوم الزيارة';if(!S.slot)return 'اختر وقت الزيارة'}return ''}
  if(k==='info'){if(!S.name.trim())return 'اكتب اسمك الكامل';if(!/^\S+@\S+\.\S+$/.test(S.email.trim()))return 'اكتب بريد إلكتروني صحيح';if(!/^(05|9665|\+9665)\d{8}$/.test(S.mobile.replace(/\s/g,'')))return 'اكتب رقم جوال سعودي صحيح يبدأ بـ 05';if(!S.city)return 'اختر مدينتك';if(!S.address.trim())return 'اكتب العنوان التفصيلي';return ''}
  return '';
}
function go(k,push){
  cur=k;T={};document.documentElement.classList.remove('pgc-on');document.documentElement.classList.add('pgd-on');render();window.scrollTo(0,0);
  var u=new URL(location.href);u.searchParams.set('design',k);u.searchParams.delete('page');u.searchParams.delete('cat');u.hash='';
  var st={pgd:k,wi:S.wi,li:S.li};
  if(push===false)history.replaceState(st,'',u.pathname+u.search);else history.pushState(st,'',u.pathname+u.search);
  save();
}
function home(){document.documentElement.classList.remove('pgd-on');document.documentElement.classList.remove('pgc-on');var u=new URL(location.href);u.searchParams.delete('design');u.searchParams.delete('page');u.searchParams.delete('cat');history.pushState(null,'',u.pathname+u.search);window.scrollTo(0,0)}
function next(){
  var m=valid(cur);if(m){err(m);return}
  var w=cw();
  if(cur==='type')return go('model');
  if(cur==='model')return go('color');
  if(cur==='color')return go(w.layers.length>=3&&S.li>=2?'install':'more');
  if(cur==='more'){if(T.more==='yes'){if(!w.layers[S.li+1])w.layers.push({});S.li++;return go('type')}w.layers=w.layers.slice(0,S.li+1);return go('install')}
  if(cur==='install')return go('head');
  if(cur==='head')return go('acc');
  if(cur==='acc')return go('measure');
  if(cur==='measure'){if(w.measure==='visit')return go('windows');return confirmM()}
  if(cur==='windows'){
    if(T.win==='no'){S.win=S.win.slice(0,S.wi+1);return go('general')}
    if(T.win==='same'){var c=JSON.parse(JSON.stringify(w));c.measure='';c.w='';c.h='';S.win.splice(S.wi+1,1,c);S.wi++;S.li=0;return go('measure')}
    if(!S.win[S.wi+1]||T.win==='other')S.win.splice(S.wi+1,1,nwin());S.wi++;S.li=0;return go('type');
  }
  if(cur==='general')return go('info');
  if(cur==='info')return go('review');
  if(cur==='review')return submit();
}
function err(m){var e=root.querySelector('.pgd-err');if(e){e.textContent=m;e.style.display='block';e.scrollIntoView({block:'center',behavior:'smooth'})}}
function upd(){var b=root.querySelector('[data-a=next]');if(b)b.classList.toggle('dis',!!valid(cur));var e=root.querySelector('.pgd-err');if(e&&!valid(cur))e.style.display='none';side()}
function confirmM(){
  var w=cw(),d=document.createElement('div');d.className='pgd-modal';
  d.innerHTML='<div><h3>متأكد من المقاسات؟</h3><p>راجعها زين، لأن الستارة تتفصّل عليها.</p><div class="mv">العرض '+esc(w.w)+' سم &nbsp;·&nbsp; الارتفاع '+esc(w.h)+' سم</div><div class="bb"><button class="pgd-btn pgd-next" data-m="yes">أيوه، متأكد</button><button class="pgd-btn pgd-prev" data-m="no">أبي أعدّل</button></div></div>';
  d.addEventListener('click',function(e){var b=e.target.closest('[data-m]');if(!b&&e.target!==d)return;d.remove();if(b&&b.dataset.m==='yes')go('windows')});
  root.appendChild(d);
}

/* ===== العرض ===== */
function opt(v,title,desc,img,sel,off){return '<button type="button" class="pgd-o'+(img?'':' tx')+(sel?' sel':'')+(off?' off':'')+'" data-o="'+esc(v)+'">'+(img?'<div class="pgd-im">'+img+'</div>':'')+'<div class="pgd-ot"><b>'+title+'</b>'+(desc?'<p>'+desc+'</p>':'')+'</div><i class="pgd-ck">✓</i></button>'}
function note(t){return '<div class="pgd-note">'+t+'</div>'}
function body(){
  var w=cw(),l=cl(),h='';
  if(cur==='type'){
    var used=w.layers.map(function(x,i){return i!==S.li&&x.type}).filter(Boolean);
    h+=note(S.li===0?'اختر طبقة الستارة الأولى الحين، وتقدر تضيف طبقات ثانية بعدين.':'هذي الطبقة رقم '+(S.li+1)+' لنفس الشباك.');
    h+='<div class="pgd-opts">'+TYPES.map(function(t){return opt(t.v,'ستائر '+t.v,t.d,pic('type:'+t.v,drape(t.v)),l.type===t.v,used.indexOf(t.v)>-1)}).join('')+'</div>';
  }
  if(cur==='model'){
    var tones=MODEL_TONES[l.type]||['#D9C8A8'];
    h+=note('موديلات ستائر '+esc(l.type)+'. الصور توضيحية لين تنضاف صور الأقمشة الحقيقية.');
    h+='<div class="pgd-opts">'+(MODELS[l.type]||[]).map(function(m,i){return opt(m,'موديل '+m,priceTxt(l.type,m),pic('model:'+l.type+':'+m,mphoto(l.type,i)||swatch(tones[i%tones.length],l.type!=='شفافة',l.type==='شفافة')),l.model===m)}).join('')+'</div>';
  }
  if(cur==='color'){
    var cc=(COLORS[l.type]||[]),sel=cc.filter(function(c){return c[0]===l.color})[0]||cc[0];
    h+='<div class="pgd-col"><div class="pgd-colv">'+pic('color:'+l.type+':'+sel[0],drape(l.type,sel[1]))+'<span>'+esc(l.model?'موديل '+l.model+' · ':'')+sel[0]+'</span></div><div><p class="pgd-hint" style="margin:0 0 12px">اختر رقم اللون، والصورة تتغير معك.</p><div class="pgd-sw">'+cc.map(function(c){return '<button type="button" class="pgd-swb'+(l.color===c[0]?' sel':'')+'" data-sw="'+esc(c[0])+'"><i style="background:'+c[1]+'"></i><b>'+c[0].replace('لون ','')+'</b></button>'}).join('')+'</div></div></div>';
  }
  if(cur==='more'){
    h+=note('مثلاً: بلاك أوت للخصوصية والنوم، وفوقها شفافة لضوء النهار.');
    h+='<div class="pgd-opts two">'+opt('yes','أيوه، أضيف طبقة ثانية','تختار نوعها وموديلها ولونها.','',T.more==='yes')+opt('no','لا، كمّل','ننتقل لطريقة التركيب.','',T.more==='no')+'</div>';
  }
  if(cur==='install'){
    var c0=colHex(w.layers[0].type,w.layers[0].color);
    h+='<div class="pgd-opts">'+INSTALL.map(function(i){return opt(i.v,i.v,i.d,pic('install:'+i.v,room({mount:i.k,mode:'open',col:c0,q:i.k==='none'})),w.install===i.v)}).join('')+'</div>';
  }
  if(cur==='head'){
    var hc=colHex(w.layers[0].type,w.layers[0].color),list=(HEAD[w.install]||HEAD['غير متأكد']);
    h+=note('شكل التفصيل يتغير حسب طريقة التركيب اللي اخترتها ('+esc(w.install)+').');
    h+='<div class="pgd-opts">'+list.map(function(x){return opt(x,x,HEAD_D[x],pic('head:'+x,headPic(HEAD_K[x],hc==='#FFFFFF'?'#EFE7DA':hc)),w.head===x)}).join('')+'</div>';
  }
  if(cur==='acc'){
    h+=note('اختياري: تقدر تختار أكثر من وحدة، أو تضغط التالي وتتخطّاها.');
    h+='<div class="pgd-opts">'+ACC.map(function(a){return opt(a.v,a.v,a.d,pic('acc:'+a.v,accPic(a.v)),w.acc.indexOf(a.v)>-1)}).join('')+'</div>';
  }
  if(cur==='measure'){
    h+='<div class="pgd-meas"><div class="pgd-dia">'+measPic()+'</div><div><div class="pgd-f one">'
     +'<label>عرض الجدار<span class="pgd-unit"><input class="pgd-in" data-w="w" type="number" inputmode="numeric" min="30" placeholder="مثال: 320" value="'+esc(w.measure==='visit'?'':w.w)+'"><em>سم</em></span></label>'
     +'<label>ارتفاع الجدار<span class="pgd-unit"><input class="pgd-in" data-w="h" type="number" inputmode="numeric" min="30" placeholder="مثال: 280" value="'+esc(w.measure==='visit'?'':w.h)+'"><em>سم</em></span></label></div>'+overBox(w)
     +'<div class="pgd-howto"><b>طريقة أخذ المقاسات</b><ul><li>العرض: قِس الجدار من طرف لطرف، أو عرض الشباك وزِد 20 سم من كل جهة.</li><li>الارتفاع: من السقف (أو مكان التركيب) لين الأرض.</li><li>استخدم متر حديد، واكتب الأرقام بالسنتيمتر.</li><li>إذا الشباك فيه بروز أو مكيف، اكتبه في الملاحظات.</li></ul></div>'
     +'<button type="button" class="pgd-link" data-a="visitm">'+(w.measure==='visit'?'✓ اخترت: نجيك ونأخذ المقاسات بنفسنا':'ما عندك المقاسات؟ نجيك ونأخذها بنفسنا')+'</button></div></div>';
  }
  if(cur==='windows'){
    h+=note('عندك '+S.win.length+(S.win.length>1?' شبابيك':' شباك')+' في الطلب لين الحين.');
    h+='<div class="pgd-opts">'+opt('same','أيوه، بنفس القماش والتصميم','تكتب مقاسات الشباك الجديد بس.','',T.win==='same')+opt('other','أيوه، بقماش أو تصميم ثاني','تبدأ تصميم جديد للشباك الثاني.','',T.win==='other')+opt('no','لا، كمّل الطلب','ننتقل للأسئلة العامة وبياناتك.','',T.win==='no')+'</div>';
  }
  if(cur==='general'){
    var nv=needVisit();if(nv&&S.path!=='visit'){S.path='visit';save()}
    h+='<div class="pgd-q"><h3>١. كيف تحب تكمل؟</h3><div class="pgd-opts two">'
      +opt('visit','احجز زيارة معاينة','يجيك مختصنا بالعينات ويأخذ المقاسات بدقة. رسوم الزيارة 50 ريال تُخصم بالكامل من إجمالي طلبك اللاحق.','',S.path==='visit')
      +opt('deposit','متأكد من مقاساتي، أكمل الطلب','نراجع طلبك ونرسل لك السعر النهائي، وتدفع العربون ونبدأ التفصيل.','',S.path==='deposit',nv)+'</div>'
      +(nv?'<p class="pgd-hint">إكمال الطلب بالعربون يحتاج تصميم ومقاسات لكل شباك، فاخترنا لك الزيارة.</p>':'')+'</div>';
    if(S.path==='visit')h+='<div class="pgd-q"><h3>٢. مدينتك</h3>'+cityChips()+'</div>';
    if(S.path==='visit'){
      h+='<div class="pgd-q"><h3>٣. موعد الزيارة</h3><div class="pgd-dates">'+dates()+'</div>'+(S.date?'<div class="pgd-chips" style="margin-top:12px">'+SLOTS.map(function(s){return '<button type="button" class="pgd-chip'+(S.slot===s?' sel':'')+'" data-c="slot" data-v="'+s+'">'+s+'</button>'}).join('')+'</div>':'<p class="pgd-hint">اختر اليوم وتطلع لك الأوقات.</p>')+'<p class="pgd-hint">بيتم التواصل معك لتأكيد الموعد.</p></div>';
    }else if(S.path==='deposit'){
      h+=note('ممتاز! الخطوة الجاية بياناتك، وبعدها تدفع العربون من صفحة الدفع في المتجر.');
    }
  }
  if(cur==='info'){
    h+='<div class="pgd-f">'
     +'<label>الاسم الكامل<input class="pgd-in" data-s="name" value="'+esc(S.name)+'" placeholder="اسمك الكامل" autocomplete="name"></label>'
     +'<label>البريد الإلكتروني<input class="pgd-in" data-s="email" type="email" value="'+esc(S.email)+'" placeholder="name@example.com" autocomplete="email" dir="ltr"></label>'
     +'<label>رقم الجوال<input class="pgd-in" data-s="mobile" type="tel" value="'+esc(S.mobile)+'" placeholder="05xxxxxxxx" autocomplete="tel" dir="ltr"></label>'
     +'<div class="pgd-lab">المدينة'+cityChips()+'</div>'
     +'<label class="full">العنوان التفصيلي<textarea class="pgd-in" data-s="address" rows="2" placeholder="الحي، الشارع، رقم المنزل">'+esc(S.address)+'</textarea></label>'
     +'<label class="full">الموقع على الخريطة (اختياري)<span class="pgd-geo"><input class="pgd-in" data-s="map" value="'+esc(S.map)+'" placeholder="رابط قوقل ماب" dir="ltr"><button type="button" data-a="geo">حدّد موقعي</button></span></label>'
     +'<label class="full">أي تفاصيل تحب نعرفها (اختياري)<textarea class="pgd-in" data-s="notes" rows="2" placeholder="مثلاً: نوع الشباك، المكيف، الأوقات المناسبة">'+esc(S.notes)+'</textarea></label></div>';
  }
  if(cur==='review'){
    h+='<div class="pgd-rev">'+(anyDesign()?S.win.map(function(w,i){return designed(w)||w.measure?'<div class="wn"><h4>نافذة '+(i+1)+'</h4>'+winRows(w).map(row).join('')+'</div>':''}).join(''):'<div class="wn"><h4>التصميم</h4>'+row(['التصميم','يتحدد مع المختص في الزيارة'])+'</div>')
     +'<div class="wn"><h4>بيانات الطلب</h4>'+infoRows().map(row).join('')+'</div></div>';
    h+='<div class="pgd-amt">'+amountHTML()+'</div>';
    h+='<p class="pgd-hint">بعد التأكيد تنتقل لصفحة الدفع في المتجر وتختار طريقة الدفع.</p>';
  }
  return h;
}
function cityChips(){return '<div class="pgd-chips">'+CITIES.map(function(c){return '<button type="button" class="pgd-chip'+(S.city===c?' sel':'')+'" data-c="city" data-v="'+c+'">'+c+'</button>'}).join('')+'</div>'}
function row(x){return '<div class="row"><span>'+x[0]+'</span><b>'+esc(x[1])+'</b></div>'}
function amountHTML(){
  if(S.path==='visit')return '<small>المطلوب الحين</small><strong>50 ر.س</strong><p>رسوم الزيارة تُخصم بالكامل من إجمالي طلبك اللاحق.</p><div class="pgd-pay"><span>تحويل بنكي</span><span>Apple Pay</span><span>تابي</span></div><p class="pgd-hint">تختار طريقة الدفع في صفحة الدفع.</p>';
  if(CFG.depositProduct)return '<small>عربون الطلب</small><strong>'+(CFG.depositAmount||'')+' ر.س</strong><p>يُخصم من إجمالي الطلب.</p><div class="pgd-pay"><span>تحويل بنكي</span><span>Apple Pay</span><span>تابي</span></div>';
  return '<small>السعر والعربون</small><strong>بعد مراجعة طلبك</strong><p>يرسل لك فريقنا السعر النهائي ورابط دفع العربون (تحويل، Apple Pay، تابي).</p>';
}
function winRows(w){
  var r=[];w.layers.forEach(function(l,j){if(l.type)r.push(['الطبقة '+(j+1),l.type+' · موديل '+l.model+' · '+l.color])});
  if(w.install)r.push(['التركيب',w.install]);if(w.head)r.push(['شكل التفصيل',w.head]);if(w.acc.length)r.push(['الإكسسوارات',w.acc.join('، ')]);
  r.push(['المقاسات',w.measure==='visit'?'تؤخذ في الزيارة':(w.w&&w.h?'عرض '+w.w+' × ارتفاع '+w.h+' سم':'—')]);return r}
function infoRows(){
  var r=[['طريقة الإكمال',S.path==='visit'?'زيارة معاينة (50 ريال تُخصم من الطلب)':'متأكد من المقاسات – عربون'],['المدينة',S.city]];
  if(S.path==='visit')r.push(['موعد الزيارة',S.date+' · '+S.slot]);
  r.push(['الاسم',S.name],['الجوال',S.mobile],['البريد',S.email],['العنوان',S.address]);if(S.map)r.push(['الموقع',S.map]);if(S.notes)r.push(['ملاحظات',S.notes]);return r}
function text(){
  var t='طلب جديد – باريس\n';
  if(anyDesign())S.win.forEach(function(w,i){if(designed(w)||w.measure)t+='\n— نافذة '+(i+1)+' —\n'+winRows(w).map(function(x){return x[0]+': '+x[1]}).join('\n')+'\n'});else t+='\nالتصميم: يتحدد في الزيارة\n';
  return t+'\n'+infoRows().map(function(x){return x[0]+': '+x[1]}).join('\n')}
function dates(){var h='',d=new Date(),c=0;d.setDate(d.getDate()+1);while(c<14){if(d.getDay()!==5){var v=DAYS[d.getDay()]+' '+d.getDate()+' '+MONTHS[d.getMonth()];h+='<button type="button" class="pgd-d'+(S.date===v?' sel':'')+'" data-v="'+v+'"><small>'+DAYS[d.getDay()]+'</small><b>'+d.getDate()+'</b><small>'+MONTHS[d.getMonth()]+'</small></button>';c++}d.setDate(d.getDate()+1)}return h}
function side(){
  var el=root.querySelector('.pgd-side');if(!el)return;
  var h='<h4>ملخص طلبك</h4>';
  if(!anyDesign())h+='<div class="wn"><b>التصميم</b>يتحدد في الزيارة</div>';
  S.win.forEach(function(w,i){if(!designed(w))return;h+='<div class="wn'+(i===S.wi&&ST[cur].ph===1?' on':'')+'"><b>نافذة '+(i+1)+'</b>'+w.layers.filter(function(l){return l.type}).map(function(l){return l.type+(l.model?' · '+l.model:'')+(l.color?' · '+l.color:'')}).join('<br>')+(w.install?'<br>'+w.install+(w.head?' · '+w.head:''):'')+(w.acc.length?'<br>'+w.acc.join('، '):'')+(w.measure==='visit'?'<br>المقاسات في الزيارة':(w.w&&w.h?'<br>'+w.w+' × '+w.h+' سم':''))+'</div>'});
  h+='<div class="tot">'+(S.path==='visit'?'المطلوب الحين<strong>50 ر.س</strong>تُخصم من إجمالي طلبك':S.path==='deposit'?'العربون الحين<strong>'+CFG.depositAmount+' ر.س</strong>يُخصم من إجمالي طلبك':'السعر النهائي<strong>بعد المعاينة</strong>حسب القماش والمقاسات')+'</div>';
  el.innerHTML=h}
function render(){
  fix();var st=ST[cur],ph=st.ph,w=cw();
  var steps=['تصميم الستارة','البيانات والموعد','المراجعة والدفع'].map(function(n,i){var c=i+1<ph?'done':i+1===ph?'on':'';return '<div class="'+c+'"><i>'+(i+1<ph?'✓':['١','٢','٣'][i])+'</i>'+n+'</div>'}).join('');
  var sub=ph===1?'<div class="pgd-sub"><span>نافذة '+(S.wi+1)+'</span>'+(['type','model','color','more'].indexOf(cur)>-1?'<span>طبقة '+(S.li+1)+' / '+w.layers.length+'</span>':'')+'<span>'+st.t+'</span></div>':'';
  var nextTxt=cur==='review'?(S.path==='visit'?'تأكيد الحجز والدفع':(CFG.depositProduct?'أكمل لدفع العربون':'أرسل الطلب')):(cur==='acc'&&!w.acc.length?'تخطّي ←':'التالي ←');
  root.innerHTML='<div class="pgd-hero"><div class="pgd-w"><h1>صمّم <span>ستارتك</span></h1><p>فصّل ستارتك على مقاس شبابيكك وعلى ذوقك، خطوة بخطوة.</p><div class="pgd-hb"><button type="button" data-a="reset">طلب جديد</button><button type="button" data-a="home">الرجوع للرئيسية</button></div><small>اختياراتك تنحفظ تلقائيًا، وتقدر تكمل في أي وقت.</small></div></div>'
   +'<div class="pgd-w"><div class="pgd-steps">'+steps+'</div>'+sub+'<div class="pgd-grid"><div class="pgd-card"><h2>'+st.t+'</h2><p class="s">'+st.s+'</p>'+body()+'<div class="pgd-err"></div></div><aside class="pgd-side"></aside></div></div>'
   +'<div class="pgd-nav"><div class="pgd-w">'+(cur==='type'&&S.li===0&&S.wi===0?'<span></span>':'<button type="button" class="pgd-btn pgd-prev" data-a="prev">→ السابق</button>')+'<button type="button" class="pgd-btn pgd-next" data-a="next">'+nextTxt+'</button></div></div>';
  upd();
}
function pick(v,btn){
  var w=cw(),l=cl(),auto=false;
  if(cur==='type'){if(l.type!==v){l.type=v;l.model='';l.color=''}auto=true}
  else if(cur==='model'){l.model=v;auto=true}
  else if(cur==='color'){l.color=v;auto=true}
  else if(cur==='more'){T.more=v;auto=true}
  else if(cur==='install'){if(w.install!==v){w.install=v;if((HEAD[v]||[]).indexOf(w.head)<0)w.head=''}auto=true}
  else if(cur==='head'){w.head=v;auto=true}
  else if(cur==='acc'){var i=w.acc.indexOf(v);if(i>-1)w.acc.splice(i,1);else w.acc.push(v);render();save();return}
  else if(cur==='windows'){T.win=v;auto=true}
  else if(cur==='general'){S.path=v;if(v==='deposit')S.date='';S.slot='';save();render();return}
  save();
  root.querySelectorAll('.pgd-o').forEach(function(o){o.classList.toggle('sel',o===btn)});upd();
  if(auto)setTimeout(next,260);
}
function submit(){
  var b=root.querySelector('[data-a=next]'),wa='https://wa.me/'+CFG.wa+'?text='+encodeURIComponent(text());
  var pid=S.path==='visit'?CFG.visitProduct:CFG.depositProduct;
  if(pid&&window.salla&&salla.cart&&salla.cart.addItem){
    b.textContent='جاري التحويل للدفع...';
    salla.cart.addItem({id:pid,quantity:1,notes:text()}).then(function(){pgCheckout()}).catch(function(){err('ما قدرنا نضيف الطلب للسلة، حاول مرة ثانية.');b.textContent='حاول مرة ثانية'});
    return;
  }
  window.open(wa,'_blank');
  root.querySelector('.pgd-card').innerHTML='<div class="pgd-done"><h2>تم تجهيز طلبك</h2><p>كمّل الإرسال في واتساب، وبيتواصل معك فريقنا بالسعر النهائي ورابط دفع العربون.</p><a class="pgd-btn pgd-next" target="_blank" rel="noopener" href="'+wa+'">فتح واتساب</a></div>';
}

/* ===== الأحداث ===== */
function bind(){
  root.addEventListener('click',function(e){
    var sw=e.target.closest('[data-sw]');if(sw){cl().color=sw.dataset.sw;save();render();return}
    var o=e.target.closest('.pgd-o');if(o&&!o.classList.contains('off')){pick(o.dataset.o,o);return}
    var c=e.target.closest('[data-c]');if(c){S[c.dataset.c]=c.dataset.v;save();render();return}
    var d=e.target.closest('.pgd-d');if(d){S.date=d.dataset.v;S.slot='';save();render();return}
    var a=e.target.closest('[data-a]');if(!a)return;var k=a.dataset.a;
    if(k==='next'){next()}
    else if(k==='prev'){history.back()}
    else if(k==='home'){home()}
    else if(k==='reset'){S=fresh();save();go('type')}
    else if(k==='visitm'){var w=cw();w.measure='visit';w.w='';w.h='';S.path='visit';save();go('general')}
    else if(k==='geo'){if(!navigator.geolocation){err('المتصفح ما يدعم تحديد الموقع');return}a.textContent='جاري التحديد...';navigator.geolocation.getCurrentPosition(function(p){S.map='https://maps.google.com/?q='+p.coords.latitude.toFixed(6)+','+p.coords.longitude.toFixed(6);save();render()},function(){a.textContent='حدّد موقعي';err('ما قدرنا نحدد موقعك، الصق رابط الموقع يدويًا')})}
  });
  root.addEventListener('input',function(e){
    var t=e.target;
    if(t.dataset.w){var w=cw();w[t.dataset.w]=t.value.replace(/[^\d.]/g,'');if(w.measure==='visit')w.measure='';w.measure=(w.w||w.h)?'cm':w.measure;var lk=root.querySelector('[data-a=visitm]');if(lk)lk.textContent='ما عندك المقاسات؟ نجيك ونأخذها بنفسنا';overSync(w)}
    else if(t.dataset.s){S[t.dataset.s]=t.value}
    save();upd();
  });
  window.addEventListener('popstate',function(e){
    var s=e.state;
    if(s&&s.pgd){S.wi=s.wi||0;S.li=s.li||0;cur=s.pgd;T={};document.documentElement.classList.add('pgd-on');render();window.scrollTo(0,0)}
    else document.documentElement.classList.remove('pgd-on');
  });
}

/* أقصى ارتفاع للتفصيل أونلاين، وفوقه تواصل واتساب */
var MAXH=320;
function overHref(w){return 'https://wa.me/'+CFG.wa+'?text='+encodeURIComponent('السلام عليكم، أبي ستارة بارتفاع أكثر من '+MAXH+' سم. الارتفاع: '+w.h+' سم'+(w.w?'، العرض: '+w.w+' سم':''))}
function overBox(w){var on=w.measure!=='visit'&&+w.h>MAXH;
  return '<div class="pgd-over" role="alert"'+(on?'':' hidden')+'><p>إذا تبغى ارتفاع أكثر من '+MAXH+' سم تواصل معنا عبر الواتساب.</p><a href="'+overHref(w)+'" target="_blank" rel="noopener">تواصل واتساب</a></div>'}
function overSync(w){var b=document.querySelector('.pgd-over');if(!b)return;b.hidden=!(+w.h>MAXH);b.querySelector('a').href=overHref(w)}

/* ===== التنسيق ===== */
var CSS="#pgd{display:none}html.pgd-on #pgd{display:block}html.pgd-on #main-content>*:not(#pgd){display:none!important}#pg-wizard{display:none!important}"
+".pgd{--g:#C6A46A;--gd:#A8834A;--gs:#F6EEDD;--cr:#FAF6EE;--ln:#EDE3CF;--ink:#EFE7DB;--tx:#5C5346;direction:rtl;color:var(--tx);background:#fff;padding-bottom:120px;font-family:'Almarai',sans-serif;line-height:1.8}"
+".pgd *{box-sizing:border-box;font-family:'Almarai',sans-serif}.pgd h1,.pgd h2,.pgd .pgd-modal h3{font-family:'Amiri',serif!important;font-weight:700;color:var(--ink)}"
+".pgd button{font:inherit}"
+".pgd-w{max-width:1180px;margin:0 auto;padding:0 18px}"
+".pgd-hero{background:linear-gradient(180deg,#FAF6EE,#fff);border-bottom:1px solid var(--ln);padding:40px 0 28px;text-align:center}"
+".pgd-hero h1{font-size:clamp(34px,5vw,50px);margin:0 0 4px;line-height:1.3}.pgd-hero h1 span{color:var(--gd)}.pgd-hero p{margin:0 0 18px}"
+".pgd-over{margin-top:12px;border:1px solid #E3D6C3;background:#FFF8EE;border-radius:14px;padding:14px 16px;text-align:center}.pgd-over[hidden]{display:none}.pgd-over p{margin:0 0 10px;font-weight:700;color:#5B4636}html body .pgd .pgd-over a{display:inline-block;background:#1F8F4E;color:#fff!important;border-radius:999px;padding:10px 26px;font-weight:800;text-decoration:none}"
+".pgd-hb{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-bottom:14px}"
+".pgd-hb button{background:#fff;border:1px solid var(--ln);color:var(--ink);border-radius:999px;padding:9px 20px;font-weight:700;font-size:14px;cursor:pointer;transition:.2s}.pgd-hb button:hover{border-color:var(--g)}"
+".pgd-hero small{display:inline-block;background:var(--gs);color:var(--gd);border-radius:999px;padding:6px 14px;font-size:12.5px}"
+".pgd-steps{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;background:#fff;border:1px solid var(--ln);border-radius:18px;padding:8px;margin:26px 0 14px}"
+".pgd-steps div{display:flex;align-items:center;justify-content:center;gap:8px;padding:12px 6px;border-radius:12px;font-weight:700;font-size:14px;color:#A39A8A;text-align:center}"
+".pgd-steps i{font-style:normal;flex:none;width:26px;height:26px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;background:var(--cr);border:1px solid var(--ln);font-size:13px}"
+".pgd-steps .on{background:var(--gs);color:var(--ink)}.pgd-steps .on i{background:var(--g);border-color:var(--g);color:#fff}.pgd-steps .done{color:var(--gd)}.pgd-steps .done i{background:#fff;border-color:var(--g);color:var(--gd)}"
+"@media(max-width:640px){.pgd-steps div{flex-direction:column;gap:4px;font-size:12px;padding:10px 4px}}"
+".pgd-sub{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px}.pgd-sub span{background:var(--cr);border:1px solid var(--ln);border-radius:999px;padding:5px 14px;font-size:13px;font-weight:700;color:var(--gd)}"
+".pgd-grid{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:20px;align-items:start}@media(max-width:960px){.pgd-grid{grid-template-columns:1fr}}"
+".pgd-card{background:#fff;border:1px solid var(--ln);border-radius:22px;padding:28px;min-width:0}@media(max-width:640px){.pgd-card{padding:18px}}"
+".pgd-card h2{font-size:clamp(26px,3.4vw,34px);margin:0;line-height:1.4}.pgd-card p.s{margin:2px 0 16px}"
+".pgd-note{display:flex;gap:10px;align-items:flex-start;background:var(--cr);border:1px solid var(--ln);border-radius:12px;padding:10px 14px;font-size:13.5px;margin-bottom:20px}"
+".pgd-note:before{content:'i';flex:none;width:20px;height:20px;border-radius:50%;background:var(--g);color:#fff;font-size:12px;font-weight:800;display:flex;align-items:center;justify-content:center;margin-top:2px}"
+".pgd-opts{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:16px}.pgd-opts.two{grid-template-columns:repeat(auto-fill,minmax(240px,1fr))}"
+".pgd-o{position:relative;display:flex;flex-direction:column;text-align:right;background:#fff;border:1.5px solid var(--ln);border-radius:18px;padding:0;overflow:hidden;cursor:pointer;transition:.2s;color:var(--tx);width:100%}"
+".pgd-o:hover{border-color:var(--g);transform:translateY(-3px);box-shadow:0 12px 26px rgba(168,131,74,.12)}.pgd-o.sel{border-color:var(--gd);box-shadow:0 0 0 3px rgba(198,164,106,.28)}"
+".pgd-o.off{opacity:.4;pointer-events:none}"
+".pgd-im{aspect-ratio:4/3;background:var(--cr);overflow:hidden;border-bottom:1px solid var(--ln)}.pgd-im svg,.pgd-im img{width:100%;height:100%;display:block;object-fit:cover}"
+".pgd-ot{padding:14px 16px 16px}.pgd-o.tx .pgd-ot{padding:22px 20px}.pgd-ot b{display:block;color:var(--ink);font-size:16.5px;font-weight:800}.pgd-ot p{margin:4px 0 0;font-size:13.5px;line-height:1.75}"
+".pgd-ck{position:absolute;top:10px;left:10px;width:28px;height:28px;border-radius:50%;background:var(--g);color:#fff;font-style:normal;display:none;align-items:center;justify-content:center;font-weight:800;font-size:14px}.pgd-o.sel .pgd-ck{display:flex}"
+".pgd-o.tx .pgd-ck{top:50%;margin-top:-14px}.pgd-o.tx .pgd-ot{padding-left:50px}"
+".pgd-q{margin-bottom:28px}.pgd-q h3{color:var(--ink);font-size:17px;font-weight:800;margin:0 0 12px}.pgd-hint{font-size:13px;color:var(--gd);margin:10px 0 0}"
+".pgd-chips{display:flex;flex-wrap:wrap;gap:10px}.pgd-chip{border:1.5px solid var(--ln);background:#fff;border-radius:12px;padding:10px 18px;font-weight:700;cursor:pointer;color:var(--ink);transition:.2s}.pgd-chip:hover{border-color:var(--g)}.pgd-chip.sel{border-color:var(--gd);background:var(--gs)}"
+".pgd-dates{display:flex;gap:10px;overflow-x:auto;padding-bottom:6px}.pgd-d{flex:none;width:78px;text-align:center;border:1.5px solid var(--ln);border-radius:14px;padding:10px 4px;cursor:pointer;background:#fff;color:var(--tx)}"
+".pgd-d small{display:block;font-size:12px}.pgd-d b{display:block;font-size:22px;color:var(--ink);line-height:1.4}.pgd-d.sel{border-color:var(--gd);background:var(--gs)}"
+".pgd-f{display:grid;grid-template-columns:1fr 1fr;gap:16px}.pgd-f.one{grid-template-columns:1fr}@media(max-width:640px){.pgd-f{grid-template-columns:1fr}}"
+".pgd-f label{display:block;font-weight:700;color:var(--ink);font-size:14px}.pgd-f label.full{grid-column:1/-1}"
+".pgd-in{display:block;width:100%;margin-top:6px;border:1.5px solid var(--ln);border-radius:12px;padding:12px 14px;font-size:15px;background:#fff;color:var(--ink);outline:none;resize:vertical}.pgd-in:focus{border-color:var(--g)}"
+".pgd-unit{position:relative;display:block}.pgd-unit em{position:absolute;left:14px;bottom:12px;font-style:normal;color:var(--gd);font-weight:700}"
+".pgd-geo{display:flex;gap:8px;align-items:flex-end}.pgd-geo button{flex:none;margin-top:6px;border:1.5px solid var(--g);background:var(--gs);color:var(--ink);border-radius:12px;padding:12px 14px;font-weight:800;cursor:pointer;white-space:nowrap}"
+".pgd-meas{display:grid;grid-template-columns:1.05fr 1fr;gap:22px;align-items:start}@media(max-width:760px){.pgd-meas{grid-template-columns:1fr}}"
+".pgd-dia{background:var(--cr);border:1px solid var(--ln);border-radius:16px;overflow:hidden}.pgd-dia svg{display:block;width:100%;height:auto}"
+".pgd-howto{background:var(--cr);border:1px solid var(--ln);border-radius:14px;padding:14px 16px;margin-top:16px;font-size:13.5px}.pgd-howto b{color:var(--ink)}.pgd-howto ul{margin:6px 0 0;padding-right:18px}"
+".pgd-link{background:none;border:0;color:var(--gd);font-weight:800;text-decoration:underline;cursor:pointer;margin-top:14px;padding:0;font-size:14.5px}"
+".pgd-side{position:sticky;top:90px;background:var(--cr);border:1px solid var(--ln);border-radius:22px;padding:20px}.pgd-side h4{margin:0 0 12px;color:var(--ink);font-size:16px;font-weight:800}"
+".pgd-side .wn{background:#fff;border:1px solid var(--ln);border-radius:14px;padding:12px 14px;margin-bottom:10px;font-size:13.5px}.pgd-side .wn.on{border-color:var(--g)}.pgd-side .wn b{color:var(--ink);display:block;margin-bottom:2px}"
+".pgd-side .tot{border-top:1px dashed #DCCDAF;padding-top:12px;margin-top:6px;font-size:13px}.pgd-side .tot strong{display:block;font-size:22px;color:var(--ink);line-height:1.5}"
+"@media(max-width:960px){.pgd-side{position:static}}"
+".pgd-rev{display:grid;gap:14px}.pgd-rev .wn{border:1px solid var(--ln);border-radius:16px;padding:14px 18px}.pgd-rev h4{margin:0 0 6px;color:var(--gd);font-size:15px;font-weight:800}"
+".pgd-rev .row{display:flex;justify-content:space-between;gap:14px;padding:7px 0;border-bottom:1px solid #F3ECDF;font-size:14px}.pgd-rev .row:last-child{border:0}.pgd-rev .row b{color:var(--ink);text-align:left;word-break:break-word}"
+".pgd-amt{background:var(--gs);border:1px solid #E6D6B6;border-radius:16px;padding:16px 18px;margin-top:16px}.pgd-amt small{display:block;color:var(--gd);font-weight:700}.pgd-amt strong{display:block;font-size:28px;color:var(--ink);line-height:1.4}.pgd-amt p{margin:4px 0 0;font-size:13.5px}"
+".pgd-pay{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}.pgd-pay span{background:#fff;border:1px solid var(--ln);border-radius:10px;padding:8px 14px;font-weight:700;font-size:13.5px;color:var(--ink)}"
+".pgd-wa{display:inline-block;margin-top:14px;color:var(--gd)!important;font-weight:800;text-decoration:underline}"
+".pgd-err{display:none;margin-top:18px;background:#FFF5F2;border:1px solid #F0C9BC;color:#9A3B1F;border-radius:12px;padding:10px 14px;font-weight:700;font-size:14px}"
+".pgd-nav{position:fixed;bottom:0;left:0;right:0;z-index:60;background:rgba(255,255,255,.97);border-top:1px solid var(--ln);padding:12px 0;box-shadow:0 -8px 24px rgba(31,27,22,.05)}.pgd-nav .pgd-w{display:flex;justify-content:space-between;gap:12px}"
+".pgd-btn{display:inline-flex;align-items:center;justify-content:center;min-width:150px;padding:14px 26px;border-radius:14px;font-weight:800;font-size:15px;cursor:pointer;border:1px solid transparent;transition:.2s;text-decoration:none}"
+".pgd-next{background:var(--g);color:var(--ink)!important}.pgd-next:hover{background:var(--gd);color:#fff!important}.pgd-next.dis{background:#EFE7D8;color:#A39A8A!important;cursor:not-allowed}"
+".pgd-prev{background:#fff;border-color:var(--ln);color:var(--ink)}.pgd-prev:hover{border-color:var(--g)}"
+"@media(max-width:640px){.pgd-btn{min-width:0;flex:1;padding:14px 12px}}"
+".pgd-modal{position:fixed;inset:0;z-index:100;background:rgba(31,27,22,.45);display:flex;align-items:center;justify-content:center;padding:18px}"
+".pgd-modal>div{background:#fff;border-radius:22px;max-width:420px;width:100%;padding:28px 24px;text-align:center}.pgd-modal h3{font-size:28px;margin:0 0 6px}"
+".pgd-modal .mv{background:var(--cr);border:1px solid var(--ln);border-radius:12px;padding:12px;margin:14px 0 18px;font-weight:800;color:var(--ink)}.pgd-modal .bb{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}"
+".pgd-done{text-align:center;padding:30px 10px}.pgd-done p{max-width:460px;margin:8px auto 20px}"
+".pgd-col{display:grid;grid-template-columns:1.3fr 1fr;gap:22px;align-items:start}@media(max-width:760px){.pgd-col{grid-template-columns:1fr}}.pgd-colv{position:relative;aspect-ratio:4/3;border-radius:18px;overflow:hidden;border:1px solid var(--ln)}.pgd-colv span{position:absolute;bottom:12px;right:12px;z-index:2;background:rgba(255,255,255,.92);border-radius:999px;padding:6px 14px;font-weight:800;color:var(--ink);font-size:13.5px}"
+".pgd-sw{display:grid;grid-template-columns:repeat(auto-fill,minmax(74px,1fr));gap:12px}.pgd-swb{background:#fff;border:1.5px solid var(--ln);border-radius:14px;padding:8px;cursor:pointer;text-align:center}.pgd-swb i{display:block;aspect-ratio:1;border-radius:10px;border:1px solid rgba(0,0,0,.08);margin-bottom:6px}.pgd-swb b{font-size:15px;color:var(--ink)}.pgd-swb.sel{border-color:var(--gd);box-shadow:0 0 0 3px rgba(198,164,106,.28)}"
+".pgd-lab{grid-column:1/-1;font-weight:700;color:var(--ink);font-size:14px}.pgd-lab .pgd-chips{margin-top:8px}";

/* ===== التشغيل ===== */
function start(){
  var m=document.getElementById('main-content');if(!m)return false;
  if(!document.getElementById('pgd-css')){var st=document.createElement('style');st.id='pgd-css';st.textContent=CSS;document.head.appendChild(st);
    var f=document.createElement('link');f.rel='stylesheet';f.href='https://fonts.googleapis.com/css2?family=Almarai:wght@400;700;800&family=Amiri:wght@400;700&display=swap';document.head.appendChild(f)}
  root=document.createElement('div');root.id='pgd';root.className='pgd';m.insertBefore(root,m.firstChild);bind();
  /* أزرار الصفحة الرئيسية */
  document.addEventListener('click',function(e){
    var a=e.target.closest('[data-pg-open]');
    if(a){e.preventDefault();
      if(a.dataset.pgOpen==='2'){if(!S.path)S.path='visit';return go('general')}
      if(a.dataset.pgType){S=fresh();S.win[0].layers[0].type=a.dataset.pgType;return go('model')}
      S.wi=0;S.li=0;return go('type')}
    var c=e.target.closest('[data-pg-cat]');if(c){var u=PG_CATS[c.dataset.pgCat];if(u){e.preventDefault();location.href=u}}
    var l=e.target.closest('a[href*="design="]');if(l&&l.host===location.host){var k=new URL(l.href).searchParams.get('design');if(ST[k]){e.preventDefault();go(k)}}
  },true);
  var k=new URLSearchParams(location.search).get('design');
  if(k){if(!ST[k])k='type';if(k!=='type'&&k!=='general'&&!anyDesign())k='type';go(k,false)}
  /* حركة ظهور أقسام الرئيسية */
  (function rv(n){var els=document.querySelectorAll('.pg .pg-card,.pg .pg-head');if(!els.length){if(n<60)setTimeout(function(){rv(n+1)},200);return}
    if(!('IntersectionObserver' in window))return;var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.style.opacity='';x.target.style.transform='';io.unobserve(x.target)}})},{threshold:.12});
    els.forEach(function(el){el.style.opacity=0;el.style.transform='translateY(18px)';el.style.transition='opacity .7s ease,transform .7s ease';io.observe(el)})})(0);
  return true;
}

/* =====================================================================
   الهيدر + قائمة الجوال (ملف واحد)
   - لوجو أفقي: برج ذهبي + «شركة باريس التجارية»
   - هيدر أسود زجاجي فوق صورة الواجهة، يغمق شوي لما تنزل
   - الكمبيوتر: 4 روابط + زرّين
   - الجوال (☰): 4 روابط + صمّم ستارتك + احجز زيارة منزلية 
   ===================================================================== */
var LOGO_H='https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@c304a5f/v2/logo-horizontal-dark.png';
var NAV=[['home','الرئيسية'],['catalog-page','الكتالوج'],['pg-reviews','آراء العملاء'],['pg-faq','اعرف قبل ما تشتري']];
var BTN_DESIGN={t:'صمّم ستارتك',h:'?design=type'},BTN_VISIT={t:'احجز زيارة منزلية',h:'?design=general'};

/* ---- الألوان (مكان واحد) ---- */
var HC={bg:'rgba(246,241,233,.55)',bgS:'rgba(246,241,233,.86)',line:'rgba(216,180,108,.22)',tx:'#5B4636',on:'#A0643A',gold1:'#B0743F',gold2:'#A0643A',ink:'#FFFFFF'};

var HEADCSS=''
/* الهيدر نفسه */
+"html body .store-header{position:sticky!important;top:0!important;z-index:70!important;background:transparent!important;transition:box-shadow .3s}"
+"html body .store-header>*{background:transparent!important}"
+"html body .store-header .top-navbar,html body .store-header #mainnav,html body .store-header #mainnav .inner,html body .store-header .main-nav-container{background:"+HC.bg+"!important;-webkit-backdrop-filter:blur(12px) saturate(1.2);backdrop-filter:blur(12px) saturate(1.2);border-color:"+HC.line+"!important}"
+"html body .store-header.pgk-s .top-navbar,html body .store-header.pgk-s #mainnav,html body .store-header.pgk-s #mainnav .inner,html body .store-header.pgk-s .main-nav-container{background:"+HC.bgS+"!important}"
+"html body .store-header.pgk-s{box-shadow:0 6px 24px rgba(0,0,0,.35)}"
/* اللوجو */
+"html body .store-header a.navbar-brand img{mix-blend-mode:normal!important;height:46px!important;width:auto!important;max-width:none!important;object-fit:contain}"
/* أيقونات وروابط سلة */
+"html body .store-header a,html body .store-header button,html body .store-header i,html body .store-header span{color:"+HC.tx+"!important}"
+"html body .store-header salla-user-menu .s-user-menu-login-btn,html body .store-header salla-user-menu .s-user-menu-trigger,html body .store-header #s-cart-icon,html body .store-header salla-cart-summary a{width:40px!important;height:40px!important;min-width:40px;border-radius:50%!important;border:1.5px solid "+HC.line+"!important;background:transparent!important;display:inline-flex!important;align-items:center;justify-content:center;box-shadow:none!important;padding:0!important}"
+"html body .store-header salla-user-menu img{width:34px!important;height:34px!important;border-radius:50%!important;object-fit:cover;background:transparent!important;border:0!important}"
+"html body .store-header .s-cart-summary-count{background:"+HC.gold2+"!important;color:"+HC.ink+"!important;border:2px solid #F6F1E9}"
+"html body .store-header .s-search-placeholder-wrapper,html body .store-header .s-localization-modal-trigger-btn{background:rgba(255,255,255,.08)!important;border:1.5px solid "+HC.line+"!important;border-radius:999px!important;box-shadow:none!important}"
+"html body .store-header .s-search-placeholder-wrapper *{color:#7D6A5A!important}"
/* روابط الكمبيوتر */
+".pgn{display:flex;align-items:center;gap:26px;margin-inline-start:34px;direction:rtl}"
+"html body .pgn a{color:"+HC.tx+"!important;font-weight:600;font-size:15.5px;white-space:nowrap;text-decoration:none;transition:color .2s}html body .pgn a:hover,html body .pgn a.on{color:"+HC.on+"!important}"
+".pgnb{display:flex;align-items:center;gap:10px;margin-inline-end:14px}"
+"html body .pgnb a{display:inline-flex;align-items:center;justify-content:center;padding:11px 22px;border-radius:999px;font-weight:800;font-size:14.5px;white-space:nowrap;text-decoration:none}"
+"html body .pgnb a.g{background:linear-gradient(180deg,"+HC.gold1+","+HC.gold2+")!important;color:"+HC.ink+"!important;border:0!important}"
+"html body .pgnb a.w{background:transparent!important;border:1.5px solid "+HC.gold2+"!important;color:"+HC.on+"!important}"
+".pgn,.pgnb,.pgn a,.pgnb a{font-family:'IBM Plex Sans Arabic',sans-serif!important}"
+"@media(min-width:1101px){.store-header custom-main-menu{display:none!important}}"
+"@media(max-width:1100px){.pgn,.pgnb{display:none!important}}"
/* الواجهة تحت الهيدر الشفاف */
+"html.pgk-home:not(.pgd-on):not(.pgc-on) #main-content{margin-top:calc(-1 * var(--pgH,0px))!important}"
+"html.pgk-home .pg-hero{padding-top:calc(var(--pgH,0px) + 70px)!important}"
+"html.pgk-home .pgx-pic{top:calc(var(--pgH,0px) + 26px)!important}"
/* قائمة الجوال */
+"@media(max-width:1100px){html body .mm-ocd__content{width:100vw!important;max-width:100vw!important;background:#F6F1E9!important}"
+"html body #mobile-menu{display:none!important}"
+".pgmm{position:relative;direction:rtl;padding:84px 24px 34px;min-height:100vh;display:flex;flex-direction:column;font-family:'IBM Plex Sans Arabic',sans-serif}"
+".pgmm .x{position:absolute;top:16px;left:16px;width:46px;height:46px;border:0;border-radius:14px;background:linear-gradient(180deg,"+HC.gold1+","+HC.gold2+");color:"+HC.ink+";font-size:20px;cursor:pointer}"
+".pgmm .lg{position:absolute;top:18px;right:22px;height:42px;width:auto}"
+".pgmm .l{display:flex;flex-direction:column;margin-bottom:28px}"
+"html body .pgmm .l a.ord{display:flex;align-items:center;gap:10px;color:#A0643A!important}"
+"html body .pgmm .l a{padding:16px 2px;border-bottom:1px solid rgba(216,180,108,.16);color:#5B4636!important;font-size:17px;font-weight:600;text-decoration:none}html body .pgmm .l a.on{color:"+HC.on+"!important}"
+".pgmm .b{display:flex;flex-direction:column;gap:12px}"
+"html body .pgmm .b a{display:flex;align-items:center;justify-content:center;height:52px;border-radius:999px;font-size:15.5px;font-weight:800;text-decoration:none;background:transparent;border:1.5px solid "+HC.gold2+";color:"+HC.on+"!important}"
+"html body .pgmm .b a.g{background:linear-gradient(180deg,"+HC.gold1+","+HC.gold2+");border-color:transparent;color:"+HC.ink+"!important}"
+"}"
+"@media(min-width:1101px){.pgmm{display:none!important}}";

/* ---- التنقل ---- */
function homeURL(){var b=document.querySelector('.store-header a.navbar-brand');return b?b.href.split('#')[0].split('?')[0]:'/'}
function onHome(){return !!document.querySelector('.pg-hero')}
function toSec(id){
  var H=document.documentElement.classList;
  if(id==='catalog-page'){openCat('all');return}
  if(H.contains('pgc-on'))closeCat();
  if(id==='home'){if(H.contains('pgd-on'))home();if(onHome()){window.scrollTo({top:0,behavior:'smooth'});return}location.href=homeURL();return}
  var el=document.getElementById(id)||(id==='pg-reviews'?document.querySelector('.s-block--testimonials'):null);
  if(!el||!onHome()){location.href=homeURL()+'#'+id;return}
  if(H.contains('pgd-on'))home();
  setTimeout(function(){var h=document.querySelector('.store-header');window.scrollTo({top:el.getBoundingClientRect().top+window.scrollY-((h&&h.offsetHeight)||0)-10,behavior:'smooth'})},60);
}
function navLinks(){return NAV.map(function(n,i){return '<a href="#'+n[0]+'" data-pgn="'+n[0]+'"'+(i===0?' class="on"':'')+'>'+n[1]+'</a>'}).join('')}
function navBtns(){return '<a class="g" href="'+BTN_DESIGN.h+'">'+BTN_DESIGN.t+'</a><a class="w" href="'+BTN_VISIT.h+'">'+BTN_VISIT.t+'</a>'}
function closeMM(){var c=document.querySelector('.close-mobile-menu');if(c){c.click();return}var b=document.querySelector('.mm-ocd__backdrop');if(b)b.click()}

/* ---- البناء ---- */
function hLogo(){var i=document.querySelector('.store-header a.navbar-brand img');if(!i||i.dataset.pgel)return;i.dataset.pgel=1;i.removeAttribute('srcset');i.src=LOGO_H;i.alt='شركة باريس التجارية'}
function hMobile(){
  var c=document.querySelector('.mm-ocd__content');if(!c||c.querySelector('.pgmm'))return;
  var d=document.createElement('div');d.className='pgmm';
  d.innerHTML='<img class="lg" src="'+LOGO_H+'" alt="شركة باريس التجارية"><button class="x" type="button" aria-label="إغلاق">✕</button>'
   +'<div class="l">'+navLinks()+'<a class="ord" href="?page=orders" data-pp="orders"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/></svg>طلباتي</a></div>'
   +'<div class="b"><a class="g" href="'+BTN_DESIGN.h+'">'+BTN_DESIGN.t+'</a><a href="'+BTN_VISIT.h+'">'+BTN_VISIT.t+'</a></div>';
  c.appendChild(d);
  d.addEventListener('click',function(e){if(e.target.closest('[data-pgn],.x,.b a,a.ord'))closeMM()},true);
}
function header(){
  var brand=document.querySelector('.store-header a.navbar-brand'),user=document.querySelector('.store-header salla-user-menu');
  if(!brand)return false;
  if(!document.getElementById('pghd-css')){var st=document.createElement('style');st.id='pghd-css';st.textContent=HEADCSS;document.head.appendChild(st)}
  hLogo();hMobile();
  if(document.querySelector('.pgn'))return true;
  var n=document.createElement('nav');n.className='pgn';n.innerHTML=navLinks();brand.parentNode.insertBefore(n,brand.nextSibling);
  if(user){var b=document.createElement('div');b.className='pgnb';b.innerHTML=navBtns();user.parentNode.insertBefore(b,user)}
  var t=document.querySelector('.s-block--testimonials');if(t&&!t.id)t.id='pg-reviews';
  document.addEventListener('click',function(e){var a=e.target.closest('[data-pgn]');if(a){e.preventDefault();toSec(a.dataset.pgn)}});
  if(/^#pg-/.test(location.hash)){var id=location.hash.slice(1);(function sc(c){if(document.getElementById(id)||c>40){setTimeout(function(){toSec(id)},300);return}setTimeout(function(){sc(c+1)},200)})(0)}
  /* يغمق لما تنزل + مكان الواجهة تحت الهيدر */
  function f(){var h=document.querySelector('.store-header');if(h)h.classList.toggle('pgk-s',(window.pageYOffset||0)>24)}
  function setH(){var h=document.querySelector('.store-header');if(h&&onHome()){document.documentElement.classList.add('pgk-home');document.documentElement.style.setProperty('--pgH',h.offsetHeight+'px')}}
  window.addEventListener('scroll',f,{passive:true});window.addEventListener('resize',setH);f();[300,900,1800,3500].forEach(function(t){setTimeout(setH,t)});
  /* سلة أحياناً تعيد رسم اللوجو أو القائمة */
  new MutationObserver(function(){hLogo();hMobile()}).observe(document.body,{childList:true,subtree:true});
  return true;
}

/* ===== ستائر واقعية: الواجهة + الكتالوج ===== */
var HIMG={hero:'','بلاك أوت':'','شفافة':'','لنن':''}; /* روابط صورك الحقيقية هنا لما تجهز */
var FAB={'بلاك أوت':'#9A7F55','شفافة':'#FFFFFF','لنن':'#D8C6A2',hero:'#C4A66C'};
var NOISE="url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .3 0 0 0 0 .25 0 0 0 0 .18 0 0 0 .22 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";
function fab(b,p){p=p||52;var k=p/52;return NOISE+',linear-gradient(180deg,rgba(255,255,255,.25),rgba(255,255,255,0) 28%,rgba(40,28,12,.14))'
  +',repeating-linear-gradient(90deg,rgba(40,28,12,.10) 0,rgba(255,255,255,.07) '+Math.round(37*k)+'px,rgba(40,28,12,.08) '+Math.round(83*k)+'px)'
  +',repeating-linear-gradient(90deg,'+shade(b,-.3)+' 0,'+shade(b,-.07)+' '+Math.round(10*k)+'px,'+shade(b,.18)+' '+Math.round(22*k)+'px,'+shade(b,.05)+' '+Math.round(34*k)+'px,'+shade(b,-.2)+' '+Math.round(46*k)+'px,'+shade(b,-.3)+' '+p+'px)'}
function sheer(a){a=a||.78;return 'repeating-linear-gradient(90deg,rgba(255,255,255,'+a+') 0,rgba(250,244,232,'+(a-.35)+') 14px,rgba(255,255,255,'+(a+.12)+') 27px,rgba(246,238,222,'+(a-.3)+') 40px,rgba(255,255,255,'+a+') 52px)'}
function xcss(){if(!document.getElementById('pgx-css')){var st=document.createElement('style');st.id='pgx-css';st.textContent=XCSS;document.head.appendChild(st)}}
function drape(kind,col){
  xcss();var FB=col||FAB[kind];
  if(HIMG[kind])return '<img class="pgx-img" src="'+esc(HIMG[kind])+'" alt="ستائر '+esc(kind)+'" loading="lazy">'+(col?'<div class="pgx-tint" style="background:'+col+'"></div>':'');
  var h='<div class="pgx-m"><div class="pgx-win"></div>';
  if(kind==='شفافة')h+='<div class="pgx-sh" style="background:'+sheer(.7)+'"></div>'+(col?'<div class="pgx-dim" style="background:'+col+';opacity:.5;mix-blend-mode:multiply"></div>':'');
  if(kind==='بلاك أوت')h+='<div class="pgx-mp l" style="width:50.5%;background:'+fab(FAB[kind],34)+'"></div><div class="pgx-mp r" style="width:50.5%;background:'+fab(FAB[kind],34)+'"></div><div class="pgx-dim"></div>';
  if(kind==='لنن')h+='<div class="pgx-sh" style="background:'+sheer(.55)+'"></div><div class="pgx-mp l" style="width:24%;background:'+fab(FAB[kind],18)+'"></div><div class="pgx-mp r" style="width:24%;background:'+fab(FAB[kind],18)+'"></div><div class="pgx-weave"></div>';
  return h+'<div class="pgx-rod"></div></div>'}
var XCSS=".pg-hero{background:radial-gradient(ellipse at 50% 38%,#FFFDF8 0%,#FBF4E6 45%,#F1E4C8 100%)!important}"
+".pgx-sheer{position:absolute;inset:30px 0 0 0;z-index:0;background:"+sheer(.62)+";background-size:52px 100%;animation:pgxDrift 14s ease-in-out infinite alternate;opacity:.95}"
+".pgx-light{position:absolute;inset:0;z-index:0;pointer-events:none;background:radial-gradient(ellipse at 50% 30%,rgba(255,250,236,.9),rgba(255,250,236,0) 60%)}"
+"@keyframes pgxDrift{from{background-position:0 0}to{background-position:40px 0}}"
+".pgx-p{position:absolute;top:30px;bottom:0;width:50.5%;z-index:2;box-shadow:inset 0 -60px 80px rgba(60,40,15,.18);animation-duration:1.1s;animation-timing-function:cubic-bezier(.65,0,.25,1);animation-delay:.15s;animation-fill-mode:forwards}"
+".pgx-p.r{right:0;transform-origin:top right;animation-name:pgxOpen;border-left:1px solid rgba(120,90,40,.25)}"
+".pgx-p.l{left:0;transform-origin:top left;animation-name:pgxOpen;border-right:1px solid rgba(120,90,40,.25)}"
+"@keyframes pgxOpen{0%{transform:scaleX(1)}100%{transform:scaleX(.24)}}"
+".pg-hero .pg-rod{z-index:4}.pg-hero .pg-hin{z-index:3!important}"
+".pg-hero .pg-stats div{background:rgba(255,255,255,.78);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}"
+".pg-type .pg-ph{position:relative;height:250px;padding:0;overflow:hidden;background:#F4EBDD!important}"
+".pg-type .pg-chips{display:none!important}"
+".pgx-m{position:absolute;inset:0;background:#F4EBDD;transition:transform .6s ease}.pg-type:hover .pgx-m{transform:scale(1.04)}"
+".pgx-win{position:absolute;left:20%;right:20%;top:14%;bottom:12%;background:radial-gradient(ellipse at 50% 35%,#FFFFFF,#EEF3F4 60%,#DCE6E8);box-shadow:0 0 0 5px #E7DAC2,0 0 60px 20px rgba(255,248,230,.8)}"
+".pgx-win:after{content:'';position:absolute;left:50%;top:0;bottom:0;width:4px;margin-left:-2px;background:#E7DAC2}"
+".pgx-sh{position:absolute;top:9%;bottom:0;left:6%;right:6%;background-size:52px 100%}"
+".pgx-mp{position:absolute;top:9%;bottom:0;box-shadow:inset 0 -40px 50px rgba(60,40,15,.18)}.pgx-mp.l{left:0}.pgx-mp.r{right:0}"
+".pgx-dim{position:absolute;inset:0;background:linear-gradient(180deg,rgba(40,28,12,.05),rgba(40,28,12,.16));pointer-events:none}"
+".pgx-weave{position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(0deg,rgba(90,70,40,.06) 0 1px,transparent 1px 3px);mix-blend-mode:multiply}"
+".pgx-rod{position:absolute;top:7%;left:3%;right:3%;height:6px;border-radius:3px;background:linear-gradient(180deg,#EAD7A8,#B8955A 60%,#8E6E3A);box-shadow:0 2px 4px rgba(60,40,15,.25)}"
+".pgx-rod:before,.pgx-rod:after{content:'';position:absolute;top:-5px;width:15px;height:15px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#F1E2BC,#A8834A)}.pgx-rod:before{right:-7px}.pgx-rod:after{left:-7px}"
+".pgx-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}"
+".pgd-im{position:relative}.pgd-im .pgx-m{position:absolute}"
+".pg-hero.pgx-ph{background:linear-gradient(180deg,rgba(255,252,246,.45),rgba(252,246,234,.8)),var(--pgx-img) center 30%/cover!important}"
+"@media(min-width:900px){.pg-hero.pgx-ph{background:linear-gradient(270deg,rgba(255,252,246,.92) 0,rgba(255,252,246,.78) 45%,rgba(252,246,234,.35)),var(--pgx-img) center 30%/cover!important}}"
+".pg-hero .pg-hin{animation-delay:.5s!important;animation-duration:.6s!important}.pgx-sheer{opacity:.35!important}"
+".pgx-sl{position:absolute;top:30px;bottom:0;left:0;width:44%;z-index:1;pointer-events:none;background:repeating-linear-gradient(90deg,rgba(255,255,255,.96) 0,rgba(196,179,144,.8) 9px,rgba(255,255,255,.94) 20px,rgba(210,194,160,.7) 31px,rgba(255,255,255,.96) 46px);-webkit-mask-image:linear-gradient(90deg,#000 55%,transparent);mask-image:linear-gradient(90deg,#000 55%,transparent);transform-origin:top left;animation:pgxSw 6s ease-in-out infinite alternate}"
+"@keyframes pgxSw{from{transform:skewX(0)}to{transform:skewX(-1.4deg)}}@media(prefers-reduced-motion:reduce){.pgx-sl{animation:none!important}}";
function visuals(){
  var hero=document.querySelector('.pg-hero'),cards=document.querySelectorAll('.pg-type[data-pg-type]');
  if(!hero&&!cards.length)return false;
  xcss();
  if(hero&&!hero.dataset.pgx){hero.dataset.pgx=1;hero.querySelectorAll('.pg-cur').forEach(function(c){c.remove()});
    var rod=hero.querySelector('.pg-rod'),w=document.createElement('div');
    if(HIMG.hero){hero.style.background='url("'+HIMG.hero+'") center/cover'}
    w.innerHTML='<div class="pgx-sheer"></div><div class="pgx-bg"></div><div class="pgx-pic"><i></i></div><div class="pgx-ov"></div><div class="pgx-shm"></div><div class="pgx-win2"></div><div class="pgx-flr"></div><div class="pgx-light"></div><div class="pgx-sc"></div><div class="pgx-sl"></div><div class="pgx-p r" style="background:'+fab(FAB.hero)+'"></div><div class="pgx-p l" style="background:'+fab(FAB.hero)+'"></div>';
    while(w.firstChild)hero.insertBefore(w.firstChild,rod||hero.firstChild);hero.classList.add('pgx-ph');hero.style.setProperty('--pgx-img','url("'+U(PH.hero,1200)+'")');
    if('IntersectionObserver' in window){var was=true;new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting&&!was){hero.querySelectorAll('.pgx-p').forEach(function(p){p.style.animation='none';void p.offsetWidth;p.style.animation=''})}was=x.isIntersecting})},{threshold:.35}).observe(hero)}}
  cards.forEach(function(c){if(c.dataset.pgx)return;c.dataset.pgx=1;var ph=c.querySelector('.pg-ph');if(ph)ph.innerHTML=drape(c.dataset.pgType)});
  var MS='ما'+'سورة';document.querySelectorAll('.pg').forEach(function(p){var tw=document.createTreeWalker(p,NodeFilter.SHOW_TEXT),n;while(n=tw.nextNode())if(n.nodeValue.indexOf(MS)>-1)n.nodeValue=n.nodeValue.split(MS).join('ماصورة')});
  return !!hero;
}
/* ===== الواجهة على شكل الصورة + ربط الموديلات بالمنتجات ===== */
var PRODS={'بلاك أوت|001':[1266736163,'ستارة بلاك آوت 001'],'بلاك أوت|002':[1092041006,'ستارة بلاك آوت 002'],'بلاك أوت|8670':[318527535,'ستارة بلاك آوت 8670'],'شفافة|كتان 1100':[876012340,'ستارة كتان 1100'],'شفافة|شيفون 004':[1408770358,'ستارة شيفون 004'],'لنن|003':[1826187048,'ستارة لنن 003'],'لنن|300':[1051166249,'ستارة لنن 300'],'لنن|1300':[143435050,'ستارة لنن 1300']};
/* سعر المتر لكل موديل (من ورقة الأسعار) — المصدر الوحيد للأسعار */
var PRICE_M={'بلاك أوت|001':30,'بلاك أوت|002':30,'بلاك أوت|8670':30,
             'شفافة|شيفون 004':20,'شفافة|كتان 1100':20,
             'لنن|1300':25,'لنن|003':25,'لنن|300':25};
function prodLink(t,m){return ''}
var HCSS="html body .pg-hero.pgx-ph{background:radial-gradient(ellipse 60% 70% at 50% 38%,#FFFFFF 0,#FCF9F2 45%,#EEE4D0 100%)!important}"
+".pgx-win2{position:absolute;left:24%;right:24%;top:30px;bottom:9%;z-index:0;background:linear-gradient(180deg,#FFFFFF,#F2F7FA 55%,#FBF8F1);box-shadow:0 0 90px 30px rgba(255,255,255,.9)}"
+".pgx-win2:before{content:'';position:absolute;left:0;right:0;top:34%;height:5px;background:rgba(222,210,184,.55)}"
+".pgx-win2:after{content:'';position:absolute;top:0;bottom:0;left:50%;width:5px;margin-left:-2px;background:rgba(222,210,184,.55)}"
+".pgx-flr{position:absolute;left:0;right:0;bottom:0;height:9%;z-index:0;background:linear-gradient(180deg,#EADFC8,#D9CBAA)}"
+".pgx-sc{position:absolute;top:30px;bottom:0;left:20%;right:20%;z-index:1;pointer-events:none;background:repeating-linear-gradient(90deg,rgba(255,255,255,.93) 0,rgba(232,223,203,.65) 11px,rgba(255,255,255,.9) 24px,rgba(238,230,211,.58) 37px,rgba(255,255,255,.93) 50px);box-shadow:0 0 40px rgba(255,255,255,.8);transform-origin:top center;animation:pgxSw2 7s ease-in-out infinite alternate}"
+"@keyframes pgxSw2{from{transform:skewX(0)}to{transform:skewX(.9deg)}}@media(prefers-reduced-motion:reduce){.pgx-sc{animation:none!important}}"
+"html body .pgx-sl,html body .pgx-sheer{display:none!important}"
+".pgx-p{box-shadow:inset 0 -60px 80px rgba(60,40,15,.16),0 0 50px rgba(70,50,20,.28)!important}"
+"@keyframes pgxOpen2{0%{transform:scaleX(1)}100%{transform:scaleX(.54)}}html body .pgx-p.r,html body .pgx-p.l{animation-name:pgxOpen2!important}@media(max-width:700px){@keyframes pgxOpen2{0%{transform:scaleX(1)}100%{transform:scaleX(.4)}}.pgx-win2{left:12%;right:12%}.pgx-sc{left:10%;right:10%}}"
+".pgc-lnk{display:block;text-align:center;margin-top:8px;font-size:13px;font-weight:700;color:#8A6633!important;text-decoration:underline}";
(function hc(){var s=document.createElement('style');s.id='pgh-css';s.textContent=HCSS;(document.head||document.documentElement).appendChild(s)})();
/* ===== صورة الواجهة (مستضافة على jsDelivr) + حركة ===== */
var HERO_URL='https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@main/hero-hd.jpg';
var MCSS="html body .pg-hero.pgx-ph{background:#F6F0E2!important}"
+"html body .pgx-win2,html body .pgx-flr,html body .pgx-sc,html body .pgx-sl,html body .pgx-sheer,html body .pgx-light{display:none!important}"
+".pgx-bg{position:absolute;inset:-4%;z-index:0;background:url('"+HERO_URL+"') center 40%/cover no-repeat;animation:pgxKb 22s ease-in-out infinite alternate;will-change:transform}"
+"@keyframes pgxKb{from{transform:scale(1) translate3d(0,0,0)}to{transform:scale(1.08) translate3d(-1.2%,-1%,0)}}"
+".pgx-ov{position:absolute;inset:0;z-index:1;pointer-events:none;background:radial-gradient(ellipse 55% 60% at 50% 52%,rgba(255,252,246,.62),rgba(255,252,246,0) 75%)}"
+".pgx-shm{position:absolute;inset:0;z-index:1;pointer-events:none;background:linear-gradient(100deg,transparent 30%,rgba(255,255,255,.34) 50%,transparent 70%);background-size:220% 100%;animation:pgxSh 9s ease-in-out infinite}"
+"@keyframes pgxSh{0%{background-position:130% 0}100%{background-position:-30% 0}}"
+"html body .pgx-p.r,html body .pgx-p.l{animation:pgxOpen2 1.1s cubic-bezier(.65,0,.25,1) .15s forwards,pgxFade .6s ease 1.4s forwards!important}"
+"@keyframes pgxFade{to{opacity:0;visibility:hidden}}"
+"@media(prefers-reduced-motion:reduce){.pgx-bg,.pgx-shm{animation:none!important}html body .pgx-p.r,html body .pgx-p.l{animation:none!important;opacity:0}}";
(function mc(){var s=document.createElement('style');s.id='pgm-css';s.textContent=MCSS;(document.head||document.documentElement).appendChild(s)})();
/* ===== الواجهة على الكمبيوتر: الصورة بمقاسها الأصلي جنب الكلام ===== */
var DCSS=".pgx-pic{display:none;position:absolute;left:6%;top:56px;bottom:36px;aspect-ratio:1228/2201;z-index:2;border-radius:28px;overflow:hidden;box-shadow:0 30px 60px rgba(58,56,54,.22),0 0 0 1px rgba(201,168,104,.35)}"
+".pgx-pic i{position:absolute;inset:0;background:url('"+HERO_URL+"') center/cover no-repeat;animation:pgxKb2 18s ease-in-out infinite alternate}"
+"@keyframes pgxKb2{from{transform:scale(1)}to{transform:scale(1.05)}}"
+"@media(min-width:99999px){html body .pg-hero.pgx-ph{justify-content:flex-start!important;text-align:right!important;padding-left:0!important;padding-right:7%!important;min-height:86vh}"
+"html body .pg-hero .pg-hin{max-width:560px!important;text-align:right}html body .pg-hero .pg-cta{justify-content:flex-start!important}html body .pg-hero .pg-stats{margin:44px 0 0 auto!important}"
+"html body .pgx-bg{filter:blur(26px) saturate(1.05);opacity:.5;inset:-8%!important}"
+"html body .pgx-ov{background:linear-gradient(270deg,rgba(255,252,246,.94) 0,rgba(255,252,246,.8) 45%,rgba(255,252,246,.3))!important}.pgx-pic{display:block}}"
+"@media(prefers-reduced-motion:reduce){.pgx-pic i{animation:none!important}}";
(function dc(){var s=document.createElement('style');s.id='pgdk-css';s.textContent=DCSS;(document.head||document.documentElement).appendChild(s)})();
/* ===== الكمبيوتر: شفاف يسار + ستارة ونص يمين ===== */
(function dv(){var s=document.createElement('style');s.id='pgdv-css';s.textContent="@media(min-width:900px){html body .pgx-bg{filter:none!important;opacity:1!important;inset:0!important;background-size:cover!important;background-position:40% 40%!important}html body .pgx-ov{background:linear-gradient(270deg,rgba(255,252,246,.9) 0%,rgba(255,252,246,.6) 30%,rgba(255,252,246,0) 58%)!important}html body .pg-hero.pgx-ph{justify-content:flex-end!important;text-align:right!important;padding-right:6%!important;padding-left:0!important;min-height:92vh!important}html body .pg-hero .pg-hin{max-width:560px!important;text-align:right!important;margin-right:0!important;background:rgba(255,252,246,.6);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);border:1px solid rgba(201,168,104,.3);border-radius:32px;padding:44px 44px 40px;box-shadow:0 24px 60px rgba(58,56,54,.12)}html body .pg-hero .pg-cta{justify-content:flex-start!important}html body .pg-hero .pg-stats{margin:40px 0 0!important;max-width:560px!important}html body .pg-hero .pg-stats div{background:rgba(255,255,255,.7)!important}}";(document.head||document.documentElement).appendChild(s)})();
/* ===== الكمبيوتر: عرض كافٍ للكلام ===== */
(function dw(){var s=document.createElement('style');s.id='pgdw-css';s.textContent="@media(min-width:900px){html body .pg-hero .pg-hin{width:min(620px,48vw)!important;max-width:none!important;padding:40px 46px!important}html body .pg-hero h1{font-size:clamp(40px,4.2vw,62px)!important;line-height:1.35!important}html body .pg-hero p{max-width:none!important}html body .pg-hero .pg-stats{max-width:none!important}}";(document.head||document.documentElement).appendChild(s)})();
/* ===== الكمبيوتر: إطار الستارة على اليسار والكلام على اليمين ===== */
(function dx(){var s=document.createElement('style');s.id='pgdx-css';s.textContent="@media(min-width:900px){html body .pgx-pic{display:block!important;top:50%!important;bottom:auto!important;left:6%!important;width:40vw!important;height:auto!important;aspect-ratio:4/3!important;transform:translateY(-50%);padding:16px;box-sizing:border-box;background:rgba(255,255,255,.22);border:1px solid rgba(255,255,255,.45);border-radius:30px;box-shadow:0 30px 60px rgba(58,56,54,.2);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);overflow:hidden}html body .pgx-pic i{inset:16px!important;border-radius:20px;background-size:cover!important;background-position:center 35%!important}html body .pg-hero .pg-hin{width:min(560px,44vw)!important;margin-right:0!important}}";(document.head||document.documentElement).appendChild(s)})();
/* ===== الكمبيوتر: الكلام يمين (RTL) ===== */
(function dr(){var s=document.createElement('style');s.id='pgdr-css';s.textContent="@media(min-width:900px){html body .pg-hero.pgx-ph{justify-content:flex-start!important;padding-right:6%!important;padding-left:0!important}html body .pg-hero .pg-hin{margin-inline-start:0!important;margin-inline-end:auto!important}}";(document.head||document.documentElement).appendChild(s)})();
/* ===== الكمبيوتر: الستارة كاملة بالطول + بدون خلفية وراء الكلام ===== */
(function dz(){var s=document.createElement('style');s.id='pgdz-css';s.textContent="@media(min-width:900px){html body .pgx-pic{width:auto!important;height:74vh!important;aspect-ratio:1228/2201!important;top:calc(50% + 250px)!important;left:6%!important;transform:translateY(-50%)!important;padding:12px!important}html body .pgx-pic i{background-size:contain!important;background-color:#F6F0E2!important;background-position:center!important;border-radius:16px!important}html body .pg-hero .pg-hin{background:transparent!important;border:0!important;box-shadow:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;padding:0!important}html body .pgx-ov{background:linear-gradient(270deg,rgba(255,252,246,.25) 0%,rgba(255,252,246,0) 60%)!important}}";(document.head||document.documentElement).appendChild(s)})();
/* ===== الإطار في نص الواجهة ===== */
(function dt(){var s=document.createElement('style');s.id='pgdt-css';s.textContent="@media(min-width:900px){html.pgk-home body .pgx-pic{top:50%!important}}";(document.head||document.documentElement).appendChild(s)})();
/* ===== الإطار أنزل شوية ===== */
(function du(){var s=document.createElement('style');s.id='pgdu-css';s.textContent="@media(min-width:900px){html.pgk-home body .pgx-pic{height:70vh!important;top:calc(50% + 40px)!important;left:11%!important}}";(document.head||document.documentElement).appendChild(s)})();
/* ===== الصورة والكلام أقرب للنص ===== */
(function dm(){var s=document.createElement('style');s.id='pgdm-css';s.textContent="@media(min-width:900px){html.pgk-home body .pgx-pic{left:18%!important}html body .pg-hero.pgx-ph{padding-right:14%!important}}";(document.head||document.documentElement).appendChild(s)})();
/* =====================================================================
   الواجهة على الجوال — الصيغة (أ): تعتيم + نص فاتح + أرقام بدون مربعات
   ===================================================================== */
var HEROA="@media all{"
+"html body .pg-hero{position:relative}"
+"html body .pg-hero::after{content:'';position:absolute;inset:0;background:rgba(246,241,233,.62);z-index:2;pointer-events:none}"
+"html body .pg-hero .pg-hin{position:relative;z-index:3}"
+"html body .pg-hero .pgx-ov,html body .pg-hero .pgx-pic{display:none!important}"
+"html body .pg-hero.pgx-ph{padding-right:0!important;justify-content:center!important}"
+"html body .pg-hero .pg-hin{margin:0 auto!important;text-align:center!important;width:min(720px,92%)!important;max-width:720px!important;padding-right:0!important}"
+"html body .pg-hero .pg-cta,html body .pg-hero .pg-stats{justify-content:center!important}"
+"html body .pg-hero h1{color:#5B4636!important}html body .pg-hero .pg-acc{color:#A0643A!important}"
+"html body .pg-hero p{color:#E6D9BC!important}"
+"html body .pg-hero .pg-pill{background:transparent!important;color:#A0643A!important;border:0!important;padding:0 0 10px!important;border-radius:0!important;font-size:14px!important;font-weight:600!important;letter-spacing:0;border-bottom:1px solid rgba(160,100,58,.45)!important;margin-bottom:14px!important}"
+"html body .pg-hero .pg-btn-g{background:linear-gradient(180deg,#B0743F,#A0643A)!important;color:#FFFFFF!important;border:0!important}"
+"html body .pg-hero .pg-btn-w{background:transparent!important;border:1.5px solid #A0643A!important;color:#A0643A!important}"
+"html body .pg-hero .pg-stats div{background:transparent!important;border:0!important;box-shadow:none!important;padding:6px 2px!important}"
+"html body .pg-hero .pg-stats b{color:#5B4636!important}html body .pg-hero .pg-stats span{color:#A0643A!important}"
+"}";
function heroA(){if(document.getElementById('pgha-css'))return;var s=document.createElement('style');s.id='pgha-css';s.textContent=HEROA;document.head.appendChild(s)}

/* ===== قسم الـ40 سنة + خريطة المناطق + واتساب ===== */
var YCSS="#pg-story .pg-badge{position:relative;overflow:hidden;padding:44px 24px 40px;background:linear-gradient(160deg,#FFFDF8,#F6ECD8);border:1px solid #E6D3AC;box-shadow:0 20px 50px rgba(168,131,74,.15)}#pg-story .pg-badge>*{position:relative;z-index:1}"
+".pgy-dr{position:absolute!important;inset:0;z-index:0!important;opacity:.55;background:"+sheer(.6)+"}"
+".pgy-logo{display:block;height:64px;width:auto;max-width:80%;margin:0 auto 18px;object-fit:contain}"
+"#pg-story .pg-badge b{font-size:96px;color:#A0643A}"
+"#pg-story .pg-badge em{display:block;font-style:normal;color:#A8834A;font-size:13px;margin-top:6px}"
+".pgy-map{margin:-30px -24px 20px;height:230px;border-bottom:1px solid #EDE3CF;overflow:hidden;border-radius:18px 18px 0 0;background:#F4EBDD}.pgy-map iframe{width:100%;height:100%;border:0;filter:sepia(.2) saturate(.9)}"
+"@media(min-width:900px){#pg-contact .pg-cg{grid-template-columns:repeat(3,1fr);max-width:980px}}"
+".pgy-wa{border-color:#C6A46A!important;background:#FBF6EC!important}.pgy-wa small{color:#17703D!important}"
/* مراجعة UI/UX: تباين النص الذهبي الصغير، أزرار، تركيز الكيبورد، تقليل الحركة */
+"html body .pg,html body .pgd{--gd:#7E5F2B!important}.pg .pg-acc,.pgd-hero h1 span,#pg-story .pg-badge b{color:#A8834A}.pg-num{color:#7E5F2B!important}.pgn a:hover,.pgn a.on{color:#7E5F2B!important}"
+".pgnb .g,.pgm a.g{background:linear-gradient(135deg,#9C7A3F,#7E5F2B)!important;color:#fff!important}.pgnb .w,.pgm a.w{color:#7E5F2B!important}"
+".pg a:focus-visible,.pg button:focus-visible,.pg summary:focus-visible,.pgd button:focus-visible,.pgd a:focus-visible,.pgd input:focus-visible,.pgd textarea:focus-visible,.pgn a:focus-visible,.pgnb a:focus-visible,.pgm a:focus-visible{outline:3px solid #7E5F2B!important;outline-offset:3px}"
+"@media(prefers-reduced-motion:reduce){.pgx-p{animation-duration:.01s!important;animation-delay:0s!important}.pgx-sheer{animation:none!important}.pg-hin{animation:none!important;opacity:1!important}.pg .pg-card,.pg .pg-head{opacity:1!important;transform:none!important;transition:none!important}.pgd-o,.pgx-m{transition:none!important}}";
function extras(){
  var st=document.getElementById('pg-story'),ar=document.getElementById('pg-areas'),ct=document.getElementById('pg-contact');
  if(!st&&!ar&&!ct)return false;
  if(!document.getElementById('pgy-css')){var s=document.createElement('style');s.id='pgy-css';s.textContent=YCSS;document.head.appendChild(s)}
  if(st&&!st.dataset.pgy){st.dataset.pgy=1;var lg=document.querySelector('.store-header a.navbar-brand img'),bd=st.querySelector('.pg-badge');
    if(bd)bd.innerHTML='<div class="pgy-dr"></div>'+(lg?'<img class="pgy-logo" src="'+esc(lg.src)+'" alt="باريس">':'')+'<b>+40</b><span>سنة من الفخامة والحرفية اليدوية</span><em>خبرة أكثر من 40 سنة</em>'}
  if(ar&&!ar.dataset.pgy){ar.dataset.pgy=1;var Q=[['Dammam, Saudi Arabia',9]];
    ar.querySelectorAll('.pg-area').forEach(function(c,i){var q=Q[i]||Q[0],f=document.createElement('div');f.className='pgy-map';
      f.innerHTML='<iframe loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="خريطة '+esc((c.querySelector('h3')||{}).textContent||'')+'" src="https://maps.google.com/maps?q='+encodeURIComponent(q[0])+'&z='+q[1]+'&output=embed"></iframe>';c.insertBefore(f,c.firstChild)})}
  if(ct&&!ct.dataset.pgy){var g=ct.querySelector('.pg-cg');if(g){ct.dataset.pgy=1;var a=document.createElement('a');a.className='pgy-wa';a.target='_blank';a.rel='noopener';
    a.href='https://wa.me/'+CFG.wa+'?text='+encodeURIComponent('السلام عليكم، أبي أستفسر عن الستائر');a.innerHTML='<svg class="pgy-wi" viewBox="0 0 24 24" fill="#17703D" aria-hidden="true"><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 01-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.8.8-1 1.8-.6 2.9.4 1.1 1.2 2.4 2.7 3.8 1.9 1.7 3.4 2.3 4.5 2.5 1 .2 2-.1 2.5-.8.2-.3.3-.7.2-1l-.4-.2z"/></svg><small>اضغط للمحادثة المباشرة</small><b>واتساب</b>';g.appendChild(a)}}
  return !!(st&&ar&&ct);
}
/* ===== الشعار بدون حساب الانستغرام + بدون العلامة المائية ===== */
(function lx(){var s=document.createElement('style');s.id='pglx-css';s.textContent="html body #pg-story::before{display:none!important}";(document.head||document.documentElement).appendChild(s)})();
/* ===== إخفاء الشعار اللي فوق +40 ===== */
(function hl(){var s=document.createElement('style');s.id='pghl-css';s.textContent="html body #pg-story .pgy-logo{display:none!important}";(document.head||document.documentElement).appendChild(s)})();
/* ===== الخدمة في المنطقة الشرقية فقط ===== */
(function east(n){
  var ar=document.getElementById('pg-areas'),fq=document.getElementById('pg-faq');
  if(ar&&!ar.dataset.pge){ar.dataset.pge=1;
    ar.querySelectorAll('.pg-area').forEach(function(c){if(!/الشرقية/.test((c.querySelector('h3')||{}).textContent||''))c.remove()});
    var gr=ar.querySelector('.pg-grid');if(gr){gr.style.gridTemplateColumns='minmax(0,560px)';gr.style.justifyContent='center'}
    var hp=ar.querySelector('.pg-head p');if(hp)hp.textContent='فريقنا يوصلك لين بيتك للزيارة والتركيب في المنطقة الشرقية.'}
  if(fq)fq.querySelectorAll('.a').forEach(function(a){if(/والرياض/.test(a.textContent))a.textContent=a.textContent.replace(/\s*والرياض/,'')});
  if(n<80&&!(ar&&fq))setTimeout(function(){east(n+1)},150);
})(0);

/* ===== صور حقيقية + صفحة الكتالوج + شريط الثقة ===== */
function U(id,w){return 'https://images.unsplash.com/'+id+'?auto=format&fit=crop&w='+(w||800)+'&q=72'}
var PH={bo:'photo-1539208175673-6b9149754096',sh:'photo-1758974775331-c5400bbef625',li:'photo-1757382603619-7682803cfc5d',hero:'photo-1759328257280-28bdb3050be3',tie:'photo-1763718869063-41678d34069d',tas:'photo-1763718094072-239b21e9dc20',hold:'photo-1688489307301-f6e3b15e01bd'};
HIMG['بلاك أوت']='https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@7abb9f2/v2/cards/blackout-room.jpg';HIMG['شفافة']=U(PH.sh,800);HIMG['لنن']=U(PH.li,800);
var CTYPES=[['bo','بلاك أوت'],['sh','شفافة'],['li','لنن']];
var CATS=[['all','الكل'],['bo','ستائر بلاك أوت'],['sh','ستائر شفافة'],['li','ستائر لنن'],['acc','الإكسسوارات']];
var ICO={roll:'<rect x="3" y="3" width="18" height="4" rx="2"/><path d="M5 7v12h14V7"/>',embroidery:'<path d="M12 3l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5z"/>',rings:'<circle cx="7" cy="12" r="4"/><circle cx="17" cy="12" r="4"/>',tape:'<path d="M3 9h18M3 15h18"/><path d="M7 9v6M12 9v6M17 9v6"/>'};
var ACCS=[['ستائر الرول','roll','','ستائر رول عملية تتحكم فيها بالضوء بلمسة.','roll'],['مربط الستائر','tieback','tie','يجمع الستارة على الجنب بشكل أنيق.',''],['تطريز الستائر','embroidery','','تطريز على الحواف أو على القماش.','embroidery'],['حلقات الستائر','rings','','حلقات معدنية تنزلق بسهولة على الماصورة.','rings'],['شريط الستائر','tape','','شريط تفصيل مرتب لأعلى الستارة.','tape'],['مسّاكات الستائر','holders','hold','تثبّت الستارة مفتوحة وتعطيها طلّة مرتبة.','']];
var MPOS={'بلاك أوت':['50% 25%','15% 55%','85% 40%','50% 85%','30% 15%'],'شفافة':['50% 40%','75% 70%'],'لنن':['50% 40%','25% 75%']};
var MFLT={'بلاك أوت':['none','brightness(1.12) sepia(.25)','brightness(.82) contrast(1.1)','sepia(.55)','brightness(.92) saturate(.7)'],'شفافة':['none','sepia(.3) brightness(1.04)'],'لنن':['none','brightness(.9) sepia(.25)']};
function mphoto(t,i){var pm=PIMG[t+'|'+(MODELS[t]||[])[i]];if(pm)return '<img class="pgx-img" alt="" loading="lazy" src="'+esc(pm)+'">';var u=HIMG[t];if(!u)return '';return '<img class="pgx-img" alt="" loading="lazy" src="'+esc(u)+'" style="object-position:'+MPOS[t][i%MPOS[t].length]+';filter:'+MFLT[t][i%MFLT[t].length]+'">'}
var TI={truck:'<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5L16 9.5"/>',lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>',head:'<path d="M4 14v-2a8 8 0 0116 0v2"/><rect x="3" y="14" width="4" height="6" rx="2"/><rect x="17" y="14" width="4" height="6" rx="2"/><path d="M19 20c0 1.5-2 2-5 2"/>'};
var PAYB='https://cdn.salla.network/images/payment/';
var PAYS=[[PAYB+'mada_mini.png','مدى'],[PAYB+'apple_pay_mini.png','Apple Pay'],[PAYB+'credit_card_mini.png','بطاقات بنكية'],[PAYB+'bank_mini.png','تحويل بنكي'],['https://cdn.assets.salla.network/static/images/payment/tabby_installment_mini.png','تابي']];
function trust(){
  var it=[['truck','شحن سريع','نجهّز طلبك ونوصّله بأسرع وقت'],['shield','ستائر أصلية','أقمشة منتقاة وجودة مضمونة'],['lock','دفع آمن','بوابات دفع موثوقة ومشفّرة'],['head','خدمة العملاء','نرد عليك بسرعة على واتساب']];
  return '<div class="pgt"><div class="pgt-g">'+it.map(function(x){return '<div class="pgt-i"><svg viewBox="0 0 24 24" aria-hidden="true">'+TI[x[0]]+'</svg><b>'+x[1]+'</b><span>'+x[2]+'</span></div>'}).join('')+'</div><div class="pgt-p"><b>طرق دفع آمنة</b>'+PAYS.map(function(p){return '<img src="'+esc(p[0])+'" alt="'+p[1]+'" title="'+p[1]+'" loading="lazy">'}).join('')+'</div></div>'}
var CCSS="#pg-services{display:none!important}#pgc{display:none}html.pgc-on #pgc{display:block}html.pgc-on #main-content>*:not(#pgc){display:none!important}"
+".pgc{--g:#C6A46A;--gd:#7E5F2B;--gs:#F6EEDD;--cr:#FAF6EE;--ln:#EDE3CF;--ink:#EFE7DB;--tx:#5C5346;direction:rtl;color:var(--tx);background:#fff;font-family:'Almarai',sans-serif;line-height:1.8;padding-bottom:60px}"
+".pgc *{box-sizing:border-box;font-family:'Almarai',sans-serif}.pgc h1,.pgc h2{font-family:'Amiri',serif!important;font-weight:700;color:var(--ink);margin:0}"
+".pgc-w{max-width:1240px;margin:0 auto;padding:0 18px}"
+".pgc-hero{position:relative;min-height:340px;display:flex;align-items:center;background-size:cover;background-position:center 35%;border-bottom:1px solid var(--ln)}"
+".pgc-hov{position:absolute;inset:0;background:linear-gradient(270deg,rgba(250,246,238,.97) 0,rgba(250,246,238,.9) 38%,rgba(250,246,238,.35) 70%,rgba(250,246,238,.1))}"
+".pgc-hero .pgc-w{position:relative;width:100%;padding-top:50px;padding-bottom:50px}"
+".pgc-bc{display:flex;gap:8px;font-size:13.5px;margin-bottom:12px;color:var(--gd)}.pgc-bc a{color:var(--gd)!important;font-weight:700;text-decoration:none}.pgc-bc i{font-style:normal;opacity:.6}"
+".pgc-hero h1{font-size:clamp(34px,5vw,56px);line-height:1.3;max-width:560px}.pgc-hero h1 span{color:#A8834A}.pgc-hero p{max-width:480px;margin:10px 0 0;font-size:16px}"
+"@media(max-width:700px){.pgc-hov{background:linear-gradient(180deg,rgba(250,246,238,.6),rgba(250,246,238,.95))}.pgc-hero{min-height:260px}}"
+".pgc-tabs{display:flex;gap:10px;overflow-x:auto;padding:22px 0 8px;scrollbar-width:none}.pgc-tabs::-webkit-scrollbar{display:none}"
+".pgc-tab{flex:none;border:1.5px solid var(--ln);background:#fff;border-radius:999px;padding:10px 20px;font-weight:800;color:var(--ink);cursor:pointer;font-size:14.5px;transition:.2s}.pgc-tab b{margin-inline-start:6px;font-size:12px;color:var(--gd)}.pgc-tab:hover{border-color:var(--g)}.pgc-tab.on{background:var(--ink);border-color:var(--ink);color:#fff}.pgc-tab.on b{color:#E6D3AC}"
+".pgc-bar{display:flex;gap:14px;align-items:center;justify-content:space-between;flex-wrap:wrap;margin:14px 0 22px;padding:12px 14px;background:var(--cr);border:1px solid var(--ln);border-radius:16px}"
+".pgc-bar input{flex:1;min-width:200px;border:1.5px solid var(--ln);border-radius:12px;padding:11px 14px;font-size:15px;background:#fff;color:var(--ink);outline:none}.pgc-bar input:focus{border-color:var(--g)}.pgc-cnt{font-size:13.5px;font-weight:700}"
+".pgc-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:20px}@media(max-width:1100px){.pgc-grid{grid-template-columns:repeat(3,1fr)}}@media(max-width:760px){.pgc-grid{grid-template-columns:repeat(2,1fr);gap:12px}}"
+".pgc-c{background:#fff;border:1px solid var(--ln);border-radius:20px;overflow:hidden;display:flex;flex-direction:column;transition:.25s}.pgc-c:hover{transform:translateY(-4px);box-shadow:0 16px 34px rgba(126,95,43,.14);border-color:var(--g)}"
+".pgc-im{position:relative;aspect-ratio:3/4;overflow:hidden;background:var(--cr)}.pgc-im img{transition:transform .6s}.pgc-c:hover .pgc-im img{transform:scale(1.05)}"
+".pgc-ic{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 40%,#FFFDF8,#F3E8D2);color:#A8834A}.pgc-ic svg{width:64px;height:64px}"
+".pgc-bd{position:absolute;top:12px;right:12px;background:rgba(255,255,255,.92);color:var(--gd);font-weight:800;font-size:12px;padding:4px 12px;border-radius:999px;z-index:2}"
+".pgc-b{padding:14px 14px 16px;display:flex;flex-direction:column;gap:4px;flex:1}.pgc-b h3{margin:0;font-size:16.5px;font-weight:800;color:var(--ink)}.pgc-b p{margin:0;font-size:13px;flex:1}"
+".pgc-btn{display:inline-flex;align-items:center;justify-content:center;margin-top:10px;padding:11px 14px;border-radius:12px;font-weight:800;font-size:14px;cursor:pointer;border:1.5px solid var(--gd);background:#fff;color:var(--gd)!important;text-decoration:none;transition:.2s}.pgc-btn:hover{background:var(--gd);color:#fff!important}"
+".pgc-empty{grid-column:1/-1;text-align:center;padding:50px 10px;font-weight:700}"
+".pgc-cta{margin-top:50px;background:linear-gradient(135deg,#FAF6EE,#F3E8D2);border:1px solid #E6D3AC;border-radius:24px;padding:36px 20px;text-align:center}.pgc-cta h2{font-size:clamp(26px,3.6vw,38px)}.pgc-cta p{margin:6px 0 18px}.pgc-cta .b{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}.pgc-cta .pgc-btn{margin:0;min-width:170px}"
+".pgc a:focus-visible,.pgc button:focus-visible,.pgc input:focus-visible{outline:3px solid #7E5F2B;outline-offset:3px}"
+".pgt{margin-top:46px}.pgt-g{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}@media(max-width:900px){.pgt-g{grid-template-columns:repeat(2,1fr)}}"
+".pgt-i{background:#FAF6EE;border:1px solid #EDE3CF;border-radius:18px;padding:20px 14px;text-align:center}.pgt-i svg{width:34px;height:34px;color:#A8834A;margin-bottom:8px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}"
+".pgt-i b{display:block;color:#EFE7DB;font-size:16px}.pgt-i span{font-size:13px;color:#5C5346}"
+".pgt-p{margin-top:16px;border:1px solid #EDE3CF;border-radius:18px;padding:16px;display:flex;align-items:center;justify-content:center;gap:14px;flex-wrap:wrap;background:#fff}.pgt-p>b{color:#EFE7DB;font-size:14.5px}.pgt-p img{height:34px;width:auto;border:1px solid #EDE3CF;border-radius:8px;background:#fff;padding:2px}"
+".pgc-more{text-align:center;margin-top:34px}.pgx-tint{position:absolute;inset:0;mix-blend-mode:multiply;opacity:.5;pointer-events:none}"
+".pgy-wi{width:26px;height:26px;margin-bottom:4px;display:block;margin-inline:auto}";
var pcr,ccat='all',cq='';
function countFor(c){if(c==='all')return gridItems('all').length;if(c==='acc')return ACCS.length;var t=CTYPES.filter(function(x){return x[0]===c})[0];return t?(MODELS[t[1]]||[]).length:0}
function gridItems(cc){var L=[];CTYPES.forEach(function(t){if(cc==='all'||cc===t[0])(MODELS[t[1]]||[]).forEach(function(m,i){L.push({k:'m',t:t[1],m:m,i:i})})});if(cc==='all'||cc==='acc')ACCS.forEach(function(a){L.push({k:'a',a:a})});return L}
function grid(){
  var all=gridItems(ccat),L=all.filter(function(x){var s=x.k==='m'?('موديل '+x.m+' ستائر '+x.t):(x.a[0]+' '+x.a[3]);return !cq||s.indexOf(cq)>-1});
  var h=L.map(function(x){
    if(x.k==='m')return '<article class="pgc-c"><div class="pgc-im">'+mphoto(x.t,x.i)+'<span class="pgc-bd">ستائر '+x.t+'</span></div><div class="pgc-b"><h3>موديل '+esc(x.m)+'</h3><p>ستائر '+x.t+' · '+priceTxt(x.t,x.m)+'</p><button type="button" class="pgc-btn" data-dm="'+esc(x.t+'|'+x.m)+'">صمّم بهذا الموديل</button>'+prodLink(x.t,x.m)+'</div></article>';
    var a=x.a,im=a[2]?'<img class="pgx-img" alt="'+esc(a[0])+'" loading="lazy" src="'+esc(U(PH[a[2]],700))+'">':'<div class="pgc-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true">'+(ICO[a[4]]||'')+'</svg></div>';
    return '<article class="pgc-c"><div class="pgc-im">'+im+'<span class="pgc-bd">إكسسوار</span></div><div class="pgc-b"><h3>'+a[0]+'</h3><p>'+a[3]+'</p></div></article>'}).join('');
  pcr.querySelector('.pgc-grid').innerHTML=h||'<div class="pgc-empty">ما لقينا نتائج، جرّب كلمة ثانية.</div>';
  pcr.querySelector('.pgc-cnt').textContent='عرض '+L.length+' من '+all.length;
}
function renderCat(){
  pcr.innerHTML='<div class="pgc-hero"><div class="pgc-hov"></div><div class="pgc-w"><nav class="pgc-bc" aria-label="مسار التنقل"><a href="#home" data-pgn="home">الرئيسية</a><i>/</i><span>الكتالوج</span></nav><h1>كتالوج <span>الستائر</span> والإكسسوارات</h1><p>اختر النوع والموديل اللي يعجبك، وصمّمها على مقاس شبابيكك. والإكسسوارات تكمّل الطلّة.</p></div></div>'
   +'<div class="pgc-w"><div class="pgc-tabs" role="tablist">'+CATS.map(function(c){return '<button type="button" role="tab" class="pgc-tab'+(ccat===c[0]?' on':'')+'" data-ct="'+c[0]+'">'+c[1]+'<b>'+countFor(c[0])+'</b></button>'}).join('')+'</div>'
   +'<div class="pgc-bar"><input type="search" data-cq placeholder="ابحث عن موديل أو إكسسوار..." aria-label="بحث"><span class="pgc-cnt"></span></div><div class="pgc-grid"></div>'
   +trust()+'<div class="pgc-cta"><h2>جاهز تصمّم <span style="color:#A8834A">ستارتك</span>؟</h2><p>اختر موديلك، أو احجز زيارة منزلية ونجيك بالعينات.</p><div class="b"><a class="pgc-btn" href="?design=type">صمّم ستارتك</a><a class="pgc-btn" href="?design=general">احجز زيارة منزلية</a></div></div></div>';
  pcr.querySelector('.pgc-hero').style.backgroundImage='url("'+U(PH.hero,1600)+'")';
  grid();
}
function catURL(push,st){var u=new URL(location.href);u.searchParams.delete('design');u.searchParams.set('page','catalog');if(ccat==='all')u.searchParams.delete('cat');else u.searchParams.set('cat',ccat);u.hash='';history[push===false?'replaceState':'pushState']({pgc:ccat},'',u.pathname+u.search)}
function openCat(c,push){ccat=c||'all';cq='';var h=document.documentElement.classList;h.remove('pgd-on');h.add('pgc-on');renderCat();window.scrollTo(0,0);catURL(push)}
function closeCat(){document.documentElement.classList.remove('pgc-on');var u=new URL(location.href);u.searchParams.delete('page');u.searchParams.delete('cat');history.pushState(null,'',u.pathname+u.search)}
function bindCat(){
  pcr.addEventListener('click',function(e){
    var t=e.target.closest('[data-ct]');if(t){ccat=t.dataset.ct;cq='';catURL(false);pcr.querySelectorAll('.pgc-tab').forEach(function(b){b.classList.toggle('on',b===t)});var q=pcr.querySelector('[data-cq]');if(q)q.value='';grid();return}
    var d=e.target.closest('[data-dm]');if(d){var p=d.dataset.dm.split('|');S=fresh();S.win[0].layers[0].type=p[0];S.win[0].layers[0].model=p[1];go('color')}
  });
  pcr.addEventListener('input',function(e){if(e.target.matches('[data-cq]')){cq=e.target.value.trim();grid()}});
  window.addEventListener('popstate',function(){var q=new URLSearchParams(location.search),h=document.documentElement.classList;if(q.get('page')==='catalog'){ccat=q.get('cat')||'all';h.remove('pgd-on');h.add('pgc-on');renderCat()}else h.remove('pgc-on')});
}
function catInit(){
  var m=document.getElementById('main-content'),d=document.getElementById('pgd');if(!m||!d)return false;if(pcr)return true;
  xcss();var st=document.createElement('style');st.id='pgc-css';st.textContent=CCSS;document.head.appendChild(st);
  pcr=document.createElement('div');pcr.id='pgc';pcr.className='pgc';m.insertBefore(pcr,d.nextSibling);bindCat();
  var q=new URLSearchParams(location.search);if(q.get('page')==='catalog'){ccat=q.get('cat')||'all';var h=document.documentElement.classList;h.remove('pgd-on');h.add('pgc-on');renderCat()}
  return true;
}
function home2(){
  var cs=document.getElementById('pg-catalog'),fq=document.getElementById('pg-faq'),t=document.querySelector('.s-block--testimonials');
  if(!cs||!fq)return false;
  if(!cs.dataset.pgz){cs.dataset.pgz=1;cs.querySelector('.pg-wrap').insertAdjacentHTML('beforeend','<div class="pgc-more"><a class="pg-btn pg-btn-g" href="?page=catalog" data-pgn="catalog-page">تصفّح الكتالوج الكامل</a></div>'+trust())}
  if(t&&!t.dataset.pgz){t.dataset.pgz=1;fq.parentNode.insertBefore(t,fq)}
  return !!t;
}

/* ===== لوحة الألوان: فحمي + ذهبي ===== */
var PAL="html body .pg,html body .pgd,html body .pgc{--ink:#3A3836!important;--tx:#5A5653!important;--g:#C9A868!important;--gd:#8A6633!important;--gs:#F3EBD7!important;--cr:#F8F6F1!important;--ln:#E7E1D3!important}"
+"html body .pg h1,html body .pg h2,html body .pg h3,html body .pgd h1,html body .pgd h2,html body .pgc h1,html body .pgc h2{color:#3A3836!important}"
+"html body .pg .pg-acc,html body .pgd-hero h1 span,html body .pgc-hero h1 span{color:#B08A58!important}"
+"html body .pg-btn-g,html body .pgd-next,html body .pgnb .g,html body .pgm a.g{background:linear-gradient(180deg,#E6D49C,#B08A58)!important;color:#3A3836!important;border-color:transparent!important}"
+"html body .pg-btn-g:hover,html body .pgd-next:hover,html body .pgnb .g:hover{filter:brightness(1.07);color:#3A3836!important}"
+"html body .pgd-next.dis{background:#E9E5DC!important;color:#9A948A!important;filter:none}"
+"html body .pgnb .w,html body .pgm a.w,html body .pgc-btn{color:#8A6633!important;border-color:#B08A58!important}"
+"html body .pgc-btn:hover{background:#3A3836!important;border-color:#3A3836!important;color:#E6D49C!important}"
+"html body footer.store-footer,html body footer.store-footer .store-footer__inner{background:#3A3836!important;border-top:0!important}"
+"html body footer.store-footer,html body footer.store-footer p,html body footer.store-footer span,html body footer.store-footer li{color:#D8D3C9!important}"
+"html body footer.store-footer a{color:#E6D49C!important}html body footer.store-footer h3,html body footer.store-footer h4{color:#fff!important}"
+"html body .pgt-i svg,html body .pgc-ic{color:#B08A58!important}";
(function pal(){var s=document.createElement('style');s.id='pgk-css';s.textContent=PAL;(document.head||document.documentElement).appendChild(s)})();
/* ===== صور الموديلات من منتجات سلة + خطوط + أزرار ===== */
var CDNB='https://cdn.salla.sa/nrlOE/';
var PIMG={'بلاك أوت|001':CDNB+'7e4920b8-0452-40b4-8458-8d3bd71a3810-500x500-MZ4k8sFB0HbTYtAXM9HXRqKB0is5OzMbe07wpC9j.jpg','بلاك أوت|002':CDNB+'701a5a62-01fe-4901-a7f4-21b3fe7eafbc-500x500-mvoOqHhbbGJFvhkGiLJrwLvMDplyt4w2e3wA5bNP.jpg','بلاك أوت|8670':CDNB+'01fb6ce7-f2dc-469e-a73d-0214142d4b25-500x500-WR6uGn7055GQhju80SejQd0LcvZWplUGdZhcOG77.jpg','شفافة|كتان 1100':CDNB+'07eb99da-279e-48e4-b0ce-d30293e78558-500x500-Id8bNijEEHUzHbDd6LRS0JWJ2ipYAuN8HwmhDlEr.jpg','شفافة|شيفون 004':CDNB+'acc53309-7e49-42e4-a559-559aeaa590c1-500x500-ond130JPWRyi3wqSuQwp2dpiHD6qhCPDKLUgRC3P.jpg','لنن|003':CDNB+'8459ed1d-4cf6-4c8c-93ef-336a40f9bd04-500x500-SVvbqfsodBf0dicqm1Gcu4JN3kHeC4kItT6ds7SI.jpg','لنن|300':CDNB+'3302fdca-8351-4e5a-99a3-961dba82cb2f-500x500-g8rLAFPHjVMePds6aCchVOa2pBugH4z1gDA7Y2IA.jpg','لنن|1300':CDNB+'91834162-ca1a-455c-8c73-f54e10cc375a-500x500-tyXecOFJQLh4cfU8WzH6KrjFHBQtJ24B2XIf47OI.jpg'};
var FCSS="html body .pg,html body .pg *,html body .pgd,html body .pgd *,html body .pgc,html body .pgc *,html body .pgn a,html body .pgnb a,html body .pgm a{font-family:'IBM Plex Sans Arabic',sans-serif!important}"
+"html body .pg h1,html body .pg h2,html body .pgd h1,html body .pgd h2,html body .pgc h1,html body .pgc h2,html body .pgd-modal h3,html body #pg-story .pg-badge b,html body .pgc-cta h2{font-family:'El Messiri',serif!important;font-weight:700!important;letter-spacing:0}"
+"html body .pg-hero h1{line-height:1.35!important}"
+"html body .pg-hero .pg-cta{gap:14px}html body .pg-hero .pg-cta .pg-btn{min-width:220px;padding:16px 30px;border-radius:999px;font-size:16px;font-weight:700;gap:10px;transition:transform .25s,box-shadow .25s,background .25s}"
+"html body .pg-btn-g{background:linear-gradient(180deg,#EDDFB2 0%,#CBAA6B 55%,#A9824C 100%)!important;color:#2E2C2A!important;border:1px solid rgba(169,130,76,.55)!important;box-shadow:0 10px 24px rgba(169,130,76,.32),inset 0 1px 0 rgba(255,255,255,.65)!important}"
+"html body .pg-btn-g:after{content:'←';font-size:18px;line-height:1;transition:transform .25s}html body .pg-btn-g:hover{transform:translateY(-2px);box-shadow:0 14px 30px rgba(169,130,76,.42),inset 0 1px 0 rgba(255,255,255,.65)!important;filter:none}html body .pg-btn-g:hover:after{transform:translateX(-4px)}"
+"html body .pg-btn-w{background:rgba(255,255,255,.85)!important;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);border:1.5px solid #C9A868!important;color:#3A3836!important;box-shadow:0 6px 18px rgba(58,56,54,.08)}html body .pg-btn-w:hover{background:#fff!important;border-color:#A9824C!important;transform:translateY(-2px)}"
+"@media(max-width:640px){html body .pg-hero .pg-cta .pg-btn{width:100%;max-width:320px}}";
(function fc(){var l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=El+Messiri:wght@500;600;700&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap';(document.head||document.documentElement).appendChild(l);var s=document.createElement('style');s.id='pgf-css';s.textContent=FCSS;(document.head||document.documentElement).appendChild(s)})();
/* ===== شعار الشركة تحت قسم 40 سنة + ألوان كريمي وذهبي أغمق ===== */
var LOGO_URL='https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@main/logo-banner-2.png';
var CCSS2="html body .pg,html body .pgd,html body .pgc{--ink:#2B2723!important;--tx:#4D463D!important;--g:#A0643A!important;--gd:#7A5A22!important;--gs:#F3E9D2!important;--cr:#FBF7EE!important;--ln:#E4D6B6!important}"
+"html body .pg-btn-g,html body .pgd-next,html body .pgnb .g,html body .pgm a.g,html body .pgc-cta .pgc-btn{background:linear-gradient(180deg,#D9B878 0%,#A8823F 100%)!important;color:#EFE7DB!important;border-color:rgba(122,90,34,.6)!important;box-shadow:0 10px 24px rgba(122,90,34,.28),inset 0 1px 0 rgba(255,255,255,.55)!important}"
+"html body .pg-acc,html body .pgd-hero h1 span,html body .pgc-hero h1 span,html body .pgc-cta h2 span{color:#8A6428!important}"
+"html body .pgt-i svg,html body .pgc-ic{color:#8A6428!important}"
+"html body footer.store-footer,html body footer.store-footer .store-footer__inner{background:#F5EEDD!important;border-top:1px solid #E4D6B6!important}"
+"html body footer.store-footer,html body footer.store-footer p,html body footer.store-footer span,html body footer.store-footer li{color:#4D463D!important}"
+"html body footer.store-footer a{color:#7A5A22!important}html body footer.store-footer h3,html body footer.store-footer h4{color:#2B2723!important}"
+"html body .store-footer .s-social-icons i,html body footer.store-footer i{color:#7A5A22!important}"
+"html body #pg-story{position:relative;overflow:hidden}html body #pg-story::before{content:'';position:absolute;inset:0;background:url('"+LOGO_URL+"') center 40%/min(72%,520px) no-repeat;opacity:.07;pointer-events:none;z-index:0}html body #pg-story .pg-wrap{position:relative;z-index:1}"
+".pgl-img{display:block;width:78%;max-width:300px;height:auto;margin:22px auto 0;border-radius:6px}"
+".pg-badge{text-align:center}";
(function cc2(){var s=document.createElement('style');s.id='pgcc-css';s.textContent=CCSS2;(document.head||document.documentElement).appendChild(s);
  function lg(n){var st=document.getElementById('pg-story');if(!st||!st.dataset.pgy){if(n<80)setTimeout(function(){lg(n+1)},150);return}var bd=st.querySelector('.pg-badge');if(bd&&!bd.querySelector('.pgl-img'))bd.insertAdjacentHTML('beforeend','<img class="pgl-img" src="'+LOGO_URL+'" alt="شركة باريس التجارية">');if(n<80&&!(bd&&bd.querySelector('.pgl-img')))setTimeout(function(){lg(n+1)},150)}
  lg(0)})();

/* ===== طبقة أنماط الحمزاوي: ذهبي #8d6904، أزرار حبّة، بطاقات 16px، ظلال ناعمة ===== */
var HZ="html body .pg,html body .pgd,html body .pgc{--ink:#1c1917!important;--tx:#4b4844!important;--g:#a67f2a!important;--gd:#8d6904!important;--gs:rgba(141,105,4,.08)!important;--cr:#fbf9f5!important;--ln:rgba(0,0,0,.06)!important}"
+"html body .pg h1,html body .pg h2,html body .pg h3,html body .pgd h1,html body .pgd h2,html body .pgc h1,html body .pgc h2{color:#1c1917!important}"
+"html body .pg-acc,html body .pgd-hero h1 span,html body .pgc-hero h1 span,html body .pgc-cta h2 span{color:#8d6904!important}"
+"html body .pgt-i svg,html body .pgc-ic{color:#8d6904!important}"
+"html body .pg-btn-g,html body .pgd-next,html body .pgnb .g,html body .pgm a.g,html body .pgc-cta .pgc-btn{background:linear-gradient(135deg,#8d6904 0%,#a67f2a 100%)!important;color:#fff!important;border:0!important;border-radius:9999px!important;box-shadow:0 4px 15px rgba(141,105,4,.3)!important;transition:transform .25s,box-shadow .25s}"
+"html body .pg-btn-g:hover,html body .pgd-next:hover,html body .pgnb .g:hover,html body .pgc-cta .pgc-btn:hover{color:#fff!important;transform:translateY(-2px);box-shadow:0 6px 20px rgba(141,105,4,.3)!important;filter:none}"
+"html body .pg-btn-w,html body .pgnb .w,html body .pgm a.w,html body .pgc-btn{background:#fff!important;color:#8d6904!important;border:2px solid #8d6904!important;border-radius:9999px!important;box-shadow:none!important;font-weight:600}"
+"html body .pg-btn-w:hover,html body .pgnb .w:hover,html body .pgc-btn:hover{background:rgba(141,105,4,.08)!important;color:#6b5003!important;border-color:#8d6904!important;transform:translateY(-2px)}"
+"html body .pg-card,html body .pgd-card,html body .pgd-rev,html body .pgd-steps>*{border-radius:16px!important;border:1px solid rgba(0,0,0,.06)!important;box-shadow:0 10px 30px rgba(0,0,0,.08)!important;background:#fff}"
+"html body .pg-badge{border-radius:20px!important;border:1px solid rgba(141,105,4,.12)!important;box-shadow:0 10px 30px rgba(0,0,0,.08)!important}"
+"html body .pg-card,html body .pgd-card{transition:transform .25s,box-shadow .25s}html body .pg-card:hover,html body .pgd-card:hover{transform:translateY(-3px);box-shadow:0 14px 34px rgba(0,0,0,.12)!important}";
(function hz(){var s=document.createElement('style');s.id='pghz-css';s.textContent=HZ;(document.head||document.documentElement).appendChild(s)})();

/* ===== هيدر زجاجي فاتح + تبديل خلفيات الأقسام (أسلوب الحمزاوي) ===== */
var HZ2="html body .pg-sec.cr,html body #pg-catalog,html body #pg-areas{background:#fbf9f5!important}"
+"html body #pg-story{background:#fff!important}"
+"html body #pg-faq{background:#f8f9fa!important}"
+"html body #pg-how,html body #pg-contact{background:#fff!important}";
(function hz2(){var s=document.createElement('style');s.id='pghz2-css';s.textContent=HZ2;(document.head||document.documentElement).appendChild(s);
  /* نعيد إلحاقه آخر شيء بعد ما يحقن الهيدر ستايله */
  setTimeout(function(){document.head.appendChild(s)},1500);setTimeout(function(){document.head.appendChild(s)},4000)})();

/* ===== شيل كلمة جاليري + الشرابات ===== */
(function nm(){var s=document.createElement('style');s.id='pgnm-css';s.textContent="html body [data-pg-cat='tassels']{display:none!important}";(document.head||document.documentElement).appendChild(s);
  var A='باريس جاليري',B='باريس',tm=null;
  function fix(){try{var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n,L=[];while(n=w.nextNode()){if(n.nodeValue.indexOf(A)>-1)L.push(n)}L.forEach(function(x){x.nodeValue=x.nodeValue.split(A).join(B)});document.querySelectorAll('[alt*="'+A+'"],[title*="'+A+'"]').forEach(function(e){['alt','title'].forEach(function(k){var v=e.getAttribute(k);if(v&&v.indexOf(A)>-1)e.setAttribute(k,v.split(A).join(B))})})}catch(e){}}
  function sched(){clearTimeout(tm);tm=setTimeout(fix,120)}
  function go(){fix();new MutationObserver(sched).observe(document.body,{childList:true,subtree:true,characterData:true})}
  if(document.body)go();else document.addEventListener('DOMContentLoaded',go)})();

/* =====================================================================
   قسم «كيف نشتغل» — نفس تخطيط الحمزاوي، بكلامنا وألواننا
   ===================================================================== */
var HOW_STEPS=[
 ['cal','احجز زيارة منزلية','اختر اليوم والوقت المناسب لك، ويجيك مختصنا ومعه عينات الأقمشة والكتالوجات لين بيتك.'],
 ['rul','نأخذ المقاسات بدقة','نقيس كل شباك بدقة عشان تنزل الستارة مضبوطة ومتناسقة مع مقاس النافذة.'],
 ['fab','تختار القماش والموديل','بلاك أوت، شفاف أو لنن، والتركيب بالماسورة أو المجرى، وحنا نساعدك تختار.'],
 ['inv','عرض سعر واضح','تسعيرة مفصّلة للقماش والتفصيل والإكسسوارات، بموعد تسليم محدد وبدون رسوم مخفية.'],
 ['ins','التفصيل والتركيب','نفصّلها في مشغلنا ونركّبها لك في بيتك بتشطيب مرتب ونظيف.']];
var HOW_ICONS={
 cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="M9 15l2 2 4-4"/>',
 rul:'<path d="M3 17L17 3l4 4L7 21z"/><path d="M7 13l2 2M10 10l2 2M13 7l2 2"/>',
 fab:'<path d="M4 4h16v16H4z"/><path d="M4 10c4 3 12-3 16 0M4 15c4 3 12-3 16 0"/>',
 inv:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
 ins:'<path d="M3 4h18"/><path d="M5 4v15c2-4 3-10 3-15M12 4c0 6 1 12 3 15M19 4v15c-2-4-3-10-3-15"/>'};
var AR_D=['١','٢','٣','٤','٥'];
var HOWCSS=""
+"html body section#pg-how{background:#FBF9F5!important;padding:56px 0!important}"
+".pgw-in{max-width:1240px;margin:0 auto;padding:0 18px;box-sizing:border-box}"
+".pgw-head{text-align:center;margin-bottom:34px;direction:rtl}"
+".pgw-badge{display:inline-block;font-size:12px;font-weight:700;padding:5px 16px;border-radius:50px;background:rgba(141,105,4,.09);border:1px solid rgba(141,105,4,.15);color:#8D6904;margin-bottom:10px}"
+"html body .pgw-head h2{font-size:30px;font-weight:800;color:#1A1A1A!important;margin:0 0 10px}"
+".pgw-head p{color:#6B6560;font-size:15px;line-height:1.8;max-width:620px;margin:0 auto}"
+".pgw-div{width:60px;height:3px;border-radius:3px;background:linear-gradient(90deg,#B0743F,#A0643A);margin:14px auto 0}"
+".pgw-grid{display:grid;grid-template-columns:1fr;gap:16px;direction:rtl}"
+"@media(min-width:768px){.pgw-grid{grid-template-columns:repeat(3,1fr)}}@media(min-width:1200px){.pgw-grid{grid-template-columns:repeat(5,1fr)}}"
+".pgw-card{position:relative;background:#fff;border:1px solid rgba(141,105,4,.1);border-radius:12px;box-shadow:0 1.5px 3px rgba(0,0,0,.075);padding:24px;display:flex;flex-direction:column;transition:transform .25s,box-shadow .25s}"
+".pgw-card:hover{transform:translateY(-4px);box-shadow:0 12px 28px rgba(141,105,4,.12)}"
+".pgw-num{position:absolute;top:10px;left:18px;font-size:30px;font-weight:900;line-height:1;color:rgba(141,105,4,.1);font-family:Georgia,serif}"
+".pgw-ic{width:54px;height:54px;border-radius:14px;background:rgba(141,105,4,.08);color:#8D6904;display:flex;align-items:center;justify-content:center;margin-bottom:14px}"
+".pgw-ic svg{width:28px;height:28px}"
+"html body .pgw-card h3{font-size:16px;font-weight:700;color:#1A1A1A!important;margin:0 0 8px}"
+".pgw-card p{font-size:13.5px;line-height:1.8;color:#6B6560;margin:0;flex-grow:1}"
+".pgw-cta{text-align:center;margin-top:32px}"
+"html body .pgw-cta a{display:inline-flex;align-items:center;gap:8px;padding:14px 34px;border-radius:999px;background:linear-gradient(180deg,#B0743F,#A0643A)!important;color:#FFFFFF!important;font-weight:800;font-size:15px;text-decoration:none}"
+".pgw-head,.pgw-head *,.pgw-grid,.pgw-grid *,.pgw-cta a{font-family:'IBM Plex Sans Arabic',sans-serif!important}";
function howSec(){
  var s=document.getElementById('pg-how');if(!s)return false;if(s.dataset.pgw)return true;s.dataset.pgw=1;
  if(!document.getElementById('pgw-css')){var st=document.createElement('style');st.id='pgw-css';st.textContent=HOWCSS;document.head.appendChild(st)}
  var w=s.querySelector('.pg-wrap')||s;
  w.innerHTML='<div class="pgw-in"><div class="pgw-head"><span class="pgw-badge">خطوات بسيطة وواضحة</span><h2>كيف نشتغل</h2>'
   +'<p>من أول زيارة لين آخر تركيب، هذي خطوات رحلتك معنا لستارة فخمة ومتقنة.</p><div class="pgw-div"></div></div>'
   +'<div class="pgw-grid">'+HOW_STEPS.map(function(x,i){return '<div class="pgw-card"><div class="pgw-num">0'+(i+1)+'</div>'
     +'<div class="pgw-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+HOW_ICONS[x[0]]+'</svg></div>'
     +'<h3>'+AR_D[i]+'. '+x[1]+'</h3><p>'+x[2]+'</p></div>'}).join('')+'</div>'
   +'<div class="pgw-cta"><a href="?design=type">صمّم ستارتك الآن <span aria-hidden="true">←</span></a></div></div>';
  return true;
}

/* =====================================================================
   شبكة الموديلات تحت «اختر نوع ستارتك» (مثل «تشكيلتنا المميزة» عند الحمزاوي)
   + زر «عرض الكتالوج بالكامل»
   ===================================================================== */
var MODCSS=""
+".pgmd{margin-top:46px;direction:rtl}"
+".pgmd-h{text-align:center;margin-bottom:22px}"
+".pgmd-h span{display:inline-block;font-size:12px;font-weight:700;padding:5px 16px;border-radius:50px;background:rgba(141,105,4,.09);border:1px solid rgba(141,105,4,.15);color:#8D6904;margin-bottom:8px}"
+"html body .pgmd-h h3{font-size:24px;font-weight:800;color:#1A1A1A!important;margin:0}"
+".pgmd-g{display:grid;grid-template-columns:repeat(2,1fr);gap:12px}@media(min-width:900px){.pgmd-g{grid-template-columns:repeat(4,1fr);gap:18px}}"
+".pgmd-c{display:block;background:#fff;border:1px solid rgba(141,105,4,.1);border-radius:12px;overflow:hidden;text-decoration:none;box-shadow:0 1.5px 3px rgba(0,0,0,.075);transition:transform .25s,box-shadow .25s}"
+".pgmd-c:hover{transform:translateY(-4px);box-shadow:0 12px 28px rgba(141,105,4,.12)}"
+".pgmd-im{position:relative;aspect-ratio:4/5;background:#F3EEE4;overflow:hidden}"
+".pgmd-im .pgx-img{position:absolute;inset:auto;left:-24%;top:0;width:148%;max-width:none;height:100%;object-fit:cover}"
+".pgmd-ok{position:absolute;top:8px;right:8px;font-size:11px;font-weight:700;padding:3px 10px;border-radius:99px;background:rgba(255,255,255,.9);color:#2E7D32}"
+".pgmd-b{padding:10px 12px 14px}"
+".pgmd-t{display:block;font-size:11.5px;color:#8D6904;margin-bottom:2px}"
+"html body .pgmd-n{display:block;font-size:15px;font-weight:700;color:#1A1A1A!important}"
+".pgmd-p{display:block;font-size:12.5px;color:#6B6560;margin-top:4px}.pgmd-p b{color:#1A1A1A;font-weight:800}"
+".pgmd-more{text-align:center;margin-top:28px}"
+"html body .pgmd-more a{display:inline-flex;align-items:center;gap:8px;padding:14px 34px;border-radius:999px;border:1.5px solid #A0643A;color:#8D6904!important;background:transparent!important;font-weight:800;font-size:15px;text-decoration:none}"
+".pgmd,.pgmd *{font-family:'IBM Plex Sans Arabic',sans-serif!important}";
function modelsGrid(){
  var cs=document.getElementById('pg-catalog');if(!cs)return false;if(cs.dataset.pgmd)return true;
  var types=cs.querySelector('.pg-grid');if(!types)return false;cs.dataset.pgmd=1;
  if(!document.getElementById('pgmd-css')){var st=document.createElement('style');st.id='pgmd-css';st.textContent=MODCSS;document.head.appendChild(st)}
  var cards=[];Object.keys(MODELS).forEach(function(t){MODELS[t].forEach(function(m,i){
    cards.push('<a class="pgmd-c" href="?design=color" data-dm="'+esc(t+'|'+m)+'"><div class="pgmd-im">'+mphoto(t,i)+'<span class="pgmd-ok">متوفر</span></div>'
     +'<div class="pgmd-b"><span class="pgmd-t">'+esc(t)+'</span><span class="pgmd-n">'+esc(m)+'</span>'
     +'<span class="pgmd-p">'+(PRICE_M[t+'|'+m]?'<b>'+PRICE_M[t+'|'+m]+'</b> ر.س / المتر':'السعر عند الطلب')+'</span></div></a>')})});
  types.insertAdjacentHTML('afterend','<div class="pgmd"><div class="pgmd-h"><span>تشكيلتنا</span><h3>موديلاتنا المميزة</h3></div>'
   +'<div class="pgmd-g">'+cards.join('')+'</div>'
   +'<div class="pgmd-more"><a href="?page=catalog" data-pgn="catalog-page">عرض الكتالوج بالكامل <span aria-hidden="true">←</span></a></div></div>');
  var g=cs.querySelector('.pgmd-g');
  if(g)g.addEventListener('click',function(e){var a=e.target.closest('[data-dm]');if(!a)return;e.preventDefault();var q=a.dataset.dm.split('|');S=fresh();S.win[0].layers[0].type=q[0];S.win[0].layers[0].model=q[1];go('color')});
  return true;
}

/* =====================================================================
   الإكسسوارات — الصيغة (ج): شريط بطاقات بصور يتمرّر يمين ويسار
   الصور المحلية تجي من مجلداتك عبر /img/ (للمعاينة فقط؛ وقت النشر نرفعها)
   ===================================================================== */
var ACC_IMG={rings:'https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@cacb6fb/v2/steps/rings.jpg',tape:'https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@cacb6fb/v2/steps/tape.jpg'};
var ACCCSS=""
+".pgac{direction:rtl;margin-top:8px}"
+".pgac-row{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding:4px 2px 14px;scrollbar-width:none;-webkit-overflow-scrolling:touch}.pgac-row::-webkit-scrollbar{display:none}"
+".pgac-c{flex:0 0 44%;max-width:220px;scroll-snap-align:start;display:block;background:#fff;border:1px solid rgba(141,105,4,.1);border-radius:12px;overflow:hidden;text-decoration:none;box-shadow:0 1.5px 3px rgba(0,0,0,.075);transition:transform .25s}"
+"@media(min-width:900px){.pgac-c{flex-basis:200px}}"
+".pgac-c:hover{transform:translateY(-3px)}"
+".pgac-im{aspect-ratio:1/1;background:#F3EEE4;display:flex;align-items:center;justify-content:center;color:#8D6904;overflow:hidden}"
+".pgac-im img{width:100%;height:100%;object-fit:cover;display:block}.pgac-im svg{width:38px;height:38px}"
+"html body .pgac-n{display:block;padding:9px 10px 0;font-size:14px;font-weight:700;color:#1A1A1A!important}"
+".pgac-g{display:block;padding:2px 10px 11px;font-size:12px;color:#8D6904}"
+".pgac-hint{text-align:center;font-size:12px;color:#8D6904;margin:2px 0 0}@media(min-width:900px){.pgac-hint{display:none}}"
+".pgac,.pgac *{font-family:'IBM Plex Sans Arabic',sans-serif!important}";
function accStrip(){
  var cs=document.getElementById('pg-catalog');if(!cs)return false;
  var sub=cs.querySelector('.pg-sub');var grid=sub&&sub.nextElementSibling;
  if(!grid||!grid.classList.contains('pg-grid'))return !!cs.dataset.pgac;
  if(cs.dataset.pgac)return true;cs.dataset.pgac=1;
  if(!document.getElementById('pgac-css')){var st=document.createElement('style');st.id='pgac-css';st.textContent=ACCCSS;document.head.appendChild(st)}
  var cards=[].slice.call(grid.querySelectorAll('a[data-pg-cat]')).filter(function(a){return getComputedStyle(a).display!=='none'&&a.dataset.pgCat!=='tassels'&&a.dataset.pgCat!=='embroidery'});
  var html=cards.map(function(a){
    var cat=a.dataset.pgCat,name=(a.querySelector('h3')||a).textContent.trim(),svg=a.querySelector('svg');
    var acc=(typeof ACCS!=='undefined'?ACCS:[]).filter(function(x){return x[1]===cat})[0];
    var src=ACC_IMG[cat]||(acc&&acc[4]&&typeof PH!=='undefined'&&PH[acc[4]]?U(PH[acc[4]],500):'');
    var im=src?'<img src="'+esc(src)+'" alt="'+esc(name)+'" loading="lazy">':(svg?svg.outerHTML:'');
    return '<a class="pgac-c" href="?page=catalog" data-pgn="catalog-page" data-pg-cat="'+esc(cat)+'"><div class="pgac-im">'+im+'</div><span class="pgac-n">'+esc(name)+'</span><span class="pgac-g">تصفّح ←</span></a>'}).join('');
  var wrap=document.createElement('div');wrap.className='pgac';wrap.innerHTML='<div class="pgac-row">'+html+'</div><p class="pgac-hint">← اسحب لباقي الإكسسوارات</p>';
  grid.parentNode.replaceChild(wrap,grid);
  return true;
}

/* =====================================================================
   ترتيب آخر الصفحة: آراء العملاء ← الخريطة ← «جاهز تغيّر إطلالة بيتك» ← الأسئلة الشائعة
   ===================================================================== */
function pageOrder(){
  var faq=document.getElementById('pg-faq'),ct=document.getElementById('pg-contact');
  if(!faq||!ct)return false;if(faq.dataset.pgo)return true;faq.dataset.pgo=1;
  ct.parentNode.insertBefore(faq,ct.nextSibling);
  return true;
}
/* شريط الثقة (شحن سريع، دفع آمن…) فوق «اختر نوع ستارتك» */
function placeTrust(){
  var t=document.querySelector('.pgt'),c=document.getElementById('pg-catalog');
  if(!t||!c)return false;
  if(t.closest('#pg-trust'))return true;
  var sec=document.createElement('section');sec.className='pg-sec';sec.id='pg-trust';sec.style.cssText='padding:0;margin-top:-26px;position:relative;z-index:2';
  var w=document.createElement('div');w.className='pg-wrap';sec.appendChild(w);
  c.parentNode.insertBefore(sec,c);w.appendChild(t);
  return true;
}

/* =====================================================================
   «جاهز تغيّر إطلالة بيتك» شريط أسود وذهبي + الأسئلة الشائعة عمودين وزر واتساب
   ===================================================================== */
var ENDCSS=""
/* شريط التواصل */
+"html body section#pg-contact{background:#F6F1E9!important;padding:60px 0!important}"
+"html body #pg-contact .pg-pill{background:rgba(160,100,58,.14)!important;color:#A0643A!important;border:0!important}"
+"html body #pg-contact h2{color:#5B4636!important}html body #pg-contact .pg-acc{color:#A0643A!important}"
+"html body #pg-contact p{color:#6E5A4B!important}"
+"html body #pg-contact .pg-cg a{background:#FFFFFF!important;border:1px solid #E3D6C3!important;box-shadow:none!important}"
+"html body #pg-contact .pg-cg a small{color:#7D6A5A!important}html body #pg-contact .pg-cg a b{color:#5B4636!important}"
+"html body #pg-contact .pg-cg a.pgy-wa{border-color:#A0643A!important}html body #pg-contact .pgy-wi{fill:#A0643A!important}"
+"html body #pg-contact .pg-btn-g{background:linear-gradient(180deg,#B0743F,#A0643A)!important;color:#FFFFFF!important;border:0!important}"
/* الأسئلة الشائعة */
+"@media(min-width:640px){html body #pg-faq .pg-faq{display:grid!important;grid-template-columns:1fr 1fr;gap:12px;align-items:start}html body #pg-faq .pg-faq details{margin:0!important}}"
+".pgf-wa{text-align:center;margin-top:26px;direction:rtl}"
+".pgf-wa p{margin:0 0 10px;color:#6B6560;font-size:14.5px}"
+"html body .pgf-wa a{display:inline-flex;align-items:center;gap:8px;padding:12px 28px;border-radius:999px;background:#17703D!important;color:#fff!important;font-weight:700;font-size:15px;text-decoration:none}"
+".pgf-wa svg{width:20px;height:20px;fill:#fff}"
+".pgf-wa,.pgf-wa *{font-family:'IBM Plex Sans Arabic',sans-serif!important}";
function endSecs(){
  var f=document.getElementById('pg-faq');if(!f)return false;
  if(!document.getElementById('pge-css')){var st=document.createElement('style');st.id='pge-css';st.textContent=ENDCSS;document.head.appendChild(st)}
  if(!f.querySelector('.pgf-wa')){
    var box=f.querySelector('.pg-faq');if(!box)return false;
    var wa='https://wa.me/'+CFG.wa+'?text='+encodeURIComponent('السلام عليكم، عندي سؤال عن الستائر');
    box.insertAdjacentHTML('afterend','<div class="pgf-wa"><p>عندك سؤال ثاني؟</p><a href="'+wa+'" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 01-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.8.8-1 1.8-.6 2.9.4 1.1 1.2 2.4 2.7 3.8 1.9 1.7 3.4 2.3 4.5 2.5 1 .2 2-.1 2.5-.8.2-.3.3-.7.2-1l-.4-.2z"/></svg>كلمنا واتساب</a></div>');
  }
  return true;
}

/* =====================================================================
   المصمم — الصيغة (ب): أسود وذهبي + شريط تقدّم فوق
   ===================================================================== */
var PGD_ORDER=['type','model','color','more','install','head','acc','measure','windows','general','info','review'];
var DSKIN=""
+"html body .pgd.pgd{--ink:#5B4636!important;--tx:#6E5A4B!important;--g:#A0643A!important;--gd:#A0643A!important;--gs:#F1E9DD!important;--cr:#FBF8F3!important;--ln:#E3D6C3!important;background:#F6F1E9!important;color:#6E5A4B!important}"
+"html body .pgd .pgd-hero{background:#F6F1E9!important;border:0!important}"
+"html body .pgd h1,html body .pgd h2,html body .pgd h3,html body .pgd b,html body .pgd strong,html body .pgd label{color:#5B4636!important}"
+"html body .pgd .pgd-hero h1 span{color:#A0643A!important}"
+"html body .pgd p,html body .pgd .s,html body .pgd small{color:#6E5A4B!important}"
+"html body .pgd .pgd-hb a,html body .pgd .pgd-hb button{background:transparent!important;border:1.5px solid #A0643A!important;color:#A0643A!important}"
+"html body .pgd .pgd-steps{background:#FFFFFF!important;border-color:#E3D6C3!important}"
+"html body .pgd .pgd-steps div{color:#8F8470!important;background:transparent!important;border-color:#E3D6C3!important}html body .pgd .pgd-steps div i{border:1px solid #E3D6C3}"
+"html body .pgd .pgd-steps div.on,html body .pgd .pgd-steps div[class*=on]{background:#F1E9DD!important;color:#A0643A!important}"
+"html body .pgd .pgd-sub span,html body .pgd .pgd-sub a,html body .pgd .pgd-sub button{background:#FFFFFF!important;border-color:#E3D6C3!important;color:#6E5A4B!important}"
+"html body .pgd .pgd-card,html body .pgd .pgd-side,html body .pgd .pgd-side *:not(svg):not(path){background-color:transparent}"
+"html body .pgd .pgd-card,html body .pgd .pgd-side{background:#FFFFFF!important;border:1px solid #E3D6C3!important;box-shadow:none!important}"
+"html body .pgd .pgd-note{background:#F1E9DD!important;border-color:#E3D6C3!important;color:#A0643A!important}"
+"html body .pgd .pgd-o{background:#FBF8F3!important;border:1px solid #E3D6C3!important;color:#6E5A4B!important}"
+"html body .pgd .pgd-o.on,html body .pgd .pgd-o[aria-pressed=true],html body .pgd .pgd-o[aria-checked=true]{border:2px solid #A0643A!important;background:#F1E9DD!important}"
+"html body .pgd .pgd-ot,html body .pgd .pgd-ot *{color:#5B4636!important}"
+"html body .pgd .pgd-ck{background:#A0643A!important;color:#FFFFFF!important}"
+"html body .pgd input,html body .pgd textarea,html body .pgd select{background:#F6F1E9!important;border:1px solid #E3D6C3!important;color:#5B4636!important}"
+"html body .pgd input::placeholder,html body .pgd textarea::placeholder{color:#7D7363!important}"
+"html body .pgd .pgd-err{color:#F09595!important}"
+"html body .pgd .pgd-nav{background:rgba(246,241,233,.92)!important;border-top:1px solid #E3D6C3!important;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}"
+"html body .pgd .pgd-prev{background:transparent!important;border:1.5px solid #A0643A!important;color:#A0643A!important}"
+"html body .pgd .pgd-next{background:linear-gradient(180deg,#B0743F,#A0643A)!important;color:#FFFFFF!important;border:0!important}"
/* شريط التقدّم */
+".pgd-prog{direction:rtl;margin:14px 0 6px}"
+".pgd-prog .bar{display:flex;gap:4px}.pgd-prog .bar i{flex:1;height:4px;border-radius:4px;background:#E3D6C3}.pgd-prog .bar i.d{background:linear-gradient(90deg,#B0743F,#A0643A)}"
+".pgd-prog .tx{display:flex;justify-content:space-between;font-size:12px;color:#7D6A5A;margin-top:6px;font-family:'IBM Plex Sans Arabic',sans-serif}";
function pgdProg(){
  var d=document.querySelector('.pgd');if(!d)return;
  if(!document.getElementById('pgds-css')){var st=document.createElement('style');st.id='pgds-css';st.textContent=DSKIN;document.head.appendChild(st)}
  var steps=d.querySelector('.pgd-steps');if(!steps)return;
  var k=new URL(location.href).searchParams.get('design')||'type',i=PGD_ORDER.indexOf(k);if(i<0)i=0;
  var p=d.querySelector('.pgd-prog');
  if(!p){p=document.createElement('div');p.className='pgd-prog';steps.parentNode.insertBefore(p,steps.nextSibling)}
  if(p.dataset.k===k)return;p.dataset.k=k;
  p.innerHTML='<div class="bar">'+PGD_ORDER.map(function(_,j){return '<i'+(j<=i?' class="d"':'')+'></i>'}).join('')+'</div><div class="tx"><span>الخطوة '+(i+1)+' من '+PGD_ORDER.length+'</span><span>'+(ST[k]?ST[k].t:'')+'</span></div>';
}
function pgdSkin(){
  if(window.__pgds)return true;window.__pgds=1;
  new MutationObserver(function(){if(document.documentElement.classList.contains('pgd-on'))pgdProg()}).observe(document.body,{childList:true,subtree:true});
  pgdProg();return true;
}

/* =====================================================================
   صور حقيقية في المصمم:
   - الموديل: صورة كتالوج القماش من مجلد «الموديلات»
   - اللون: نفس الصورة بأرقام على كل شريحة + أسهم + أرقام تحت (مثل الحمزاوي)
   - التركيب: صور «مجلد الاكسسوارات» — شكل التفصيل: صور «مجلد الطبقات»
   + تصحيح ألوان المراجعة والأزرار، والعربون يروح للدفع مباشرة
   ===================================================================== */
var MPH={"بلاك أوت|001": {"src": "https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@cacb6fb/v2/models/bo-001.jpg", "x0": 0.1207, "x1": 0.8793, "y0": 0.0406, "y1": 0.9594, "segs": [[0.0, 0.0893], [0.0893, 0.1828], [0.1828, 0.2738], [0.2738, 0.3562], [0.3562, 0.4393], [0.4393, 0.5312], [0.5312, 0.6179], [0.6179, 0.7036], [0.7036, 0.7938], [0.7938, 0.8449], [0.8449, 0.8865], [0.8865, 0.9766], [0.9766, 1.0]], "cols": ["#D5C6B5", "#BDB0A3", "#CCB9A3", "#CAB89F", "#D8C7AC", "#E2CFB4", "#F2DFCC", "#CEBAA6", "#C9B6A4", "#A59183", "#C6B2A8", "#957F73", "#BAADA8"]}, "بلاك أوت|002": {"src": "https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@cacb6fb/v2/models/bo-002.jpg", "x0": 0.1212, "x1": 0.8788, "y0": 0.0407, "y1": 0.9593, "segs": [[0.0, 0.2452], [0.2452, 0.3377], [0.3377, 0.4217], [0.4217, 0.5027], [0.5027, 0.5493], [0.5493, 0.5882], [0.5882, 0.67], [0.67, 0.7441], [0.7441, 0.7746], [0.7746, 0.8342], [0.8342, 0.9114], [0.9114, 1.0]], "cols": ["#CCC2B2", "#DFD5C1", "#D4C9B5", "#DED0B9", "#DED1BB", "#DCCEB9", "#DED1BB", "#E9DAC9", "#C4B4A0", "#E2D2C0", "#C8B5A1", "#CBBBB0"]}, "بلاك أوت|8670": {"src": "https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@cacb6fb/v2/models/bo-8670.jpg", "x0": 0.1212, "x1": 0.8788, "y0": 0.0409, "y1": 0.9591, "segs": [[0.0, 0.1892], [0.1892, 0.2774], [0.2774, 0.3731], [0.3731, 0.4629], [0.4629, 0.5556], [0.5556, 0.6484], [0.6484, 0.7404], [0.7404, 0.8212], [0.8212, 0.9139], [0.9139, 1.0]], "cols": ["#CFC4B5", "#DBD1BD", "#DBD2BD", "#D9C9B2", "#DACEB5", "#CBC1AE", "#E9DDC7", "#DCD1C4", "#C1B2A1", "#CDC2B4"]}, "شفافة|كتان 1100": {"src": "https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@cacb6fb/v2/models/sh-k-1100.jpg", "x0": 0.1212, "x1": 0.8788, "y0": 0.0411, "y1": 0.9589, "segs": [[0.0022, 0.1135], [0.1135, 0.2162], [0.2162, 0.3624], [0.3624, 0.6659], [0.6659, 0.8188], [0.8188, 0.9836]], "cols": ["#D2CBBE", "#CEC2AE", "#DFD2B9", "#E3E2D7", "#BEB5A5", "#B4A691"]}, "شفافة|شيفون 004": {"src": "https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@cacb6fb/v2/models/sh-ch-004.jpg", "x0": 0.1209, "x1": 0.8791, "y0": 0.0409, "y1": 0.9591, "segs": [[0.0087, 0.1478], [0.1478, 0.312], [0.312, 0.5185], [0.5185, 0.6652], [0.6652, 0.862], [0.862, 1.0]], "cols": ["#E9E9DA", "#EAE5D6", "#DDD4C7", "#E7E7DB", "#DAD5C6", "#CDC6B8"]}, "لنن|003": {"src": "https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@cacb6fb/v2/models/ln-003.jpg", "x0": 0.1208, "x1": 0.8792, "y0": 0.0412, "y1": 0.9588, "segs": [[0.0, 0.1474], [0.1474, 0.3231], [0.3231, 0.4936], [0.4936, 0.5308], [0.5308, 0.5679], [0.5679, 0.6731], [0.6731, 0.7051], [0.7051, 0.859], [0.859, 1.0]], "cols": ["#D7D1C3", "#D8D2C1", "#E1DECE", "#C7C1B2", "#B8AE9F", "#C6BCAA", "#BEB4A4", "#BFB19B", "#A19B8F"]}, "لنن|300": {"src": "https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@cacb6fb/v2/models/ln-300.jpg", "x0": 0.1211, "x1": 0.8789, "y0": 0.041, "y1": 0.959, "segs": [[0.0, 0.2041], [0.2041, 0.3943], [0.3943, 0.522], [0.522, 0.6561], [0.6561, 0.7634], [0.7634, 0.8797], [0.8797, 0.9967]], "cols": ["#E5E6E1", "#E4E5DF", "#E0E2D9", "#C4BDAF", "#E3E4DC", "#DEDFD8", "#DADCD3"]}, "لنن|1300": {"src": "https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@cacb6fb/v2/models/ln-1300.jpg", "x0": 0.1206, "x1": 0.8794, "y0": 0.0403, "y1": 0.9597, "segs": [[0.0, 0.1693], [0.1693, 0.3179], [0.3179, 0.3752], [0.3752, 0.4263], [0.4263, 0.4568], [0.4568, 0.5493], [0.5493, 0.7454], [0.7454, 0.7771], [0.7771, 1.0]], "cols": ["#ECECDA", "#DED7C5", "#B3A895", "#C6BAA6", "#C5B9A5", "#C2B7A3", "#C9C3B1", "#ACA594", "#C4BBAD"]}};
(function(){
  Object.keys(MPH).forEach(function(k){var t=k.split('|')[0],m=k.split('|')[1];IMG['model:'+t+':'+m]=MPH[k].src});
  IMG['install:ماصورة']='https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@cacb6fb/v2/steps/rod.jpg';IMG['install:مجرى']='https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@cacb6fb/v2/steps/track.jpg';IMG['install:غير متأكد']='https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@cacb6fb/v2/steps/unsure.jpg';
  IMG['head:شريط']='https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@cacb6fb/v2/steps/tape.jpg';IMG['head:حلقات']='https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@cacb6fb/v2/steps/rings.jpg';IMG['head:كالونات']='https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@cacb6fb/v2/steps/pleat.jpg';IMG['head:ويفي']='https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@cacb6fb/v2/steps/wave.jpg';
})();
/* ألوان الموديل = شرائح صورته */
function mcols(t,m){var x=MPH[t+'|'+m];return x?x.cols.map(function(c,i){return ['لون '+(i+1),c]}):null}
var _pgBody=body;
body=function(){
  var l=cl();
  if(l&&l.type&&l.model){var mc=mcols(l.type,l.model);if(mc)COLORS[l.type]=mc}
  if(cur!=='color'||!MPH[l.type+'|'+l.model])return _pgBody();
  var x=MPH[l.type+'|'+l.model],cc=COLORS[l.type],n=cc.length;
  var idx=Math.max(0,cc.map(function(c){return c[0]}).indexOf(l.color));
  var marks=x.segs.map(function(s,i){return '<button type="button" class="pgcl-m'+(i===idx&&l.color?' on':'')+'" data-sw="لون '+(i+1)+'" style="top:'+((x.y0+s[0]*(x.y1-x.y0))*100)+'%;height:'+((s[1]-s[0])*(x.y1-x.y0)*100)+'%;left:'+(x.x0*100)+'%;right:'+((1-x.x1)*100)+'%"><span>'+(i+1)+'</span></button>'}).join('');
  var prev='لون '+(idx<=0?n:idx),next='لون '+(idx+2>n?1:idx+2);
  return '<div class="pgcl"><div class="pgcl-v"><img src="'+x.src+'" alt="كتالوج موديل '+esc(l.model)+'">'+marks
   +'<button type="button" class="pgcl-a r" data-sw="'+prev+'" aria-label="اللون السابق">›</button><button type="button" class="pgcl-a l" data-sw="'+next+'" aria-label="اللون التالي">‹</button>'
   +'<span class="pgcl-cap">موديل '+esc(l.model)+(l.color?' · '+esc(l.color):'')+'</span></div>'
   +'<div><p class="pgd-hint" style="margin:0 0 12px">اختر رقم اللون من الصورة أو من الأرقام تحت، وبعدها اضغط التالي.</p>'
   +'<div class="pgcl-n">'+cc.map(function(c,i){return '<button type="button" class="pgd-swb'+(l.color===c[0]?' sel':'')+'" data-sw="'+c[0]+'"><i style="background:'+c[1]+'"></i><b>'+(i+1)+'</b></button>'}).join('')+'</div></div></div>';
};
/* العربون/الزيارة: بعد الإضافة نروح للدفع مباشرة بدل السلة */
function pgCheckout(){try{if(window.salla&&salla.cart&&salla.cart.submit)return salla.cart.submit()}catch(e){}location.href=(window.salla&&salla.url&&salla.url.get?salla.url.get('checkout'):'/checkout')}
(function(){var A=window.salla&&salla.cart&&salla.cart.addItem;})();
var PHCSS=""
+".pgcl{display:grid;grid-template-columns:1fr;gap:16px}@media(min-width:900px){.pgcl{grid-template-columns:minmax(0,340px) 1fr}}"
+".pgcl-v{position:relative;border-radius:16px;overflow:hidden;border:1px solid #E3D6C3;background:#fff;max-width:360px;margin:0 auto;width:100%}"
+".pgcl-v img{display:block;width:100%;height:auto}"
+".pgcl-m{position:absolute;border:0;background:transparent;cursor:pointer;padding:0}"
+".pgcl-m span{position:absolute;right:8px;top:50%;transform:translateY(-50%);min-width:26px;height:26px;border-radius:99px;background:rgba(246,241,233,.72);color:#5B4636;font-size:12px;font-weight:700;display:flex;align-items:center;justify-content:center;padding:0 6px}"
+".pgcl-m.on{outline:3px solid #A0643A;outline-offset:-3px;background:rgba(216,180,108,.12)}.pgcl-m.on span{background:#A0643A;color:#FFFFFF}"
+".pgcl-a{position:absolute;top:50%;transform:translateY(-50%);width:40px;height:40px;border-radius:50%;border:0;background:rgba(246,241,233,.75);color:#A0643A;font-size:26px;line-height:1;cursor:pointer}.pgcl-a.r{right:auto;left:auto}"
+".pgcl-a.r{right:44px}.pgcl-a.l{left:10px}"
+".pgcl-cap{position:absolute;bottom:10px;left:10px;right:10px;text-align:center;background:rgba(246,241,233,.8);color:#5B4636;border-radius:99px;padding:6px 10px;font-size:13px}"
+".pgcl-n{display:grid;grid-template-columns:repeat(auto-fill,minmax(52px,1fr));gap:8px}"
+"html body .pgd .pgd-swb{background:#FBF8F3!important;border:1px solid #E3D6C3!important;border-radius:12px!important;padding:6px!important;color:#5B4636!important}"
+"html body .pgd .pgd-swb i{display:block;height:28px;border-radius:8px;margin-bottom:4px}"
+"html body .pgd .pgd-swb.sel{border:2px solid #A0643A!important}"
/* المراجعة والدفع والشارات أوضح */
+"html body .pgd .pgd-rev .wn,html body .pgd .pgd-amt{background:#FBF8F3!important;border:1px solid #E3D6C3!important;box-shadow:none!important}"
+"html body .pgd .pgd-rev h4{color:#A0643A!important}"
+"html body .pgd .pgd-rev .row{border-color:#E9E0D2!important}html body .pgd .pgd-rev .row span{color:#7D6A5A!important}html body .pgd .pgd-rev .row b{color:#5B4636!important}"
+"html body .pgd .pgd-amt strong{color:#5B4636!important}html body .pgd .pgd-amt small,html body .pgd .pgd-amt p{color:#6E5A4B!important}"
+"html body .pgd .pgd-pay{display:none!important}"
+"html body .pgd .pgd-chip,html body .pgd .pgd-dates button{background:#FBF8F3!important;border:1px solid #D6C6AE!important;color:#5B4636!important;font-weight:600!important}"
+"html body .pgd .pgd-chip.sel,html body .pgd .pgd-dates .sel{background:linear-gradient(180deg,#B0743F,#A0643A)!important;color:#FFFFFF!important;border-color:transparent!important}"
+"html body .pgd .pgd-dates button *{color:inherit!important}"
+"html body .pgd .pgd-howto,html body .pgd .pgd-link,html body .pgd .pgd-unit em{background:#FBF8F3!important;border-color:#E3D6C3!important;color:#A0643A!important}"
+"html body .pgd .pgd-howto li{color:#6E5A4B!important}"
+"html body .pgd .pgd-err{background:#2A1517!important;border:1px solid #6B2C2F!important;color:#F4A9A9!important}"
+"html body .pgd .pgd-im{background:#F6F1E9!important}html body .pgd .pgd-im img{object-fit:cover}";
function pgPhotos(){if(document.getElementById('pgph-css'))return true;var s=document.createElement('style');s.id='pgph-css';s.textContent=PHCSS;document.head.appendChild(s);return true}

/* =====================================================================
   المتجر كله أسود وذهبي (آخر طبقة ألوان — تغطي اللي قبلها)
   ===================================================================== */
var K={bg:'#F6F1E9',bg2:'#EFE7DB',card:'#FFFFFF',line:'#E3D6C3',tx:'#6E5A4B',hd:'#5B4636',gold:'#A0643A',g1:'#B0743F',g2:'#A0643A',ink:'#FFFFFF'};
var DARKCSS=""
+"html body,html body .app-inner,html body main{background:"+K.bg+"!important}"
+"html body .pg,html body .pgc{--ink:"+K.hd+"!important;--tx:"+K.tx+"!important;--g:#A0643A!important;--gd:"+K.gold+"!important;--gs:#F1E9DD!important;--cr:"+K.bg2+"!important;--ln:"+K.line+"!important;background:"+K.bg+"!important}"
+"html body section.pg-sec,html body section#pg-how,html body section#pg-catalog,html body section#pg-story,html body section#pg-faq,html body section#pg-areas,html body .pgc{background:"+K.bg+"!important}"
+"html body section#pg-catalog,html body section#pg-areas,html body section#pg-faq{background:"+K.bg2+"!important}"
+"html body .pg h1,html body .pg h2,html body .pg h3,html body .pg h4,html body .pgw-card h3,html body .pgc h1,html body .pgc h2,html body .pgc h3,html body .pgw-head h2,html body .pgw-card h4,html body .pgmd-h h3,html body .pgmd-n,html body .pgac-n{color:"+K.hd+"!important}"
+"html body .pg p,html body .pgc p,html body .pgw-head p,html body .pgw-card p,html body .pgmd-p,html body .pgf-wa p{color:"+K.tx+"!important}"
+"html body .pg-acc,html body .pgc-hero h1 span{color:"+K.gold+"!important}"
+"html body .pg-pill,html body .pgw-badge,html body .pgmd-h span{background:rgba(160,100,58,.12)!important;border:1px solid rgba(160,100,58,.2)!important;color:"+K.gold+"!important}"
+"html body .pg-card,html body .pgw-card,html body .pgmd-c,html body .pgac-c,html body .pg-feat div,html body .pg-faq details,html body .pgc [class*=card],html body #pg-areas .pg-card,html body .pgt>*{background:"+K.card+"!important;border:1px solid "+K.line+"!important;box-shadow:none!important}"
+"html body .pgw-num{color:rgba(160,100,58,.18)!important}"
+"html body .pgw-ic,html body .pg-mi{background:#F1E9DD!important;color:"+K.gold+"!important}"
+"html body .pgmd-im,html body .pgac-im,html body .pg-ph{background:#F1E9DD!important;color:"+K.gold+"!important}"
+"html body .pgmd-t,html body .pgac-g,html body .pg-go,html body .pgac-hint{color:"+K.gold+"!important}"
+"html body .pgmd-p b{color:"+K.hd+"!important}"
+"html body .pg-faq summary{color:"+K.hd+"!important}html body .pg-faq .a{color:"+K.tx+"!important}"
+"html body .pg-chip,html body #pg-areas span[class*=chip],html body #pg-areas .pg-chips span{background:#F1E9DD!important;border:1px solid #D6C6AE!important;color:"+K.hd+"!important;font-weight:600!important}"
+"html body .pg-btn-g,html body .pgw-cta a{background:linear-gradient(180deg,"+K.g1+","+K.g2+")!important;color:"+K.ink+"!important;border:0!important}"
+"html body .pg-btn-w,html body .pgmd-more a,html body .pgc-btn{background:transparent!important;border:1.5px solid "+K.g2+"!important;color:"+K.gold+"!important}"
+"html body .s-block--testimonials,html body .s-block--testimonials *{background-color:transparent}"
+"html body .s-block--testimonials{background:"+K.bg+"!important}html body .s-block--testimonials h2,html body .s-block--testimonials h3,html body .s-block--testimonials p,html body .s-block--testimonials span{color:"+K.hd+"!important}"
+"html body .s-block--testimonials .swiper-slide>*{background:"+K.card+"!important;border:1px solid "+K.line+"!important}"
+"html body footer.store-footer,html body footer.store-footer .store-footer__inner,html body footer.store-footer>*{background:#EDE5D8!important;border-color:"+K.line+"!important}"
+"html body footer.store-footer,html body footer.store-footer p,html body footer.store-footer span,html body footer.store-footer li,html body footer.store-footer h3,html body footer.store-footer h4{color:"+K.tx+"!important}"
+"html body footer.store-footer a,html body footer.store-footer i{color:"+K.gold+"!important}"
+"html body .store-header .top-navbar{background:#EDE5D8!important}";
function darkAll(){if(document.getElementById('pgk2-css'))return true;var s=document.createElement('style');s.id='pgk2-css';s.textContent=DARKCSS;document.head.appendChild(s);
  /* نعيده آخر شي بعد ما تنضاف ستايلات الأقسام */
  [800,2500].forEach(function(t){setTimeout(function(){document.head.appendChild(s)},t)});return true}

/* =====================================================================
   صفحة الكتالوج: أسود وذهبي + صور موديلاتك الحقيقية
   ===================================================================== */
(function(){if(typeof MPH==='undefined'||typeof PIMG==='undefined')return;Object.keys(MPH).forEach(function(k){PIMG[k]=MPH[k].src})})();
var CATCSS=""
+"html body .pgc{background:#F6F1E9!important}"
+"html body .pgc .pgc-hero{position:relative;background-color:#F6F1E9!important}"
+"html body .pgc .pgc-hov{background:linear-gradient(180deg,rgba(246,241,233,.78),rgba(246,241,233,.9))!important;opacity:1!important}"
+"html body .pgc .pgc-hero h1{color:#5B4636!important}html body .pgc .pgc-hero h1 span{color:#A0643A!important}"
+"html body .pgc .pgc-hero p,html body .pgc .pgc-bc,html body .pgc .pgc-bc a{color:#6E5A4B!important}"
+"html body .pgc .pgc-tab{background:#FFFFFF!important;border:1px solid #D6C6AE!important;color:#5B4636!important;font-weight:600!important}"
+"html body .pgc .pgc-tab.on,html body .pgc .pgc-tab[aria-selected=true],html body .pgc .pgc-tab.sel{background:linear-gradient(180deg,#B0743F,#A0643A)!important;color:#FFFFFF!important;border-color:transparent!important}"
+"html body .pgc .pgc-tab *{color:inherit!important}"
+"html body .pgc .pgc-bar input{background:#FFFFFF!important;border:1px solid #E3D6C3!important;color:#5B4636!important}"
+"html body .pgc .pgc-bar input::placeholder{color:#7D7363!important}html body .pgc .pgc-cnt{color:#7D6A5A!important}"
+"html body .pgc .pgc-c{background:#FFFFFF!important;border:1px solid #E3D6C3!important;box-shadow:none!important}"
+"html body .pgc .pgc-c h3,html body .pgc .pgc-c b{color:#5B4636!important}html body .pgc .pgc-c p,html body .pgc .pgc-c small{color:#6E5A4B!important}"
+"html body .pgc .pgc-im{background:#F1E9DD!important}html body .pgc .pgc-im img{object-fit:cover;object-position:center 30%}"
+"html body .pgc .pgc-bd{background:rgba(246,241,233,.8)!important;color:#A0643A!important;border:0!important}"
+"html body .pgc .pgc-c .pgc-btn,html body .pgc .pgc-c a.pgc-btn{background:transparent!important;border:1.5px solid #A0643A!important;color:#A0643A!important}"
+"html body .pgc .pgc-lnk{color:#A0643A!important}"
+"html body .pgc .pgc-ic{background:#F1E9DD!important;color:#A0643A!important}"
+"html body .pgc .pgc-cta{background:#FFFFFF!important;border:1px solid #E3D6C3!important}"
+"html body .pgc .pgc-cta h2{color:#5B4636!important}html body .pgc .pgc-cta p{color:#6E5A4B!important}"
+"html body .pgc .pgc-empty{color:#6E5A4B!important}";
function catDark(){if(document.getElementById('pgcd-css'))return true;var s=document.createElement('style');s.id='pgcd-css';s.textContent=CATCSS;document.head.appendChild(s);[900,2600].forEach(function(t){setTimeout(function(){document.head.appendChild(s)},t)});return true}

/* =====================================================================
   تحسينات من أداة impeccable (فحص `impeccable detect`):
   - الأيقونة بدون مربع فوق العنوان
   - بطاقة الـ40 سنة داكنة (كان فيها كلام فاتح على فاتح) وبدون نص متدرّج
   - عناوين متوازنة وفقرات بدون كلمة يتيمة
   ===================================================================== */
var POLCSS=""
+"html body .pgw-ic{background:transparent!important;width:auto!important;height:auto!important;margin-bottom:12px!important;border-radius:0!important;justify-content:flex-start!important}"
+"html body .pgw-ic svg{width:34px!important;height:34px!important}"
+"html body .pgw-num{color:rgba(160,100,58,.6)!important}"
+"html body #pg-story .pg-badge{background:#FFFFFF!important;border:1px solid #E3D6C3!important;box-shadow:none!important}"
+"html body #pg-story .pg-badge b{background:none!important;-webkit-background-clip:border-box!important;background-clip:border-box!important;-webkit-text-fill-color:#A0643A!important;color:#A0643A!important}"
+"html body #pg-story .pg-badge span,html body #pg-story .pg-badge em{color:#5B4636!important}"
+"html body .pgt-i,html body .pgt>*{background:#FFFFFF!important;border:1px solid #E3D6C3!important;box-shadow:none!important}html body .pgt-i svg,html body .pgt-i i{color:#A0643A!important}"
+"html body .pgt b,html body .pgt-i b{color:#5B4636!important}html body .pgt span,html body .pgt small{color:#6E5A4B!important}"
+"html body *{-webkit-background-clip:border-box}"
+"html body h1,html body h2,html body h3{text-wrap:balance}"
+"html body #mobile-menu,html body #mobile-menu *{color:#6E5A4B!important}"
+"html body .store-header .s-cart-summary-total,html body .store-header .s-cart-summary-content,html body .store-header .s-cart-summary-content *{color:#5B4636!important}"
+"html body #pg-trust .pgt{outline:0!important;border:0!important;background:transparent!important;padding:0!important}html body #pg-trust .pgt>*{outline:0}"
+"html body #pg-how{padding-bottom:30px!important}"
+"html:not(.pgk-home):not(.pgd-on):not(.pgc-on):not(.pgp-on) body:not(.index),html:not(.pgk-home):not(.pgd-on):not(.pgc-on):not(.pgp-on) body:not(.index) .app-inner,html:not(.pgk-home):not(.pgd-on):not(.pgc-on):not(.pgp-on) body:not(.index) main,html:not(.pgk-home):not(.pgd-on):not(.pgc-on):not(.pgp-on){background:#fff!important}"
+"html body #reorder-section h2,html body #reorder-section .s-block__title,html body #reorder-section .s-block__display-all{color:#5B4636!important}"
+"html body p,html body li{text-wrap:pretty}";
function polish(){if(document.getElementById('pgpl-css'))return true;var s=document.createElement('style');s.id='pgpl-css';s.textContent=POLCSS;document.head.appendChild(s);[900,2600].forEach(function(t){setTimeout(function(){document.head.appendChild(s)},t)});return true}

/* =====================================================================
   بطاقة الـ40 سنة: بدون خلفية الستارة، لوجو شفاف بنص أبيض
   + فوتر جديد مستقل (مو مربوط بسلة): روابط، تواصل، سياسة الاستبدال
   ===================================================================== */
var LOGO_V='https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@c304a5f/v2/logo-vertical-dark.png';
var STCSS=""
+"html body #pg-story .pg-badge{background:#FBF8F3!important;background-image:none!important;border:1px solid #E3D6C3!important;box-shadow:none!important;padding:48px 24px 40px!important}"
+"html body #pg-story .pg-badge::before,html body #pg-story .pg-badge::after,html body #pg-story .pg-badge .pgy-dr{display:none!important;background:none!important}"
+"html body #pg-story .pg-badge b{font-size:78px!important;line-height:1!important;color:#A0643A!important}"
+"html body #pg-story .pg-badge span{display:block;margin-top:14px;font-size:17px;font-weight:700;color:#5B4636!important}"
+"html body #pg-story .pg-badge em{display:block;margin-top:6px;font-style:normal;font-size:14px;color:#6E5A4B!important}"
+"html body #pg-story .pgl-img{display:block;width:70%;max-width:300px;height:auto;margin:34px auto 0;border-radius:0;box-shadow:none}"
+"html body .pgy-logo{display:none!important}";
function storyCard(){
  var st=document.getElementById('pg-story');if(!st)return false;
  if(!document.getElementById('pgst-css')){var c=document.createElement('style');c.id='pgst-css';c.textContent=STCSS;document.head.appendChild(c)}
  var bd=st.querySelector('.pg-badge');if(!bd)return false;
  var im=bd.querySelector('.pgl-img');
  if(!im){im=document.createElement('img');im.className='pgl-img';bd.appendChild(im)}
  if(im.getAttribute('src')!==LOGO_V){im.removeAttribute('srcset');im.src=LOGO_V;im.alt='شركة باريس التجارية'}
  var em=bd.querySelector('em');if(em&&/جاليري/.test(em.textContent))em.textContent=em.textContent.replace('باريس جاليري','باريس');
  return true;
}

var FTCSS=""
+"html body footer.store-footer{display:none!important}"
+".pgft{background:#EDE5D8;border-top:1px solid #E3D6C3;direction:rtl;color:#6E5A4B;font-family:'IBM Plex Sans Arabic',sans-serif;padding:52px 0 0}"
+".pgft-in{max-width:1200px;margin:0 auto;padding:0 20px;display:grid;grid-template-columns:1fr;gap:34px}"
+"@media(min-width:900px){.pgft-in{grid-template-columns:1.4fr 1fr 1fr}}"
+".pgft img{height:72px;width:auto;display:block;margin-bottom:14px}"
+".pgft p{margin:0 0 10px;line-height:1.9;font-size:14.5px;color:#6E5A4B}"
+"html body .pgft h3{color:#5B4636;font-size:16px;font-weight:700;margin:0 0 14px}"
+".pgft ul{list-style:none;margin:0;padding:0}.pgft li{margin:0 0 9px}"
+"html body .pgft a,html body .pgft button.lk{color:#A0643A;text-decoration:none;font-size:14.5px;background:none;border:0;padding:0;cursor:pointer;font-family:inherit}"
+"html body .pgft a:hover,html body .pgft button.lk:hover{color:#A0643A}"
+".pgft-cl{list-style:none;margin:0;padding:0;display:grid;gap:16px}"
+".pgft-ct{display:flex;align-items:center;gap:14px}"
+".pgft-ci{flex:none;width:48px;height:48px;border-radius:50%;background:rgba(160,100,58,.2);border:1.5px solid rgba(160,100,58,.6);color:#F6DC9A;box-shadow:0 0 0 4px rgba(160,100,58,.07);display:flex;align-items:center;justify-content:center}"
+".pgft-ci svg{width:24px;height:24px;stroke-width:1.9}"
+".pgft-ct b{display:block;color:#5B4636;font-size:15px;font-weight:700;margin-bottom:2px}"
+".pgft-ct div>span,html body .pgft-ct a{display:block;font-size:16px;color:#6E5A4B;font-weight:600;text-decoration:none;letter-spacing:.2px}"
+"html body .pgft-ct a:hover{color:#A0643A}"
+".pgft-reg{display:flex;gap:28px;flex-wrap:wrap;margin-top:6px;padding-top:14px;border-top:1px solid #231D13}"
+".pgft-reg small{display:block;font-size:13px;color:#7D6A5A;margin-bottom:2px}.pgft-reg b{font-size:17px;color:#5B4636;font-weight:700;letter-spacing:.3px}"
+".pgft-pay{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-bottom:14px}"
+".pgft-pay span{background:#fff;border-radius:10px;width:58px;height:40px;display:flex;align-items:center;justify-content:center;padding:5px}"
+".pgft-pay img{max-width:100%;max-height:100%;height:auto;margin:0;display:block;object-fit:contain}"
+".pgft .tax{font-size:13px;color:#7D6A5A}.pgft .tax b{color:#5B4636}"
+".pgft-c{margin-top:34px;border-top:1px solid #231D13;padding:16px 20px;text-align:center;font-size:13px;color:#8F8470}"
+".pgpol{position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.72);display:none;align-items:center;justify-content:center;padding:16px;direction:rtl}"
+".pgpol.on{display:flex}"
+".pgpol-b{background:#FBF8F3;border:1px solid #E3D6C3;border-radius:16px;max-width:720px;width:100%;max-height:84vh;display:flex;flex-direction:column;overflow:hidden}"
+".pgpol-h{display:flex;justify-content:space-between;align-items:center;padding:16px 20px;border-bottom:1px solid #E3D6C3}"
+"html body .pgpol-h h3{margin:0;color:#5B4636;font-size:18px}"
+".pgpol-h button{background:linear-gradient(180deg,#B0743F,#A0643A);border:0;border-radius:10px;width:38px;height:38px;color:#FFFFFF;font-size:18px;cursor:pointer}"
+".pgpol-t{padding:18px 20px;overflow:auto;color:#6E5A4B;font-size:14.5px;line-height:2;white-space:pre-line}";
function ftLink(id,t){return '<li><a href="#'+id+'" data-pgn="'+id+'">'+t+'</a></li>'}
function newFooter(){
  if(document.querySelector('.pgft'))return true;
  var old=document.querySelector('footer.store-footer');if(!old)return false;
  if(!document.getElementById('pgft-css')){var c=document.createElement('style');c.id='pgft-css';c.textContent=FTCSS;document.head.appendChild(c)}
  var wa='https://wa.me/'+CFG.wa+'?text='+encodeURIComponent('السلام عليكم، أبي أستفسر عن الستائر');
  var f=document.createElement('footer');f.className='pgft';
  f.innerHTML='<div class="pgft-in">'
   +'<div><img src="https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@c304a5f/v2/logo-horizontal-dark.png" alt="شركة باريس التجارية"><p>شركة باريس التجارية، أكثر من 40 سنة في تفصيل الستائر والأقمشة. نفصّل لك على مقاس شبابيكك ونركّبها لين بيتك في المنطقة الشرقية.</p><div class="pgft-reg"><div><small>السجل التجاري</small><b dir="ltr">2050112500</b></div><div><small>الرقم الضريبي</small><b dir="ltr">310721218300003</b></div></div></div>'
   +'<div><h3>روابط مهمة</h3><ul>'+ftLink('pg-faq','اعرف قبل ما تشتري')+'<li><a href="?design=type">صمّم ستارتك</a></li><li><a href="?design=general">احجز زيارة منزلية</a></li><li><a href="?page=return" data-pp="return">سياسة الاستبدال والاسترجاع</a></li><li><a href="?page=privacy" data-pp="privacy">سياسة الاستخدام والخصوصية</a></li></ul></div>'
   +'<div><h3>تواصل معنا</h3><ul class="pgft-cl"><li class="pgft-ct"><span class="pgft-ci"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.6"/></svg></span><div><b>موقعنا</b><span>الدمام · الخبر · الظهران · القطيف</span></div></li><li class="pgft-ct"><span class="pgft-ci"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/></svg></span><div><b>رقم الهاتف</b><a href="tel:+'+CFG.wa+'" dir="ltr">+966 55 356 2193</a></div></li><li class="pgft-ct"><span class="pgft-ci"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a9 9 0 00-7.8 13.5L3 21l4.6-1.2A9 9 0 1012 3z"/><path d="M8.5 8.5c0 3 3 6 6 6l1.3-1.3-2-1-1 .7a4 4 0 01-2-2l.7-1-1-2z"/></svg></span><div><b>واتساب</b><a href="'+wa+'" target="_blank" rel="noopener" dir="ltr">+966 55 356 2193</a></div></li><li class="pgft-ct"><span class="pgft-ci"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg></span><div><b>البريد الإلكتروني</b><a href="mailto:paristrade.dmm@gmail.com" dir="ltr">paristrade.dmm@gmail.com</a></div></li><li class="pgft-ct"><span class="pgft-ci"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg></span><div><b>مواعيد الزيارة</b><span>من السبت إلى الخميس</span><span>صباحاً ومساءً</span></div></li></ul></div>'
   +'</div><div class="pgft-c"><div class="pgft-pay">'+['tabby_installment_mini|تابي','apple_pay_mini|Apple Pay','stc_pay_mini|STC Pay','bank_mini|تحويل بنكي','credit_card_mini|فيزا وماستركارد','mada_mini|مدى'].map(function(x){var q=x.split('|');return '<span><img src="https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@cacb6fb/v2/pay/'+q[0]+'.png" alt="'+q[1]+'" title="'+q[1]+'" loading="lazy"></span>'}).join('')+'</div><div>جميع الحقوق محفوظة | 2026 شركة باريس التجارية</div></div>';
  old.parentNode.insertBefore(f,old);
  return true;
}

/* نص الواجهة: «خبرة أكثر من 40 سنة» بدل «باريس · منذ أكثر من 40 سنة» */
function kickerText(){
  var RE=/باريس\s*(جاليري)?\s*[·•]\s*منذ أكثر من 40 سنة/;
  function fix(){var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n,L=[];while((n=w.nextNode())){if(RE.test(n.nodeValue))L.push(n)}L.forEach(function(x){x.nodeValue=x.nodeValue.replace(RE,'خبرة أكثر من 40 سنة')})}
  fix();var tm=0;new MutationObserver(function(){clearTimeout(tm);tm=setTimeout(fix,120)}).observe(document.body,{childList:true,subtree:true});
  return true;
}

/* =====================================================================
   البحث الجديد (بدل بحث سلة) + إزالة زر اللغة والعملة العلوي (محذوفين مؤقتاً، نرجّعهم لما تقول)
   ===================================================================== */
var SRCSS=""
+"html body .store-header .s-localization-modal-trigger-btn,html body .store-header salla-localization-modal,html body .store-header .s-search-placeholder-wrapper,html body .store-header salla-search{display:none!important}"
+".pgs{position:relative;flex:1;min-width:0;max-width:520px;margin:0 auto;direction:rtl}"
+".pgs input{width:100%;box-sizing:border-box;height:42px;border-radius:999px;border:1.5px solid rgba(216,180,108,.3);background:#FFFFFF;color:#5B4636;padding:0 44px 0 16px;font-size:15px;font-family:'IBM Plex Sans Arabic',sans-serif;outline:none}"
+".pgs input::placeholder{color:#7D6A5A}.pgs input:focus{border-color:#A0643A;background:rgba(255,255,255,.1)}"
+"html body .store-header .top-navbar,html body .store-header .top-navbar>*,html body .store-header .top-navbar .inner{background:#EDE5D8!important;border-color:#E3D6C3!important}"
+"html body .store-header .pgs input{background:#FFFFFF!important;color:#5B4636!important;border:1.5px solid rgba(216,180,108,.3)!important}"
+"html body .store-header .top-navbar{position:relative!important;z-index:90!important;overflow:visible!important}html body .store-header #mainnav{position:relative;z-index:1}html body .store-header .top-navbar *{overflow:visible}"
+".pgs svg{position:absolute;right:14px;top:50%;transform:translateY(-50%);width:18px;height:18px;color:#A0643A;pointer-events:none}"
+".pgs-dd{position:absolute;top:calc(100% + 8px);left:0;right:0;background:#FBF8F3;border:1px solid #E3D6C3;border-radius:14px;box-shadow:0 18px 40px rgba(0,0,0,.5);overflow:hidden;display:none;z-index:200}"
+".pgs-dd.on{display:block}"
+".pgs-dd h6{margin:0;padding:10px 14px 4px;font-size:12px;font-weight:600;color:#8F8470}"
+"html body .pgs-dd button{display:flex;align-items:center;gap:12px;width:100%;text-align:right;background:none;border:0;padding:10px 14px;color:#5B4636;font-size:14.5px;font-family:'IBM Plex Sans Arabic',sans-serif;cursor:pointer}"
+".pgs-dd button:hover,.pgs-dd button.hl{background:#F1E9DD}"
+".pgs-dd img{width:38px;height:38px;border-radius:8px;object-fit:cover;flex:none}"
+".pgs-dd small{margin-right:auto;color:#A0643A;font-size:12.5px}"
+"@media(max-width:1100px){.pgs-top{width:100%}}";
var SR_TYPES=[['bo','ستائر بلاك أوت','تحجب الضوء بالكامل'],['sh','ستائر شفافة','نور ناعم وخصوصية'],['li','ستائر لنن','قماش طبيعي وأناقة هادية']];
function doSearch(cat,q){
  var H=document.documentElement.classList;
  if(typeof openCat==='function'){openCat(cat||'all');if(q){cq=q;var i=pcr&&pcr.querySelector('[data-cq]');if(i)i.value=q;grid()}}
  var d=document.querySelector('.pgs-dd');if(d)d.classList.remove('on');
}
function searchBox(){
  var h=document.querySelector('.store-header');if(!h)return false;
  var ex=h.querySelector('.pgs');if(ex){unhide(ex);return true}
  /* المربع لازم يكون خارج salla-search (مخفي)، وإلا يطلع الشريط فاضي */
  var anchor=h.querySelector('salla-search')||h.querySelector('.s-search-placeholder-wrapper');
  if(!document.getElementById('pgsr-css')){var c=document.createElement('style');c.id='pgsr-css';c.textContent=SRCSS;document.head.appendChild(c)}
  var box=document.createElement('div');box.className='pgs';
  box.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg><input type="search" placeholder="ابحث عن ستائر أو قماش..." aria-label="بحث" autocomplete="off"><div class="pgs-dd"></div>';
  var tn=h.querySelector('.top-navbar .inner,.top-navbar');
  if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(box,anchor);else if(tn)tn.appendChild(box);else return false;
  wireSearch(box);unhide(box);
  /* سلة تعيد بناء الهيدر أحياناً بعد التحميل: نعيد الفحص */
  [800,2500,6000].forEach(function(t){setTimeout(function(){unhide(box)},t)});
  return true;
}
function unhide(box){var s=box.closest('salla-search,.s-search-placeholder-wrapper');if(s&&s.parentNode)s.parentNode.insertBefore(box,s)}
function wireSearch(box){
  var inp=box.querySelector('input'),dd=box.querySelector('.pgs-dd');
  function render(q){
    q=(q||'').trim();var out='';
    var types=SR_TYPES.filter(function(t){return !q||t[1].indexOf(q)>-1||(t[0]==='bo'&&/بلاك|اوت|أوت/.test(q))||(t[0]==='sh'&&/شفاف|شيفون|كتان/.test(q))||(t[0]==='li'&&/لنن|لينن/.test(q))||/ستائر|ستاير|قماش|اقمشة|أقمشة/.test(q)});
    if(!types.length&&q)types=[];
    out+='<h6>'+(q?'أنواع الستائر':'ابحث في')+'</h6>'+types.map(function(t){return '<button type="button" data-sc="'+t[0]+'">'+t[1]+'<small>'+t[2]+'</small></button>'}).join('');
    var ms=[];Object.keys(MODELS).forEach(function(t){MODELS[t].forEach(function(m,i){if(q&&(m.indexOf(q)>-1||('موديل '+m).indexOf(q)>-1))ms.push([t,m,i])})});
    if(ms.length)out+='<h6>موديلات</h6>'+ms.slice(0,5).map(function(x){var im=(typeof PIMG!=='undefined'&&PIMG[x[0]+'|'+x[1]])||'';return '<button type="button" data-sm="'+esc(x[0]+'|'+x[1])+'">'+(im?'<img src="'+esc(im)+'" alt="">':'')+'موديل '+esc(x[1])+'<small>'+esc(x[0])+'</small></button>'}).join('');
    if(q)out+='<h6>أو</h6><button type="button" data-sq="'+esc(q)+'">ابحث في الكتالوج عن «'+esc(q)+'»</button>';
    dd.innerHTML=out;dd.classList.add('on');
  }
  inp.addEventListener('focus',function(){render(inp.value)});
  inp.addEventListener('input',function(){render(inp.value)});
  inp.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();var q=inp.value.trim();var t=SR_TYPES.filter(function(t){return t[1]===q})[0];doSearch(t?t[0]:'all',t?'':q)}if(e.key==='Escape')dd.classList.remove('on')});
  dd.addEventListener('mousedown',function(e){e.preventDefault()});
  dd.addEventListener('click',function(e){
    var a=e.target.closest('[data-sc]'),b=e.target.closest('[data-sm]'),c=e.target.closest('[data-sq]');
    if(a){doSearch(a.dataset.sc,'');inp.value=''}
    else if(b){var p=b.dataset.sm.split('|');openCat(p[0]==='بلاك أوت'?'bo':p[0]==='شفافة'?'sh':'li');cq=p[1];var i2=pcr&&pcr.querySelector('[data-cq]');if(i2)i2.value=p[1];grid();dd.classList.remove('on')}
    else if(c){doSearch('all',c.dataset.sq)}
  });
  document.addEventListener('click',function(e){if(!box.contains(e.target))dd.classList.remove('on')});
}

/* بحث منبثق من أيقونة الهيدر: يشتغل حتى لو الشريط العلوي انطوى بعد التمرير */
var POPCSS=".pgs-pop{position:fixed;top:68px;left:50%;transform:translateX(-50%);width:min(560px,calc(100vw - 20px));z-index:310;display:none;direction:rtl}.pgs-pop.on{display:block}.pgs-pop .pgs{max-width:none;margin:0}.pgs-pop .pgs input{height:48px}.pgs-pop .pgs-dd{position:static;margin-top:8px;max-height:60vh;overflow:auto}";
function searchPop(){
  var u=document.querySelector('.store-header .pgu');if(!u)return false;if(document.querySelector('.pgs-pop'))return true;
  if(!document.getElementById('pgpop-css')){var c=document.createElement('style');c.id='pgpop-css';c.textContent=POPCSS;document.head.appendChild(c)}
  var btn=document.createElement('button');btn.type='button';btn.className='pgu-b';btn.setAttribute('aria-label','بحث');
  btn.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>';
  u.insertBefore(btn,u.firstChild);
  var pop=document.createElement('div');pop.className='pgs-pop';
  var box=document.createElement('div');box.className='pgs';
  box.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg><input type="search" placeholder="ابحث عن ستائر أو قماش..." aria-label="بحث" autocomplete="off"><div class="pgs-dd"></div>';
  pop.appendChild(box);document.body.appendChild(pop);wireSearch(box);
  btn.addEventListener('click',function(e){e.stopPropagation();var on=pop.classList.toggle('on');if(on){var i=box.querySelector('input');i.focus();i.dispatchEvent(new Event('focus'))}});
  document.addEventListener('click',function(e){if(!pop.contains(e.target)&&!btn.contains(e.target))pop.classList.remove('on')});
  pop.addEventListener('click',function(e){if(e.target.closest('[data-sc],[data-sm],[data-sq]'))setTimeout(function(){pop.classList.remove('on')},50)});
  window.addEventListener('scroll',function(){pop.classList.remove('on')},{passive:true});
  return true;
}

/* =====================================================================
   صفحات جديدة مستقلة (بدون سلة): طلباتي، طلبات بانتظار الدفع، قائمة الأمنيات،
   حسابي، السلة، سياسة الاستبدال والاسترجاع، سياسة الخصوصية، شروط الاستخدام.
   + قائمة الحساب الجديدة (بدون إشعارات وإعدادات) + أيقونة السلة.
   البيانات تُحفظ بالمتصفح (localStorage) للتجربة؛ وقت الربط تجي من سلة.
   ===================================================================== */
var PGLS='pgdata';
function pgdb(){try{return JSON.parse(localStorage.getItem(PGLS)||'{}')}catch(e){return {}}}
function pgput(o){try{localStorage.setItem(PGLS,JSON.stringify(o))}catch(e){}}
function pgUser(){var d=pgdb(),u=d.user||{};var s=(typeof S!=='undefined'&&S)||{};return {name:u.name||s.name||'',email:u.email||s.email||'',mobile:u.mobile||s.mobile||''}}
function pgWish(){return pgdb().wish||[]}
function pgSVG(p,w){return '<svg viewBox="0 0 24 24" width="'+(w||20)+'" height="'+(w||20)+'" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>'}
var IC={bag:'<path d="M5 8h14l-1 12H6z"/><path d="M9 8a3 3 0 016 0"/>',box:'<path d="M3 8l9-5 9 5v8l-9 5-9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',heart:'<path d="M12 20s-7-4.5-9-9.5C1.5 6 5.5 3.5 8.5 5.5c1.5 1 2.5 2.5 3.5 2.5s2-1.5 3.5-2.5C18.5 3.5 22.5 6 21 10.5c-2 5-9 9.5-9 9.5z"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',out:'<path d="M9 21H5V3h4M16 17l5-5-5-5M21 12H9"/>'};

/* ---------- نصوص السياسات (صياغة جديدة، تُراجع من صاحب المتجر قبل النشر) ---------- */
var POL={
 'return':{t:'سياسة الاستبدال والاسترجاع',u:'آخر تحديث: 2026',s:[
  ['المنتجات الجاهزة','يحق لك استبدال المنتج الجاهز خلال 7 أيام من تاريخ الاستلام بشرط أن يكون بحالته الأصلية وغير مستخدم، ومعه تغليفه. نعاين المنتج قبل الاستبدال للتأكد من سلامته.'],
  ['الستائر المفصّلة على المقاس','الستارة اللي تُفصّل على مقاس شباكك ما تُسترجع بعد بدء التفصيل، لأنها تُصنع لك أنت. وإذا وصلتك بعيب في الصناعة أو القماش، أو بمقاس يخالف المقاس المعتمد في الطلب، نصلحها أو نعيد تفصيلها بدون أي تكلفة عليك.'],
  ['الزيارة المنزلية','زيارة المعاينة مجانية، بدون أي رسوم.'],
  ['كيف تطلب الاستبدال','كلمنا على واتساب أو الجوال، وأرسل رقم طلبك وصور توضح المشكلة، ونرد عليك لين نرتب معك الاستبدال أو الإصلاح.'],
  ['استرداد المبلغ','إذا انقبل الاسترجاع، نرجّع المبلغ بنفس طريقة الدفع اللي استخدمتها، حسب مدة البنك أو بوابة الدفع.']]},
 'privacy':{t:'سياسة الخصوصية',u:'آخر تحديث: 2026',s:[
  ['وش نجمع من بياناتك','اسمك، بريدك الإلكتروني، رقم جوالك، مدينتك وعنوانك، وتفاصيل التصميم والمقاسات اللي تدخلها. نحتاجها عشان نجهز طلبك ونتواصل معك.'],
  ['كيف نستخدمها','لتأكيد الزيارة والطلب، وترتيب التفصيل والتركيب، وخدمة العملاء. ما نستخدمها لأي غرض ثاني بدون موافقتك.'],
  ['المشاركة مع غيرنا','ما نبيع بياناتك ولا نشاركها، إلا مع جهات تنفيذ الطلب اللازمة مثل الشحن والدفع، وبالقدر المطلوب فقط.'],
  ['الحفظ والأمان','نحفظ بياناتك بأنظمة محمية، ونحتفظ بها المدة اللازمة لتنفيذ الطلب والخدمة بعد البيع.'],
  ['حقوقك','تقدر تطلب نشوف بياناتك أو نعدّلها أو نحذفها في أي وقت عن طريق التواصل معنا.']]},
 'terms':{t:'شروط الاستخدام',u:'آخر تحديث: 2026',s:[
  ['القبول','باستخدامك للمتجر وطلبك منه أنت توافق على هذي الشروط.'],
  ['الأسعار والتسعير','أسعار القماش تُعرض بالمتر، والسعر النهائي يتحدد بعد أخذ المقاسات واختيار الموديل والإكسسوارات. نرسل لك عرض سعر واضح قبل التنفيذ.'],
  ['حجز الزيارة','الزيارة المنزلية متاحة من السبت إلى الخميس صباحاً أو مساءً في المنطقة الشرقية، ويتم تأكيد الموعد معك.'],
  ['الدفع','تدفع قيمة طلبك كاملة، وزيارة الفني مجانية، وتختار طريقة الدفع (تحويل بنكي أو Apple Pay أو تابي).'],
  ['الملكية الفكرية','المحتوى والصور والشعار ملك لشركة باريس التجارية ولا يجوز استخدامها بدون إذن.'],
  ['التواصل','لأي استفسار كلمنا على واتساب أو الجوال المذكور أسفل الصفحة.']]}
};

/* ---------- الصفحات ---------- */
function pgEmpty(ic,t,d,btn){return '<div class="pgp-e">'+pgSVG(IC[ic],34)+'<h3>'+t+'</h3><p>'+d+'</p>'+(btn||'')+'</div>'}
function pgBtn(href,t){return '<a class="pgp-b" href="'+href+'">'+t+'</a>'}
function modelCard(k){var q=k.split('|'),im=(typeof MPH!=='undefined'&&MPH[k]&&MPH[k].src)||'';return '<a class="pgp-m" href="?design=color" data-dm="'+esc(k)+'"><div>'+(im?'<img src="'+esc(im)+'" alt="">':'')+'</div><b>'+esc(q[1])+'</b><small>'+esc(q[0])+'</small><button type="button" class="pgp-x" data-unwish="'+esc(k)+'" aria-label="إزالة">✕</button></a>'}
var PGP_PAGES={
 orders:{t:'طلباتي',r:function(){var o=pgdb().orders||[];return o.length?'<div class="pgp-l">'+o.map(function(x){return '<div class="pgp-r"><b>طلب '+esc(x.id||'')+'</b><span>'+esc(x.d||'')+'</span></div>'}).join('')+'</div>':pgEmpty('box','ما عندك طلبات للحين','طلباتك المؤكدة تظهر هنا مع حالتها.',pgBtn('?design=type','صمّم ستارتك'))}},
 pending:{t:'طلبات بانتظار الدفع',r:function(){var o=pgdb().pending||[];return o.length?'<div class="pgp-l">'+o.map(function(x){return '<div class="pgp-r"><b>'+esc(x.t||'طلب')+'</b><span>'+esc(x.d||'')+'</span>'+pgBtn('/checkout','أكمل الدفع')+'</div>'}).join('')+'</div>':pgEmpty('clock','ما عندك طلبات بانتظار الدفع','أي طلب ما اكتمل دفعه يظهر هنا وتكمله من نفس المكان.')}},
 wishlist:{t:'قائمة الأمنيات',r:function(){var w=pgWish();return w.length?'<div class="pgp-g">'+w.map(modelCard).join('')+'</div>':pgEmpty('heart','قائمة أمنياتك فاضية','اضغط على القلب في أي موديل عشان تحفظه هنا.',pgBtn('?page=catalog','تصفّح الكتالوج'))}},
 cart:{t:'السلة',r:function(){var c=pgdb().cart||[];return c.length?'<div class="pgp-l">'+c.map(function(x,i){return '<div class="pgp-r"><b>'+esc(x.t)+'</b><span>'+esc(x.d||'')+'</span><button type="button" class="pgp-x2" data-rmcart="'+i+'">حذف</button></div>'}).join('')+'</div>'+pgBtn('/checkout','إتمام الطلب'):pgEmpty('bag','السلة فاضية','المنتجات اللي تضيفها تظهر هنا.',pgBtn('?page=catalog','تصفّح الكتالوج'))}},
 account:{t:'حسابي',r:function(){var u=pgUser(),has=u.name||u.email||u.mobile;
  var card=has?'<div class="pgp-prof"><span class="av">'+esc((u.name||'؟').charAt(0))+'</span><div><b>'+esc(u.name||'—')+'</b><small dir="ltr">'+esc(u.email||'—')+'</small><small dir="ltr">'+esc(u.mobile||'—')+'</small></div></div>':'<div class="pgp-e" style="margin:0 0 16px;padding:26px 20px"><p style="margin:0">ما سجّلت بياناتك للحين. اكتبها تحت وتنحفظ، وتنعبّى تلقائي في طلباتك.</p></div>';
  return card+'<form class="pgp-f" data-acc="1"><label>الاسم<input name="name" value="'+esc(u.name)+'" autocomplete="name"></label><label>البريد الإلكتروني<input name="email" type="email" dir="ltr" value="'+esc(u.email)+'" autocomplete="email"></label><label>رقم الجوال<input name="mobile" type="tel" dir="ltr" value="'+esc(u.mobile)+'" autocomplete="tel"></label><button class="pgp-b" type="submit">حفظ</button><p class="pgp-ok" hidden>انحفظت بياناتك.</p></form>'}}
};
Object.keys(POL).forEach(function(k){var p=POL[k];PGP_PAGES[k]={t:p.t,r:function(){return '<p class="pgp-u">'+p.u+'</p>'+p.s.map(function(s,i){return '<section class="pgp-s"><h3>'+(i+1)+'. '+s[0]+'</h3><p>'+s[1]+'</p></section>'}).join('')}}});
var PGPCSS=""
+"#pgp{display:none;direction:rtl}html.pgp-on #pgp{display:block}html.pgp-on #main-content>*:not(#pgp){display:none!important}"
+".pgp-w{max-width:880px;margin:0 auto;padding:46px 20px 90px;font-family:'IBM Plex Sans Arabic',sans-serif;color:#6E5A4B;min-height:60vh}"
+".pgp-w h1{font-size:30px;font-weight:800;color:#5B4636;margin:0 0 6px}"
+".pgp-bc{font-size:13.5px;margin-bottom:18px}.pgp-bc a{color:#A0643A;text-decoration:none}.pgp-bc i{margin:0 8px;color:#6B6050;font-style:normal}"
+".pgp-u{color:#8F8470;font-size:13px;margin:0 0 22px}"
+".pgp-s{background:#FFFFFF;border:1px solid #E3D6C3;border-radius:14px;padding:18px 20px;margin-bottom:12px}.pgp-s h3{margin:0 0 6px;font-size:17px;color:#A0643A}.pgp-s p{margin:0;line-height:2;font-size:15px}"
+".pgp-e{text-align:center;background:#FFFFFF;border:1px solid #E3D6C3;border-radius:16px;padding:46px 20px;margin-top:20px}.pgp-e svg{color:#A0643A}.pgp-e h3{color:#5B4636;font-size:20px;margin:12px 0 6px}.pgp-e p{margin:0 0 18px}"
+"html body a.pgp-b,html body button.pgp-b{display:inline-flex;align-items:center;justify-content:center;padding:13px 30px;border-radius:999px;background:linear-gradient(180deg,#B0743F,#A0643A);color:#FFFFFF!important;font-weight:800;font-size:15px;text-decoration:none;border:0;cursor:pointer;font-family:inherit}"
+".pgp-l{display:grid;gap:10px;margin-top:18px}.pgp-r{display:flex;align-items:center;gap:14px;flex-wrap:wrap;justify-content:space-between;background:#FFFFFF;border:1px solid #E3D6C3;border-radius:12px;padding:14px 16px}.pgp-r b{color:#5B4636}"
+".pgp-g{display:grid;grid-template-columns:repeat(2,1fr);gap:12px;margin-top:18px}@media(min-width:760px){.pgp-g{grid-template-columns:repeat(4,1fr)}}"
+".pgp-m{position:relative;display:block;background:#FFFFFF;border:1px solid #E3D6C3;border-radius:12px;overflow:hidden;text-decoration:none;padding-bottom:10px}.pgp-m div{aspect-ratio:4/5;overflow:hidden;background:#fff}.pgp-m img{width:148%;max-width:none;margin-left:-24%;height:100%;object-fit:cover}.pgp-m b{display:block;color:#5B4636;padding:8px 10px 0}.pgp-m small{display:block;padding:0 10px;color:#A0643A}"
+".pgp-x,.pgp-x2{position:absolute;top:8px;left:8px;width:30px;height:30px;border-radius:50%;border:0;background:rgba(246,241,233,.8);color:#5B4636;cursor:pointer}.pgp-x2{position:static;width:auto;height:auto;border-radius:8px;padding:6px 14px;border:1px solid #6B2C2F;color:#F4A9A9}"
+".pgp-prof{display:flex;align-items:center;gap:16px;background:#FFFFFF;border:1px solid #E3D6C3;border-radius:16px;padding:18px 20px;max-width:460px;margin-top:20px}.pgp-prof .av{flex:none;width:58px;height:58px;border-radius:50%;background:linear-gradient(180deg,#B0743F,#A0643A);color:#FFFFFF;font-weight:800;font-size:24px;display:flex;align-items:center;justify-content:center}.pgp-prof b{display:block;color:#5B4636;font-size:18px;margin-bottom:2px}.pgp-prof small{display:block;color:#6E5A4B;font-size:14px}.pgp-f{display:grid;gap:14px;max-width:460px;margin-top:20px}.pgp-f label{display:grid;gap:6px;font-size:14px;color:#7D6A5A}.pgp-f input{height:46px;border-radius:12px;border:1px solid #E3D6C3;background:#F6F1E9;color:#5B4636;padding:0 14px;font-size:15px;font-family:inherit}.pgp-f input:focus{outline:none;border-color:#A0643A}.pgp-ok{color:#9AD9A5;margin:0}"
/* القلب على البطاقات */
+".pgw-heart{position:absolute;top:8px;left:8px;z-index:3;width:34px;height:34px;border-radius:50%;border:0;background:rgba(246,241,233,.72);color:#A0643A;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}.pgw-heart.on{color:#F4A9A9}.pgw-heart.on svg{fill:currentColor}"
/* قائمة الحساب + السلة بالهيدر */
+"html body .store-header salla-user-menu,html body .store-header salla-cart-summary,html body .store-header .s-cart-summary-wrapper{display:none!important}"
+".pgu{display:flex;align-items:center;gap:10px;position:relative}"
+"html body .pgu-b{position:relative;width:42px;height:42px;border-radius:50%;border:1.5px solid rgba(216,180,108,.35);background:transparent;color:#A0643A!important;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;padding:0;text-decoration:none}"
+".pgu-n{position:absolute;top:-4px;right:-4px;min-width:18px;height:18px;border-radius:99px;background:#A0643A;color:#FFFFFF;font-size:11px;font-weight:700;display:none;align-items:center;justify-content:center;padding:0 4px}.pgu-n.on{display:flex}"
+".pgu-dd{position:fixed;top:70px;left:8px;width:276px;max-width:calc(100vw - 16px);box-sizing:border-box;background:#FBF8F3;border:1px solid #E3D6C3;border-radius:14px;box-shadow:0 18px 40px rgba(0,0,0,.55);padding:8px;display:none;z-index:300;direction:rtl}.pgu-dd.on{display:block}"
+".pgu-dd .who{display:flex;align-items:center;gap:12px;padding:12px;border-bottom:1px solid #E9E0D2;margin-bottom:6px;color:#6E5A4B}.pgu-dd .who .av{flex:none;width:44px;height:44px;border-radius:50%;background:linear-gradient(180deg,#B0743F,#A0643A);color:#FFFFFF;font-weight:800;font-size:18px;display:flex;align-items:center;justify-content:center}.pgu-dd .who b{display:block;color:#5B4636;font-size:15px}.pgu-dd .who small{display:block;font-size:12.5px;color:#7D6A5A;word-break:break-all}.pgu-dd .cnt{margin-right:auto;min-width:22px;height:22px;border-radius:99px;background:rgba(160,100,58,.18);color:#A0643A;font-size:12px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;padding:0 6px}"
+"html body .pgu-dd a,html body .pgu-dd button{display:flex;align-items:center;gap:12px;width:100%;box-sizing:border-box;padding:11px 12px;border:0;background:none;border-radius:10px;color:#5B4636!important;font-size:14.5px;text-decoration:none;cursor:pointer;font-family:inherit;text-align:right}"
+"html body .pgu-dd a:hover,html body .pgu-dd button:hover{background:#F1E9DD}html body .pgu-dd svg{color:#A0643A}html body .pgu-dd .out,html body .pgu-dd .out svg{color:#F4A9A9!important}"
+"html,html body{background-color:#F6F1E9}";

var pgpEl=null;
function pgpRender(k){
  var p=PGP_PAGES[k];if(!p||!pgpEl)return false;
  pgpEl.innerHTML='<div class="pgp-w"><nav class="pgp-bc"><a href="/" data-pgn="home">الرئيسية</a><i>/</i><span>'+p.t+'</span></nav><h1>'+p.t+'</h1>'+p.r()+'</div>';
  return true;
}
function openPage(k,push){
  if(!PGP_PAGES[k])return;
  var H=document.documentElement.classList;H.remove('pgd-on');H.remove('pgc-on');H.add('pgp-on');
  pgpRender(k);window.scrollTo(0,0);
  var u=new URL(location.href);['design','page','cat'].forEach(function(x){u.searchParams.delete(x)});u.searchParams.set('page',k);u.hash='';
  history[push===false?'replaceState':'pushState']({pgp:k},'',u.pathname+u.search);
  var dd=document.querySelector('.pgu-dd');if(dd)dd.classList.remove('on');
}
function pgpUpdateBadge(){var c=(pgdb().cart||[]).length,n=document.querySelector('.pgu-n');if(n){n.textContent=c;n.classList.toggle('on',c>0)}}
function pgpWho(){var u=pgUser(),n=(u.name||'').trim(),ini=n?n.charAt(0):'';
  return '<div class="who"><span class="av">'+(ini?esc(ini):pgSVG(IC.user,20))+'</span><div><b>'+esc(n||'أهلاً بك')+'</b>'+((u.email||u.mobile)?'<small dir="ltr">'+esc(u.email||u.mobile)+'</small>':'<small>أضف بياناتك من «حسابي»</small>')+'</div></div>'}
function pgpPlace(dd,btn){var r=btn.getBoundingClientRect(),w=Math.min(276,window.innerWidth-16);dd.style.top=(r.bottom+10)+'px';var left=r.left+r.width/2-w/2;left=Math.max(8,Math.min(left,window.innerWidth-w-8));dd.style.left=left+'px'}
function pgCnt(n){return n?'<span class="cnt">'+n+'</span>':''}
function pgpHeader(){
  var h=document.querySelector('.store-header');if(!h)return false;if(h.querySelector('.pgu'))return true;
  var anchor=h.querySelector('salla-user-menu')||h.querySelector('salla-cart-summary');if(!anchor)return false;
  var box=document.createElement('div');box.className='pgu';
  box.innerHTML='<a class="pgu-b" href="?page=cart" data-pp="cart" aria-label="السلة">'+pgSVG(IC.bag,20)+'<span class="pgu-n"></span></a>'
   +'<button type="button" class="pgu-b" aria-label="حسابي" aria-haspopup="true">'+pgSVG(IC.user,20)+'</button><div class="pgu-dd" role="menu"></div>';
  anchor.parentNode.insertBefore(box,anchor);
  var dd=box.querySelector('.pgu-dd'),btn=box.querySelector('button.pgu-b');
  function fill(){dd.innerHTML=pgpWho()
    +'<a href="?page=orders" data-pp="orders">'+pgSVG(IC.box)+'طلباتي'+pgCnt((pgdb().orders||[]).length)+'</a>'
    +'<a href="?page=pending" data-pp="pending">'+pgSVG(IC.clock)+'طلبات بانتظار الدفع'+pgCnt((pgdb().pending||[]).length)+'</a>'
    +'<a href="?page=wishlist" data-pp="wishlist">'+pgSVG(IC.heart)+'قائمة الأمنيات'+pgCnt(pgWish().length)+'</a>'
    +'<a href="?page=account" data-pp="account">'+pgSVG(IC.user)+'حسابي</a>'
    +'<button type="button" class="out" data-logout="1">'+pgSVG(IC.out)+'تسجيل الخروج</button>'}
  btn.addEventListener('click',function(e){e.stopPropagation();fill();pgpPlace(dd,btn);dd.classList.toggle('on')});window.addEventListener('resize',function(){dd.classList.remove('on')});window.addEventListener('scroll',function(){dd.classList.remove('on')},{passive:true});
  document.addEventListener('click',function(e){if(!box.contains(e.target))dd.classList.remove('on')});
  pgpUpdateBadge();return true;
}
function pgpInit(){
  var m=document.getElementById('main-content');if(!m)return false;if(pgpEl)return true;
  var st=document.createElement('style');st.id='pgp-css';st.textContent=PGPCSS;document.head.appendChild(st);
  pgpEl=document.createElement('div');pgpEl.id='pgp';m.appendChild(pgpEl);
  /* أي تنقّل ثاني يقفل صفحاتنا */
  var _go=go;go=function(){document.documentElement.classList.remove('pgp-on');return _go.apply(this,arguments)};
  var _oc=openCat;openCat=function(){document.documentElement.classList.remove('pgp-on');return _oc.apply(this,arguments)};
  var _hm=home;home=function(){document.documentElement.classList.remove('pgp-on');return _hm.apply(this,arguments)};
  var _ts=toSec;toSec=function(id){var H=document.documentElement.classList;if(H.contains('pgp-on')){H.remove('pgp-on');var u=new URL(location.href);u.searchParams.delete('page');history.replaceState(null,'',u.pathname+u.search)}return _ts.apply(this,arguments)};
  document.addEventListener('click',function(e){
    var a=e.target.closest('[data-pp]');if(a){e.preventDefault();openPage(a.dataset.pp)}
    var u=e.target.closest('[data-unwish]');if(u){e.preventDefault();e.stopPropagation();var d=pgdb();d.wish=(d.wish||[]).filter(function(x){return x!==u.dataset.unwish});pgput(d);pgpRender('wishlist')}
    var r=e.target.closest('[data-rmcart]');if(r){var d2=pgdb();(d2.cart||[]).splice(+r.dataset.rmcart,1);pgput(d2);pgpRender('cart');pgpUpdateBadge()}
    var l=e.target.closest('[data-logout]');if(l){var d3=pgdb();delete d3.user;pgput(d3);try{if(S){S.name='';S.email='';S.mobile=''}}catch(x){}location.href='/'}
    var h=e.target.closest('.pgw-heart');if(h){e.preventDefault();e.stopPropagation();var k=h.dataset.k,d4=pgdb();d4.wish=d4.wish||[];var i=d4.wish.indexOf(k);if(i>-1)d4.wish.splice(i,1);else d4.wish.push(k);pgput(d4);h.classList.toggle('on',i<0)}
  },true);
  document.addEventListener('submit',function(e){var f=e.target.closest('[data-acc]');if(!f)return;e.preventDefault();var d=pgdb();d.user={name:f.name.value.trim(),email:f.email.value.trim(),mobile:f.mobile.value.trim()};pgput(d);try{if(S){S.name=d.user.name;S.email=d.user.email;S.mobile=d.user.mobile}}catch(x){}pgpRender('account');var ok=document.querySelector('#pgp .pgp-ok');if(ok)ok.hidden=false});
  window.addEventListener('popstate',function(){var q=new URLSearchParams(location.search).get('page');if(q&&PGP_PAGES[q]){var H=document.documentElement.classList;H.remove('pgd-on');H.remove('pgc-on');H.add('pgp-on');pgpRender(q)}else document.documentElement.classList.remove('pgp-on')});
  var q0=new URLSearchParams(location.search).get('page');if(q0&&PGP_PAGES[q0])openPage(q0,false);
  return true;
}
/* القلب على بطاقات الموديلات (الرئيسية + الكتالوج) */
function pgHearts(){
  document.querySelectorAll('.pgmd-c,.pgc-c').forEach(function(c){
    if(c.querySelector('.pgw-heart'))return;
    var k=c.dataset.dm||(c.querySelector('[data-dm]')&&c.querySelector('[data-dm]').dataset.dm);if(!k)return;
    var host=c.querySelector('.pgmd-im,.pgc-im');if(!host)return;
    var b=document.createElement('button');b.type='button';b.className='pgw-heart'+(pgWish().indexOf(k)>-1?' on':'');b.dataset.k=k;b.setAttribute('aria-label','أضف لقائمة الأمنيات');b.innerHTML=pgSVG(IC.heart,18);host.appendChild(b);
  });
}
/* الشريط العلوي: روابط السياسات صارت لصفحاتنا (مو صفحات سلة) */
function pgTopLinks(){
  var as=document.querySelectorAll('.store-header .s-menu-topnav-item');if(!as.length)return false;
  var L=[['return','سياسة الاستبدال والاسترجاع'],['privacy','سياسة الاستخدام والخصوصية']];
  as.forEach(function(a,i){
    if(i<L.length){a.setAttribute('href','?page='+L[i][0]);a.setAttribute('data-pp',L[i][0]);a.removeAttribute('target');a.textContent=L[i][1]}
    else{var li=a.closest('li')||a;li.style.display='none'}
  });
  return true;
}
setInterval(pgTopLinks,1500);

/* =====================================================================
   خطوة «إضافة طبقة أخرى؟» — على شكل الحمزاوي:
   بطاقتين (نعم / لا) بأيقونة، والاختيار ينقلك للخطوة الجاية على طول،
   وتحت زر «السابق» فقط (بدون «التالي»).
   ===================================================================== */
ST.windows={ph:1,t:'إضافة شباك آخر؟',s:'هل تود إضافة شباك ثاني لنفس الطلب؟'};
ST.more={ph:1,t:'إضافة طبقة أخرى؟',s:'هل تود إضافة طبقة ستارة أخرى (مثل شيفون، بلاك أوت) لهذه النافذة؟'};
var MORECSS=""
+".pgm-opts{display:grid;grid-template-columns:1fr;gap:14px;margin-top:22px}@media(min-width:700px){.pgm-opts{grid-template-columns:1fr 1fr}}"
+"html body .pgd button.pgm-o{display:flex!important;align-items:center;gap:16px;text-align:right;padding:20px 22px!important;border-radius:16px!important;background:#FBF8F3!important;border:1px solid #E3D6C3!important;cursor:pointer;min-height:96px}"
+"html body .pgd button.pgm-o:hover{border-color:#A0643A!important;background:#1A1711!important}"
+"html body .pgd button.pgm-o.sel{border:2px solid #A0643A!important}"
+".pgm-o .pgm-ic{flex:none;width:52px;height:52px;border-radius:14px;background:rgba(160,100,58,.1);color:#A0643A;display:flex;align-items:center;justify-content:center}.pgm-o .pgm-ic svg{width:28px;height:28px}"
+".pgm-o b{display:block;font-size:17px;color:#5B4636!important;margin-bottom:3px}.pgm-o small{display:block;font-size:13.5px;color:#7D6A5A!important;line-height:1.6}"
+".pgm-opts.three{grid-template-columns:1fr}@media(min-width:900px){.pgm-opts.three{grid-template-columns:repeat(3,1fr)}}"
+"html body .pgd .pgd-nav .pgd-w{justify-content:flex-start}"
/* أزرار السابق/التالي تحت المحتوى مباشرة (مو شريط ثابت بآخر الشاشة) */
+"html body .pgd .pgd-nav{position:static!important;background:transparent!important;border:0!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;padding:6px 0 0!important;margin-top:-2px}"
+"html body .pgd .pgd-nav .pgd-w{display:flex;justify-content:space-between;gap:12px;padding-top:0}"
+"html body .pgd{padding-bottom:70px!important}"
+"html body .pgd .pgd-nav .pgd-btn{min-width:150px}";
(function(){
  var s=document.createElement('style');s.id='pgmore-css';s.textContent=MORECSS;document.head.appendChild(s);
  var ICL='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5M3 17.5l9 5 9-5"/></svg>';
  var ICA='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>';
  var ICW='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M12 4v16M4 12h16"/></svg>';
  var ICC='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg>';
  var _b=body;
  body=function(){
    if(cur==='windows'){
      var n=S.win.length;
      return '<div class="pgm-opts three">'
       +'<button type="button" class="pgd-o pgm-o'+(T.win==='same'?' sel':'')+'" data-o="same"><span class="pgm-ic">'+ICW+'</span><span><b>نعم، بنفس القماش والتصميم</b><small>تكتب مقاسات الشباك الجديد بس</small></span></button>'
       +'<button type="button" class="pgd-o pgm-o'+(T.win==='other'?' sel':'')+'" data-o="other"><span class="pgm-ic">'+ICL+'</span><span><b>نعم، بقماش أو تصميم ثاني</b><small>تبدأ تصميم جديد للشباك الثاني</small></span></button>'
       +'<button type="button" class="pgd-o pgm-o'+(T.win==='no'?' sel':'')+'" data-o="no"><span class="pgm-ic">'+ICC+'</span><span><b>لا، أكمل الطلب</b><small>ننتقل للأسئلة العامة وبياناتك. عندك '+n+(n>1?' شبابيك':' شباك')+' بالطلب</small></span></button></div>';
    }
    if(cur!=='more')return _b();
    return '<div class="pgm-opts">'
     +'<button type="button" class="pgd-o pgm-o'+(T.more==='yes'?' sel':'')+'" data-o="yes"><span class="pgm-ic">'+ICL+'</span><span><b>نعم، أضف طبقة أخرى</b><small>اختر نوعاً جديداً للطبقة التالية</small></span></button>'
     +'<button type="button" class="pgd-o pgm-o'+(T.more==='no'?' sel':'')+'" data-o="no"><span class="pgm-ic">'+ICA+'</span><span><b>لا، أكمل للخطوة التالية</b><small>المتابعة بتكوين الستائر الحالي</small></span></button></div>';
  };
  var _r=render;
  render=function(){_r.apply(this,arguments);if(cur==='more'||cur==='windows'){var n=root.querySelector('.pgd-next');if(n)n.style.display='none'}};
})();

/* =====================================================================
   الاختيار إجباري: نوع، موديل، لون، طريقة تركيب، شكل تفصيل.
   لو ضغطت «التالي» بدون اختيار يطلع تنبيه واضح بجنب الأزرار،
   والبطاقات تهتز. وشلنا صورة «غير متأكد» (علامة الاستفهام) من شكل التفصيل.
   ===================================================================== */
var TSTCSS=""
+".pgd-toast{position:fixed;left:50%;bottom:28px;transform:translate(-50%,20px);z-index:9998;background:#2A1517;border:1px solid #8A3B3F;color:#F4A9A9;padding:13px 22px;border-radius:14px;font-weight:700;font-size:15px;font-family:'IBM Plex Sans Arabic',sans-serif;box-shadow:0 14px 36px rgba(0,0,0,.55);opacity:0;pointer-events:none;transition:opacity .25s,transform .25s;direction:rtl;max-width:90vw;text-align:center}"
+".pgd-toast.on{opacity:1;transform:translate(-50%,0)}"
+"@keyframes pgdShake{0%,100%{transform:translateX(0)}20%{transform:translateX(-7px)}40%{transform:translateX(7px)}60%{transform:translateX(-4px)}80%{transform:translateX(4px)}}"
+".pgd-shake{animation:pgdShake .45s}";
(function(){
  var s=document.createElement('style');s.id='pgtoast-css';s.textContent=TSTCSS;document.head.appendChild(s);
  var tt=0,el=null;
  var _e=err;
  err=function(m){
    _e(m);
    if(!el){el=document.createElement('div');el.className='pgd-toast';el.setAttribute('role','alert');document.body.appendChild(el)}
    el.textContent=m;el.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){el.classList.remove('on')},3200);
    var o=root&&root.querySelector('.pgd-opts,.pgcl,.pgd-f');if(o){o.classList.remove('pgd-shake');void o.offsetWidth;o.classList.add('pgd-shake')}
  };
  var _r2=render;
  render=function(){_r2.apply(this,arguments);
    if(cur==='head'){var b=root.querySelector('.pgd-o[data-o="غير متأكد"]');if(b){var im=b.querySelector('.pgd-im');if(im)im.remove();b.classList.add('tx')}}
    if(el)el.classList.remove('on');
  };
})();

/* =====================================================================
   المصمم — الإكسسوارات (تخطّي)، المقاسات (مثل الحمزاوي)، نافذة التأكيد،
   بياناتك (بدون الخريطة)، المراجعة (حدود أوضح وخط أوضح)
   ===================================================================== */
var STEPCSS=""
/* نافذة «متأكد من المقاسات؟» داكنة */
+"html body .pgd-modal{background:rgba(0,0,0,.72)!important;z-index:9997}"
+"html body .pgd-modal>div{background:#FBF8F3!important;border:1px solid #E3D6C3;color:#6E5A4B}"
+"html body .pgd-modal h3{color:#5B4636!important;font-family:'IBM Plex Sans Arabic',sans-serif!important;font-size:26px!important}"
+"html body .pgd-modal p{color:#6E5A4B!important;font-size:15px}"
+"html body .pgd-modal .mv{background:#F6F1E9!important;border:1px solid #E3D6C3!important;color:#5B4636!important;font-size:16px}"
+"html body .pgd-modal .pgd-btn.pgd-next{background:linear-gradient(180deg,#B0743F,#A0643A)!important;color:#FFFFFF!important;border:0!important}"
+"html body .pgd-modal .pgd-btn.pgd-prev{background:transparent!important;border:1.5px solid #A0643A!important;color:#A0643A!important}"
/* المقاسات: دليل بطريقتين */
+".pgm-guide{background:#FBF8F3;border:1px solid #E3D6C3;border-radius:16px;padding:20px;margin-bottom:18px}"
+".pgm-guide h3{margin:0 0 6px;font-size:19px;color:#5B4636}.pgm-guide>p{margin:0 0 14px;color:#6E5A4B;font-size:15px}.pgm-guide>p b{color:#A0643A}"
+".pgm-g2{display:grid;grid-template-columns:1fr;gap:12px}@media(min-width:760px){.pgm-g2{grid-template-columns:1fr 1fr}}"
+".pgm-m{background:#FFFFFF;border:1px solid #E3D6C3;border-radius:14px;padding:16px}.pgm-m h4{margin:0 0 10px;font-size:16px;color:#A0643A;display:flex;align-items:center;gap:8px}.pgm-m h4 i{width:26px;height:26px;border-radius:50%;background:#A0643A;color:#FFFFFF;font-style:normal;font-size:13px;display:flex;align-items:center;justify-content:center}"
+".pgm-m ul{list-style:none;margin:0;padding:0}.pgm-m li{margin:0 0 8px;font-size:14.5px;line-height:1.8;color:#6E5A4B}.pgm-m li b{color:#5B4636}.pgm-m li em{font-style:normal;color:#A0643A;font-weight:700}"
+".pgm-note{margin-top:14px;background:#F1E9DD;border:1px dashed #D6C6AE;border-radius:12px;padding:11px 14px;color:#A0643A;font-weight:700;font-size:14.5px}"
/* المراجعة: حدود ذهبية خفيفة وخط أوضح، بدون الشريط الأبيض */
+"html body .pgd .pgd-rev.pgd-rev{gap:14px!important;background:transparent!important;border:0!important;padding:0!important}"
+"html body .pgd .pgd-rev.pgd-rev .wn.wn{background:#FBF8F3!important;border:1px solid #D6C6AE!important;border-radius:16px!important;padding:16px 20px!important;box-shadow:none!important;margin:0!important}"
+"html body .pgd .pgd-rev h4{color:#A0643A!important;font-size:17px!important}"
+"html body .pgd .pgd-rev .row{border-color:#E9E0D2!important;font-size:15.5px!important;padding:10px 0!important}"
+"html body .pgd .pgd-rev .row span{color:#6E5A4B!important}html body .pgd .pgd-rev .row b{color:#5B4636!important;font-weight:700!important}"
+"html body .pgd .pgd-amt strong{font-size:30px!important}html body .pgd .pgd-amt p,html body .pgd .pgd-amt small{font-size:14.5px!important;color:#6E5A4B!important}"
+"html body .pgd .pgd-side .wn,html body .pgd .pgd-side .tot{font-size:15px!important}html body .pgd .pgd-side .wn{color:#5B4636!important;border-color:#D6C6AE!important}html body .pgd .pgd-side .wn b{color:#5B4636!important}"
/* بطاقة «بدون إكسسوارات» */
+"html body .pgd .pgd-o.pgm-none{border-style:dashed!important;border-color:#D6C6AE!important}"
+"html body .pgd .pgd-o.pgm-none.sel{border-style:solid!important}"
/* بياناتك: حقول إجبارية */
+"html body .pgd .pgd-f label>.req{color:#F4A9A9;margin-right:4px}";
(function(){
  var s=document.createElement('style');s.id='pgstep-css';s.textContent=STEPCSS;document.head.appendChild(s);

  /* ---- الإكسسوارات: خيار «بدون إكسسوارات» ---- */
  var _b3=body;
  body=function(){
    var h=_b3();
    if(cur==='acc'){
      var w=cw(),none=!w.acc.length;
      var k=h.lastIndexOf('</div>');h=h.slice(0,k)+'<button type="button" class="pgd-o tx pgm-none'+(none&&T.accNone?' sel':'')+'" data-o="__none"><div class="pgd-ot"><b>بدون إكسسوارات</b><p>أكمل بدون إضافات، تقدر تضيفها وقت الزيارة.</p></div><i class="pgd-ck">✓</i></button></div>'+h.slice(k);
      h=h.replace(/<div class="pgd-note">.*?<\/div>/,'<div class="pgd-note">الإكسسوارات اختيارية: اختر اللي تبي (تقدر أكثر من وحدة)، أو اختر «بدون إكسسوارات» وكمّل.</div>');
    }
    if(cur==='measure'){
      var guide='<div class="pgm-guide"><h3>طريقة أخذ المقاسات</h3><p>تقدر تاخذ المقاس <b>على قد الحيطة</b> أو <b>على قد الشباك</b> حسب رغبتك.</p><div class="pgm-g2">'
       +'<div class="pgm-m"><h4><i>1</i>على قد الحيطة</h4><ul><li><b>العرض:</b> من بداية الحيطة لين نهايتها.</li><li><b>الارتفاع:</b> من الأرض لين السقف أو أعلى نقطة في السقف.</li></ul></div>'
       +'<div class="pgm-m"><h4><i>2</i>على قد الشباك</h4><ul><li><b>العرض:</b> قِس عرض الشباك، وبعدين أضف <em>20 سم يمين + 20 سم شمال</em>.</li><li><b>الارتفاع:</b> من الأرض لين السقف أو أعلى نقطة في السقف.</li></ul></div></div>'
       +'<div class="pgm-note">اكتب المقاسات بالسنتيمتر (سم). استخدم متر حديد، وإذا فيه بروز أو مكيف اكتبه في الملاحظات.</div></div>';
      h=h.replace(/<div class="pgd-howto">.*?<\/div>/s,'');
      /* الترتيب: صورة الشباك ← العرض والارتفاع ← طريقة أخذ المقاسات (آخر شي) */
      var k2=h.lastIndexOf('</div></div>');h=h.slice(0,k2)+'</div></div>'+guide+h.slice(k2+'</div></div>'.length);
    }
    if(cur==='info'){
      /* شيل الخريطة */
      h=h.replace(/<label class="full">الموقع على الخريطة[\s\S]*?<\/label>/,'');
      h=h.replace('<label>الاسم الكامل<','<label>الاسم الكامل <span class="req">*</span><').replace('<label>البريد الإلكتروني<','<label>البريد الإلكتروني <span class="req">*</span><').replace('<label>رقم الجوال<','<label>رقم الجوال <span class="req">*</span><').replace('<div class="pgd-lab">المدينة','<div class="pgd-lab">المدينة <span class="req">*</span>').replace('<label class="full">العنوان التفصيلي<','<label class="full">العنوان التفصيلي <span class="req">*</span><');
    }
    return h;
  };
  var _p=pick;
  pick=function(v,btn){
    if(cur==='acc'&&v==='__none'){cw().acc=[];T.accNone=true;save();next();return}
    if(cur==='acc')T.accNone=false;
    return _p.apply(this,arguments);
  };
})();

/* نص سياسة الاستبدال والاسترجاع منسوخ كما هو من صفحة المتجر في سلة (الكلام نفسه)، بتصميمنا */
var POLICY_RETURN=[{"h": "سياسة الاستبدال:", "items": ["مع عدم الإخلال بأحكام الضمان الاتفاقية والنظامية، يحق للمستهلك استبدال المنتج المقدّم إليه من المتجر خلال السبعة الأيام التالية لتاريخ استلام المنتج، ولا يحق له استبدال المنتج بعد مرور السبعة أيام.", "يشترط لاستبدال المنتج أن يكون المنتج بحالة سليمة وألا يكون المستهلك قد استخدم المنتج أو حصل على منفعته، ويحق للمتجر معاينة المنتج قبل استبداله للتأكد من سلامته ويتحمل المستهلك دفع قيمة الشحن في حال أراد استبدال المنتج وفي الاستبدال الدولي يتحمل المستهلك كامل تكاليف الشحن وتسليم المنتج لشركة الشحن وفي حال وجود عيوب أو خطأ سيتم تعويض المستهلك"]}, {"h": "لا يحق للمستهلك استبدال المنتج في الحالات التالية:", "items": ["إذا كان المنتج تم تصنيعه بناءً على طلب المستهلك أو وفقاً لمواصفات حدّدها، ويستثنى من ذلك المنتجات التي بها عيب أو التي خالفت المواصفات المحدّدة من قبل المستهلك.", "إذا كان المنتج عبارة عن أشرطة فيديو أو أسطوانات أو أقراصاً مدمجة أو برامج معلوماتية تم استخدامها.", "إذا كان المنتج عبارة صحف أو مجلّات أو منشورات أو كتب أو غير ذلك مما يُعَد من المؤلفات.", "إذا ظهر عيب في المنتج بسبب سوء حيازة المستهلك.", "إذا كان العقد يتناول تقديم خدمات إيواء أو نقل أو إطعام.", "إذا كان العقد يتناول شراء منتجات تحميل البرامج عبر الانترنت."]}, {"h": "سياسة الاسترجاع:", "items": ["مع عدم الإخلال بأحكام الضمان الاتفاقية والنظامية، يحق للمستهلك فسخ العقد واسترجاع المنتج المقدّم إليه من المتجر خلال السبعة الأيام التالية لتاريخ استلام المنتج ، ولا يحق له ذلك المنتج بعد مرور السبعة أيام.", "يشترط لاسترجاع المنتج أن يكون المنتج بحالة سليمة وألا يكون المستهلك قد استخدم المنتج أو حصل على منفعته، ويحق للمتجر معاينة المنتج قبل استرجاعه للتأكد من سلامته.", "يتحمل المستهلك التكاليف المترتبة على عملية الاسترجاع وفي حالة الاسترجاع الدولي يتحمل المستهلك كامل تكاليف الشحن وتسليم المنتج لشركة الشحن وفي حال وجود عيوب أو خطأ سيتم تعويض المستهلك"]}, {"h": "لا يحق للمستهلك استرجاع المنتج في الحالات التالية:", "items": ["إذا كان المنتج تم تصنيعه بناءً على طلب المستهلك أو وفقاً لمواصفات حدّدها، ويستثنى من ذلك المنتجات التي بها عيب أو التي خالفت المواصفات المحدّدة من قبل المستهلك.", "إذا كان المنتج عبارة عن أشرطة فيديو أو أسطوانات أو أقراصاً مدمجة أو برامج معلوماتية تم استخدامها.", "إذا كان المنتج عبارة صحف أو مجلّات أو منشورات أو كتب أو غير ذلك مما يُعَد من المؤلفات.", "إذا ظهر عيب في المنتج بسبب سوء حيازة المستهلك.", "إذا كان العقد يتناول تقديم خدمات إيواء أو نقل أو إطعام.", "إذا كان العقد يتناول شراء منتجات تحميل البرامج عبر الانترنت."]}];
PGP_PAGES['return']={t:'سياسة الاستبدال والاسترجاع',r:function(){
  return POLICY_RETURN.map(function(s){var sub=/^لا يحق/.test(s.h);
    return '<section class="pgp-s'+(sub?' pgp-sub':'')+'"><h3>'+esc(s.h)+'</h3><ol class="pgp-ol">'+s.items.map(function(i){return '<li>'+esc(i)+'</li>'}).join('')+'</ol></section>'}).join('')}};
(function(){var st=document.createElement('style');st.id='pgpol2-css';st.textContent=".pgp-ol{margin:0;padding:0 22px 0 0;display:grid;gap:10px}.pgp-ol li{line-height:2;font-size:15.5px;color:#D8CCB0}.pgp-sub{background:#FBF8F3;border-color:#E9E0D2}.pgp-sub h3{color:#F4C58A}";document.head.appendChild(st)})();

/* نص سياسة الاستخدام والخصوصية منسوخ كما هو من صفحة المتجر في سلة (الكلام نفسه)، بتصميمنا */
var POLICY_PRIV=[{"h": "مقدّمة اتفاقية الاستخدام:", "b": [{"t": "p", "v": "متجرنا الالكتروني يرحّب بكم ويبلغكم بأنكم سوف تجدون أدناه الشروط والأحكام المُنظّمة لاستخدامكم لهذا المتجر وكافة الآثار القانونية التي تنتج عن إستخدامكم لخدمات المتجر عبر الشبكة العنكبوتية عبر هذه المنصة الالكترونية، حيث أن استخدام أي شخصٍ كان للمتجر سواءً كان مستهلكاً لخدمة أو لمنتج المتجر أو غير ذلك فإن هذا موافقة وقبول منه وهو بكامل أهليته المعتبرة شرعاً ونظاماً وقانوناً لكافة مواد وأحكام هذه الاتفاقية وهو تأكيد لالتزامكم بأنظمتها ولما ذُكر فيها، وتسري هذه الاتفاقية على جميع أنواع التعامل بين المستهلك وبين. وتعتبر هذه الاتفاقية سارية المفعول ونافذة بمجرد قيامكم بالموافقة عليها والبدء في التسجيل بالمتجر بموجب المادة العاشرة من نظام التعاملات الإلكترونية السعودي."}]}, {"h": "المادة الأولى - المقدّمة والتعريفات:", "b": [{"t": "p", "v": "يعتبر التمهيد أعلاه جزءاً لا يتجزأ من هذه الاتفاقية ، كما تجدون أدناه الدلالات والتعريفات للعبارات الرئيسية المستهلكة في هذه الاتفاقية :"}, {"t": "ol", "v": ["( المتجر ) ويشمل هذا التعريف كافة أشكال المتجر على الشبكة العنكبوتية، سواءً كانت تطبيق إلكتروني، أو موقع الكتروني على الشبكة العنكبوتية، أو محل تجاري.", "( المستهلك) الشخص الذي يتعامل بالتجارة الإلكترونية رغبةً في الحصول على المنتجات أو الخدمات التي يوفرها من المتجر عبر منصته الالكترونية.", "( الاتفاقية ) يقصَد بهذه العبارة شروط وأحكام هذه الاتفاقية، والتي تحكم وتنظّم العلاقة فيما بين أطراف هذه الاتفاقية."]}]}, {"h": "المادة الثانية - أهلية المستهلك القانونية:", "b": [{"t": "ol", "v": ["يقر المستهلك بأنه ذا أهلية قانونية معتبرة شرعاً ونظاماً للتعامل مع المتجر، أو أن عمره لا يقل عن ثمانية عشرة عاماً.", "يوافق المستهلك بأنه في حال مخالفته لهذه المادة، فإنه يتحمّل تبعات هذه المخالفة أمام الغير."]}]}, {"h": "المادة الثالثة - طبيعة التزام:", "b": [{"t": "ol", "v": ["إن التزام المتجر تجاه المستهلكين أو المستهلكين هو توفير ( الخدمة أو المنتج ) .", "قد يوفّر المتجر خدمات أخرى كخدمات ما بعد البيع أو غيرها من الخدمات ذات العلاقة، وذلك يعود لطبيعة ونوع ( الخدمة أو المنتج ) المطلوبة من المستهلك."]}]}, {"h": "المادة الرابعة - ضوابط استخدام :", "b": [{"t": "ol", "v": ["يلتزم المستهلك باستخدام المنصة الالكترونية الخاصة بالمتجر بما يتّفق مع الآداب العامة والأنظمة المعمول بها في المملكة العربية السعودية.", "يلتزم المستهلك عند شرائه لخدمة أو منتج من هذا المتجر ألا يستخدم هذه الخدمة أو المنتج بما يخالف الآداب العامة والأنظمة المعمول بها في المملكة العربية السعودية."]}]}, {"h": "المادة الخامسة - الحسابات والتزامات التسجيل:", "b": [{"t": "p", "v": "فور التقدم بطلب الانضمام إلى عضوية في هذا المتجر كمستخدم تكون ملتزماً بالإفصاح عن معلومات محددة واختيار اسم مستخدم وكلمة مرور سرية لاستعمالها عند الولوج لخدمات المتجر. وبذلك تكون قد وافقت على:"}, {"t": "ol", "v": ["أن تكون مسؤولاً عن المحافظة على سرية معلومات حسابك وسرية كلمة المرور ، وتكون بذلك موافقاً على إعلام هذا المتجر حالاً بأي استخدام غير مفوض به لمعلومات حسابك لدى المتجر أو أي اختراق آخر لمعلوماتك السرية.", "لن يكون المتجر بأي حال من الأحوال مسؤولاً عن أي خسارة قد تلحق بك بشكل مباشر أو غير مباشر معنويا أو ماديا نتيجة كشف معلومات اسم المستهلك أو كلمة الدخول.", "أنت تلتزم باستخدام حسابك أو عضويتك لدى المتجر بنفسك، حيث أنك مسؤولاً عنه مسؤولية كاملة، وفي حال استخدام غيرك له فهذه قرينة على أنك قد فوّضته باستخدام المتجر باسمك ولحسابك.", "أنت تلتزم عند استخدام المتجر أن تستخدمها بكل جدية ومصداقية.", "أنت تلتزم بالإفصاح عن معلومات حقيقية وصحيحة ومحدثة و كاملة وقانونية عن نفسك حسبما هو مطلوب أثناء التسجيل لدى المتجر وتلتزم بتحديث بياناتك في تغييرها في الواقع أو في حال الحاجة إلى ذلك.", "إن متجرنا يلتزم بالتعامل مع معلوماتك الشخصية وعناوين الاتصال بك بسريّة تامة.", "إذا تبيّن للمتجر بأنك أفصحت عن معلومات غير حقيقية أو غير صحيحة أو غير راهنة أو غير كاملة أو غير قانونية او مخالفة لما جاء في اتفاقية الاستخدام، فإن المتجر يمتلك الحق في وقف أو تجميد أو إلغاء عضويتك أو متجرك وحسابك في المنصة، وذلك دون إلحاق الأضرار بحقوق المتجر الأخرى ووسائلها المشروعة في استرداد حقوقها وحماية باقي المستهلكين.", "في حالة عدم الالتزام بأي مما ورد أعلاه فإن لإدارة المتجر الحق في إيقاف أو إلغاء متجرك أو عضويتك أو حجبك من الولوج لخدمات المتجر مرة أخرى."]}]}, {"h": "المادة السادسة - الاتصالات الإلكترونية ووسائل التواصل الرسمية:", "b": [{"t": "ol", "v": ["يوافق أطراف هذه الاتفاقية على أن التواصل يتم عبر البريد الإلكتروني المسجّل في المنصّة.", "يوافق المستهلك على أن جميع الاتفاقيات والإعلانات والبيانات والاتصالات الأخرى التي تزود بها الكترونياً تقوم مقام مثيلاتها المكتوبة ، وهي حجة قائمة بذاتها ، في تلبية الاحتياجات النظامية والشرعية.", "يوافق المستهلك على إمكانية التواصل معه وتبليغه بأي أحكام تخص هذه الاتفاقية أو تخص التعامل معه من خلال قيام إدارة المتجر ببث رسائل عامة ترد إلى كافة المستهلكين أو إلى مستخدمين محددين للمتجر"]}]}, {"h": "المادة السابعة - التعديلات على إتفاقية الإستخدام والرسوم:", "b": [{"t": "ol", "v": ["في حال إلغاء أي مادة واردة أو بند ورد في ھذه الاتفاقیة أو أنّ ھناك أي مادة واردة أو أي بند ورد في ھذه الاتفاقیة لم یعد نافذًا، فإن مثل ھذا الأمر لا يلغي صلاحية باقي المواد والبنود والقواعد والأحكام الواردة في ھذه الاتفاقية وتظل سارية حتى إشعار آخر من إدارة المتجر", "ھذه الاتفاقية - والتي تعدل بين حين وآخر بحسب مقتضى الحال - تُشكّل آلیة العمل والتفاھم والاتفاق بین (المستهلك) و( المتجر)", "قد يفرض المتجر رسومًا على بعض المستهلكين وذلك يعتمد على العروض أو المنتجات أو الخدمات التي يطلبونها أو ما تفرضه الدولة من رسوم أو ضرائب على طبيعة المنتج أو الخدمة.", "يحتفظ المتجر بحقه في إضافة أو زيادة أو خفض أو خصم أي رسوم أو نفقات بموجب مواد وبنود وأحكام إتفاقية الإستخدام ، على أي من المستهلكين أي كان سبب تسجيلهم."]}]}, {"h": "المادة الثامنة – خدمات الدفع والسداد للمتاجر في المتجر", "b": [{"t": "ol", "v": ["يوفّر المتجر عبر شركائها نظام الدفع والسداد في المتجر فيمكن أن يتم عبر الانترنت كليا من خلال خيارات الدفع المتوفرة على المتجر أو من خلال أي طريقة دفع يوفرها المتجر من حين لآخر.", "يلتزم المتجر بتحديد سعر الخدمة أو المنتج الذي يقوم بعرضه في متجره وفقاً للقيمة السوقية المتعارف عليها.", "يلتزم المتجر بتوفير فواتير وسندات قبض وسندات استلام لجميع المبالغ والأرباح التي تنشأ في متجره، ويلتزم بأن يعطي المستهلك فاتورة شرائه لخدمة أو منتج", "يلتزم المتجر بتوفير المواصفات المحاسبية المتعارف عليها في متجره الالكتروني، تطبيقاً لأحكام هذه الاتفاقية، ولما في هذا التنظيم من مصالح قانونية واقتصادية وتجارية وتنظيمية."]}]}, {"h": "المادة التاسعة – الملكية الفكرية:", "b": [{"t": "ol", "v": ["إن حقوق الملكية الفكرية الخاصة بالمتجر هي حقوق مملوكة للمتجر ملكية تامة، سواءً كانت مملوكة لهم قبل تأسيس هذه المنصة الالكترونية أم بعد تأسيسها.", "يحترم المستهلك أو المستهلك حقوق الملكية الفكرية الخاصة بالمتجر، والتي من ضمنها اسم المتجر نفسه، والكلمات والشعارات والرموز الأخرى الخاصة بالمتجر أو المعروضة عليه، حيث أن كل حق يتبع باسم المتجر هي حقوق مملوكة ملكية فكرية كاملة للمتمجر"]}]}, {"h": "المادة العاشرة - مسؤولية المتجر:", "b": [{"t": "ol", "v": ["يلتزم المتجر بأن يمارس عمله التجاري عبر هذه المنصة الالكترونية بشكل نظامي ووفقاً للأنظمة المعمول بها في المملكة العربية السعودية، ووفقاً لأحكام هذه الاتفاقية.", "المتجر لا يتحمل أي مطالبات تنشأ عن أخطاء أو إهمال ، سواء كانت ناتجة بشكل مباشر أو غير مباشر أو اعرضي أو عن طريق المستهلك أو عن طريق طرف ثالث مثل شركات الشحن.", "يلتزم ( اسم المتجر ) ومنسوبيها ومُلّاكها ومن يمثّلهم بأن يكون ( المنتج أو الخدمة ) سليمة و شرعية و مصرح به وفق قوانين وأنظمة المملكة العربية السعودية ويتم استخدامه لاغراض شرعية."]}]}, {"h": "المادة الحادية عشر - تقييد الولوج أو العضوية:", "b": [{"t": "p", "v": "يمكن للمتجر وقف أو إلغاء عضوية المستهلك أو تقييد ولوج المستهلك إلى خدمات المنصة في أي وقت وبدون إنذار ولأي سبب، ودون تحديد."}]}, {"h": "المادة الثانية عشر - القانون أو النظام الواجب التطبيق:", "b": [{"t": "p", "v": "اتفاقية الاستخدام هذه محكومة ومصاغة بحسب القوانين والأنظمة والتشريعات المعمول بها والسارية في المملكة العربية السعودية ، وهي خاضعة تمامًا وكليًا للأنظمة المعمول بها لدى السلطات في المملكة العربية السعودية."}]}, {"h": "المادة الثالثة عشر- أحكام عامة:", "b": [{"t": "p", "v": "في حال إلغاء أي مادة واردة أو بند ورد في اتفاقية الإستخدام هذه أو أن هناك أي مادة واردة أو أي بند وارد في إتفاقية الإستخدام لم يعد نافذًا ، فإن مثل هذا الأمر لا يلغي صلاحية باقي المواد والبنود والأحكام الواردة في إتفاقية الإستخدام وتظل سارية حتى إشعار آخر من إدارة المتجر"}, {"t": "p", "v": "إتفاقية الإستخدام هذه - والتي قد تعدل بين حين وآخر بحسب مقتضى الحال - تُشكّل إتفاقية الإستخدام وآلية العمل والتفاهم والاتفاق والتعاقد بين المتجر وبين المستهلك ، كما يوافق كلا أطراف هذه الاتفاقية على أن يوضع في عين الاعتبار ما يلي:"}, {"t": "ol", "v": ["إن اللغة العربية هي اللغة المعمول بها عند تفسير أحكام هذه الاتفاقية، أو عند ترجمتها إلى لغة أخرى.", "إن جميع الأسعار المعروضة على خدمات أو منتجات المتجر قد تعدّل بين حينٍ وآخر.", "إن العروض الترويجية أو التسويقية التي قد يضعها المتجر هي عروض مؤقتة، حيث أنه للمتجر الحق في تعديل هذه العروض الترويجية أو التسويقية في أي وقت أو إيقافها.", "يلتزم أطراف هذه الاتفاقية بالتعامل فيما بينهم بما لا يخالف القواعد الشرعية والأنظمة والقوانين المعمول بها ذات العلاقة بطبيعة التعامل بين المتجر والمستهلك.", "لا تُلغى اتفاقية الاستخدام هذه إلا بموجب قرار يصدر من إدارة المتجر"]}]}];
PGP_PAGES['privacy']={t:'سياسة الاستخدام والخصوصية',r:function(){
  return POLICY_PRIV.map(function(s){return '<section class="pgp-s"><h3>'+esc(s.h)+'</h3>'+s.b.map(function(b){return b.t==='p'?'<p>'+esc(b.v)+'</p>':'<ol class="pgp-ol">'+b.v.map(function(i){return '<li>'+esc(i)+'</li>'}).join('')+'</ol>'}).join('')+'</section>'}).join('')}};
delete PGP_PAGES['terms'];

/* =====================================================================
   زر «للأعلى» (مثل الحمزاوي): يظهر بعد ما تنزل، يرجّعك لأعلى الصفحة بنعومة.
   خفيف: مستمع تمرير passive + requestAnimationFrame، بدون ما يعلّق المتجر.
   + صف السوشيال بالفوتر: يظهر بس لما نحط الروابط في SOCIAL.
   ===================================================================== */
var SOCIAL={instagram:'',x:'',tiktok:'',snapchat:''};
var TOPCSS=""
+".pgtop{position:fixed;right:18px;bottom:22px;z-index:900;width:46px;height:46px;border-radius:50%;border:0;cursor:pointer;background:linear-gradient(180deg,#B0743F,#A0643A);color:#FFFFFF;display:flex;align-items:center;justify-content:center;box-shadow:0 10px 24px rgba(0,0,0,.45);opacity:0;transform:translate3d(0,14px,0) scale(.9);pointer-events:none;transition:opacity .3s,transform .3s}"
+".pgtop.on{opacity:1;transform:none;pointer-events:auto}.pgtop:hover{filter:brightness(1.08)}.pgtop svg{width:22px;height:22px}"
+".pgft-soc{display:flex;gap:10px;margin:0 0 14px}.pgft-soc a{width:38px;height:38px;border-radius:50%;border:1px solid rgba(160,100,58,.4);color:#A0643A;display:flex;align-items:center;justify-content:center}.pgft-soc a:hover{background:rgba(160,100,58,.12)}.pgft-soc svg{width:18px;height:18px}";
var SOC_IC={
 instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".8" fill="currentColor"/>',
 x:'<path d="M4 4l16 16M20 4L4 20"/>',
 tiktok:'<path d="M14 4v10.5a3.5 3.5 0 11-3.5-3.5M14 4c.5 2.5 2 4 4.5 4.2"/>',
 snapchat:'<path d="M12 3c3 0 5 2 5 5v2c1 .3 2 .7 2.5 1-.8.5-1.7.7-2.2.8.5 1.5 1.7 2.7 3 3-1 .6-2 .8-3 .9-.3.8-.7 1.3-1.3 1.3-1 0-1.4-.7-2-.7s-1 .7-2 .7-1-.5-1.3-1.3c-1-.1-2-.3-3-.9 1.3-.3 2.5-1.5 3-3-.5-.1-1.400-.3-2.200-.8.5-.3 1.500-.7 2.500-1V8c0-3 2-5 5-5z"/>'};
function toTop(){
  if(window.__pgTop)return true;window.__pgTop=1;
  var st=document.createElement('style');st.id='pgtop-css';st.textContent=TOPCSS;document.head.appendChild(st);
  var b=document.createElement('button');b.type='button';b.className='pgtop';b.setAttribute('aria-label','للأعلى');
  b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>';
  document.body.appendChild(b);
  var tick=false;
  function upd(){tick=false;b.classList.toggle('on',(window.pageYOffset||document.documentElement.scrollTop||0)>500)}
  window.addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(upd)}},{passive:true});
  b.addEventListener('click',function(){
    var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({top:0,behavior:reduce?'auto':'smooth'});
  });
  upd();return true;
}
function socialRow(){
  var f=document.querySelector('.pgft');if(!f||f.querySelector('.pgft-soc'))return !!f;
  var ks=Object.keys(SOCIAL).filter(function(k){return SOCIAL[k]});if(!ks.length)return true;
  if(!document.getElementById('pgtop-css')){var st=document.createElement('style');st.id='pgtop-css';st.textContent=TOPCSS;document.head.appendChild(st)}
  var d=document.createElement('div');d.className='pgft-soc';
  d.innerHTML=ks.map(function(k){return '<a href="'+esc(SOCIAL[k])+'" target="_blank" rel="noopener" aria-label="'+k+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+SOC_IC[k]+'</svg></a>'}).join('');
  var reg=f.querySelector('.pgft-reg');if(reg)reg.parentNode.insertBefore(d,reg);
  return true;
}

/* =====================================================================
   الواجهة (أ): صورة غرفة على كامل الشاشة + تعتيم + الكلام في النص
   الصورة: assets/hero-room.png (مؤقتة — بدّلها بصورة حقيقية 1920px أو أكبر)
   ===================================================================== */
var HPCSS=""
+"html body .pg-hero.pg-hero.pg-hero{background:#3B2E24 url(https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@c304a5f/v2/hero-room.png) center 55%/cover no-repeat!important;padding:190px 6% 110px!important;min-height:min(88vh,760px)!important;display:flex!important;align-items:center!important;justify-content:center!important;text-align:center}"
+"html body .pg-hero.pg-hero::before{display:none!important}"
+"html body .pg-hero.pg-hero::after{content:''!important;display:block!important;position:absolute;inset:0;background:linear-gradient(0deg,rgba(40,28,18,.66),rgba(40,28,18,.28) 60%,rgba(40,28,18,.2))!important;z-index:1}"
+"html body .pg-hero.pg-hero>*:not(.pgr-wrap){display:none!important}"
+"html body .pg-hero.pg-hero .pgr-wrap{margin:0 auto!important;text-align:center!important}.pgr-wrap{position:relative;z-index:2;max-width:760px;width:100%;direction:rtl;font-family:'IBM Plex Sans Arabic',sans-serif;animation:pgrUp .9s cubic-bezier(.2,.7,.2,1) .2s both}"
+"@keyframes pgrUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}"
+".pgr-k{display:inline-block;font-size:14px;font-weight:700;color:#F3E6D6;border-bottom:1px solid rgba(243,230,214,.5);padding-bottom:8px;margin-bottom:16px}"
+"html body .pg-hero.pg-hero .pgr-wrap h1{font-size:clamp(32px,4.6vw,60px);line-height:1.35;color:#fff!important;margin:0;text-shadow:0 2px 20px rgba(0,0,0,.35)!important}"
+"html body .pg-hero.pg-hero .pgr-wrap p{font-size:17px;line-height:1.9;color:#F3ECE3!important;margin:14px auto 28px;max-width:600px;text-shadow:0 1px 10px rgba(0,0,0,.35)!important}"
+".pgr-cta{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}.pgr-cta a{border-radius:99px;padding:15px 32px;font-weight:700;font-size:16px;text-decoration:none!important;cursor:pointer}"
+".pgr-cta .g{background:#A0643A;color:#fff!important}.pgr-cta .g:hover{background:#8E5631}.pgr-cta .o{border:1.5px solid rgba(255,255,255,.85);color:#fff!important}.pgr-cta .o:hover{background:rgba(255,255,255,.12)}"
+".pgr-st{display:flex;gap:40px;justify-content:center;margin-top:36px}.pgr-st b{display:block;font-size:24px;color:#fff}.pgr-st span{font-size:13px;color:#EADBC8}"
+"@media(max-width:700px){html body .pg-hero.pg-hero.pg-hero{padding:170px 6% 70px!important;min-height:620px!important}.pgr-cta a{flex:1 1 100%}.pgr-st{gap:22px}}"
+"@media(prefers-reduced-motion:reduce){.pgr-wrap{animation:none}}";
function heroPhoto(){
  var h=document.querySelector('.pg-hero');if(!h)return false;if(h.querySelector('.pgr-wrap'))return true;
  if(!document.getElementById('pgr-css')){var s=document.createElement('style');s.id='pgr-css';s.textContent=HPCSS;document.head.appendChild(s)}
  var w=document.createElement('div');w.className='pgr-wrap';
  w.innerHTML='<span class="pgr-k">خبرة أكثر من 40 سنة</span><h1>ستائر تُفصّل على مقاسك،<br>بذوق سعودي أصيل</h1><p>نجيك، نقيس، نفصّل ونركّب لين بيتك. بلاك أوت، شفافة، ولنن بأقمشة منتقاة.</p>'
   +'<div class="pgr-cta"><a class="g" data-go="g">صمّم ستارتك الآن</a><a class="o" data-go="w">احجز زيارة منزلية</a></div>'
   +'<div class="pgr-st"><div><b>+40</b><span>سنة خبرة</span></div><div><b>100%</b><span>تفصيل على مقاسك</span></div><div><b>لين بيتك</b><span>زيارة وتركيب</span></div></div>';
  h.appendChild(w);
  w.querySelectorAll('[data-go]').forEach(function(a){a.onclick=function(){var o=h.querySelector(a.dataset.go==='g'?'.pg-btn-g':'.pg-btn-w');if(o)o.click()}});
  return true;
}
(function t(n){if(!heroPhoto()&&n<60)setTimeout(function(){t(n+1)},100)})(0);

/* =====================================================================
   الأسعار + شكل الخياطة لكل طبقة + «عناصر السلة»
   - سعر المتر لكل موديل (من ورقة الأسعار)
   - بعد التركيب: خطوة «شكل خياطة الستارة» فيها بطاقة لكل طبقة
   - المراجعة والملخص: عناصر السلة (القماش + التفصيل) والمجموع
   ===================================================================== */
/* تفصيل لكل متر — شريط 20 من الورقة؛ الحلقات والكالونات 15 (تأكد من الرقم) */
var SEW=[{v:'شريط',p:20,img:'https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@cacb6fb/v2/steps/tape.jpg'},{v:'حلقات',p:15,img:'https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@cacb6fb/v2/steps/rings.jpg'},{v:'كالونات',p:15,img:'https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@cacb6fb/v2/steps/pleat.jpg'},{v:'ويفي',p:30,img:'https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@cacb6fb/v2/steps/wave.jpg'}];
/* المجرى: ويفي بدل كالونات (سعر ويفي 30 ر.س/متر) */
function sewOpts(w){var x=w&&w.install==='مجرى'?'كالونات':'ويفي';return SEW.filter(function(s){return s.v!==x})}
/* اختيار قديم ما يناسب المجرى/الماصورة يتحول لبديله */
function sewFix(w){var m=w&&w.install==='مجرى'?{'كالونات':'ويفي'}:{'ويفي':'كالونات'};(w&&w.layers||[]).forEach(function(l){if(m[l.sew])l.sew=m[l.sew]});if(w&&m[w.head])w.head=m[w.head]}
var FULL=2.5; /* الافتراضي قبل اختيار الخياطة */
/* كمية القماش = عرض الجدار × معامل الكسرات حسب الخياطة */
var FOLD={'شريط':2,'حلقات':2,'كالونات':2.5,'ويفي':3};
function sewP(v){var s=SEW.filter(function(x){return x.v===v})[0];return s?s.p:0}
function priceTxt(t,m){var p=PRICE_M[t+'|'+m];return p?p+' ر.س / المتر':'السعر عند الطلب'}
function meters(w,l){if(w.measure==='visit'||!(+w.w>0))return 0;var f=(l&&FOLD[l.sew])||FULL;return Math.ceil(+w.w/100*f*4)/4}
/* التفصيل بعرض الجدار بالمتر (100 سم = 1) */
function wallM(w){if(w.measure==='visit'||!(+w.w>0))return 0;return Math.ceil(+w.w/100*4)/4}
var INSTALL_P=45; /* تركيب لكل متر من عرض الجدار */
function money(n){return (Math.round(n*100)/100).toLocaleString('en-US')+' ر.س'}
function cartItems(){
  var it=[];
  S.win.forEach(function(w,wi){if(!designed(w))return;
    w.layers.forEach(function(l,li){if(!l.type)return;var p=PRICE_M[l.type+'|'+l.model]||0,q=meters(w,l);
      it.push({n:'ستارة '+l.type+' · '+l.model+(l.color?' · '+l.color:''),t:'نافذة '+(wi+1)+' · طبقة '+(li+1),q:q,p:p,img:(typeof IMG!=='undefined'&&IMG['model:'+l.type+':'+l.model])||''});
      if(l.sew)it.push({n:'خدمة تفصيل '+l.sew,t:'نافذة '+(wi+1)+' · طبقة '+(li+1),q:wallM(w),p:sewP(l.sew),img:(SEW.filter(function(x){return x.v===l.sew})[0]||{}).img});
    });
    it.push({n:'خدمة تركيب الستائر',t:'نافذة '+(wi+1),q:wallM(w),p:INSTALL_P,img:''});
  });
  return it;
}
function cartHTML(){
  var it=cartItems();if(!it.length)return '';
  var tot=0,known=true;
  /* مجموعة لكل نافذة (تنطوي) والقائمة تمرر داخل الصندوق */
  var G=[],gi={};
  it.forEach(function(x){var k=x.t.split(' · ')[0];if(!(k in gi)){gi[k]=G.length;G.push({k:k,s:0,r:[]})}var g=G[gi[k]],line=x.q*x.p;if(!x.q||!x.p)known=false;tot+=line;g.s+=line;
    var sub=x.t.split(' · ')[1];
    g.r.push('<div class="pgk-it">'+(x.img?'<img src="'+esc(x.img)+'" alt="">':'<i></i>')+'<div><b>'+esc(x.n)+'</b>'+(sub?'<small>'+esc(sub)+'</small>':'')
     +'<span>الكمية: '+(x.q?x.q+' '+(x.u||'متر'):'بالمقاس')+' × '+(x.p?x.p+' ر.س':'لاحقاً')+'</span><em>'+(x.q&&x.p?money(line):'—')+'</em></div></div>')});
  var rows='<div class="pgk-list">'+G.map(function(g){return '<details class="pgk-g" open><summary><span>'+esc(g.k)+'</span><strong>'+(g.s?money(g.s):'')+'</strong></summary>'+g.r.join('')+'</details>'}).join('')+'</div>';
  return '<div class="pgk-cart"><h4>عناصر السلة</h4>'+rows
   +'<div class="pgk-tot"><span>السعر الإجمالي'+(known?'':' (تقريبي)')+'</span><strong>'+(tot?money(Math.ceil(tot)):'بعد المقاس')+'</strong></div>'
   +'<p class="pgk-n">ⓘ القماش = عرض الجدار × الكسرات (شريط وحلقات ×2، كالونات ×2.5، ويفي ×3)، والتفصيل والتركيب بعرض الجدار. قد يختلف السعر النهائي بعد المعاينة والمقاسات الدقيقة.</p></div>';
}
var PRCSS=""
+".pgk-sewl{display:grid;gap:18px}.pgk-ly{display:grid;grid-template-columns:240px 1fr;gap:20px;align-items:center;background:#fff;border:1px solid #E2D6C3;border-radius:16px;padding:16px}"
+".pgk-ly>.ph{border-radius:12px;overflow:hidden;aspect-ratio:4/3;background:#EFE7DA}.pgk-ly>.ph img{width:100%;height:100%;object-fit:cover;display:block}"
+".pgk-ly h3{margin:0 0 4px;font-size:19px;color:#5B4636}.pgk-ly small{color:#A0643A}.pgk-ly h5{margin:12px 0 10px;font-size:15px;color:#5B4636}.pgk-ly h5 i{color:#C0392B;font-style:normal}"
+".pgk-so{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}"
+".pgk-so button{background:#fff;border:1.5px solid #E2D6C3;border-radius:12px;overflow:hidden;padding:0;cursor:pointer;font-family:inherit;text-align:center;transition:border-color .2s}"
+".pgk-so button img{width:100%;height:78px;object-fit:cover;display:block}.pgk-so button b{display:block;font-size:14px;color:#5B4636;padding:7px 4px 0}.pgk-so button span{display:block;font-size:12px;color:#A0643A;padding:0 4px 8px}"
+".pgk-so button.sel{border-color:#A0643A;box-shadow:0 0 0 2px #A0643A}"
+"@media(max-width:700px){.pgk-ly{grid-template-columns:1fr}.pgk-so button img{height:64px}}"
+".pgk-cart{background:#fff;border:1px solid #E2D6C3;border-radius:16px;padding:16px 18px;margin-top:14px}.pgk-cart h4{margin:0 0 12px;font-size:18px;color:#5B4636;border-bottom:1px solid #CBB89A;padding-bottom:8px}"
+".pgk-it{display:grid;grid-template-columns:48px 1fr;gap:12px;align-items:start;border:1px solid #EFE7DA;border-radius:10px;padding:10px;margin-bottom:8px}"
+".pgk-it img,.pgk-it>i{width:48px;height:48px;border-radius:8px;object-fit:cover;background:#EFE7DA}"
+".pgk-it b{display:block;font-size:14.5px;color:#5B4636}.pgk-it small{display:block;font-size:12px;color:#8A7A68}.pgk-it span{display:block;font-size:13px;color:#6B5340;margin-top:3px}.pgk-it em{display:block;font-style:normal;font-weight:700;color:#A0643A;margin-top:2px}"
+".pgk-tot{display:flex;justify-content:space-between;align-items:center;background:#F6F1E9;border:1px solid #CBB89A;border-radius:12px;padding:14px 16px;margin-top:10px}.pgk-tot span{font-weight:700;color:#5B4636}.pgk-tot strong{font-size:24px;color:#A0643A}"
+".pgk-n{font-size:12.5px;color:#7A6450;margin:10px 0 0}"
+".pgk-list{max-height:380px;overflow-y:auto;overscroll-behavior:contain;padding-left:2px}"
+".pgk-g{border-right:3px solid #A0643A;background:#FAF6F0;border-radius:10px;padding:0 8px 4px;margin-bottom:10px}"
+".pgk-g summary{display:flex;justify-content:space-between;align-items:center;cursor:pointer;padding:10px 4px;font-weight:700;color:#5B4636;list-style:none}.pgk-g summary::-webkit-details-marker{display:none}"
+".pgk-g summary span:before{content:'⌄';display:inline-block;margin-left:6px;transition:transform .2s}.pgk-g:not([open]) summary span:before{transform:rotate(90deg)}.pgk-g summary strong{font-size:14px;color:#5B4636}"
+".pgk-g .pgk-it{background:#fff;margin-bottom:6px}"
+"html body .pgd .pgd-side .pgk-cart{padding:12px;margin-top:10px}html body .pgd .pgd-side .pgk-it{grid-template-columns:36px 1fr;padding:8px}html body .pgd .pgd-side .pgk-it img,html body .pgd .pgd-side .pgk-it>i{width:36px;height:36px}html body .pgd .pgd-side .pgk-tot strong{font-size:19px}";
(function(){
  var s=document.createElement('style');s.id='pgk-css';s.textContent=PRCSS;document.head.appendChild(s);
  ST.sew={ph:1,t:'شكل خياطة الستارة',s:'اختر ستايل الخياطة لكل طبقة من الستارة'};
  if(typeof PGD_ORDER!=='undefined'){var i=PGD_ORDER.indexOf('head');if(i>-1)PGD_ORDER.splice(i,1,'sew')}
  var _v=valid;valid=function(k){
    if(k==='sew'){var w=cw(),ok=sewOpts(w).map(function(x){return x.v}),bad=w.layers.filter(function(l){return l.type&&ok.indexOf(l.sew)<0})[0];return bad?'اختر شكل الخياطة لكل طبقة':''}
    return _v(k)};
  var _n=next;next=function(){
    if(cur==='install'){var m=valid(cur);if(m){err(m);return}return go('sew')}
    if(cur==='sew'){var m2=valid(cur);if(m2){err(m2);return}var w=cw();w.head=w.layers[0].sew;return go('acc')}
    return _n()};
  var _b=body;body=function(){
    if(cur!=='sew')return _b();
    var w=cw();
    return '<div class="pgk-sewl">'+w.layers.map(function(l,i){if(!l.type)return '';
      var im=(typeof IMG!=='undefined'&&IMG['model:'+l.type+':'+l.model])||'';
      return '<div class="pgk-ly"><div class="ph">'+(im?'<img src="'+esc(im)+'" alt="">':'')+'</div><div><h3>الطبقة '+(i+1)+': '+esc(l.type)+' · '+esc(l.model)+'</h3><small>'+esc(l.color||'')+' · '+priceTxt(l.type,l.model)+'</small>'
       +'<h5>شكل خياطة الستارة: <i>*</i></h5><div class="pgk-so">'+sewOpts(w).map(function(x){return '<button type="button" data-sew="'+i+'|'+x.v+'"'+(l.sew===x.v?' class="sel"':'')+'><img src="'+x.img+'" alt=""><b>'+x.v+'</b><span>('+x.p+' ر.س / متر)</span></button>'}).join('')+'</div></div></div>'}).join('')
     +'</div><p class="pgd-hint" style="text-align:center">يرجى اختيار ستايل لكل طبقة من الستارة.</p>';
  };
  /* أزرار الخياطة */
  document.addEventListener('click',function(e){var b=e.target.closest('[data-sew]');if(!b)return;e.preventDefault();
    var a=b.dataset.sew.split('|'),w=cw();w.layers[+a[0]].sew=a[1];save();render();
    if(!valid('sew'))setTimeout(next,300)});
  /* عناصر السلة: في المراجعة وفي الملخص */
  var _a=amountHTML;amountHTML=function(){return _a()};
  var _b2=body;body=function(){var h=_b2();if(cur==='review')h=h.replace('<div class="pgd-amt">',cartHTML()+'<div class="pgd-amt">');return h};
  var _s=side;side=function(){_s();var el=root&&root.querySelector('.pgd-side');if(el&&cur!=='review'){var c=cartHTML();if(c){el.insertAdjacentHTML('beforeend',c);
      /* السلة تغني عن «ملخص طلبك» وقيمته (إلا عربون الزيارة) */
      [].forEach.call(el.querySelectorAll(':scope>h4,:scope>.wn'+(S.path==='visit'?'':',:scope>.tot')),function(x){x.remove()})}}};
  /* نص الطلب (واتساب/ملاحظة السلة) فيه الأسعار */
  var _rs=render;render=function(){(S.win||[]).forEach(sewFix);return _rs.apply(this,arguments)};
  var _wr=winRows;winRows=function(w){var r=_wr(w);w.layers.forEach(function(l,j){if(l.sew)r.push(['خياطة الطبقة '+(j+1),l.sew+' ('+sewP(l.sew)+' ر.س/م)'])});return r};
  var _t=text;text=function(){var t=_t(),it=cartItems();if(!it.length)return t;var tot=0;
    t+='\n\nعناصر السلة:\n'+it.map(function(x){tot+=x.q*x.p;return '- '+x.n+' ('+x.t+'): '+(x.q||'؟')+' م × '+(x.p||'؟')+' = '+(x.q&&x.p?money(x.q*x.p):'—')}).join('\n')+'\nالإجمالي: '+money(Math.ceil(tot));return t};
})();

/* ===== الرول والإكسسوارات: كل وحدة في تصنيفها، بصور منتجات المتجر ===== */
var SHOP={"roll":[["ستارة رول سادة",50,"https://cdn.salla.sa/nrlOE/8b89a71a-bf83-4a42-b59b-53a5c55a06d2-500x497.0703125-iQkATQxyCEtNBwd67dbnkJZTQ0IULpExQjlxSeBd.jpg","https://paris-sa.com/ar/%D8%B3%D8%AA%D8%A7%D8%B1%D8%A9-%D8%B1%D9%88%D9%84-%D8%B3%D8%A7%D8%AF%D8%A9/p923270938"],
 ["ستارة رول تركي طبقتين",199,"https://cdn.salla.sa/nrlOE/q7ysFU582PPXV44gV9dnVpIzEdirW5eDUg10DWNs.png","https://paris-sa.com/ar/%D8%B3%D8%AA%D8%A7%D8%B1%D8%A9-%D8%B1%D9%88%D9%84-%D8%AA%D8%B1%D9%83%D9%8A-%D8%B7%D8%A8%D9%82%D8%AA%D9%8A%D9%86/p1843070478"],
 ["ستارة رول تركي طبقتين",199,"https://cdn.salla.sa/nrlOE/zD3pxUJYuezFqNxR0iFh9WN4NsBKAR5szTuIMbqo.png","https://paris-sa.com/ar/%D8%B3%D8%AA%D8%A7%D8%B1%D8%A9-%D8%B1%D9%88%D9%84-%D8%AA%D8%B1%D9%83%D9%8A-%D8%B7%D8%A8%D9%82%D8%AA%D9%8A%D9%86/p2121088965"],
 ["ستارة رول تركي طبقتين",199,"https://cdn.salla.sa/nrlOE/yNUPCPukQKDgmqpADblIrY7JnwwSzLny7KWGOb0T.png","https://paris-sa.com/ar/%D8%B3%D8%AA%D8%A7%D8%B1%D8%A9-%D8%B1%D9%88%D9%84-%D8%AA%D8%B1%D9%83%D9%8A-%D8%B7%D8%A8%D9%82%D8%AA%D9%8A%D9%86/p220633889"],
 ["ستارة رول تركي طبقتين",199,"https://cdn.salla.sa/nrlOE/CCLd5F6Q33jqwDCOZDscYH1105cfnZhyYNXgxRaD.png","https://paris-sa.com/ar/%D8%B3%D8%AA%D8%A7%D8%B1%D8%A9-%D8%B1%D9%88%D9%84-%D8%AA%D8%B1%D9%83%D9%8A-%D8%B7%D8%A8%D9%82%D8%AA%D9%8A%D9%86/p426879069"],
 ["ستارة رول تركي طبقتين",199,"https://cdn.salla.sa/nrlOE/iEVc3WBO1tIEKg0bgkQoqPlMUXwcp9rbmjFxtfZj.png","https://paris-sa.com/ar/%D8%B3%D8%AA%D8%A7%D8%B1%D8%A9-%D8%B1%D9%88%D9%84-%D8%AA%D8%B1%D9%83%D9%8A-%D8%B7%D8%A8%D9%82%D8%AA%D9%8A%D9%86/p432583832"],
 ["ستارة رول تركي طبقتين",199,"https://cdn.salla.sa/nrlOE/Wcr7DYsFbxZZpnp2y64vDydt2gagRK2FwxcDKhon.png","https://paris-sa.com/ar/%D8%B3%D8%AA%D8%A7%D8%B1%D8%A9-%D8%B1%D9%88%D9%84-%D8%AA%D8%B1%D9%83%D9%8A-%D8%B7%D8%A8%D9%82%D8%AA%D9%8A%D9%86/p764941788"],
 ["ستائر رول جاكار - 670",60,"https://cdn.salla.sa/nrlOE/8b7ccf8d-addd-4806-b2ff-830359e7b8b0-500x496.5-9jcsHcwU8hDmbHEQYObN1siRvKCOY6VkJQt7ZVaT.webp","https://paris-sa.com/ar/%D8%B3%D8%AA%D8%A7%D8%A6%D8%B1%20%D8%B1%D9%88%D9%84%20%D8%AC%D8%A7%D9%83%D8%A7%D8%B1%20-%20670/p1493207382"],
 ["ستائر رول ثري دي",79,"https://cdn.salla.sa/nrlOE/oscRiRWbKM71t5CbsKtNKy0sIvrqRJ2vje54dcMG.jpg","https://paris-sa.com/ar/%D8%B3%D8%AA%D8%A7%D8%A6%D8%B1-%D8%B1%D9%88%D9%84-%D8%AB%D8%B1%D9%8A-%D8%AF%D9%8A/p1001108410"],
 ["ستائر رول ثري دي",79,"https://cdn.salla.sa/nrlOE/bosBnk5UFegGA8kFe8eZmI0mY8ecWq1vGauXaMkg.jpg","https://paris-sa.com/ar/%D8%B3%D8%AA%D8%A7%D8%A6%D8%B1-%D8%B1%D9%88%D9%84-%D8%AB%D8%B1%D9%8A-%D8%AF%D9%8A/p1002925274"],
 ["ستائر رول ثري دي",79,"https://cdn.salla.sa/nrlOE/40jGgMSaHq20Y7UEnderas4z2oIQZT3FzmGGPsMl.jpg","https://paris-sa.com/ar/%D8%B3%D8%AA%D8%A7%D8%A6%D8%B1-%D8%B1%D9%88%D9%84-%D8%AB%D8%B1%D9%8A-%D8%AF%D9%8A/p1097973659"],
 ["ستائر رول ثري دي",79,"https://cdn.salla.sa/nrlOE/fZppo3fHuOmkNrtaOHDErUAVQKOLn1eLt1EANcyM.jpg","https://paris-sa.com/ar/%D8%B3%D8%AA%D8%A7%D8%A6%D8%B1-%D8%B1%D9%88%D9%84-%D8%AB%D8%B1%D9%8A-%D8%AF%D9%8A/p1203595117"],
 ["ستائر رول ثري دي",79,"https://cdn.salla.sa/nrlOE/O0juQeKAOJVYXl7y1xa5lioiL7oxSJuwDVma54ng.jpg","https://paris-sa.com/ar/%D8%B3%D8%AA%D8%A7%D8%A6%D8%B1-%D8%B1%D9%88%D9%84-%D8%AB%D8%B1%D9%8A-%D8%AF%D9%8A/p1373959961"],
 ["ستائر رول ثري دي",79,"https://cdn.salla.sa/nrlOE/bUQROEgCL13DzzSZRlmGvq6c6RX8BtrFHDYDmFDH.jpg","https://paris-sa.com/ar/%D8%B3%D8%AA%D8%A7%D8%A6%D8%B1-%D8%B1%D9%88%D9%84-%D8%AB%D8%B1%D9%8A-%D8%AF%D9%8A/p1471926905"],
 ["ستائر رول ثري دي",79,"https://cdn.salla.sa/nrlOE/jcbBSpjJEAhtdS6uck6MSSdv5oOMpduLOhqKdt2r.jpg","https://paris-sa.com/ar/%D8%B3%D8%AA%D8%A7%D8%A6%D8%B1-%D8%B1%D9%88%D9%84-%D8%AB%D8%B1%D9%8A-%D8%AF%D9%8A/p1645100263"],
 ["ستائر رول ثري دي",79,"https://cdn.salla.sa/nrlOE/9ciK4AaPEc3jlQwfhcXFgMzd8CIMslrlYpKZlT9D.jpg","https://paris-sa.com/ar/%D8%B3%D8%AA%D8%A7%D8%A6%D8%B1-%D8%B1%D9%88%D9%84-%D8%AB%D8%B1%D9%8A-%D8%AF%D9%8A/p1669130213"],
 ["ستائر رول ثري دي",79,"https://cdn.salla.sa/nrlOE/KyTU4qNbkDigpFqevtwVBQqg9gfZJpp1iZYRRFj3.jpg","https://paris-sa.com/ar/%D8%B3%D8%AA%D8%A7%D8%A6%D8%B1-%D8%B1%D9%88%D9%84-%D8%AB%D8%B1%D9%8A-%D8%AF%D9%8A/p1816428565"],
 ["ستائر رول ثري دي",79,"https://cdn.salla.sa/nrlOE/qQy9H5MMOT9sjHRQd6zKKFMEdW9F7VcpYTr8nk4C.jpg","https://paris-sa.com/ar/%D8%B3%D8%AA%D8%A7%D8%A6%D8%B1-%D8%B1%D9%88%D9%84-%D8%AB%D8%B1%D9%8A-%D8%AF%D9%8A/p1998552795"],
 ["ستائر رول ثري دي",79,"https://cdn.salla.sa/nrlOE/uFZrflmhXuGQtpVHDLWEDsBVaQda3e46VFd9v4pP.jpg","https://paris-sa.com/ar/%D8%B3%D8%AA%D8%A7%D8%A6%D8%B1-%D8%B1%D9%88%D9%84-%D8%AB%D8%B1%D9%8A-%D8%AF%D9%8A/p2101465731"],
 ["ستائر رول ثري دي",79,"https://cdn.salla.sa/nrlOE/JAsG6MhPv3rarfEixAkPDV8Z0Q5lJ5yr86Z0Et1z.jpg","https://paris-sa.com/ar/%D8%B3%D8%AA%D8%A7%D8%A6%D8%B1-%D8%B1%D9%88%D9%84-%D8%AB%D8%B1%D9%8A-%D8%AF%D9%8A/p343730753"],
 ["ستائر رول ثري دي",79,"https://cdn.salla.sa/nrlOE/qsuH6yAbP9dgE402r0SGb8fjdgukezq9zL55niCF.jpg","https://paris-sa.com/ar/%D8%B3%D8%AA%D8%A7%D8%A6%D8%B1-%D8%B1%D9%88%D9%84-%D8%AB%D8%B1%D9%8A-%D8%AF%D9%8A/p644695811"],
 ["ستائر رول ثري دي",79,"https://cdn.salla.sa/nrlOE/jp3SGTo6MCjCJ9BtkbLiqtQux3pcV5bWROj0eGYF.jpg","https://paris-sa.com/ar/%D8%B3%D8%AA%D8%A7%D8%A6%D8%B1-%D8%B1%D9%88%D9%84-%D8%AB%D8%B1%D9%8A-%D8%AF%D9%8A/p768040269"],
 ["ستائر رول مربعات مكتبية - بني فاتح",150,"https://cdn.salla.sa/nrlOE/6j9av9Wu2AlTIknLEpjbmdTP5k2VLtSevIcEM6se.jpg","https://paris-sa.com/ar/%D8%B3%D8%AA%D8%A7%D8%A6%D8%B1-%D8%B1%D9%88%D9%84-%D9%85%D8%B1%D8%A8%D8%B9%D8%A7%D8%AA-%D9%85%D9%83%D8%AA%D8%A8%D9%8A%D8%A9-%D8%A8%D9%86%D9%8A-%D9%81%D8%A7%D8%AA%D8%AD/p926341219"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/HIckzTCnLTuKKujuOlVZ2BKKKTRBojy2hWl09VX7.jpg", "https://paris-sa.com/ar/paris-sa/p165408746"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/ZNaYDzbjiumw446tTr321bxwCs0N8MuAUdLZNGsg.jpg", "https://paris-sa.com/ar/paris-sa/p550313914"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/mZv30Up1EzQF2nplYuXJqZg7V2yfC6jZwb0ahbv3.jpg", "https://paris-sa.com/ar/paris-sa/p574430567"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/TbE1JE81eSTE4CpsugdF2ocpnwEetwHkkUFKioDu.jpg", "https://paris-sa.com/ar/paris-sa/p1058951961"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/RDxinquYMqgKV3acKCMzKyJf42EXtwXchv85vBFJ.jpg", "https://paris-sa.com/ar/paris-sa/p28215644"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/Jv90EzsWEBsvwz6h9OcYqw9kjzZHEJvMy7uwL9Gu.jpg", "https://paris-sa.com/ar/paris-sa/p935357011"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/yvGvhVmTcE5HuHljwCDCV77iIfIDlnSia5xnqaUU.jpg", "https://paris-sa.com/ar/paris-sa/p57653763"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/LpGaMX4bLFE6wRHvSYYJ2wYkRwjm49obiEgQLUzS.jpg", "https://paris-sa.com/ar/paris-sa/p830642946"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/3MbSTRyD1HAIw6fnQ3qw6M2Biyiblgg7ukStmj5L.jpg", "https://paris-sa.com/ar/paris-sa/p764792018"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/fu4qnKKobWtbjQF8VNJkVxUn5fRAiLZZkAzgyQrV.jpg", "https://paris-sa.com/ar/paris-sa/p1405660625"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/SdQGEOJQoA6QZuxLdSusEmsArvdLUi02zKEjltWX.jpg", "https://paris-sa.com/ar/paris-sa/p1316574745"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/wEqmrVsOUf54IgQyDj7sXP0ANvlCFMBF7IzvZMAv.jpg", "https://paris-sa.com/ar/paris-sa/p2090612504"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/mxyWl5ar2NzEhdt9KLeKDMFQHzMcdXbHBKCfK5Az.jpg", "https://paris-sa.com/ar/paris-sa/p1658235741"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/YzOawklZkv4JCOCthdO7rmQZKbfq7lSCKODb4oXu.jpg", "https://paris-sa.com/ar/paris-sa/p1193504083"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/5R8SndTi7ZkP3ZdyZJa4qUSVpx8Rn06Jndu6iy60.jpg", "https://paris-sa.com/ar/paris-sa/p1229316885"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/XEoFTmN0QHHaemX2ccDTSowrBdrYvXZBXcOMWq5Z.jpg", "https://paris-sa.com/ar/paris-sa/p2138620948"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/ndur0ofrM3HvhxMryPuWSNwYHmG0yi800dKr8JLF.jpg", "https://paris-sa.com/ar/paris-sa/p332667208"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/NHH7PgBc21nLZt2DgNGQzpQ5pcMPZRxsjBJuoMB2.jpg", "https://paris-sa.com/ar/paris-sa/p1175452239"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/vMEuxzbOseDrpJ8bS4Yb0hMimuN6uWMn6ceR6sIk.jpg", "https://paris-sa.com/ar/paris-sa/p1521638350"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/CicFxT3rWHOOwVEMpDqJBGhA0Lwkth1ShiWTlmMT.jpg", "https://paris-sa.com/ar/paris-sa/p148192461"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/3UOdN5bJnSLQ3Sc6mRjFtjFE1REvhNLxTb56VsxP.jpg", "https://paris-sa.com/ar/paris-sa/p487455210"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/voHt36J8XbCRwq4Mv2JiSoIg0oWzu2E6vl0gPjDk.jpg", "https://paris-sa.com/ar/paris-sa/p980445531"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/qrySWSyA2zHcRQq14QZXs1iquh1rnF0LawnX6Pz0.jpg", "https://paris-sa.com/ar/paris-sa/p1756056154"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/J8ygmFQVBdlQskiPjEo6rChVIPtQVDJIiQsvdMJm.jpg", "https://paris-sa.com/ar/paris-sa/p693696102"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/CtroMiAbmxMNap8UF75u0FULJRV03sZjcgGlSbqH.jpg", "https://paris-sa.com/ar/paris-sa/p335964953"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/uQcA6Hk9V0UJ6j67njL1d0Ho7vYcDh7NUGdxSFLk.jpg", "https://paris-sa.com/ar/paris-sa/p687991259"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/Z4CoSzFGVoDTZFbYGZ51aeS9YLCDgGY3klBF9qbq.jpg", "https://paris-sa.com/ar/paris-sa/p1596246746"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/IYWEDzgk26B4S0lIeopbIgMGv02xD1af1mdQgZZy.jpg", "https://paris-sa.com/ar/paris-sa/p1275372951"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/M1znsmodXVOBPSQj7dNXMHStv7ErsaREcfcH0SNb.jpg", "https://paris-sa.com/ar/paris-sa/p534147039"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/cp9BEJanageMrw1soXD2XFweWC1DMsLRtxcKKzdx.jpg", "https://paris-sa.com/ar/paris-sa/p1417339859"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/OKQ9olL2g5nXsVZYeoP8lDcTe33W5NPvWUiwED3j.jpg", "https://paris-sa.com/ar/paris-sa/p2112572357"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/37ProSBvY883yNR650JGkIoCGwUezla3f4gtIuDk.jpg", "https://paris-sa.com/ar/paris-sa/p1486004472"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/FhXsZFCFqJ5R3XyReFTAXBZXe1k2P9I77Weamf7K.jpg", "https://paris-sa.com/ar/paris-sa/p1125287260"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/VtnKhVcZ33Jluc7m2ImHHPIDZTjCPitIJtaFJ8wv.jpg", "https://paris-sa.com/ar/paris-sa/p1899259475"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/GoxnbCHR30Si9TXvrcD7g4Lzet4XG2aZBp2ATkG2.jpg", "https://paris-sa.com/ar/paris-sa/p1308430920"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/f0kTW2LuWO6uuNiP24FZ0tBrLAz6q5hlhgWXzW1X.jpg", "https://paris-sa.com/ar/paris-sa/p1166396741"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/GjyCrkAFqhK7g6Da0yYSctL580KggQVK3TWs32cV.jpg", "https://paris-sa.com/ar/paris-sa/p1801552185"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/E21Ze2X17Y9YzKLL5dcGo3Qam9Vo8Vfx2KBT6z4Q.jpg", "https://paris-sa.com/ar/paris-sa/p429613624"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/0v1YjuhH1Bp51lypRYKUQGdnmMNAsUZBhe02j2cn.jpg", "https://paris-sa.com/ar/paris-sa/p207818747"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/fiR13qPhxk0RcvR06CTRncRC046gSjSAVcaZ03SE.jpg", "https://paris-sa.com/ar/paris-sa/p847700218"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/eYtlhaG1GivUMck4BG6pTYN6MBc7f2smrQJuIswe.jpg", "https://paris-sa.com/ar/paris-sa/p910043027"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/1lvzTKoSAtot8oLnm7FaSR0PWsm3AuM6EtCoO1jW.jpg", "https://paris-sa.com/ar/paris-sa/p418724018"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/yeVXuMMlNZtVJvZYhegIqFit6s3dlGjRIFEWBtIM.jpg", "https://paris-sa.com/ar/paris-sa/p297746420"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/7iZeXBqoven7UUO6awVxw0Jqzm6ufrJtIR9tt9Is.jpg", "https://paris-sa.com/ar/paris-sa/p1020474472"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/i5jirkU5ZBHNeRQCUPYsjCFiNDl406voq8d8lnS2.jpg", "https://paris-sa.com/ar/paris-sa/p1959540910"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/dduF9wHAPPuMn8AOUunYrmjzb1bi8Rz21ddlRxax.jpg", "https://paris-sa.com/ar/paris-sa/p174810571"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/rngqiCP4o32lbwcqvvpc5tZbjagZOthptCbt3uzY.jpg", "https://paris-sa.com/ar/paris-sa/p254679081"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/acLkW9GeZuQEg9Tk4eiC8fOnz5LEhSRDVR41re9b.jpg", "https://paris-sa.com/ar/paris-sa/p1386213955"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/jnmTh0HPELle5jWITdF5zR91ifV7ep8BPAj0lsvU.jpg", "https://paris-sa.com/ar/paris-sa/p143179897"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/NCnBNnGXv5d524wtqcj2bO6j7R8dWRqk0VUVAdQ5.jpg", "https://paris-sa.com/ar/paris-sa/p1065146547"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/ItIqaNV2PewdLFOLZ6hOjvtSeSA8ZqNRSvp7vWSb.jpg", "https://paris-sa.com/ar/paris-sa/p1989463392"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/7zrJIWVAJWYcIGJ7hjK9ufqlykyXOVSqFfTMDzM1.jpg", "https://paris-sa.com/ar/paris-sa/p100158211"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/pYnPc93d5YSTWG1UjDZ8N12DAkYtf8o2fAqXjOkG.jpg", "https://paris-sa.com/ar/paris-sa/p1029244646"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/DpFWOzlJH7ckJI0874q2Z5jB84Rjh974t61QmT0y.jpg", "https://paris-sa.com/ar/paris-sa/p1738559869"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/XKyfJQEyQvBh8YYbpt4P0Vdv2UzHPblMs44emVUQ.jpg", "https://paris-sa.com/ar/paris-sa/p751657484"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/aamAnrbcm9RiS6WVTAtbTp30Aanr9r0BCmCGFQTm.jpg", "https://paris-sa.com/ar/paris-sa/p1526893515"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/AlOexuRWcQ5XdietecUe5KzLtJch1iyocnB1CHDW.jpg", "https://paris-sa.com/ar/paris-sa/p1544768372"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/cKZksBHali0ETD0ZlAQFcBjhjK2o19mikB9i7IUu.jpg", "https://paris-sa.com/ar/paris-sa/p2103800349"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/KvVtKVXQcMCaMjlku7XvDuLUZoLfuKrmGq6Svelk.jpg", "https://paris-sa.com/ar/paris-sa/p1785173394"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/3yUPve5RNd3kpC7dmGGAfDi6WMSTIj95sxrKHlit.jpg", "https://paris-sa.com/ar/paris-sa/p746339898"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/1WKKj252p05bOXBrSCx3nFgCJNFKkb5a2Fkw4oC3.jpg", "https://paris-sa.com/ar/paris-sa/p1179928639"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/wmYKaa8vPe8Ly6R2c7V6ILiKf7pvPxK4zPJvja6g.jpg", "https://paris-sa.com/ar/paris-sa/p1246756768"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/XI5rIpulMGfGcjs6rWk1yAs1sdUjG7tZTq4n6RKm.jpg", "https://paris-sa.com/ar/paris-sa/p324272503"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/JaSCeNJ7Dy3YvBWU1QtfoOggd71EDVQAOeQK1Fzk.jpg", "https://paris-sa.com/ar/paris-sa/p2143488829"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/tXMtxjmBVFKgdUg4IJDKuajFhs8Q1dg3ZISHh8FE.jpg", "https://paris-sa.com/ar/paris-sa/p1287131266"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/USnTobIxZwNv1BmctIOV92fVGLn78ETOIPXitsIQ.jpg", "https://paris-sa.com/ar/paris-sa/p1563602525"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/xPxE6pqj6X3xTRuH3cvkrMnlHbhZK2s5rv271qOb.jpg", "https://paris-sa.com/ar/paris-sa/p1202881073"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/B5zLRfbqLAiOtBz0MSfkA3fgp6MZshAzNa7dAoez.jpg", "https://paris-sa.com/ar/paris-sa/p1724250761"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/Vc2dlxNKHiUkEWmi9XdwFoLYffeJpsemncSApAOw.jpg", "https://paris-sa.com/ar/paris-sa/p1437440084"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/g3cxA9WRPsUjHYclQ1WQ5ba93uytbXdwf2dKEW2J.jpg", "https://paris-sa.com/ar/paris-sa/p1615793981"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/CphKEPXAwUfkQGPlEHcIlzXBw5eJXCkU9nOaVsyC.jpg", "https://paris-sa.com/ar/paris-sa/p1628589631"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/597DBDyLrZBjzI9AhIeMKooRx1L0gRP9zDzaOphu.jpg", "https://paris-sa.com/ar/paris-sa/p1267868307"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/0lcEZkUYO37Ji5YeZv8bONoXah7WAblhQ3e7nIKB.jpg", "https://paris-sa.com/ar/paris-sa/p1229174694"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/5Rhqh6qIVvYNXeLkfK5Hk9ARyBxyQHgMNVYhhVv9.jpg", "https://paris-sa.com/ar/paris-sa/p1426339591"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/HGuWxvsfbPjXiDneOvkdndqg48l4AmTslUa4oG7k.jpg", "https://paris-sa.com/ar/paris-sa/p1032642025"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/Y7QFfgzkIiPw6mf2RRz10z678YbxZR7jNM274U1M.jpg", "https://paris-sa.com/ar/paris-sa/p604811853"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/NGT4DHEo0WR8btnXd87A9sHke3bBIfZkur3gMe1t.jpg", "https://paris-sa.com/ar/paris-sa/p881151768"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/FwzISe9jrh9uTeJd6KTbRfTKXAGYUfJrp06xZv57.jpg", "https://paris-sa.com/ar/paris-sa/p78583267"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/F3RZpEfumtpbtfVg8vUQx48yNQPjdJ6RaQbDLgZW.jpg", "https://paris-sa.com/ar/paris-sa/p1684490759"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/uttXJoJzRBIfJLY7cUPgMxbjJxsaB4dtjae7YyhE.jpg", "https://paris-sa.com/ar/paris-sa/p70195078"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/DXXMWrV2SUimlBvgfYzg8yeW8SKTlWxA9gdUNj7S.jpg", "https://paris-sa.com/ar/paris-sa/p488180132"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/U1d1J1307TUytL42IF1cz7RucjapbXbup3sllAZK.jpg", "https://paris-sa.com/ar/paris-sa/p895853308"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/SAMN4NEL0ie5oTU3BEzH3xYZHWyLQP6cJLmC1JV6.jpg", "https://paris-sa.com/ar/paris-sa/p924886916"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/HmyehiwSE7a18FUbNnPC1H3waxd7aUig38CeyfSI.jpg", "https://paris-sa.com/ar/paris-sa/p494818290"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/ehuSz9wIInPPWJjCrKjUsQWzopxQlW8J8RyL3yKK.jpg", "https://paris-sa.com/ar/paris-sa/p1293637989"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/1703wRctsds9GapyZKIEjE111Cguwa4YoTWgROZH.jpg", "https://paris-sa.com/ar/paris-sa/p1534043011"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/2C005yWskiEwtxADW2Z2xLOzGpVqLWRINOrPkIg0.jpg", "https://paris-sa.com/ar/paris-sa/p579601228"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/j9vXzCpaYssuSeTbl138NABvOYz0fu0MCct0pLpW.jpg", "https://paris-sa.com/ar/paris-sa/p1914353424"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/S1NDPtLegABcYbHROHQbSPL69nyqOm5a1nOFvaDW.jpg", "https://paris-sa.com/ar/paris-sa/p2145122503"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/WmnNKPR0Cg7UMemZfEKBh8wleWSRBOtTkzG0sGhv.jpg", "https://paris-sa.com/ar/paris-sa/p901834051"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/X9I7DxnoOO0YbP8xOPJ0u6fA3xHPPS8uy1qZfo3x.jpg", "https://paris-sa.com/ar/paris-sa/p1740391715"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/7KdsharjN7sV5a1dS1dXjWzh3FsP0X3yl7ZtFXUZ.jpg", "https://paris-sa.com/ar/paris-sa/p219510371"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/Z0wTF3W4qCbqNdDnyyilg65y1HVj4J93s5rXIiNu.jpg", "https://paris-sa.com/ar/paris-sa/p1042645050"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/Y4UAhZggUB218pwAxCNpQXPptXJfu0h0fACuR4zZ.jpg", "https://paris-sa.com/ar/paris-sa/p667841065"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/5dkohECvaIPWRMWYdqMV5QmlhU3c6rl2PAIb7tHI.jpg", "https://paris-sa.com/ar/paris-sa/p664929341"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/krwjMSd5DtzmTKBqGWcWU9sxh3RlXf8dU1UnDf2K.jpg", "https://paris-sa.com/ar/paris-sa/p796143546"],["ستائر رول ثري دي",79, "https://cdn.salla.sa/nrlOE/qw8apjvX7InGSGZ8BVj4vHeH8ZGbltlxujWMrhty.jpg", "https://paris-sa.com/ar/paris-sa/p570823218"]],"tieback":[["مربط ستارة",15,"https://cdn.salla.sa/nrlOE/7bFp6HEsm1N2WUBMvLZjRD7FhD2dMPNfXQB2KYTp.jpg","https://paris-sa.com/ar/%D9%85%D8%B1%D8%A8%D8%B7-%D8%B3%D8%AA%D8%A7%D8%B1%D8%A9/p1235135187"],
 ["مربط ستارة",15,"https://cdn.salla.sa/nrlOE/YfV2lvR9glDnbk1rU4qhr15Z99PHECxNhUqd8lUJ.jpg","https://paris-sa.com/ar/%D9%85%D8%B1%D8%A8%D8%B7-%D8%B3%D8%AA%D8%A7%D8%B1%D8%A9/p1447818586"],
 ["مربط ستارة",15,"https://cdn.salla.sa/nrlOE/KoUQliovwr6CTcgsrRabq9WhwUxDDMe9QxCbdOYh.jpg","https://paris-sa.com/ar/%D9%85%D8%B1%D8%A8%D8%B7-%D8%B3%D8%AA%D8%A7%D8%B1%D8%A9/p1608176760"],
 ["مربط ستارة",25,"https://cdn.salla.sa/nrlOE/12BBe2vOqY8ehrB80nDlkQ8M2KMYYhnUEU9aahAo.jpg","https://paris-sa.com/ar/%D9%85%D8%B1%D8%A8%D8%B7-%D8%B3%D8%AA%D8%A7%D8%B1%D8%A9/p1658662417"],
 ["مربط ستارة",15,"https://cdn.salla.sa/nrlOE/oP5ctc73GfqH4T8v5dmcJwSyrX0xHLVKD1UgQlo8.jpg","https://paris-sa.com/ar/%D9%85%D8%B1%D8%A8%D8%B7-%D8%B3%D8%AA%D8%A7%D8%B1%D8%A9/p1709561309"],
 ["مربط ستارة",25,"https://cdn.salla.sa/nrlOE/xLRfR4twYBuX17VvivQUD3IMWz2MClufUMBe9oKE.jpg","https://paris-sa.com/ar/%D9%85%D8%B1%D8%A8%D8%B7-%D8%B3%D8%AA%D8%A7%D8%B1%D8%A9/p280617685"],
 ["مربط ستارة",45,"https://cdn.salla.sa/nrlOE/0B7glRFsgHqcu7ksNODjzPKoSkGBT1u4kMYdjnxm.jpg","https://paris-sa.com/ar/%D9%85%D8%B1%D8%A8%D8%B7-%D8%B3%D8%AA%D8%A7%D8%B1%D8%A9/p499169716"],
 ["مربط ستارة",25,"https://cdn.salla.sa/nrlOE/rvWI4V356rwCpbBdEFpsO1usfQIgAX4ctWd8GECc.jpg","https://paris-sa.com/ar/%D9%85%D8%B1%D8%A8%D8%B7-%D8%B3%D8%AA%D8%A7%D8%B1%D8%A9/p549963763"],
 ["مربط ستارة",15,"https://cdn.salla.sa/nrlOE/dwKpdp4zi3PIBbik3pMsm0dLRSih9wTsjLf4Rlmx.jpg","https://paris-sa.com/ar/%D9%85%D8%B1%D8%A8%D8%B7-%D8%B3%D8%AA%D8%A7%D8%B1%D8%A9/p574597090"],
 ["مربط ستارة",15,"https://cdn.salla.sa/nrlOE/NW1ObPzbBS0u599vE8sPuWRSFKZoN56g3R3KfapF.jpg","https://paris-sa.com/ar/%D9%85%D8%B1%D8%A8%D8%B7-%D8%B3%D8%AA%D8%A7%D8%B1%D8%A9/p775240903"]],"holders":[["مساكات ستائر",25,"https://cdn.salla.sa/nrlOE/lkqy6WLM27kfEkdMlsOrzSvJIKEPa2YJ3rDZBTmO.jpg","https://paris-sa.com/ar/%D9%85%D8%B3%D8%A7%D9%83%D8%A7%D8%AA-%D8%B3%D8%AA%D8%A7%D8%A6%D8%B1/p2124703010"]],"tape":[["شريط امريكي",40,"https://cdn.salla.sa/nrlOE/se6doGumfR6rurl8Naml8o3E1rjwaa8OHLAFWm8d.jpg","https://paris-sa.com/ar/%D8%B4%D8%B1%D9%8A%D8%B7-%D8%A7%D9%85%D8%B1%D9%8A%D9%83%D9%8A/p681612157"]],"rings":[["حلقات الستائر",0,"https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@ca3934c/v2/acc/rings.jpg",""]]};
/* التصنيفات بالترتيب المطلوب: الرول بعد اللنن، وكل إكسسوار في تصنيفه. ما فيه منتجات تطريز، فما له تصنيف */
var SCAT=[['roll','ستائر الرول','ستارة رول'],['tieback','مربط الستائر','مربط'],['holders','مسّاكات الستائر','مسّاكات'],['tape','شريط الستائر','شريط'],['rings','حلقات الستائر','حلقات'],['rods','سيخ الستائر','سيخ'],['ready','ستائر شفافة جاهزة','شفافة جاهزة'],['trees','أشجار الزينة','أشجار']];
/* أشجار الزينة: تصنيف مستقل (مو إكسسوار) */
SHOP.trees=[
 ["شجر زينة", 117, "https://cdn.salla.sa/nrlOE/0Pse2vvTTkxn8LjQgaC5DAKAo31Zc6djNYFfDDGK.jpg", "https://paris-sa.com/ar/شجر-زينة/p1416357168"],
 ["شجر زينة", 167, "https://cdn.salla.sa/nrlOE/ZiLsXUVpiumpPjXWcJyVwFG6n8sq2YqBmch7dqAw.jpg", "https://paris-sa.com/ar/شجر-زينة/p9941197"],
 ["شجر زينة", 137, "https://cdn.salla.sa/nrlOE/8kSdGQceFOQo6gOdanhmKD7Wxdna0gNhD0kqBUyw.jpg", "https://paris-sa.com/ar/شجر-زينة/p1547501757"],
 ["شجر زينة", 122, "https://cdn.salla.sa/nrlOE/fWU1VfnrlDhYK39V8Ur532wItYTb9HpUF7E46okQ.jpg", "https://paris-sa.com/ar/شجر-زينة/p484625785"],
 ["شجر زينة", 92, "https://cdn.salla.sa/nrlOE/vgw8YMB8WTEu0gPLTIZ30wo4I2Ua2Q7WOGRVwyNn.jpg", "https://paris-sa.com/ar/شجر-زينة/p1040045863"],
 ["شجر زينة", 137, "https://cdn.salla.sa/nrlOE/aMjjV31Ms1KtSBpZYGMzis7nKzKbNswTjRoBAloO.jpg", "https://paris-sa.com/ar/شجر-زينة/p1702466690"],
 ["شجر زينة", 87, "https://cdn.salla.sa/nrlOE/LzdFoabH2KqpbZwWxEAJB9u6zt8GbshTHYrfjuJg.jpg", "https://paris-sa.com/ar/شجر-زينة/p1927784807"],
 ["شجر زينة", 127, "https://cdn.salla.sa/nrlOE/yWXow8oahr1ROMAD241uDPDH1xU6hP3Pr2oT1jU7.jpg", "https://paris-sa.com/ar/شجر-زينة/p1080299321"],
 ["شجر زينة", 127, "https://cdn.salla.sa/nrlOE/9p1fuz4DKkHXYK5hiyt4YpXZt873lpjQCpSEUCen.jpg", "https://paris-sa.com/ar/شجر-زينة/p752028103"],
 ["شجر زينة", 52, "https://cdn.salla.sa/nrlOE/4CISwxiL6WW2oQvhZRB3yIvSNAWXX2cyoGw2UTYe.jpg", "https://paris-sa.com/ar/شجر-زينة/p498328764"],
 ["شجر زينة", 52, "https://cdn.salla.sa/nrlOE/huaPq8od45IjGxVLOyEI52wZQS2cGCkwNFJLNh07.jpg", "https://paris-sa.com/ar/شجر-زينة/p1382064504"],
 ["شجر زينة", 83, "https://cdn.salla.sa/nrlOE/VZo8ykR7F1yxF78VKmPZfayFEm2HeAdQ9GulU4ZO.jpg", "https://paris-sa.com/ar/شجر-زينة/p912672307"],
 ["شجر زينة", 97, "https://cdn.salla.sa/nrlOE/noobRWbcVlBaSeUywrUU4AchlssJzNfDkfXWC7gC.jpg", "https://paris-sa.com/ar/شجر-زينة/p230066592"],
 ["شجر زينة", 127, "https://cdn.salla.sa/nrlOE/GHYmOH0Lk9dIYBxtL3ljwQUOhiIBBTZQY4ndJRwu.jpg", "https://paris-sa.com/ar/شجر-زينة/p1250906022"],
 ["شجر زينة", 58, "https://cdn.salla.sa/nrlOE/09AlrQZgl4v85JVrA64OFoeSbMgWHeIfoDRQzVkV.jpg", "https://paris-sa.com/ar/شجر-زينة/p518840980"],
 ["شجر زينة", 109, "https://cdn.salla.sa/nrlOE/hPAVZpYDIkMSM43PTPsy7uePiias5AaDE7lwjMnC.jpg", "https://paris-sa.com/ar/شجر-زينة/p376741249"],
 ["شجر زينة", 97, "https://cdn.salla.sa/nrlOE/21Uwr5g9Z6ubumrP5xYZuRKtvoxN0EgKO6YrDQVG.jpg", "https://paris-sa.com/ar/شجر-زينة/p1873299759"],
 ["شجر زينة", 33, "https://cdn.salla.sa/nrlOE/76POqn7mov3WysCDszwrRWBnwjF7yQ0ZwgzmtVYN.jpg", "https://paris-sa.com/ar/شجر-زينة/p1981410348"],
 ["شجر زينة", 66, "https://cdn.salla.sa/nrlOE/hthK03eC07iTaWX8Wff4BSnzpXN4X41yzdLzfYUr.jpg", "https://paris-sa.com/ar/شجر-زينة/p624598406"],
 ["شجر زينة", 93, "https://cdn.salla.sa/nrlOE/Z1xPLhdqoM5u1eiV06Pob7S5ameegbDtVzBp7t8m.jpg", "https://paris-sa.com/ar/شجر-زينة/p1004883255"],
 ["شجر زينة", 63, "https://cdn.salla.sa/nrlOE/28TQUYsITRnlIMCTA1PZzTGBx3nCiulyOm7qOs2E.jpg", "https://paris-sa.com/ar/شجر-زينة/p2000990779"],
 ["شجر زينة", 103, "https://cdn.salla.sa/nrlOE/KOkWyNh3pl0dUQDZIiX6IPsThPy5wSuGc67Ns0Ew.jpg", "https://paris-sa.com/ar/شجر-زينة/p127810649"],
 ["شجر زينة", 75, "https://cdn.salla.sa/nrlOE/0PxU6cU8ukLE30pAJu2y0TCpPOvDeb1pwkgQhfpn.jpg", "https://paris-sa.com/ar/شجر-زينة/p235921246"],
 ["شجر زينة", 45, "https://cdn.salla.sa/nrlOE/555oCAEqrJkt6cdn9wA7suSI64omjB3FTDSjJIcl.jpg", "https://paris-sa.com/ar/شجر-زينة/p1183994706"],
 ["شجر زينة", 33, "https://cdn.salla.sa/nrlOE/kP0d3Kq8e7d1fjUhTVqmIiO9isTCZU0yrSMEtrnz.jpg", "https://paris-sa.com/ar/شجر-زينة/p336644468"],
 ["شجر زينة", 117, "https://cdn.salla.sa/nrlOE/mmEo4gizFI3eLC0BwFBWdzaOkB4ULJj1ku4T9usm.jpg", "https://paris-sa.com/ar/شجر-زينة/p1726116464"],
 ["شجر زينة", 150, "https://cdn.salla.sa/nrlOE/QN8cHkbR0ntFh2N5VcFbk6Fde6IruqtTp5IInP7k.jpg", "https://paris-sa.com/ar/شجر-زينة/p193792182"],
 ["شجر زينة", 159, "https://cdn.salla.sa/nrlOE/PBO5GaR7o2cpZJndHPl1NFvMQL5hJfnJ7LCAXh7n.jpg", "https://paris-sa.com/ar/شجر-زينة/p966846901"],
 ["شجر زينة", 162.4, "https://cdn.salla.sa/nrlOE/2lymRn51NTCuOVJcJ1tojuuPVsY2nJ1z31wlF81P.jpg", "https://paris-sa.com/ar/شجر-زينة/p1769774855"],
 ["شجر زينة", 103, "https://cdn.salla.sa/nrlOE/U83Cuafb61hTexe13OtrHcDcPUzKH5Is2acWeD54.jpg", "https://paris-sa.com/ar/شجر-زينة/p1588303679"],
 ["شجر زينة", 103, "https://cdn.salla.sa/nrlOE/LPkZta54U6uu27MyLOLyTmhzJzBvhWzn89C0pFQI.jpg", "https://paris-sa.com/ar/شجر-زينة/p107835685"],
 ["شجر زينة", 73, "https://cdn.salla.sa/nrlOE/112qFtJxoiL8zzYweNyp2IbxPETYxR5UiRs2ofsK.jpg", "https://paris-sa.com/ar/شجر-زينة/p739948420"],
 ["شجر زينة", 49, "https://cdn.salla.sa/nrlOE/yK0fKnW1RhoRbKtshtSB5oE4iq7Du58PQYLKVXbw.jpg", "https://paris-sa.com/ar/شجر-زينة/p528887960"],
 ["شجر زينة", 33, "https://cdn.salla.sa/nrlOE/uOoOSCW3gATueYitxLaQrB5orQRAunvwG0t0V0Jx.jpg", "https://paris-sa.com/ar/شجر-زينة/p1303974303"],
 ["شجر زينة", 63, "https://cdn.salla.sa/nrlOE/M3sx1Rwyx8K0wJwgTncCjXkaKKEWsCaGcq2okjoO.jpg", "https://paris-sa.com/ar/شجر-زينة/p569889693"],
 ["شجر زينة", 116, "https://cdn.salla.sa/nrlOE/seezhI2yYgkIEnn7YZqZcysGSyxzJM0M9ImYlcr9.jpg", "https://paris-sa.com/ar/شجر-زينة/p1412084892"],
 ["شجر زينة", 125, "https://cdn.salla.sa/nrlOE/l6UwrJdCTdYnvITmcKlW4AgrI90lp5QDkuYQSJwH.jpg", "https://paris-sa.com/ar/شجر-زينة/p2131183857"],
 ["شجر زينة", 116, "https://cdn.salla.sa/nrlOE/V1M5tFJ1Ao8DfrWCEKHLRdVyIa4RkXaEgN1xvl5c.jpg", "https://paris-sa.com/ar/شجر-زينة/p758786544"],
 ["شجر زينة", 69, "https://cdn.salla.sa/nrlOE/ZwfAco0yTRMNSWs7CFtVPislaoEBz6FuB2NnD701.jpg", "https://paris-sa.com/ar/شجر-زينة/p814450427"],
 ["شجر زينة", 125, "https://cdn.salla.sa/nrlOE/8n90cpJgVn2ELM2lf1aMbEVmJpw06lgNJabkSTut.jpg", "https://paris-sa.com/ar/شجر-زينة/p1300728588"],
 ["شجر زينة", 129, "https://cdn.salla.sa/nrlOE/YrzkQHK7DekUywvSsfc20IH5pcmW7zT0edAyR3y1.jpg", "https://paris-sa.com/ar/شجر-زينة/p828375816"]];
/* صور إضافية بدون منتج في سلة: تظهر في الكتالوج بس (السعر عند الطلب + واتساب)، وما تدخل في المصمّم */
var SHOPX={tieback:[
 ["مربط ستارة - موديل 1", 0, "https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@82f60e5/v2/shop/tieback-01.jpg", ""],
 ["مربط ستارة - موديل 2", 0, "https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@82f60e5/v2/shop/tieback-02.jpg", ""],
 ["مربط ستارة - موديل 3", 0, "https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@82f60e5/v2/shop/tieback-03.jpg", ""],
 ["مربط ستارة - موديل 4", 0, "https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@82f60e5/v2/shop/tieback-04.jpg", ""],
 ["مربط ستارة - موديل 5", 0, "https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@82f60e5/v2/shop/tieback-05.jpg", ""],
 ["مربط ستارة - موديل 6", 0, "https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@82f60e5/v2/shop/tieback-06.jpg", ""],
 ["مربط ستارة - موديل 7", 0, "https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@82f60e5/v2/shop/tieback-07.jpg", ""],
 ["مربط ستارة - موديل 8", 0, "https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@82f60e5/v2/shop/tieback-08.jpg", ""],
 ["مربط ستارة - موديل 9", 0, "https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@82f60e5/v2/shop/tieback-09.jpg", ""],
 ["مربط ستارة - موديل 10", 0, "https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@82f60e5/v2/shop/tieback-10.jpg", ""],
 ["مربط ستارة - موديل 11", 0, "https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@82f60e5/v2/shop/tieback-11.jpg", ""],
 ["مربط ستارة - موديل 12", 0, "https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@82f60e5/v2/shop/tieback-12.jpg", ""],
 ["مربط ستارة - موديل 13", 0, "https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@82f60e5/v2/shop/tieback-13.jpg", ""],
 ["مربط ستارة - موديل 14", 0, "https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@82f60e5/v2/shop/tieback-14.jpg", ""],
 ["مربط ستارة - موديل 15", 0, "https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@82f60e5/v2/shop/tieback-15.jpg", ""],
 ["مربط ستارة - موديل 16", 0, "https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@82f60e5/v2/shop/tieback-16.jpg", ""],
 ["مربط ستارة - موديل 17", 0, "https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@82f60e5/v2/shop/tieback-17.jpg", ""],
 ["مربط ستارة - موديل 18", 0, "https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@82f60e5/v2/shop/tieback-18.jpg", ""],
 ["مربط ستارة - موديل 19", 0, "https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@82f60e5/v2/shop/tieback-19.jpg", ""],
 ["مربط ستارة - موديل 20", 0, "https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@82f60e5/v2/shop/tieback-20.jpg", ""],
 ["مربط ستارة - موديل 21", 0, "https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@82f60e5/v2/shop/tieback-21.jpg", ""],
 ["مربط ستارة - موديل 22", 0, "https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@82f60e5/v2/shop/tieback-22.jpg", ""],
 ["مربط ستارة - موديل 23", 0, "https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@82f60e5/v2/shop/tieback-23.jpg", ""],
 ["مربط ستارة - موديل 24", 0, "https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@82f60e5/v2/shop/tieback-24.jpg", ""],
 ["مربط ستارة - موديل 25", 0, "https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@82f60e5/v2/shop/tieback-25.jpg", ""]],
holders:[
 ["مساكة كريستال - نحاسي أحمر", 25, "https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@82f60e5/v2/shop/holders-01.jpg", "https://paris-sa.com/ar/%D9%85%D8%B3%D8%A7%D9%83%D8%A7%D8%AA-%D8%B3%D8%AA%D8%A7%D8%A6%D8%B1/p2124703010"],
 ["مساكة كريستال - برونزي", 25, "https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@82f60e5/v2/shop/holders-02.jpg", "https://paris-sa.com/ar/%D9%85%D8%B3%D8%A7%D9%83%D8%A7%D8%AA-%D8%B3%D8%AA%D8%A7%D8%A6%D8%B1/p2124703010"],
 ["مساكة كريستال - ذهبي", 25, "https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@82f60e5/v2/shop/holders-03.jpg", "https://paris-sa.com/ar/%D9%85%D8%B3%D8%A7%D9%83%D8%A7%D8%AA-%D8%B3%D8%AA%D8%A7%D8%A6%D8%B1/p2124703010"],
 ["مساكة كريستال - فضي", 25, "https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@82f60e5/v2/shop/holders-04.jpg", "https://paris-sa.com/ar/%D9%85%D8%B3%D8%A7%D9%83%D8%A7%D8%AA-%D8%B3%D8%AA%D8%A7%D8%A6%D8%B1/p2124703010"],
 ["مساكة كريستال - كل الألوان", 25, "https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@82f60e5/v2/shop/holders-05.jpg", "https://paris-sa.com/ar/%D9%85%D8%B3%D8%A7%D9%83%D8%A7%D8%AA-%D8%B3%D8%AA%D8%A7%D8%A6%D8%B1/p2124703010"],
 ["مساكة خطاف - فضي", 25, "https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@82f60e5/v2/shop/holders-06.jpg", ""],
 ["مساكة خطاف - ذهبي", 25, "https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@82f60e5/v2/shop/holders-07.jpg", ""]]};
SHOP.rods=[
 ["سيخ مزدوج - فضي", 0, "https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@82f60e5/v2/shop/rods-01.jpg", ""],
 ["سيخ مزدوج - نيكل", 0, "https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@82f60e5/v2/shop/rods-02.jpg", ""],
 ["سيخ مزدوج - ذهبي", 0, "https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@82f60e5/v2/shop/rods-03.jpg", ""],
 ["سيخ مزدوج - أسود", 0, "https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@82f60e5/v2/shop/rods-04.jpg", ""],
 ["سيخ مفرد - فضي", 0, "https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@82f60e5/v2/shop/rods-05.jpg", ""],
 ["سيخ مفرد - نيكل", 0, "https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@82f60e5/v2/shop/rods-06.jpg", ""],
 ["سيخ مفرد - ذهبي", 0, "https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@82f60e5/v2/shop/rods-07.jpg", ""],
 ["سيخ مفرد - أسود", 0, "https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@82f60e5/v2/shop/rods-08.jpg", ""]];
SHOP.ready=[
 ["ستارة شفافة جاهزة - وردي", 0, "https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@82f60e5/v2/shop/ready-01.jpg", ""],
 ["ستارة شفافة جاهزة - عنابي", 0, "https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@82f60e5/v2/shop/ready-02.jpg", ""],
 ["ستارة شفافة جاهزة - كريمي", 0, "https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@82f60e5/v2/shop/ready-03.jpg", ""],
 ["ستارة شفافة جاهزة - أسود", 0, "https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@82f60e5/v2/shop/ready-04.jpg", ""],
 ["ستارة شفافة جاهزة - رمادي", 0, "https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@82f60e5/v2/shop/ready-05.jpg", ""],
 ["ستارة شفافة جاهزة - بيج", 0, "https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@82f60e5/v2/shop/ready-06.jpg", ""],
 ["ستارة شفافة جاهزة - رمادي بحلقات", 0, "https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@82f60e5/v2/shop/ready-07.jpg", ""],
 ["ستارة شفافة جاهزة - أبيض", 0, "https://cdn.jsdelivr.net/gh/eyadshouk13-lab/paris-gallery-assets@82f60e5/v2/shop/ready-08.jpg", ""]];
var SHCSS="html body .pgc .pgc-c.pgc-pr .pgc-im{aspect-ratio:1/1;background:#fff!important}"
+"html body .pgc .pgc-c.pgc-pr .pgc-im img{width:100%;height:100%;object-fit:contain;object-position:center}"
+"html body .pgc .pgc-c.pgc-pr[data-k=rings] .pgc-im img,html body .pgc .pgc-c.pgc-pr[data-k=tieback] .pgc-im img{object-fit:cover}"
+"html body .pgc .pgc-c.pgc-pr[data-k=rings] .pgc-im img{object-position:20% center}"
+".pgc-pr .pgc-pp{font-weight:800}"
+"html body .pgc .pgc-pp s.pgc-was{margin-inline-start:8px;font-size:.82em;font-weight:600;color:#9A8B7C!important;text-decoration:line-through}"
+"html body .pgc .pgc-sec{grid-column:1/-1;display:flex;align-items:center;gap:10px;margin:22px 0 2px;padding-bottom:10px;border-bottom:2px solid #E3D6C3;font-size:22px;font-weight:800;color:#5B4636!important}html body .pgc .pgc-sec:first-child{margin-top:0}"
+".pgc-sec small{font-size:13px;font-weight:700;color:#A0643A;background:#FFFFFF;border:1px solid #E3D6C3;border-radius:99px;padding:1px 10px}";
(function(){
  var s=document.createElement('style');s.id='pgsh-css';s.textContent=SHCSS;document.head.appendChild(s);
  CATS.splice(CATS.length-1,1);SCAT.forEach(function(c){CATS.push([c[0],c[1]])});
  function isShop(k){return !!SHOP[k]}
  var _gi=gridItems;gridItems=function(cc){
    var L=cc==='all'||CTYPES.some(function(t){return t[0]===cc})?_gi(cc).filter(function(x){return x.k==='m'}):[];
    SCAT.forEach(function(c){if(cc==='all'||cc===c[0]||(cc==='acc'&&c[0]!=='roll'&&c[0]!=='trees'&&c[0]!=='ready'))SHOP[c[0]].concat(SHOPX[c[0]]||[]).forEach(function(p){L.push({k:'p',c:c,p:p})})});
    return L};
  countFor=function(c){return gridItems(c).length};
  function card(x){
    var c=x.c,p=x.p;
    return '<article class="pgc-c pgc-pr" data-k="'+c[0]+'"><div class="pgc-im"><img class="pgx-img" alt="'+esc(p[0])+'" loading="lazy" src="'+esc(p[2])+'"><span class="pgc-bd">'+c[2]+'</span></div><div class="pgc-b"><h3>'+esc(p[0])+'</h3><p class="pgc-pp">'+(p[1]?(c[0]==='roll'&&!/ثري دي/.test(p[0])?'من ':'')+p[1]+' ر.س':'السعر عند الطلب')+(/ثري دي/.test(p[0])?' <s class="pgc-was">120 ر.س</s>':'')+'</p>'
      +(p[3]?'<button type="button" class="pgc-btn" data-add="'+p[3].split('/p').pop()+'">أضف للسلة</button><a class="pgc-btn pgc-view" href="'+esc(p[3])+'">عرض المنتج</a>':'<a class="pgc-btn" href="https://wa.me/'+CFG.wa+'?text='+encodeURIComponent('السلام عليكم، أبي أستفسر عن '+p[0])+'" target="_blank" rel="noopener">استفسر واتساب</a>')+'</div></article>'}
  /* كل تصنيف قسم بعنوانه تحت الثاني */
  function secKey(x){return x.k==='p'?x.c[0]:CTYPES.filter(function(t){return t[1]===x.t})[0][0]}
  function secHTML(k,n){var c=CATS.filter(function(c){return c[0]===k})[0];return '<h2 class="pgc-sec">'+(c?c[1]:'')+'<small>'+n+'</small></h2>'}
  grid=function(){
    var all=gridItems(ccat),L=all.filter(function(x){var s=x.k==='m'?('موديل '+x.m+' ستائر '+x.t):(x.p[0]+' '+x.c[1]);return !cq||s.indexOf(cq)>-1});
    var cnt={},last='';L.forEach(function(x){var k=secKey(x);cnt[k]=(cnt[k]||0)+1});
    var many=Object.keys(cnt).length>1;
    pcr.querySelector('.pgc-grid').innerHTML=L.map(function(x){
      var k=secKey(x),h='';if(many&&k!==last){last=k;h=secHTML(k,cnt[k])}
      return h+one(x)
    }).join('')||'<div class="pgc-empty">ما لقينا نتائج، جرّب كلمة ثانية.</div>';
    pcr.querySelector('.pgc-cnt').textContent='عرض '+L.length+' من '+all.length;
  };
  function one(x){
    return (function(){
      if(x.k==='p')return card(x);
      return '<article class="pgc-c"><div class="pgc-im">'+mphoto(x.t,x.i)+'<span class="pgc-bd">ستائر '+x.t+'</span></div><div class="pgc-b"><h3>موديل '+esc(x.m)+'</h3><p>ستائر '+x.t+' · '+priceTxt(x.t,x.m)+'</p><button type="button" class="pgc-btn" data-dm="'+esc(x.t+'|'+x.m)+'">صمّم بهذا الموديل</button>'+prodLink(x.t,x.m)+'</div></article>'
    })();
  }
  /* فتح تصنيف: نخلي تبويبه ظاهر في الشريط */
  function showTab(){var t=pcr&&pcr.querySelector('.pgc-tab.on');if(!t)return;var b=t.parentNode,a=t.getBoundingClientRect(),q=b.getBoundingClientRect();if(a.width)b.scrollLeft+=a.left+a.width/2-q.left-q.width/2}
  var _rc=renderCat;renderCat=function(){var r=_rc.apply(this,arguments);[60,900,2200].forEach(function(t){setTimeout(showTab,t)});return r};
  /* بطاقات الإكسسوارات في الرئيسية تفتح تصنيفها مباشرة */
  window.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('.pgac-c[data-pg-cat],a[data-pg-cat]');if(!a)return;var k=a.dataset.pgCat;if(k!=='accessories'&&!SHOP[k])return;e.preventDefault();e.stopPropagation();openCat(k==='accessories'?'acc':k)},true);
  SR_TYPES.push(['roll','ستائر الرول','عملية وتتحكم بالضوء']);
  SCAT.slice(1).forEach(function(c){SR_TYPES.push([c[0],c[1],c[0]==='trees'?'ديكور':c[0]==='ready'?'ستائر':'إكسسوار'])});
  /* صور منتجاتنا في خطوة الإكسسوارات بالمصمّم */
  IMG['acc:مربط']=SHOP.tieback[0][2];IMG['acc:مسّاكات']=SHOP.holders[0][2];
})();
/* شريط الإكسسوارات في الرئيسية: نفس صور المنتجات، والتطريز مخفي لأن ما له صور */
['roll','tieback','holders','tape','rings'].forEach(function(k){ACC_IMG[k]=SHOP[k][k==='roll'?1:0][2]});

/* =====================================================================
   الدفع: المبلغ كامل، وزيارة الفني مجانية
   - «متأكد من مقاساتي»  ← يدفع قيمة الطلب كاملة
   - «احجز زيارة معاينة» ← مجانية، الحجز يوصل على واتساب بدون دفع
   ملاحظة: S.path='deposit' بقي اسمه الداخلي القديم، ومعناه الحين «دفع كامل»
   ===================================================================== */
/* منتج «طلب تفصيل ستائر» في سلة: سعره 1 ريال والكمية = المبلغ */
CFG.payProduct=859294864;
CFG.payOption=1160756430; /* رقم خانة «تفاصيل الطلب» النصية في منتج الدفع */
/* نشيل طلباتنا القديمة من السلة قبل الإضافة، عشان ما يندفع مرتين */
function clearOurItems(){
  var ids=[CFG.payProduct,CFG.depositProduct,CFG.visitProduct].filter(Boolean).map(String);
  var done=function(){};
  if(!(salla.cart.details&&salla.cart.deleteItem))return Promise.resolve();
  return pgCartGet().then(function(c){
    var it=c.items;
    return it.filter(function(x){return ids.indexOf(String(x.product_id))>-1}).reduce(function(p,x){return p.then(function(){return salla.cart.deleteItem(x.id)})},Promise.resolve())
  }).catch(done);
}
/* المبلغ الكامل (مقرّب لأعلى ريال)، وصفر إذا فيه شي سعره أو مقاسه غير معروف */
function fullTotal(){
  var ok=anyDesign();
  S.win.forEach(function(w){if(!designed(w)){if(w.measure==='visit')ok=false;return}
    if(!meters(w))ok=false;
    w.layers.forEach(function(l){if(l.type&&(!PRICE_M[l.type+'|'+l.model]||!l.sew))ok=false})});
  if(!ok)return 0;
  return Math.ceil(cartItems().reduce(function(t,x){return t+x.q*x.p},0));
}
function extras(){return S.win.some(function(w){return designed(w)&&(w.install==='ماصورة'||w.install==='مجرى'||w.acc.length)})}
(function(){
  var _b=body;body=function(){var h=_b();
    if(cur==='general'){
      h=h.replace('يجيك مختصنا بالعينات ويأخذ المقاسات بدقة. رسوم الزيارة 50 ريال تُخصم بالكامل من إجمالي طلبك اللاحق.','يجيك الفني بالعينات ويأخذ المقاسات بدقة. الزيارة مجانية.')
       .replace('متأكد من مقاساتي، أكمل الطلب','متأكد من مقاساتي، أدفع كامل')
       .replace('نراجع طلبك ونرسل لك السعر النهائي، وتدفع العربون ونبدأ التفصيل.','تدفع قيمة طلبك كاملة ونبدأ التفصيل.')
       .replace('إكمال الطلب بالعربون يحتاج تصميم ومقاسات لكل شباك، فاخترنا لك الزيارة.','الدفع الكامل يحتاج تصميم ومقاسات لكل شباك، فاخترنا لك زيارة الفني.')
       .replace('ممتاز! الخطوة الجاية بياناتك، وبعدها تدفع العربون من صفحة الدفع في المتجر.',fullTotal()?'ممتاز! الخطوة الجاية بياناتك، وبعدها تدفع المبلغ كامل ('+money(fullTotal())+').':'بعض اختياراتك سعرها عند الطلب، نرسل لك المبلغ الكامل بعد ما يوصلنا طلبك.');
    }
    if(cur==='review'&&S.path==='visit')h=h.replace('بعد التأكيد تنتقل لصفحة الدفع في المتجر وتختار طريقة الدفع.','بعد التأكيد يوصلنا طلبك على واتساب ونأكد معك الموعد.');
    if(cur==='review'&&S.path==='deposit'&&!(fullTotal()&&CFG.payProduct))h=h.replace('بعد التأكيد تنتقل لصفحة الدفع في المتجر وتختار طريقة الدفع.','بعد التأكيد يوصلنا طلبك على واتساب ونرسل لك رابط الدفع.');
    return h};
  var _a=amountHTML;amountHTML=function(){
    if(S.path==='visit')return '<small>زيارة الفني</small><strong>مجانية</strong><p>ما عليك أي رسوم للزيارة.</p>';
    var t=fullTotal();
    if(!t)return '<small>المبلغ الكامل</small><strong>يتحدد بعد المراجعة</strong><p>بعض اختياراتك سعرها عند الطلب.</p>';
    return '<small>المطلوب دفعه (المبلغ كامل)</small><strong>'+money(t)+'</strong><p>قيمة القماش والتفصيل'+(extras()?'. الماصورة أو المجرى والإكسسوارات مو محسوبة هنا.':'.')+'</p><div class="pgd-pay"><span>تحويل بنكي</span><span>Apple Pay</span><span>تابي</span></div>'};
  var _ir=infoRows;infoRows=function(){var r=_ir(),t=fullTotal();r[0]=['طريقة الإكمال',S.path==='visit'?'زيارة الفني (مجانية)':'متأكد من المقاسات – دفع المبلغ كامل'+(t?' ('+money(t)+')':'')];return r};
  var _s=side;side=function(){_s();var el=root&&root.querySelector('.pgd-side .tot');if(!el)return;var t=fullTotal();
    if(S.path==='visit')el.innerHTML='زيارة الفني<strong>مجانية</strong>';
    else if(t)el.innerHTML=(S.path==='deposit'?'المطلوب دفعه':'قيمة طلبك')+'<strong>'+money(t)+'</strong>المبلغ كامل';
    else el.innerHTML='المبلغ<strong>'+(needVisit()?'بعد المعاينة':'يتحدد لاحقاً')+'</strong>حسب القماش والمقاسات'};
  var _r=render;render=function(){var r=_r.apply(this,arguments);
    if(cur==='review'&&S.path==='visit'){var vb=root.querySelector('[data-a=next]');if(vb)vb.textContent='أكّد الحجز'}
    if(cur==='review'&&S.path==='deposit'){var b=root.querySelector('[data-a=next]'),t=fullTotal();if(b)b.textContent=t&&CFG.payProduct?'ادفع '+money(t):'أرسل الطلب'}
    return r};
  var _sub=submit;submit=function(){
    if(S.path==='visit'){ /* مجانية: بدون سلة ولا دفع */
      var vwa='https://wa.me/'+CFG.wa+'?text='+encodeURIComponent(text());
      window.open(vwa,'_blank');
      if(window.salla&&salla.cart)clearOurItems();
      root.querySelector('.pgd-card').innerHTML='<div class="pgd-done"><h2>تم تجهيز حجزك</h2><p>أرسل الرسالة في واتساب، وبنأكد معك موعد الزيارة. الزيارة مجانية.</p><a class="pgd-btn pgd-next" target="_blank" rel="noopener" href="'+vwa+'">فتح واتساب</a></div>';
      return}
    if(S.path!=='deposit')return _sub.apply(this,arguments);
    var b=root.querySelector('[data-a=next]'),t=fullTotal();
    if(t&&CFG.payProduct&&window.salla&&salla.cart&&salla.cart.addItem){
      b.textContent='جاري التحويل للدفع...';
      var item={id:CFG.payProduct,quantity:t,notes:text()};
      if(CFG.payOption){item.options={};item.options[CFG.payOption]=text()} /* التفاصيل تطلع للعميل تحت المنتج */
      clearOurItems().then(function(){return salla.cart.addItem(item)}).then(function(){pgCheckout()}).catch(function(){err('ما قدرنا نضيف الطلب للسلة، حاول مرة ثانية.');b.textContent='حاول مرة ثانية'});
      return}
    var wa='https://wa.me/'+CFG.wa+'?text='+encodeURIComponent(text());
    window.open(wa,'_blank');
    root.querySelector('.pgd-card').innerHTML='<div class="pgd-done"><h2>تم تجهيز طلبك</h2><p>كمّل الإرسال في واتساب، وبنرسل لك رابط دفع المبلغ كامل'+(t?' ('+money(t)+')':'')+'.</p><a class="pgd-btn pgd-next" target="_blank" rel="noopener" href="'+wa+'">فتح واتساب</a></div>'};
})();
/* سلة التسوق: تفاصيل الطلب تطلع كاملة، والكمية (= المبلغ) ما تتغير */
(function(){
  var it='html body .cart-item:has(a[href*="p'+CFG.payProduct+'"])';
  var s=document.createElement('style');s.id='pgpay-css';
  s.textContent=it+' textarea{min-height:430px!important;line-height:1.7!important;font-size:14px!important}'
   +it+' salla-quantity-input{pointer-events:none!important;opacity:.7}'
   +it+' salla-quantity-input button{display:none!important}';
  document.head.appendChild(s);
})();

/* =====================================================================
   سلة وحدة: صفحة «السلة» (?page=cart) تعرض سلة سلة الحقيقية
   + زر «أضف للسلة» للرول والإكسسوارات مع نافذة اختيار اللون والمقاس
   + التصنيفات في الكتالوج تبان كلها تحت بعض
   ===================================================================== */
var PGSC={data:null,busy:false,err:''};
/* سلة سلة الأصلية /cart تتحول لصفحتنا (وتبقى متاحة بـ ?classic=1) */
(function(){var p=location.pathname.replace(/\/+$/,'');if(/\/cart$/.test(p)&&!/[?&]classic=1/.test(location.search))location.replace(p.replace(/cart$/,'')+'?page=cart')})();
function pgApiMsg(e,d){var x=e&&e.response&&e.response.data&&e.response.data.error;if(!x)return d;var f=x.fields;if(f){var k=Object.keys(f)[0];if(k&&f[k]&&f[k][0])return f[k][0]}return x.message||d}
function pgCartReady(){return window.salla&&salla.cart&&salla.cart.details&&salla.cart.addItem}
function pgCartGet(){
  /* سلة تمسح رقم السلة من المتصفح مع كل تحميل صفحة، فنجيبه من السيرفر ونمرره */
  var id=salla.cart.getCurrentCartId?Promise.resolve(salla.cart.getCurrentCartId()):Promise.resolve();
  return id.then(function(i){return salla.cart.details(i||undefined)}).then(function(r){var d=(r&&r.data&&(r.data.cart||r.data))||{};d.items=d.items||[];return d})
   .catch(function(e){if(e&&(e.name==='CartNotCreated'||/not created/i.test(e.message||'')))return {items:[],total:0,sub_total:0};throw e});
}
function pgLocked(x){return [CFG.payProduct,CFG.visitProduct,CFG.depositProduct].map(String).indexOf(String(x.product_id))>-1}
/* خيارات العنصر بالشكل اللي تطلبه سلة وقت تعديل الكمية */
function pgItemOpts(x){var o={};(x.options||[]).forEach(function(p){
  var sel=(p.details||[]).filter(function(d){return d.is_selected}).map(function(d){return d.id});
  if(sel.length)o[p.id]=p.type==='multiple-options'?sel:sel[0];
  else if(!(p.details||[]).length&&p.value!=null&&p.value!=='')o[p.id]=p.value});return o}
function pgOptTxt(x){return (x.options||[]).map(function(p){
  var sel=(p.details||[]).filter(function(d){return d.is_selected}).map(function(d){return d.name});
  return sel.length?p.name+': '+sel.join('، '):''}).filter(Boolean).join(' · ')}
function pgNum(n){return money(+n||0)}
function pgItemHTML(x){
  var lock=pgLocked(x),pay=String(x.product_id)===String(CFG.payProduct),det='';
  if(pay){var t=(x.options||[]).filter(function(p){return p.type==='textarea'})[0];det=(t&&t.value)||x.notes||''}
  var o=pgOptTxt(x);
  return '<div class="pgsc-it" data-id="'+esc(x.id)+'">'
   +(x.product_image?'<img src="'+esc(x.product_image)+'" alt="">':'<i></i>')
   +'<div class="pgsc-i"><b>'+esc(x.product_name)+'</b>'+(o?'<small>'+esc(o)+'</small>':'')
   +(pay?'<small>المبلغ كامل لطلبك من «صمّم ستارتك»</small>':'<small>'+pgNum(x.price)+(lock?'':' للوحدة')+'</small>')
   +(x.is_available===false||x.cart_error?'<small class="bad">هذا المنتج غير متوفر حالياً، احذفه عشان تكمل.</small>':'')
   +(det?'<details><summary>تفاصيل الطلب</summary><pre>'+esc(det)+'</pre></details>':'')
   +'<div class="pgsc-f">'+(lock?'<span></span>':'<div class="pgsc-q"><button type="button" data-q="1" aria-label="زيادة">+</button><span>'+esc(x.quantity)+'</span><button type="button" data-q="-1" aria-label="نقص"'+(x.quantity<=1?' disabled':'')+'>−</button></div>')
   +'<strong>'+pgNum(x.total)+'</strong></div>'
   +'<button type="button" class="pgsc-rm" data-rm="1">حذف</button></div></div>';
}
function pgCartHTML(){
  if(!PGSC.data)return PGSC.err?'<div class="pgp-e"><p>'+esc(PGSC.err)+'</p><button type="button" class="pgp-b" data-scr="1">حاول مرة ثانية</button></div>':'<div class="pgp-e"><p style="margin:0">جاري تحميل السلة...</p></div>';
  var c=PGSC.data;
  if(!c.items.length)return pgEmpty('bag','السلة فاضية','المنتجات اللي تضيفها تظهر هنا.',pgBtn('?page=catalog','تصفّح الكتالوج'));
  return (PGSC.err?'<p class="pgsc-err">'+esc(PGSC.err)+' <a href="'+esc(location.pathname.replace(/cart\/?$/,'').replace(/\/?$/,'/')+'cart?classic=1')+'">افتح السلة الأصلية</a></p>':'')
   +'<div class="pgsc'+(PGSC.busy?' busy':'')+'">'+c.items.map(pgItemHTML).join('')
   +'<div class="pgsc-sum">'+(+c.total_discount>0?'<div><span>قيمة المنتجات</span><span>'+pgNum(c.sub_total)+'</span></div><div><span>الخصم</span><span>− '+pgNum(c.total_discount)+'</span></div>':'')
   +'<div class="t"><span>الإجمالي</span><strong>'+pgNum(c.total)+'</strong></div>'
   +'<button type="button" class="pgp-b" data-pay="1">إتمام الطلب</button>'
   +'<a class="pgsc-more" href="?page=catalog">أضف منتجات ثانية</a></div></div>';
}
function pgCartPaint(){var h=document.getElementById('pgsc');if(h)h.innerHTML=pgCartHTML()}
function pgCartBadge(){var n=document.querySelector('.pgu-n');if(!n)return;var c=PGSC.data?PGSC.data.items.length:0;n.textContent=c;n.classList.toggle('on',c>0)}
var pgCartT=0;
function pgCartLoad(){
  clearTimeout(pgCartT);
  pgCartT=setTimeout(function(){
    if(!pgCartReady())return pgCartLoad();
    pgCartGet().then(function(d){PGSC.data=d;pgCartBadge();pgCartPaint()}).catch(function(){if(!PGSC.data)PGSC.err='ما قدرنا نحمّل السلة.';pgCartPaint()});
  },250);
}
function pgCartDo(p,msg){
  PGSC.busy=true;PGSC.err='';pgCartPaint();
  Promise.resolve(p).then(function(){PGSC.busy=false;pgCartLoad()}).catch(function(e){PGSC.busy=false;PGSC.err=pgApiMsg(e,msg);pgCartPaint();pgCartLoad()});
}
/* ===== نافذة الإضافة للسلة ===== */
var pgAddEl=null;
function pgAddClose(){if(pgAddEl){pgAddEl.remove();pgAddEl=null}}
function pgAdd(btn){
  if(!pgCartReady())return;
  var id=+btn.dataset.add,old=btn.textContent;btn.disabled=true;btn.textContent='لحظة...';
  function reset(t){btn.disabled=false;btn.textContent=t||old;if(t)setTimeout(function(){btn.textContent=old},3500)}
  Promise.resolve(salla.product.getDetails(id,['options'])).then(function(r){
    var d=r.data||{};
    if(d.is_available===false||d.is_out_of_stock)return reset('غير متوفر حالياً');
    if(!(d.options||[]).length)return Promise.resolve(salla.cart.addItem({id:id,quantity:1})).then(function(){reset('انضاف للسلة ✓')});
    reset();pgAddOpen(id,d,btn);
  }).catch(function(e){reset(pgApiMsg(e,'ما انضاف، حاول مرة ثانية'))});
}
function pgAddOpen(id,d,btn){
  pgAddClose();
  var sel={},q=1,seq=0,el=pgAddEl=document.createElement('div');el.className='pgam';
  d.options.forEach(function(o){var a=(o.details||[]).filter(function(v){return !v.is_out});if(a.length===1)sel[o.id]=a[0].id});
  function all(){return d.options.every(function(o){return !o.required||sel[o.id]})}
  el.innerHTML='<div class="pgam-c" role="dialog" aria-modal="true" aria-label="'+esc(d.name)+'"><button type="button" class="pgam-x" data-x="1" aria-label="إغلاق">✕</button><h3>'+esc(d.name)+'</h3>'
   +d.options.map(function(o){var img=o.type==='thumbnail';return '<h5>'+esc(o.name)+'</h5><div class="pgam-o'+(img?' im':'')+'">'+(o.details||[]).map(function(v){return '<button type="button" data-o="'+o.id+'" data-v="'+v.id+'"'+(v.is_out?' disabled':'')+'>'+(img&&v.image?'<img src="'+esc(v.image)+'" alt="">':'')+'<span>'+esc(v.name)+'</span></button>'}).join('')+'</div>'}).join('')
   +'<div class="pgam-f"><div class="pgsc-q"><button type="button" data-n="1" aria-label="زيادة">+</button><span class="n">1</span><button type="button" data-n="-1" aria-label="نقص">−</button></div><strong class="pr"></strong></div>'
   +'<p class="pgsc-err" hidden></p><button type="button" class="pgp-b go">أضف للسلة</button></div>';
  document.body.appendChild(el);
  var pr=el.querySelector('.pr'),go=el.querySelector('.go'),er=el.querySelector('.pgsc-err');
  function paint(){
    el.querySelectorAll('[data-o]').forEach(function(b){b.classList.toggle('sel',String(sel[b.dataset.o])===b.dataset.v)});
    el.querySelector('.n').textContent=q;go.disabled=!all();er.hidden=true;
    var my=++seq;
    if(!all()){pr.textContent='اختر '+d.options.filter(function(o){return o.required&&!sel[o.id]}).map(function(o){return o.name}).join(' و');return}
    pr.textContent='...';
    Promise.resolve(salla.product.getPrice({id:id,options:sel,quantity:1})).then(function(r){if(my!==seq)return;var p=r.data.price;p=p&&p.amount!=null?p.amount:p;pr.textContent=money(p*q)}).catch(function(){if(my===seq)pr.textContent=''});
  }
  el.addEventListener('click',function(e){
    if(e.target===el||e.target.closest('[data-x]'))return pgAddClose();
    var o=e.target.closest('[data-o]');if(o){sel[o.dataset.o]=+o.dataset.v;return paint()}
    var n=e.target.closest('[data-n]');if(n){q=Math.max(1,q+(+n.dataset.n));return paint()}
    if(e.target.closest('.go')&&all()){go.disabled=true;go.textContent='جاري الإضافة...';
      Promise.resolve(salla.cart.addItem({id:id,quantity:q,options:sel})).then(function(){pgAddClose();var t=btn.textContent;btn.textContent='انضاف للسلة ✓';setTimeout(function(){btn.textContent=t},3500)})
       .catch(function(x){go.disabled=false;go.textContent='أضف للسلة';er.textContent=pgApiMsg(x,'ما انضاف، حاول مرة ثانية');er.hidden=false})}
  });
  paint();
}
var SCCSS=""
+"#pgsc{margin-top:18px}.pgsc{display:grid;gap:12px}.pgsc.busy{opacity:.55;pointer-events:none}"
+".pgsc-it{display:grid;grid-template-columns:84px 1fr;gap:14px;background:#FFFFFF;border:1px solid #E3D6C3;border-radius:16px;padding:14px}"
+".pgsc-it>img,.pgsc-it>i{width:84px;height:84px;border-radius:12px;object-fit:cover;background:#F1E9DD}"
+".pgsc-i{min-width:0}.pgsc-i b{display:block;color:#5B4636;font-size:16px}.pgsc-i small{display:block;color:#7D6A5A;font-size:13px;margin-top:3px}.pgsc-i small.bad,.pgsc-err{color:#B3362D}"
+".pgsc-i details{margin-top:8px}.pgsc-i summary{cursor:pointer;color:#A0643A;font-weight:700;font-size:13.5px}.pgsc-i pre{white-space:pre-wrap;word-break:break-word;font:inherit;font-size:13px;line-height:1.8;color:#5B4636;background:#F6F1E9;border-radius:10px;padding:10px;margin:8px 0 0}"
+".pgsc-f{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:10px}.pgsc-f strong{color:#A0643A;font-size:17px}"
+".pgsc-q{display:inline-flex;align-items:center;border:1px solid #E3D6C3;border-radius:999px;overflow:hidden;background:#FFFFFF}.pgsc-q span{min-width:34px;text-align:center;font-weight:700;color:#5B4636}"
+"html body .pgsc-q button{width:38px;height:36px;border:0;background:#F6F1E9;color:#5B4636;font-size:19px;cursor:pointer;padding:0}html body .pgsc-q button:disabled{opacity:.35}"
+"html body .pgsc-rm{border:0;background:none;color:#B3362D;font-family:inherit;font-size:13px;cursor:pointer;padding:8px 0 0}"
+".pgsc-sum{background:#FFFFFF;border:1px solid #E3D6C3;border-radius:16px;padding:16px 18px;display:grid;gap:10px;color:#5B4636}.pgsc-sum>div{display:flex;justify-content:space-between;align-items:center}.pgsc-sum .t span{font-weight:800}.pgsc-sum .t strong{font-size:24px;color:#A0643A}"
+"html body .pgsc-more{text-align:center;color:#A0643A;font-weight:700;font-size:14px;text-decoration:none}"
+"html body #pgp .pgp-e svg{display:block;margin:0 auto}"
+".pgam{position:fixed;inset:0;z-index:100000;background:rgba(40,28,18,.55);display:flex;align-items:flex-end;justify-content:center;direction:rtl;font-family:'IBM Plex Sans Arabic',sans-serif}@media(min-width:700px){.pgam{align-items:center}}"
+".pgam-c{position:relative;width:100%;max-width:460px;max-height:88vh;overflow-y:auto;box-sizing:border-box;background:#FFFFFF;border-radius:20px 20px 0 0;padding:20px 18px 22px}@media(min-width:700px){.pgam-c{border-radius:20px}}"
+"html body .pgam-c h3{margin:0 0 4px;padding-left:40px;font-size:18px;color:#5B4636}.pgam-c h5{margin:16px 0 8px;font-size:14px;color:#5B4636}"
+"html body .pgam-x{position:absolute;top:14px;left:14px;width:34px;height:34px;border-radius:50%;border:1px solid #E3D6C3;background:#F6F1E9;color:#5B4636;cursor:pointer;padding:0}"
+".pgam-o{display:flex;flex-wrap:wrap;gap:8px}"
+"html body .pgam-o button{border:1.5px solid #E3D6C3;background:#FFFFFF;border-radius:12px;padding:9px 12px;font-family:inherit;font-size:13.5px;color:#5B4636;cursor:pointer}html body .pgam-o button.sel{border-color:#A0643A;box-shadow:0 0 0 1.5px #A0643A;font-weight:700}html body .pgam-o button:disabled{opacity:.35}"
+"html body .pgam-o.im button{width:86px;padding:5px}.pgam-o.im img{display:block;width:100%;height:68px;object-fit:cover;border-radius:8px}.pgam-o.im span{display:block;font-size:12px;margin-top:4px}"
+".pgam-f{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:18px 0 12px}.pgam-f .pr{color:#A0643A;font-size:18px}"
+"html body .pgam-c .go{width:100%}html body .pgam-c .go:disabled{opacity:.45;cursor:default}"
+"html body .pgc .pgc-tabs{flex-wrap:wrap;overflow:visible;gap:8px;justify-content:center}html body .pgc .pgc-tab{padding:9px 16px}"
+"html body .pgc .pgc-c.pgc-pr button.pgc-btn{width:100%;cursor:pointer;font-family:inherit}";
(function(){
  var s=document.createElement('style');s.id='pgsc-css';s.textContent=SCCSS;document.head.appendChild(s);
  PGP_PAGES.cart.r=function(){PGSC.err='';pgCartLoad();return '<div id="pgsc">'+pgCartHTML()+'</div>'};
  pgpUpdateBadge=function(){pgCartBadge();pgCartLoad()};
  window.addEventListener('click',function(e){
    if(!e.target.closest)return;
    var a=e.target.closest('[data-add]');if(a){e.preventDefault();e.stopPropagation();return pgAdd(a)}
    var box=e.target.closest('#pgsc');if(!box)return;
    if(e.target.closest('[data-scr]')){PGSC.err='';pgCartPaint();return pgCartLoad()}
    if(e.target.closest('[data-pay]')){var b=e.target.closest('[data-pay]');b.textContent='جاري التحويل للدفع...';b.disabled=true;
      return Promise.resolve(salla.cart.submit()).then(function(){setTimeout(pgCartPaint,4000)}).catch(function(x){PGSC.err=pgApiMsg(x,'ما قدرنا نكمل الطلب.');pgCartPaint()})}
    var it=e.target.closest('.pgsc-it');if(!it||!PGSC.data)return;
    var x=PGSC.data.items.filter(function(i){return String(i.id)===it.dataset.id})[0];if(!x)return;
    if(e.target.closest('[data-rm]'))return pgCartDo(salla.cart.deleteItem(x.id),'ما انحذف، حاول مرة ثانية.');
    var q=e.target.closest('[data-q]');if(q){var n=x.quantity+(+q.dataset.q);if(n<1)return;var u={id:x.id,quantity:n,options:pgItemOpts(x)};if(x.notes)u.notes=x.notes;return pgCartDo(salla.cart.updateItem(u),'ما تعدّلت الكمية.')}
  },true);
  window.addEventListener('keydown',function(e){if(e.key==='Escape')pgAddClose()});
  window.addEventListener('pageshow',function(){pgCartLoad()});
  (function ev(n){var c=window.salla&&salla.cart&&salla.cart.event;if(!c){if(n<80)setTimeout(function(){ev(n+1)},150);return}
    ['onItemAdded','onItemUpdated','onItemDeleted'].forEach(function(k){if(c[k])c[k](function(){pgCartLoad()})});pgCartLoad()})(0);
})();

/* شكل موحّد للأزرار الرئيسية (مثل «صمّم ستارتك» في قائمة الجوال): حبّة معبّأة بتدرّج قرفة */
(function(){
  var sel='html body .pgc .pgc-grid .pgc-c .pgc-btn,html body .pg-hero.pg-hero .pgr-cta a.g';
  var hov=sel.split(',').map(function(s){return s+':hover'}).join(',');
  var s=document.createElement('style');s.id='pgbtn-css';
  s.textContent=sel+'{display:flex!important;align-items:center;justify-content:center;box-sizing:border-box;min-height:52px;border-radius:999px!important;border:0!important;background:linear-gradient(180deg,#B0743F,#A0643A)!important;color:#FFFFFF!important;font-weight:800!important;font-size:15.5px!important;text-decoration:none!important}'
   +hov+'{filter:brightness(1.07);color:#FFFFFF!important}'
   +'html body .pgc .pgc-grid .pgc-c .pgc-btn{width:100%;padding:8px 10px}'
   +'html body .pgc .pgc-grid .pgc-c a.pgc-btn.pgc-view{background:transparent!important;color:#A0643A!important;border:1.5px solid #A0643A!important;margin-top:8px;text-decoration:none}html body .pgc .pgc-grid .pgc-c a.pgc-btn.pgc-view:hover{background:#A0643A!important;color:#fff!important}'
   +'html body .pg-hero.pg-hero .pgr-cta a.o{display:flex;align-items:center;justify-content:center;box-sizing:border-box;min-height:52px;border-radius:999px;font-weight:800}';
  document.head.appendChild(s);
})();

/* الإكسسوارات: «مربط» و«مسّاكات» يفتحون قائمة الموديلات، وبعد الاختيار يرجع لخطوة الإكسسوارات (يختار ثاني أو يضغط التالي) */
(function(){
  var MAP={'مربط':'tieback','مسّاكات':'holders'};
  var css=document.createElement('style');css.id='pgap-css';
  css.textContent='.pgap{position:fixed;inset:0;z-index:99999;background:rgba(42,28,17,.55);display:flex;align-items:center;justify-content:center;padding:16px}'
   +'.pgap-b{background:#FBF8F3;border-radius:18px;max-width:760px;width:100%;max-height:86vh;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 20px 60px rgba(0,0,0,.25)}'
   +'.pgap-h{display:flex;justify-content:space-between;align-items:center;padding:16px 18px;border-bottom:1px solid #E2D6C3}.pgap-h h3{margin:0;font-size:19px;color:#5B4636}'
   +'.pgap-x{background:none;border:0;font-size:26px;line-height:1;color:#6B5340;cursor:pointer}'
   +'.pgap-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px;padding:16px;overflow-y:auto}'
   +'.pgap-g button{height:auto!important;min-height:0!important;max-height:none!important;display:flex!important;flex-direction:column;background:#fff;border:1.5px solid #E2D6C3;border-radius:14px;overflow:hidden;padding:0;cursor:pointer;font-family:inherit;text-align:center}'
   +'.pgap-g button:hover,.pgap-g button.sel{border-color:#A0643A;box-shadow:0 0 0 2px #A0643A}'
   +'.pgap-g img{width:100%;aspect-ratio:1;object-fit:cover;display:block;background:#EFE7DA}.pgap-g b{display:block;font-size:14px;color:#5B4636;padding:8px 6px 2px}.pgap-g b+.pgap-pr{margin-top:2px}.pgap-g button{position:relative}.pgap-g .pgap-pr{position:absolute;top:8px;left:8px;background:#A0643A;color:#fff!important;font-size:13px;font-weight:800;padding:4px 10px;border-radius:999px;box-shadow:0 2px 6px rgba(0,0,0,.2)}'
   +'.pgd-o .pgap-sel{display:block;font-size:12.5px;color:#A0643A;font-weight:700;margin-top:4px}';
  document.head.appendChild(css);

  function close(){var m=document.querySelector('.pgap');if(m)m.remove()}
  function open(v){
    var list=(typeof SHOP!=='undefined'&&SHOP[MAP[v]])||[];if(!list.length)return false;
    var w=cw(),cur0=(w.accP||{})[v];
    var h='<div class="pgap" role="dialog" aria-modal="true"><div class="pgap-b"><div class="pgap-h"><h3>اختر '+esc(v)+'</h3><button type="button" class="pgap-x" aria-label="إغلاق">×</button></div><div class="pgap-g">'
     +list.map(function(p,i){return '<button type="button" data-apk="'+i+'"'+(cur0&&cur0.i===i?' class="sel"':'')+'><img src="'+esc(p[2])+'" alt="" loading="lazy"><b>'+esc(p[0])+' '+(i+1)+'</b><div class="pgap-pr">'+p[1]+' ر.س</div></button>'}).join('')
     +'</div></div></div>';
    document.body.insertAdjacentHTML('beforeend',h);
    var m=document.querySelector('.pgap');m.dataset.v=v;return true}

  var _p=pick;
  pick=function(v,btn){
    if(cur==='acc'&&MAP[v]){var w=cw(),i=w.acc.indexOf(v);
      if(i>-1){w.acc.splice(i,1);if(w.accP)delete w.accP[v];save();render();return}
      if(open(v))return}
    return _p.apply(this,arguments)};

  document.addEventListener('click',function(e){
    var m=e.target.closest&&e.target.closest('.pgap');if(!m)return;
    if(e.target===m||e.target.closest('.pgap-x')){close();return}
    var b=e.target.closest('[data-apk]');if(!b)return;
    var v=m.dataset.v,i=+b.dataset.apk,p=SHOP[MAP[v]][i],w=cw();
    w.accP=w.accP||{};w.accP[v]={i:i,n:p[0]+' '+(i+1),p:p[1],img:p[2],id:(p[3]||'').split('/p').pop()};
    if(w.acc.indexOf(v)<0)w.acc.push(v);T.accNone=false;save();close();render()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});

  /* اسم الموديل المختار تحت الكرت */
  var _b=body;body=function(){var h=_b();if(cur!=='acc')return h;var w=cw();
    Object.keys(MAP).forEach(function(v){var x=(w.accP||{})[v];if(!x||w.acc.indexOf(v)<0)return;
      h=h.replace(new RegExp('(data-o="'+v+'"[\\s\\S]*?<b>'+v+'</b>)'),'$1<span class="pgap-sel">'+esc(x.n)+' · '+x.p+' ر.س</span>')});
    return h};

  /* في عناصر السلة */
  var _ci=cartItems;cartItems=function(){var it=_ci();
    S.win.forEach(function(w,wi){if(!designed(w)||!w.accP)return;
      w.acc.forEach(function(a){var x=w.accP[a];if(x)it.push({n:x.n,t:'نافذة '+(wi+1),q:1,u:'قطعة',p:x.p,img:x.img})})});
    return it};
})();

(function cw2(n){var a=home2(),b=catInit();if(a&&b)return;if(n<100)setTimeout(function(){cw2(n+1)},150)})(0);
(function vw(n){extras();if(visuals()&&document.querySelectorAll('.pg-type[data-pgx]').length)return;if(n<80)setTimeout(function(){vw(n+1)},150)})(0);
(function hw(n){if(header())return;if(n<80)setTimeout(function(){hw(n+1)},150)})(0);
(function wait(n){if(start())return;if(n<80)setTimeout(function(){wait(n+1)},150)})(0);
(function ha(n){if(document.querySelector('.pg-hero')){heroA();return}if(n<80)setTimeout(function(){ha(n+1)},150)})(0);
(function hw3(n){if(howSec())return;if(n<80)setTimeout(function(){hw3(n+1)},150)})(0);
(function md(n){if(modelsGrid())return;if(n<80)setTimeout(function(){md(n+1)},150)})(0);
(function ac(n){if(accStrip())return;if(n<80)setTimeout(function(){ac(n+1)},150)})(0);
(function po(n){if(pageOrder())return;if(n<80)setTimeout(function(){po(n+1)},150)})(0);
(function es(n){if(endSecs())return;if(n<80)setTimeout(function(){es(n+1)},150)})(0);
pgdSkin();
pgPhotos();
darkAll();
catDark();
polish();
(function sc(n){if(storyCard())return;if(n<80)setTimeout(function(){sc(n+1)},150)})(0);(function nf(n){if(newFooter())return;if(n<80)setTimeout(function(){nf(n+1)},150)})(0);
(function sb(n){if(searchBox())return;if(n<80)setTimeout(function(){sb(n+1)},150)})(0);

kickerText();
(function pi(n){if(pgpInit())return;if(n<80)setTimeout(function(){pi(n+1)},150)})(0);(function ph(n){if(pgpHeader())return;if(n<80)setTimeout(function(){ph(n+1)},150)})(0);setInterval(pgHearts,1200);
(function pt(n){if(placeTrust())return;if(n<80)setTimeout(function(){pt(n+1)},150)})(0);
toTop();(function sr(n){if(socialRow())return;if(n<80)setTimeout(function(){sr(n+1)},150)})(0);
(function sp(n){if(searchPop())return;if(n<80)setTimeout(function(){sp(n+1)},150)})(0);
/* جاهزية الرئيسية: لين تكتمل الأقسام نبقي الصفحة مخفية بـCSS مخصص (يمنع قفزة التخطيط)، وبعدها نكشفها مرة وحدة */
(function rdy(n){var ok=document.getElementById('pg-faq')&&document.querySelector('.pgft')&&document.querySelector('.pgac')&&document.getElementById('pg-trust');if((ok&&performance.now()>1500)||n>=45){setTimeout(function(){document.body.classList.add('pgk-ready')},60);return}setTimeout(function(){rdy(n+1)},100)})(0);

/* =====================================================================
   حركات المتجر — كلها مرتبطة بالمنتج (ستارة، قماش، موديل) وخفيفة:
   transform + opacity فقط، IntersectionObserver، بدون مكتبات،
   وتتعطّل لمن يفضّل «تقليل الحركة».
   ===================================================================== */
var MOTCSS=""
+"@media(prefers-reduced-motion:no-preference){"
/* الواجهة: الستارة تتنفّس ببطء + النص يدخل بالتتابع */
+"html body .pg-hero{overflow:hidden}"
+"html body .pg-hero::before{content:'';position:absolute;inset:-5%;background:var(--pgx-img) center 30%/cover;z-index:0;transform-origin:50% 40%;animation:pgmBreath 26s ease-in-out infinite alternate;will-change:transform}"
+"@keyframes pgmBreath{from{transform:scale(1) translate3d(0,0,0)}to{transform:scale(1.07) translate3d(-1.2%,.8%,0)}}"
+"html body .pg-hero .pg-hin>*{opacity:0;transform:translate3d(0,22px,0);animation:pgmUp .9s cubic-bezier(.2,.7,.2,1) forwards}"
+"html body .pg-hero .pg-hin>*:nth-child(1){animation-delay:.15s}html body .pg-hero .pg-hin>*:nth-child(2){animation-delay:.3s}html body .pg-hero .pg-hin>*:nth-child(3){animation-delay:.45s}html body .pg-hero .pg-hin>*:nth-child(4){animation-delay:.6s}html body .pg-hero .pg-hin>*:nth-child(5){animation-delay:.75s}"
+"@keyframes pgmUp{to{opacity:1;transform:none}}"
/* ظهور عند التمرير */
+".pgm-pre{opacity:0;transform:translate3d(0,26px,0);transition:opacity .8s cubic-bezier(.2,.7,.2,1),transform .8s cubic-bezier(.2,.7,.2,1);transition-delay:var(--pgm-d,0s)}"
+".pgm-pre.pgm-in{opacity:1;transform:none}"
+".pgm-pre.pgm-fade{transform:none}"
/* موديلات وأقمشة: الصورة تكبر بنعومة والبطاقة ترتفع */
+"html body .pgmd-im img,html body .pgac-im img,html body .pgc-im img,html body .pg-card img{transition:transform .9s cubic-bezier(.2,.7,.2,1)}"
+"html body .pgmd-c:hover .pgmd-im img,html body .pgac-c:hover .pgac-im img,html body .pgc-c:hover .pgc-im img,html body .pg-type:hover img{transform:scale(1.07)}"
+"html body .pgmd-c,html body .pgac-c,html body .pgw-card,html body .pgc-c{transition:transform .35s cubic-bezier(.2,.7,.2,1),box-shadow .35s,border-color .35s}"
+"html body .pgmd-c:hover,html body .pgac-c:hover,html body .pgc-c:hover{border-color:#A0643A!important;box-shadow:0 18px 38px rgba(0,0,0,.45)!important}"
/* لمعة ذهبية تمر على الأزرار */
+"html body .pg-btn-g,html body .pgnb a.g,html body .pgw-cta a,html body .pgd-next,html body .pgmm .b a.g{position:relative;overflow:hidden}"
+"html body .pg-btn-g::after,html body .pgnb a.g::after,html body .pgw-cta a::after,html body .pgd-next::after,html body .pgmm .b a.g::after{content:'';position:absolute;top:0;bottom:0;width:40%;left:-60%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.55),transparent);transform:skewX(-18deg);transition:left .7s ease}"
+"html body .pg-btn-g:hover::after,html body .pgnb a.g:hover::after,html body .pgw-cta a:hover::after,html body .pgd-next:hover::after{left:130%}"
/* المصمم: اختيار لون/موديل يتحرك */
+"html body .pgd .pgd-o{transition:border-color .25s,background-color .25s,transform .25s}html body .pgd .pgd-o:active{transform:scale(.985)}"
+"html body .pgcl-m{transition:background-color .25s,outline-color .25s}html body .pgcl-m.on{animation:pgmPulse 1.6s ease-in-out 2}"
+"@keyframes pgmPulse{50%{background:rgba(216,180,108,.28)}}"
+"html body .pgcl-v img{transition:opacity .35s}"
+"html body .pgd .pgd-card{animation:pgmStep .55s cubic-bezier(.2,.7,.2,1)}"
+"@keyframes pgmStep{from{opacity:0;transform:translate3d(0,14px,0)}to{opacity:1;transform:none}}"
/* شريط الإكسسوارات: يلمّح بالسحب مرة وحدة */
+".pgac-row.pgm-hint{animation:pgmNudge 1.2s ease .4s 1}"
+"@keyframes pgmNudge{0%,100%{transform:translateX(0)}40%{transform:translateX(-26px)}}"
+"}";
var MOT_SEL='.pgw-head,.pgw-card,.pgmd-h,.pgmd-c,.pgmd-more,.pg-sec .pg-head,.pg-type,.pgac,.pg-feat div,.pgt-i,#pg-story .pg-wrap>*,.pg-faq details,.pgf-wa,#pg-contact .pg-wrap>*,.pg-areas>*,#pg-areas .pg-card';
function motionInit(){
  if(window.__pgMot)return true;window.__pgMot=1;
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var s=document.createElement('style');s.id='pgmot-css';s.textContent=MOTCSS;document.head.appendChild(s);
  if(reduce||!('IntersectionObserver' in window))return true;
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('pgm-in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.08});
  var hintDone=false;
  function tag(root){
    var all=(root||document).querySelectorAll(MOT_SEL);
    var group=new Map();
    all.forEach(function(el){
      if(el.dataset.pgm||el.closest('.pgd,.pgc,.mm-ocd,.pgpol'))return;
      el.dataset.pgm=1;el.classList.add('pgm-pre');
      var par=el.parentElement,n=(group.get(par)||0);group.set(par,n+1);
      el.style.setProperty('--pgm-d',Math.min(n,5)*0.09+'s');
      io.observe(el);
    });
    var row=document.querySelector('.pgac-row');
    if(row&&!hintDone){hintDone=true;var o=new IntersectionObserver(function(es){if(es[0].isIntersecting){row.classList.add('pgm-hint');o.disconnect()}},{threshold:.6});o.observe(row)}
  }
  tag();
  var t=0;new MutationObserver(function(){clearTimeout(t);t=setTimeout(tag,150)}).observe(document.body,{childList:true,subtree:true});
  /* عدّاد الأرقام: +40 و100% */
  function count(el){
    var m=el.textContent.match(/^(\D*)(\d+)(\D*)$/);if(!m||el.dataset.pgc)return;el.dataset.pgc=1;
    var to=+m[2],t0=null,pre=m[1],suf=m[3];
    function step(ts){if(!t0)t0=ts;var k=Math.min((ts-t0)/1300,1),v=Math.round(to*(1-Math.pow(1-k,3)));el.textContent=pre+v+suf;if(k<1)requestAnimationFrame(step)}
    requestAnimationFrame(step);
  }
  var co=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){count(e.target);co.unobserve(e.target)}})},{threshold:.6});
  function nums(){document.querySelectorAll('.pg-stats b,#pg-story .pg-badge b').forEach(function(b){if(!b.dataset.pgco){b.dataset.pgco=1;co.observe(b)}})}
  nums();setInterval(nums,2500);
  return true;
}
motionInit();

})();

(function(){
var R=document.documentElement,rm=matchMedia("(prefers-reduced-motion:reduce)").matches;if(rm)R.classList.add("rm");
var $=function(s,c){return[].slice.call((c||document).querySelectorAll(s))};
var words=[];
$(".words").forEach(function(p){var g=-1,open=false,h="";
 p.textContent.split(" ").forEach(function(t){if(t.indexOf("[")>-1){open=true;g++}
  h+='<span'+(open?' class="k k'+(g%3)+'"':"")+'>'+t.replace(/[\[\]]/g,"")+"</span> ";if(t.indexOf("]")>-1)open=false});
 p.innerHTML=h;words=words.concat($("span",p))});
var steps=$("#steps article"),sd=$("#sdots i"),track=$("#track")[0],scenes=$(".scene"),secs=$("main section"),links=$(".nav nav a"),tk=0;
function prog(el){var r=el.getBoundingClientRect();return Math.max(0,Math.min(1,-r.top/(r.height-innerHeight)))}
function upd(){tk=0;var sy=scrollY,dh=R.scrollHeight-innerHeight;R.style.setProperty("--sp",sy);R.style.setProperty("--pg",dh>0?(sy/dh).toFixed(4):0);
 if(rm)return;
 scenes.forEach(function(s){var p=prog(s),k=s.dataset.scene;
  if(k=="words"){var n=Math.round(Math.min(1,p/.85)*words.length);words.forEach(function(w,i){w.classList.toggle("on",i<n);w.classList.toggle("cur",i==n-1&&p<.99)})}
  if(k=="steps"){var a=Math.min(2,Math.floor(p*3));steps.forEach(function(e,i){e.classList.toggle("on",i==a)});sd.forEach(function(e,i){e.classList.toggle("on",i==a)})}
  if(k=="track"){var max=Math.max(0,track.scrollWidth-innerWidth);track.style.transform="translateX("+(-Math.min(1,p/.9)*max)+"px)"}});
 var m=innerHeight*.5,k=0;secs.forEach(function(s,i){if(s.getBoundingClientRect().top<m)k=i});
 links.forEach(function(a){a.classList.toggle("on",a.getAttribute("href")=="#"+secs[k].id)})}
function onS(){if(!tk){tk=1;requestAnimationFrame(upd)}}
addEventListener("scroll",onS,{passive:true});addEventListener("resize",onS);upd();
var D=window.RECUERDOS||{},ys=Object.keys(D).sort().reverse(),yb=$("#years")[0],gal=$("#gal")[0],lb=$("#lb")[0],AR=["a1","a3","a2","a4","a3","a1"];
function show(y){$("button",yb).forEach(function(b){b.setAttribute("aria-selected",b.dataset.y==y)});
 gal.innerHTML=D[y].map(function(f,i){var ar=AR[i%AR.length];return"<figure>"+(f.src?'<img src="'+f.src+'" alt="'+f.cap+'" loading="lazy" data-c="'+f.cap+'">':'<div class="ph '+ar+'">Foto · '+y+'</div>')+"<figcaption>"+f.cap+"</figcaption></figure>"}).join("")}
ys.forEach(function(y){var b=document.createElement("button");b.type="button";b.textContent=y;b.dataset.y=y;b.setAttribute("role","tab");b.onclick=function(){show(y)};yb.appendChild(b)});
if(ys.length)show(ys[0]);
gal.addEventListener("click",function(e){var i=e.target.closest("img");if(!i)return;lb.querySelector("img").src=i.src;lb.querySelector("p").textContent=i.dataset.c;lb.hidden=false});
lb.onclick=function(){lb.hidden=true};addEventListener("keydown",function(e){if(e.key=="Escape")lb.hidden=true});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)e.target.classList.add("in")})},{threshold:.15});
$(".memories .wrap,.when .wrap").forEach(function(e){e.classList.add("rv");io.observe(e)});
})();
(function(){
var E=window.EVENTO;if(!E)return;
var $=function(i){return document.getElementById(i)};
function get(p){return p.split(".").reduce(function(o,k){return o&&o[k]},E)}
[].forEach.call(document.querySelectorAll("[data-e]"),function(el){el.textContent=get(el.dataset.e)||"Por confirmar"});
$("rsvp").href=E.asistencia||E.instagram;
if(E.mapa)$("map").href=E.mapa;if(E.waze)$("waze").href=E.waze;
if(E.lat)$("mapframe").src="https://maps.google.com/maps?q="+E.lat+","+E.lng+"&z=16&hl=es&output=embed";
if(E.transmision){$("live").href=E.transmision;$("live").hidden=false}
$("tags").textContent=(E.hashtags||[]).join(" ");
var F=E.fiesta,start=new Date(F.inicio+":00-05:00"),c=$("count"),bs=c.querySelectorAll("b");
function pad(n){return n<10?"0"+n:""+n}
function tick(){var ms=start-Date.now();
 if(ms<=0){var end=start.getTime()+(F.duracionHoras||4)*36e5;c.className="count done";c.textContent=Date.now()<end?"¡Hoy es la fiesta! Te esperamos":"¡Gracias por celebrar con nosotros!";return}
 var s=Math.floor(ms/1e3);[Math.floor(s/86400),Math.floor(s%86400/3600),Math.floor(s%3600/60),s%60].forEach(function(v,i){bs[i].textContent=i?pad(v):v});setTimeout(tick,1000-Date.now()%1000)}
tick();
function toast(t){var d=document.createElement("div");d.className="toast";d.textContent=t;document.body.appendChild(d);setTimeout(function(){d.remove()},2600)}
$("ics").onclick=function(){
 var f=function(d){return d.toISOString().replace(/[-:]/g,"").replace(/\.\d+/,"")},allDay=!F.hora,
 d0=F.inicio.slice(0,10).replace(/-/g,""),
 when=allDay?"DTSTART;VALUE=DATE:"+d0+"\r\nDTEND;VALUE=DATE:"+(+d0+1):"DTSTART:"+f(start)+"\r\nDTEND:"+f(new Date(start.getTime()+(F.duracionHoras||4)*36e5)),
 ics=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//SoyICT//Fiesta de Todos//ES","BEGIN:VEVENT","UID:fiesta-de-todos-2026@soyict","DTSTAMP:"+f(new Date()),when,"SUMMARY:La Fiesta de Todos · Cumpleaños del Señor Jesucristo","LOCATION:"+((F.lugar||"Por confirmar")+(F.direccion?" - "+F.direccion:"")).replace(/,/g,"\\,"),"DESCRIPTION:"+location.href.split("#")[0],"END:VEVENT","END:VCALENDAR"].join("\r\n"),
 a=document.createElement("a");a.href=URL.createObjectURL(new Blob([ics],{type:"text/calendar"}));a.download="fiesta-de-todos.ics";a.click()};
$("share").onclick=function(){var u=location.href.split("#")[0],t="¡Te invito a La Fiesta de Todos! Celebremos juntos el cumpleaños del Señor Jesucristo. "+F.fecha+" · "+F.lugar+", Pasto.";
 if(navigator.share)navigator.share({title:"La Fiesta de Todos",text:t,url:u}).catch(function(){});
 else if(navigator.clipboard)navigator.clipboard.writeText(t+" "+u).then(function(){toast("Enlace copiado, ¡compártelo!")});
 else window.open("https://wa.me/?text="+encodeURIComponent(t+" "+u),"_blank")};
})();

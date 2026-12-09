(function(){
"use strict";
var GA_ID="";
try{var qs=new URLSearchParams(window.location.search);var utm={};["utm_source","utm_medium","utm_campaign","utm_content","utm_term"].forEach(function(k){if(qs.get(k))utm[k]=qs.get(k);});if(Object.keys(utm).length){try{sessionStorage.setItem("ks_utm",JSON.stringify(utm));}catch(e){}}}catch(e){}
if(GA_ID&&/^G-[A-Z0-9]+$/.test(GA_ID)){
  var gs=document.createElement("script");gs.async=true;gs.src="https://www.googletagmanager.com/gtag/js?id="+GA_ID;document.head.appendChild(gs);
  window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments);};window.gtag("js",new Date());window.gtag("config",GA_ID);
}
function ksTrack(name,params){try{if(window.gtag&&GA_ID){window.gtag("event",name,params||{});}}catch(e){}}
(function(){
  var path=window.location.pathname.replace(/\/$/,"")||"/";
  var pm=path.match(/^\/products\/([a-z0-9-]+)$/);var gm=path.match(/^\/guides\/([a-z0-9-]+)$/);
  if(pm){ksTrack("product_page_view",{app:pm[1]});}
  else if(gm){ksTrack("article_view",{article:gm[1]});}
})();
document.addEventListener("click",function(e){
  var t=(e.target.closest&&e.target.closest("[data-track]"))||null;
  if(t){ksTrack(t.getAttribute("data-track"),{app:t.getAttribute("data-app")||undefined,link_url:t.href||undefined});}
  else{
    var a=(e.target.closest&&e.target.closest("a"))||null;
    if(a){
      var href=a.getAttribute("href")||"";
      if(href.indexOf("mailto:")===0){ksTrack("contact_click",{method:"email",link_url:href});}
      else if(href.indexOf("tel:")===0){ksTrack("contact_click",{method:"phone",link_url:href});}
      else if(href.indexOf("wa.me")!==-1){ksTrack("contact_click",{method:"whatsapp",link_url:href});}
      else if(a.hasAttribute("data-lang")){ksTrack("language_selection",{language:a.getAttribute("data-lang")});}
      else if(href.charAt(0)!=="#"&&a.origin===window.location.origin){ksTrack("internal_navigation",{link_url:a.href});}
    }
  }
  var pb=(e.target.closest&&e.target.closest("a.play-btn"))||null;
  if(pb){try{var u=JSON.parse(sessionStorage.getItem("ks_utm")||"{}");var url=new URL(pb.href);Object.keys(u).forEach(function(k){url.searchParams.set(k,u[k]);});pb.href=url.toString();}catch(err){}}
});
var head=document.getElementById("siteHead");
var bar=document.getElementById("progressBar");
function onScroll(){
  var y=window.scrollY||0;
  if(head) head.classList.toggle("scrolled",y>8);
  if(bar){var h=document.documentElement.scrollHeight-window.innerHeight;bar.style.width=(h>0?(y/h*100):0)+"%";}
}
var tick=false;
window.addEventListener("scroll",function(){if(!tick){tick=true;requestAnimationFrame(function(){onScroll();tick=false;});}},{passive:true});
onScroll();
var tog=document.getElementById("navToggle");
var nav=document.getElementById("mainNav");
if(tog&&nav){tog.addEventListener("click",function(){var open=nav.classList.toggle("open");tog.setAttribute("aria-expanded",open?"true":"false");tog.setAttribute("aria-label",open?"Close navigation":"Open navigation");});nav.addEventListener("click",function(e){if(e.target.tagName==="A"){nav.classList.remove("open");tog.setAttribute("aria-expanded","false");}});}
var revs=document.querySelectorAll(".rv");
if("IntersectionObserver" in window&&revs.length){
  var io=new IntersectionObserver(function(entries){entries.forEach(function(en){if(en.isIntersecting){var el=en.target;var sibs=Array.prototype.filter.call(el.parentNode?el.parentNode.children:[],function(c){return c.classList&&c.classList.contains("rv");});var idx=sibs.indexOf(el);el.style.transitionDelay=(Math.min(Math.max(idx,0),12)*70)+"ms";el.classList.add("in");io.unobserve(el);}});},{threshold:.1,rootMargin:"0px 0px -6% 0px"});
  revs.forEach(function(el){io.observe(el);});
}else{revs.forEach(function(el){el.classList.add("in");});}
var dropItem=document.getElementById("appsDropItem");
var dropBtn=document.getElementById("appsDropBtn");
if(dropItem&&dropBtn){
  var setDrop=function(open){dropItem.classList.toggle("open",open);dropBtn.setAttribute("aria-expanded",open?"true":"false");};
  var hoverCap=window.matchMedia("(hover:hover)").matches;
  dropBtn.addEventListener("click",function(e){if(!hoverCap){e.preventDefault();e.stopPropagation();setDrop(!dropItem.classList.contains("open"));}});
  dropBtn.addEventListener("focus",function(){if(hoverCap)setDrop(true);});
  if(hoverCap){
    dropItem.addEventListener("mouseenter",function(){setDrop(true);});
    dropItem.addEventListener("mouseleave",function(){setDrop(false);});
  }
  document.addEventListener("click",function(e){if(!dropItem.contains(e.target))setDrop(false);});
  dropItem.addEventListener("keydown",function(e){if(e.key==="Escape"){setDrop(false);dropBtn.focus();}});
}
document.querySelectorAll(".fchip").forEach(function(btn){
  btn.addEventListener("click",function(){
    document.querySelectorAll(".fchip").forEach(function(b){b.classList.remove("on");b.setAttribute("aria-pressed","false");});
    btn.classList.add("on");btn.setAttribute("aria-pressed","true");
    var f=btn.getAttribute("data-filter");
    document.querySelectorAll("#appsGrid .app-card").forEach(function(card){
      var show=(f==="All"||card.getAttribute("data-cat")===f);
      card.style.display=show?"":"none";
      if(show){card.classList.add("in");}
    });
  });
});
var row=document.getElementById("shotsRow");
if(row){
  var prev=document.querySelector("[data-gallery-prev]");
  var next=document.querySelector("[data-gallery-next]");
  var step=function(dir){row.scrollBy({left:dir*Math.min(row.clientWidth*.85,380),behavior:"smooth"});};
  if(prev)prev.addEventListener("click",function(){step(-1);});
  if(next)next.addEventListener("click",function(){step(1);});
}
document.querySelectorAll("[data-copy]").forEach(function(btn){
  btn.addEventListener("click",function(){
    var val=btn.getAttribute("data-copy");
    var done=function(){var old=btn.textContent;btn.textContent="Copied";setTimeout(function(){btn.textContent=old;},1600);};
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(val).then(done,function(){done();});}
    else{var ta=document.createElement("textarea");ta.value=val;document.body.appendChild(ta);ta.select();try{document.execCommand("copy");}catch(e){}document.body.removeChild(ta);done();}
  });
});
})();

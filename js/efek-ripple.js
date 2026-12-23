(function(){
function ripple(e,a){
 var h=a;
 var c=a.matches('nav a,#dnav a')?a.querySelector('span[data-i][style*="border-radius:50%"]'):null;
 if(c)h=c;
 var cp=getComputedStyle(h).position;if(cp!=='absolute'&&cp!=='fixed'&&cp!=='sticky')h.classList.add('rp-h');else{h.style.overflow='hidden'}
 var r=h.getBoundingClientRect(),d=Math.max(r.width,r.height)*2;
 var x=(e.clientX||r.left+r.width/2)-r.left-d/2,y=(e.clientY||r.top+r.height/2)-r.top-d/2;
 var s=document.createElement('span');s.className='rp';
 s.style.cssText='width:'+d+'px;height:'+d+'px;left:'+x+'px;top:'+y+'px';
 h.appendChild(s);setTimeout(function(){if(s.parentNode)s.parentNode.removeChild(s)},600);
}
var SEL='nav a,#dnav a,a.tile,button,a[href],a.card,a.row,a.det,a.cta,summary,.evw,.evv,.dact,.dbtn,[role=button],[role=tab]';
function target(t){
 var a=t&&t.closest?t.closest(SEL):null;
 if(!a)return null;
 if(a.classList.contains('skip')||a.id==='skip')return null;
 if(a.disabled||a.getAttribute('aria-disabled')==='true')return null;
 if(a.closest('#toast'))return null;
 return a;
}
document.addEventListener('pointerdown',function(e){var a=target(e.target);if(a)ripple(e,a)},true);
document.addEventListener('click',function(e){if(e.detail!==0)return;var a=target(e.target);if(a)ripple(e,a)},true);
})();

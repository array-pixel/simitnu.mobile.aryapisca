/* WCAG 1.4.1 Use of Color: setiap status mendapat ikon + teks, bukan warna saja */
(function(){var P={ok:'M3.5 8.5l3 3 6-7',bad:'M4 4l8 8M12 4l-8 8',wait:'M8 3.5v5l3 2',info:'M8 7v5M8 4.2v.1'};
var OK=/^(Hadir|Disetujui|Lunas|LUNAS|Selesai|Aktif|Status: Aktif|Sudah |Terverifikasi)/,BAD=/^(Belum absen|MENUNGGAK|Menunggak|Absen ditutup|Ditutup|Ditolak)/,WAIT=/^(Menunggu|BELUM LUNAS|Belum |Dicicil|Draf)/,INFO=/^INFO/;
function ik(t){var k=BAD.test(t)?'bad':OK.test(t)?'ok':WAIT.test(t)?'wait':INFO.test(t)?'info':null;if(!k)return null;
var ring=(k==='wait'||k==='info')?'<circle cx="8" cy="8" r="6.2" fill="none" stroke="currentColor" stroke-width="1.6"/>':'';
var s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 16 16');s.setAttribute('width','14');s.setAttribute('height','14');s.setAttribute('aria-hidden','true');s.setAttribute('focusable','false');s.style.cssText='display:inline-block;vertical-align:-2px;margin-right:4px;flex:none';
s.innerHTML=ring+'<path d="'+P[k]+'" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>';return s}
function dekor(){var n=document.querySelectorAll('.chip,.dchip,b,span,div');for(var i=0;i<n.length;i++){var e=n[i];if(e.children.length||e.getAttribute('data-ik')||e.closest('script,style,svg')||e.id==='toast')continue;var t=(e.textContent||'').trim();if(!t||t.length>40)continue;var s=ik(t);if(s){e.setAttribute('data-ik','1');e.insertBefore(s,e.firstChild)}}}
var tm=0;new MutationObserver(function(){clearTimeout(tm);tm=setTimeout(dekor,40)}).observe(document.body,{childList:true,subtree:true,characterData:true});dekor()})();

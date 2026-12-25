var P={scan:'<path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M4 12h16"/>',home:'<path d="M3 11l9-8 9 8v10h-6v-6H9v6H3z"/>',cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',doc:'<path d="M6 3h8l5 5v13H6z"/><path d="M9 13h7M9 17h7"/>',award:'<circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 21l5-3 5 3-1.5-7"/>',chart:'<path d="M5 20V12M12 20V5M19 20v-9"/>',card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',fplus:'<path d="M6 3h8l5 5v13H6z"/><path d="M12 11v6M9 14h6"/>',book:'<path d="M4 4h6a3 3 0 013 3v13a2 2 0 00-2-2H4zM20 4h-6a3 3 0 00-3 3v13"/>',bell:'<path d="M6 16V11a6 6 0 1112 0v5l2 2H4z"/><path d="M10 21h4"/>',grid:'<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>',power:'<path d="M12 3v9M6.5 6.5a8 8 0 1011 0"/>',chev:'<path d="M9 5l7 7-7 7"/>',print:'<path d="M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7z"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/>'};
function svg(n,s){return '<svg width="'+(s||24)+'" height="'+(s||24)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+P[n]+'</svg>'}
P.chat='<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>';
function icons(r){(r||document).querySelectorAll('[data-i]').forEach(function(e){e.innerHTML=svg(e.getAttribute('data-i'),e.classList.contains('b')?24:(e.closest('nav')?24:22))})}
var G={jadwal:['Jadwal Kuliah','Belum ada jadwal kuliah untuk T.A 2026/2027 Ganjil.','cal'],krs:['KRS Mahasiswa','KRS semester ini belum tersedia.','doc'],khs:['KHS Mahasiswa','Belum ada hasil studi. IPK masih 0.00.','award'],transkrip:['Nilai Kumulatif (Transkrip)','Transkrip akan tampil setelah nilai semester tersedia.','chart'],keuangan:['Keuangan & Tagihan','Belum ada data tagihan pada simulasi ini.','card'],skpi:['SKPI','Poin disetujui 30 dan poin menunggu 20.','fplus'],skripsi:['Tugas Akhir / Skripsi','Belum ada pengajuan tugas akhir.','book']};
var I={'info-1':'Pengumuman Kelolosan Program Beasiswa UKT/SPP Semester Ganjil Tahun 2026/2027','info-2':'Form Penerbitan Surat Keterangan Aktif Mahasiswa'};
var BK={surat:'lainnya',kartu:'beranda',audit:'lainnya',kkn:'lainnya',scan:'beranda',kulon:'lainnya',perpus:'lainnya',kalender:'lainnya',registrasi:'lainnya',khs:'lainnya','pengumuman':'beranda','info-1':'pengumuman','info-2':'pengumuman','profil':'lainnya','transkrip':'lainnya','keuangan':'lainnya','skpi':'lainnya','skripsi':'lainnya'};
var NV={surat:'lainnya',kartu:'beranda',audit:'lainnya',kkn:'lainnya',scan:'scan',kulon:'lainnya',perpus:'lainnya',kalender:'lainnya',registrasi:'lainnya',jadwal:'jadwal',krs:'krs',khs:'lainnya',lainnya:'lainnya',transkrip:'lainnya',keuangan:'lainnya',skpi:'lainnya',skripsi:'lainnya',profil:'lainnya'};
var card='class="card" style="overflow:hidden"';
function empty(i,t){return '<div class="card" style="padding:32px var(--sp-5);text-align:center"><div style="width:64px;height:64px;border-radius:var(--r-md);background:var(--color-surface-brand);color:var(--color-text-brand);margin:0 auto var(--sp-4);display:flex;align-items:center;justify-content:center">'+svg(i,30)+'</div><div style="font-size:var(--text-body);line-height:21px">'+t+'</div><div style="font-size:var(--text-label);color:var(--color-text-secondary);margin-top:var(--sp-2)">T.A 2026/2027 Ganjil</div></div>'}
function ann(k){return '<div class="card" style="padding:var(--sp-4);margin-bottom:var(--sp-3)"><div style="display:flex;gap:var(--sp-3)"><span style="flex:none;width:28px;height:28px;border-radius:var(--r-sm);background:var(--color-action-primary);color:#fff;font-size:var(--text-body);font-weight:700;display:flex;align-items:center;justify-content:center">'+k.slice(-1)+'</span><h2 style="font-size:var(--text-body);font-weight:600;line-height:20px;margin:0">'+I[k]+'</h2></div><div style="display:flex;align-items:center;justify-content:space-between;margin-top:var(--sp-3)"><span style="font-size:var(--text-label);color:var(--color-text-secondary);display:flex;align-items:center;gap:var(--sp-2)">'+svg('info',14)+'Pengumuman Akademik</span><a class="det" href="#'+k+'">Detail '+svg('chev',14)+'</a></div></div>'}
function row(h,i,t){return '<a class="row" href="#'+h+'">'+svg(i,22)+'<span style="flex:1">'+t+'</span><span style="color:var(--color-text-secondary)">'+svg('chev',18)+'</span></a>'}
function box(t,x){return '<div class="card" style="padding:var(--sp-4);margin-bottom:var(--sp-3)"><h2 style="font-size:var(--text-body);font-weight:700;margin:0 0 var(--sp-2)">'+t+'</h2><div style="font-size:var(--text-body);line-height:20px;color:var(--color-text-secondary)">'+x+'</div></div>'}
var PK=null,AJ=false;
var KLS=null,OK=false,TAB=0,MX=20;
function krsMk(){var m=[];JD.forEach(function(d){d[1].forEach(function(x){var i=m.length;m.push({n:x[2],s:+x[4],k:'TI1'+('0'+(i+1)).slice(-2),c:[{h:d[0],a:x[0],b:x[1],r:x[3]},{h:'Sabtu',a:i%2?'20.00':'18.30',b:i%2?(x[4]==='3'?'21.30':'21.00'):(x[4]==='3'?'20.00':'19.30'),r:'R. 30'+(i+1)}]})})});return m}
function krsJam(c){return c.h+', '+c.a+'–'+c.b+' · '+c.r}
function krsForm(){var m=krsMk();if(!PK)PK=m.map(function(){return false});if(!KLS)KLS=m.map(function(){return 0});
var st=OK?'Disetujui Dosen Wali':AJ?'Menunggu persetujuan dosen wali':'Draf, belum diajukan';
var o=DC+'<div style="display:flex;gap:var(--sp-2);margin:var(--sp-3) 0">'+['Isi KRS','KRS Saya'].map(function(n,i){return '<button class="det tb" type="button" data-t="'+i+'" aria-pressed="'+(TAB===i)+'" style="flex:1;justify-content:center;border:0;cursor:pointer;font-family:inherit'+(TAB===i?';background:var(--color-action-primary);color:#fff':'')+'">'+n+'</button>'}).join('')+'</div>'
+kv('Semester Gasal 2026/2027',[['Semester','1'],['Maksimal SKS (contoh)',MX+' SKS'],['SKS diambil','<span id="tot"></span>'],['Dosen wali','[nama dosen]'],['Status',st]]);
if(TAB===0){m.forEach(function(x,i){o+='<div class="card" style="padding:var(--sp-3) var(--sp-4);margin-bottom:var(--sp-2)"><label style="display:flex;align-items:center;gap:var(--sp-3);min-height:48px;cursor:pointer"><input type="checkbox" class="mk" data-k="'+i+'"'+(PK[i]?' checked':'')+(AJ?' disabled':'')+' style="width:22px;height:22px;accent-color:var(--brand)"><span style="flex:1;font-size:var(--text-body);font-weight:700">'+x.n+'<span style="display:block;font-size:var(--text-label);font-weight:400;color:var(--color-text-secondary)">'+x.k+' · '+x.s+' SKS · Dosen: '+dsn(nm)+'</span></span></label>'
+'<div style="border-top:1px solid var(--color-border);padding-top:var(--sp-2);font-size:var(--text-body)">'+krsJam(x.c[0])+'</div>'+'</div>'});
o+='<p id="bentrok" role="alert" style="font-size:var(--text-body);font-weight:700;color:var(--color-feedback-error)"></p><button class="cta" id="aju" type="button">Ajukan ke Dosen Wali</button>'}
else{var any=false;m.forEach(function(x,i){if(!PK[i])return;any=true;var c=x.c[KLS[i]];o+=box(x.n,x.k+' · '+x.s+' SKS<br>'+krsJam(c))});
if(!any)o+=box('Belum ada mata kuliah','Pilih mata kuliah di tab Isi KRS.');
if(AJ&&!OK)o+='<button class="cta" id="acc" type="button">Simulasi: Dosen Wali Menyetujui</button>';
if(OK)o+='<button class="cta" id="cetak" type="button">Cetak KRS</button>'}
return o}
function krsBind(){var t=document.getElementById('tot');if(!t)return;var m=krsMk();
function hit(){var s=0,l=[],bt='';m.forEach(function(x,i){if(!PK[i])return;s+=x.s;var c=x.c[KLS[i]];l.forEach(function(y){if(y.c.h===c.h&&c.a<y.c.b&&y.c.a<c.b)bt='Jadwal bentrok: '+y.n+' dan '+x.n});l.push({n:x.n,c:c})});
t.textContent=s+' SKS';var w=document.getElementById('bentrok'),b=document.getElementById('aju');if(!b)return;w.textContent=s>MX?'Melebihi batas '+MX+' SKS.':bt;b.disabled=AJ||!s||s>MX||!!bt;b.style.opacity=b.disabled?.5:1;if(AJ)b.textContent='Sudah diajukan'}
document.querySelectorAll('.mk').forEach(function(e){e.onchange=function(){PK[+e.getAttribute('data-k')]=e.checked;hit()}});
document.querySelectorAll('.kl').forEach(function(e){e.onchange=function(){KLS[+e.getAttribute('data-k')]=+e.value;hit()}});
document.querySelectorAll('.tb').forEach(function(e){e.onclick=function(){TAB=+e.getAttribute('data-t');route()}});
function on(i,f){var e=document.getElementById(i);if(e)e.onclick=f}
on('aju',function(){AJ=true;TAB=1;route();toast('Simulasi: KRS diajukan ke dosen wali.')});
on('acc',function(){OK=true;route()});on('cetak',function(){toast('Simulasi: cetak KRS belum tersedia.')});hit()}
var EV=false,EVS={cur:null,ans:{},sy:{}};
var EQ=['Dosen menjelaskan materi dengan jelas','Dosen hadir dan mulai kelas tepat waktu','Dosen memberi umpan balik atas tugas dan ujian','Dosen terbuka terhadap pertanyaan mahasiswa'];
function dsn(nm){var r='-';JD.forEach(function(d){d[1].forEach(function(x){if(x[2]===nm)r=x[5]})});return r}
function evList(){var m=[];JD.forEach(function(d){d[1].forEach(function(x){m.push(x[2])})});return m}
function evSyOk(y){return !!(y&&(y.m==='luring'||(y.m==='daring'&&y.md.length&&(y.md.indexOf('Lainnya')<0||y.mdl)&&y.tp&&(y.tp!=='Lainnya'||y.tpl)&&y.kn)))}
var EC=['Sangat Kurang','Kurang','Cukup','Baik','Sangat Baik'];
function evAvg(r){return r.reduce(function(a,b){return a+b},0)/r.length}
function evKat(a){return a<1.8?EC[0]:a<2.6?EC[1]:a<3.4?EC[2]:a<4.2?EC[3]:EC[4]}
function evHasil(nm){var a=EVS.ans[nm];if(!a||!a.r.every(Boolean))return '';var av=evAvg(a.r),rows=EQ.map(function(q,i){return '<div style="display:flex;gap:var(--sp-2);align-items:center;padding:var(--sp-2) 0;border-top:1px solid var(--color-border)"><span style="flex:1;font-size:var(--text-label);line-height:17px">'+q+'</span><span class="chip" style="background:var(--color-surface-brand);color:var(--color-text-brand);white-space:nowrap">'+a.r[i]+' · '+EC[a.r[i]-1]+'</span></div>'}).join('');
return '<details style="margin-top:var(--sp-2);border-top:1px solid var(--color-border);padding-top:var(--sp-1)"><summary style="min-height:44px;display:flex;align-items:center;gap:var(--sp-2);cursor:pointer;font-size:var(--text-body);font-weight:700;color:var(--color-text-brand)">Hasil penilaian: '+av.toFixed(2).replace('.',',')+' · '+evKat(av)+' ▾</summary>'+rows+(a.k?'<div style="font-size:var(--text-label);color:var(--color-text-secondary);margin-top:var(--sp-2)">Komentar: '+esc(a.k)+'</div>':'')+'</details>'}
function evHasilAll(){var l=evList().filter(function(nm){var a=EVS.ans[nm];return a&&a.r.every(Boolean)});if(!l.length)return '';return '<div style="font-size:var(--text-body);font-weight:700;margin:var(--sp-5) 0 var(--sp-2)">Hasil Penilaian Dosen</div>'+l.map(function(nm){return '<div class="card" style="padding:var(--sp-3) var(--sp-4);margin-bottom:var(--sp-2)"><div style="font-size:var(--text-body);font-weight:600">'+nm+'</div><div style="font-size:var(--text-label);color:var(--color-text-secondary)">Dosen: '+dsn(nm)+'</div>'+evHasil(nm)+'</div>'}).join('')}
function evRt(n){return !!(EVS.ans[n]&&EVS.ans[n].r.every(Boolean))}
function evOk(n){return evRt(n)&&evSyOk(EVS.sy[n])}
function evChip(n){var r=evRt(n),y=evSyOk(EVS.sy[n]);return r&&y?['Sudah dinilai','var(--color-surface-brand)','var(--color-text-brand)']:r?['Lengkapi sistem','var(--color-accent)','#3D2A00']:['Belum dinilai','var(--color-border)','var(--color-text-secondary)']}
function evFs(l,x){return '<fieldset style="border:0;padding:0;margin:var(--sp-3) 0 0;min-width:0"><legend style="font-size:var(--text-label);color:var(--color-text-secondary);padding:0">'+l+'</legend><div style="display:flex;flex-wrap:wrap;gap:var(--sp-2);margin-top:var(--sp-2)">'+x+'</div></fieldset>'}
function evOpt(t,n,v,l,c){return '<label style="position:relative"><input type="'+t+'" class="evx" name="'+n+'" value="'+v+'"'+(c?' checked':'')+'><span class="evw">'+l+'</span></label>'}
function evGrp(l,x){return '<fieldset class="card" style="padding:var(--sp-4);margin:0 0 var(--sp-2)"><legend style="font-size:var(--text-body);font-weight:600;padding:0 var(--sp-1)">'+l+'</legend><div style="display:flex;flex-wrap:wrap;gap:var(--sp-2);margin-top:var(--sp-2)">'+x+'</div></fieldset>'}
function evForm(){var l=evList(),tot=l.length,n=l.filter(evOk).length,st=['Registrasi','Evaluasi Dosen','Isi KRS','Persetujuan Dosen Wali'];
var o=DC+'<ol aria-label="Tahapan KRS" style="list-style:none;margin:var(--sp-3) 0;padding:0;display:flex;gap:var(--sp-2)">'+st.map(function(t,i){return '<li style="flex:1"><div style="height:6px;border-radius:3px;background:'+(i===0?'var(--color-text-brand)':i===1?'var(--color-text-brand);opacity:.55':'var(--color-border)')+'"></div><div style="font-size:var(--text-label);margin-top:var(--sp-2);font-weight:'+(i<2?700:500)+';color:'+(i<2?'var(--color-text-primary)':'var(--color-text-secondary)')+'">'+t+'</div></li>'}).join('')+'</ol>';
o+=box('Evaluasi Dosen','Pilih mata kuliah mana saja untuk diisi. Jawaban tersimpan otomatis.<br><b id="evn" style="color:var(--color-text-brand)">'+n+' dari '+tot+'</b> sudah selesai<progress id="evp" max="'+tot+'" value="'+n+'" style="width:100%;accent-color:var(--brand)"></progress>');
l.forEach(function(c,i){var a=EVS.ans[c]||{r:[0,0,0,0],k:''},y=EVS.sy[c]||{m:'',md:[],mdl:'',tp:'',tpl:'',kn:''},st=evChip(c);
o+='<details class="card evd" id="sy'+i+'" style="padding:var(--sp-2) var(--sp-4);margin-bottom:var(--sp-2)"><summary style="min-height:52px;display:flex;align-items:center;gap:var(--sp-3);cursor:pointer"><span style="flex:1;font-size:var(--text-body);font-weight:600">'+c+'<span style="display:block;font-size:var(--text-label);font-weight:400;color:var(--color-text-secondary)">Dosen: '+dsn(c)+'</span></span><span class="chip" id="st'+i+'" style="background:'+st[1]+';color:'+st[2]+'">'+st[0]+'</span><span aria-hidden="true">▾</span></summary>'

+'<fieldset style="border:0;padding:0;margin:var(--sp-2) 0 0;min-width:0"><legend style="font-size:var(--text-body);font-weight:600;padding:0">Sistem pembelajaran</legend><div class="evs" style="display:grid;grid-template-columns:1fr 1fr;gap:var(--sp-2);margin-top:var(--sp-2)">'+evOpt('radio','m'+i,'daring','Daring',y.m==='daring')+evOpt('radio','m'+i,'luring','Luring',y.m==='luring')+'</div></fieldset>'
+'<div class="dar"'+(y.m==='daring'?'':' hidden')+'>'
+evFs('Media yang dipakai (boleh lebih dari satu)',['Google Classroom','Zoom','Microsoft Teams','Lainnya'].map(function(x){return evOpt('checkbox','md'+i,x,x,y.md.indexOf(x)>-1)}).join('')+'<input class="mdl" aria-label="Media lainnya" placeholder="Sebutkan media lain" value="'+esc(y.mdl)+'" style="'+FLD+'"'+(y.md.indexOf('Lainnya')>-1?'':' hidden')+'>')
+evFs('Tempat mengikuti kelas daring',['Kampus','Rumah','Kos','Lainnya'].map(function(x){return evOpt('radio','tp'+i,x,x,y.tp===x)}).join('')+'<input class="tpl" aria-label="Tempat lainnya" placeholder="Sebutkan tempat lain" value="'+esc(y.tpl)+'" style="'+FLD+'"'+(y.tp==='Lainnya'?'':' hidden')+'>')
+evFs('Koneksi yang paling sering dipakai',evOpt('radio','kn'+i,'Data seluler','Data seluler',y.kn==='Data seluler')+evOpt('radio','kn'+i,'WiFi','WiFi',y.kn==='WiFi'))
+'</div><div class="nilai"'+(y.m?'':' hidden')+'><div style="font-size:var(--text-body);font-weight:700;margin:var(--sp-4) 0 var(--sp-1)">Penilaian Dosen (1 Sangat Kurang sampai 5 Sangat Baik)</div>';
EQ.forEach(function(q,j){o+='<fieldset style="border:0;border-top:1px solid var(--color-border);padding:var(--sp-3) 0 0;margin:var(--sp-2) 0 0;min-width:0"><legend style="font-size:var(--text-body);font-weight:600;padding:0">'+(j+1)+'. '+q+'</legend><div style="display:flex;gap:var(--sp-2);margin-top:var(--sp-2)">'+[1,2,3,4,5].map(function(v){return '<label style="flex:1;position:relative"><input type="radio" class="evr" name="q'+i+'_'+j+'" value="'+v+'"'+(a.r[j]===v?' checked':'')+' style="position:absolute;opacity:0"><span class="evv" style="flex-direction:column;gap:2px;min-height:62px;padding:var(--sp-2) 2px;text-align:center"><b style="font-size:var(--text-title)">'+v+'</b><span style="font-size:var(--text-label);line-height:12px;font-weight:600">'+EC[v-1]+'</span></span></label>'}).join('')+'</div></fieldset>'});
o+='<label style="display:block;margin:var(--sp-3) 0 var(--sp-2);font-size:var(--text-body);font-weight:600">Komentar (opsional)<textarea class="evk" rows="2" style="'+FLD+'">'+esc(a.k||'')+'</textarea></label></div></details>'});
return o+'<button class="cta" id="evlanjut" type="button" style="margin-top:var(--sp-1)'+(n<tot?';opacity:.5':'')+'"'+(n<tot?' disabled':'')+'>Lanjut Isi KRS</button><p id="evnote" style="font-size:var(--text-label);color:var(--color-text-secondary);text-align:center;margin:var(--sp-2) 0 0">'+(n<tot?'Kurang '+(tot-n)+' mata kuliah lagi.':'Semua dosen sudah dinilai.')+'</p>'}
function evBind(){var l=evList();
function upd(){var n=l.filter(evOk).length;l.forEach(function(nm,i){var e=document.getElementById('st'+i),c=evChip(nm);if(e){e.textContent=c[0];e.style.background=c[1];e.style.color=c[2]}});
var a=document.getElementById('evn');if(!a)return;a.textContent=n+' dari '+l.length;document.getElementById('evp').value=n;var b=document.getElementById('evlanjut');b.disabled=n<l.length;b.style.opacity=n<l.length?.5:1;document.getElementById('evnote').textContent=n<l.length?'Kurang '+(l.length-n)+' mata kuliah lagi.':'Semua dosen sudah dinilai.'}
l.forEach(function(nm,i){var c=document.getElementById('sy'+i);if(!c)return;function q(x){return c.querySelector(x)}
function rd(){var m=q('input[name=m'+i+']:checked'),tp=q('input[name=tp'+i+']:checked'),kn=q('input[name=kn'+i+']:checked');
var y={m:m?m.value:'',md:[].map.call(c.querySelectorAll('input[name=md'+i+']:checked'),function(x){return x.value}),mdl:q('.mdl').value.trim(),tp:tp?tp.value:'',tpl:q('.tpl').value.trim(),kn:kn?kn.value:''};
EVS.sy[nm]=y;q('.dar').hidden=y.m!=='daring';q('.mdl').hidden=y.md.indexOf('Lainnya')<0;q('.tpl').hidden=y.tp!=='Lainnya';q('.nilai').hidden=!y.m;
var r=EQ.map(function(x,j){var v=q('input[name=q'+i+'_'+j+']:checked');return v?+v.value:0});EVS.ans[nm]={r:r,k:q('.evk').value.trim()};upd()}
c.addEventListener('change',rd);c.addEventListener('input',rd)});
var ln=document.getElementById('evlanjut');if(ln)ln.onclick=function(){EV=true;route();toast('Evaluasi selesai. KRS terbuka.')}}
function kv(t,a){return box(t,a.map(function(r){return '<div style="display:flex;justify-content:space-between;gap:var(--sp-3)"><span>'+r[0]+'</span><b style="color:var(--color-text-primary);text-align:right">'+r[1]+'</b></div>'}).join(''))}
var VB=false,KT={hp:'0800-0000-0000',em:'arya_brian@.ac.id',al:'Pekalongan & Pemalang'};
function inp(k,l){return '<label style="display:block;margin-top:var(--sp-2)">'+l+'<input class="kt" data-k="'+k+'" value="'+KT[k].replace(/&/g,'&amp;').replace(/"/g,'&quot;')+'" style="width:100%;min-height:44px;margin-top:var(--sp-1);padding:0 var(--sp-3);border:1px solid var(--color-border);border-radius:var(--r-sm);background:var(--color-surface);color:var(--color-text-primary);font:inherit"></label>'}

var KTM={logo:muatGambar('img/logo.png'),foto:muatGambar('img/foto-101260006.jpg'),nama:'Muhammad Arya Mahardhika',nim:'101260006',prodi:'Teknologi Informasi',angk:'2026',exp:'31 Agustus 2030',ttl:'Pekalongan, 1 Januari 2007',jk:'Laki-laki',wali:'Nur Hayati, M.Kom.'};
(function(){var a=document.getElementById('avb');if(a&&KTM.foto){var i=new Image();i.alt='Foto Muhammad Arya Mahardhika';i.style.cssText='width:100%;height:100%;object-fit:cover;object-position:50% 20%;display:block';i.onload=function(){a.textContent='';a.appendChild(i)};i.src=KTM.foto}})();
function ktmQR(x,y,n,c){var o='',seed=0,i,j;for(i=0;i<KTM.nim.length;i++)seed=(seed*31+KTM.nim.charCodeAt(i))%2147483647;
function fd(a,b){return (a<3&&b<3)||(a<3&&b>=n-3)||(a>=n-3&&b<3)}
for(i=0;i<n;i++)for(j=0;j<n;j++){var on;if(fd(i,j)){on=!(false)}else{seed=(seed*1103515245+12345)%2147483647;on=(seed>>8)%2==0}
if(fd(i,j)){var ci=i<3?i:i-(n-3),cj=j<3?j:j-(n-3);on=!(ci==1&&cj==1)}
if(on)o+='<rect x="'+(x+j*c)+'" y="'+(y+i*c)+'" width="'+c+'" height="'+c+'" fill="#0B2A4A"/>'}return o}
function qrMake(txt){var d=[],i,j,k,t;for(i=0;i<txt.length;i++){t=txt.charCodeAt(i);if(t<128)d.push(t);else{var u=unescape(encodeURIComponent(txt.charAt(i)));for(j=0;j<u.length;j++)d.push(u.charCodeAt(j))}}
var T=[[13,13,1],[22,22,1],[34,18,2],[48,26,2]],v=0;while(v<4&&(T[v][0]*8<4+8+d.length*8))v++;if(v>=4)return null;
var dc=T[v][0],ec=T[v][1],nb=T[v][2],sz=21+4*v,bits=[];function put(x,n){for(var q=n-1;q>=0;q--)bits.push((x>>>q)&1)}
put(4,4);put(d.length,8);d.forEach(function(x){put(x,8)});for(i=0;i<4&&bits.length<dc*8;i++)bits.push(0);while(bits.length%8)bits.push(0);
for(t=0xEC;bits.length<dc*8;t^=0xEC^0x11)put(t,8);
var cw=[];for(i=0;i<bits.length;i+=8){var by=0;for(j=0;j<8;j++)by=(by<<1)|bits[i+j];cw.push(by)}
var EX=[],LG=[];t=1;for(i=0;i<255;i++){EX[i]=t;LG[t]=i;t<<=1;if(t&256)t^=0x11D}
function mul(x,y){return x&&y?EX[(LG[x]+LG[y])%255]:0}
var g=[1];for(i=0;i<ec;i++){var ng=[];for(j=0;j<=g.length;j++)ng[j]=(j<g.length?g[j]:0)^(j>0?mul(g[j-1],EX[i]):0);g=ng}
var bl=dc/nb,blocks=[],ecs=[];for(i=0;i<nb;i++){var dd=cw.slice(i*bl,(i+1)*bl),r=[];for(j=0;j<ec;j++)r.push(0);dd.forEach(function(x){var f=x^r[0];r.shift();r.push(0);for(var q=0;q<ec;q++)r[q]^=mul(g[q+1],f)});blocks.push(dd);ecs.push(r)}
var fin=[];for(i=0;i<bl;i++)for(j=0;j<nb;j++)fin.push(blocks[j][i]);for(i=0;i<ec;i++)for(j=0;j<nb;j++)fin.push(ecs[j][i]);
var M=[],F=[];for(i=0;i<sz;i++){M.push([]);F.push([]);for(j=0;j<sz;j++){M[i].push(false);F[i].push(false)}}
function sf(x,y,dk){if(x>=0&&y>=0&&x<sz&&y<sz){M[y][x]=dk;F[y][x]=true}}
for(i=0;i<sz;i++){sf(6,i,i%2==0);sf(i,6,i%2==0)}
[[3,3],[sz-4,3],[3,sz-4]].forEach(function(c){for(var dy=-4;dy<=4;dy++)for(var dx=-4;dx<=4;dx++){var ds=Math.max(Math.abs(dx),Math.abs(dy));sf(c[0]+dx,c[1]+dy,ds!=2&&ds!=4)}});
if(v>0)for(var ay=-2;ay<=2;ay++)for(var ax=-2;ax<=2;ax++)sf(sz-7+ax,sz-7+ay,Math.max(Math.abs(ax),Math.abs(ay))!=1);
function fmt(m){var dt=(3<<3)|m,rm=dt,q;for(q=0;q<10;q++)rm=(rm<<1)^((rm>>>9)*0x537);var bt=((dt<<10)|rm)^0x5412;function b(n){return((bt>>>n)&1)==1}
for(q=0;q<=5;q++)sf(8,q,b(q));sf(8,7,b(6));sf(8,8,b(7));sf(7,8,b(8));for(q=9;q<15;q++)sf(14-q,8,b(q));
for(q=0;q<8;q++)sf(sz-1-q,8,b(q));for(q=8;q<15;q++)sf(8,sz-15+q,b(q));sf(8,sz-8,true)}
fmt(0);
var n=0;for(var rt=sz-1;rt>=1;rt-=2){if(rt==6)rt=5;for(var vt=0;vt<sz;vt++)for(j=0;j<2;j++){var x=rt-j,up=((rt+1)&2)==0,y=up?sz-1-vt:vt;if(!F[y][x]&&n<fin.length*8){M[y][x]=((fin[n>>>3]>>>(7-(n&7)))&1)==1;n++}}}
function mk(m,x,y){switch(m){case 0:return(x+y)%2==0;case 1:return y%2==0;case 2:return x%3==0;case 3:return(x+y)%3==0;case 4:return(Math.floor(x/3)+Math.floor(y/2))%2==0;case 5:return x*y%2+x*y%3==0;case 6:return(x*y%2+x*y%3)%2==0;default:return((x+y)%2+x*y%3)%2==0}}
function ap(m){for(var y=0;y<sz;y++)for(var x=0;x<sz;x++)if(!F[y][x]&&mk(m,x,y))M[y][x]=!M[y][x]}
function pen(){var p=0,y,x,run,c,dk=0;
for(var pass=0;pass<2;pass++)for(y=0;y<sz;y++){run=1;var ln='';for(x=0;x<sz;x++){c=pass?M[x][y]:M[y][x];ln+=c?'1':'0';if(c)dk++;if(x>0){var pc=pass?M[x-1][y]:M[y][x-1];if(c==pc){run++;if(run==5)p+=3;else if(run>5)p++}else run=1}}
var pm=ln.match(/10111010000|00001011101/g);if(pm)p+=40*pm.length}
for(y=0;y<sz-1;y++)for(x=0;x<sz-1;x++)if(M[y][x]==M[y][x+1]&&M[y][x]==M[y+1][x]&&M[y][x]==M[y+1][x+1])p+=3;
dk/=2;p+=Math.floor(Math.abs(dk*20-sz*sz*10)/(sz*sz))*10;return p}
var best=0,bp=1e9;for(i=0;i<8;i++){ap(i);fmt(i);var pp=pen();if(pp<bp){bp=pp;best=i}ap(i)}
ap(best);fmt(best);return M}
function ktmQRCode(){var M=qrMake(KTM.nim);if(!M)return '';var n=M.length,box=76,bx=248,by=133,m=Math.floor((box-8)/(n+8)*10)/10,qz=(box-n*m)/2,o='';
for(var y=0;y<n;y++){var x=0;while(x<n){if(M[y][x]){var s=x;while(x<n&&M[y][x])x++;o+='M'+s+' '+y+'h'+(x-s)+'v1h-'+(x-s)+'z'}else x++}}
return '<rect x="'+bx+'" y="'+by+'" width="'+box+'" height="'+box+'" rx="6" fill="#fff"/><g transform="translate('+(bx+qz).toFixed(2)+' '+(by+qz).toFixed(2)+') scale('+m+')"><path d="'+o+'" fill="#000"/></g><title>Kode QR NIM '+KTM.nim+'</title>'}
function ktmSVG(){return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 215" width="340" height="215" role="img" aria-label="KTM Daring '+KTM.nama+'" style="display:block;width:100%;height:auto;border-radius:var(--r-md)">'
+'<defs><linearGradient id="kg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#00703C"/><stop offset="1" stop-color="#0B3C5D"/></linearGradient><clipPath id="kp"><rect x="16" y="74" width="72" height="92" rx="8"/></clipPath></defs>'
+'<rect width="340" height="215" rx="16" fill="url(#kg)"/>'
+'<circle cx="320" cy="30" r="90" fill="#fff" opacity=".06"/><circle cx="300" cy="235" r="80" fill="#fff" opacity=".06"/>'
+'<g opacity=".2"><rect width="340" height="60" rx="16" fill="#000"/><rect y="30" width="340" height="30" fill="#000"/></g>'
+'<rect y="60" width="340" height="2.5" fill="#D4EE8A"/>'
+'<circle cx="35" cy="30" r="23" fill="#fff"/><image href="'+KTM.logo+'" x="16" y="11" width="38" height="38"/>'
+'<text x="68" y="25" font-family="Plus Jakarta Sans,Arial,sans-serif" font-size="14" font-weight="800" fill="#fff">ITS NU PEKALONGAN</text>'
+'<text x="68" y="38" font-family="Plus Jakarta Sans,Arial,sans-serif" font-size="7.5" fill="#DDF3E6">Institut Teknologi dan Sains Nahdlatul Ulama</text>'
+'<text x="68" y="50" font-family="Plus Jakarta Sans,Arial,sans-serif" font-size="7" font-weight="700" letter-spacing="1.6" fill="#D4EE8A">KARTU TANDA MAHASISWA</text>'
+'<rect x="16" y="74" width="72" height="92" rx="8" fill="#DDF3E6"/>'
+(KTM.foto?'<image href="'+KTM.foto+'" x="16" y="74" width="72" height="92" preserveAspectRatio="xMidYMid slice" clip-path="url(#kp)"/>':'<g clip-path="url(#kp)"><circle cx="52" cy="108" r="19" fill="#8FBFA3"/><path d="M14 170 C14 140 32 130 52 130 C72 130 90 140 90 170 Z" fill="#8FBFA3"/></g>')
+'<rect x="16" y="74" width="72" height="92" rx="8" fill="none" stroke="#DDF3E6" stroke-width="1.5"/>'
+'<g font-family="Plus Jakarta Sans,Arial,sans-serif" fill="#fff">'
+'<text x="102" y="82" font-size="8" fill="#B7EBCD">NAMA</text><text x="102" y="96" font-size="'+(KTM.nama.length>20?11.5:14)+'" font-weight="800">'+KTM.nama+'</text>'
+'<text x="102" y="113" font-size="8" fill="#B7EBCD">NIM</text><text x="102" y="126" font-size="12" font-weight="700">'+KTM.nim+'</text>'
+'<text x="102" y="142" font-size="8" fill="#B7EBCD">PROGRAM STUDI</text><text x="102" y="155" font-size="11" font-weight="700">'+KTM.prodi+'</text>'
+'<text x="102" y="171" font-size="8" fill="#B7EBCD">ANGKATAN</text><text x="102" y="184" font-size="11" font-weight="700">'+KTM.angk+'</text></g>'
+ktmQRCode()
+'<text x="16" y="201" font-family="Plus Jakarta Sans,Arial,sans-serif" font-size="8" fill="#DDF3E6">Berlaku s.d. '+KTM.exp+'</text>'
+'<text x="16" y="210" font-family="Plus Jakarta Sans,Arial,sans-serif" font-size="7" fill="#B7EBCD" opacity=".8">Data (simulasi)</text>'
+'</svg>'}
function ktm(){return '<div class="card" style="padding:var(--sp-4);margin-bottom:var(--sp-3)"><div style="font-size:var(--text-body);font-weight:700;margin-bottom:var(--sp-3)">KTM Daring</div>'
+'<div id="ktmv">'+ktmSVG()+'</div>'
+'<div style="font-size:var(--text-label);line-height:18px;color:var(--color-text-secondary);margin:var(--sp-3) 0 var(--sp-3)">Tunjukkan KTM ini saat dibutuhkan, atau unduh softfile-nya dalam format gambar (PNG).</div>'
+'<button class="cta" id="ktmdl" type="button">Unduh KTM (PNG)</button></div>'}
function ktmDl(){var fn='KTM_'+KTM.nim+'.png',bad=function(){toast('Simulasi: KTM gagal dibuat, coba lagi.')};try{var sv=ktmSVG(),im=new Image();
im.onload=function(){var c=document.createElement('canvas');c.width=1020;c.height=645;var x=c.getContext('2d');x.drawImage(im,0,0,1020,645);
c.toBlob(function(b){if(!b){bad();return}
var dl=(window.claude&&claude.use)?claude.use('downloads'):Promise.resolve(null);
Promise.resolve(dl).then(function(d){if(d)return d.save({filename:fn,data:b}).then(function(){toast('Simulasi: KTM diunduh ('+fn+').')});
var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=fn;document.body.appendChild(a);a.click();a.remove();toast('Simulasi: KTM diunduh ('+fn+').')}).catch(function(e){if(e&&e.code==='declined')return;bad()})},'image/png')};
im.onerror=bad;im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(sv)}catch(e){bad()}}

var PLT_WA='6282325311334';
var HD={sent:false,no:'',cat:'',desc:''};
function hdForm(){var o=['Akun dan login','KTM Daring','Data diri dan akademik','KRS atau KHS','Administrasi dan Keuangan','Aplikasi error','Lainnya'].map(function(x){return '<option>'+x+'</option>'}).join('');
return '<div style="font-size:var(--text-body);font-weight:700;margin-bottom:var(--sp-2)">Helpdesk PLT</div><div style="font-size:var(--text-body);line-height:20px;color:var(--color-text-secondary)">Ada kendala atau trouble? Laporkan di sini. Aduan Anda diteruskan ke WhatsApp admin aduan PLT.</div>'
+'<label style="display:block;margin-top:var(--sp-3);font-size:var(--text-body);color:var(--color-text-secondary)">Kategori<select id="hdk" style="min-height:44px;width:100%;margin-top:var(--sp-1);padding:var(--sp-3) var(--sp-3);border:1px solid var(--color-border);border-radius:var(--r-sm);background:var(--color-surface);color:var(--color-text-primary);font:inherit">'+o+'</select></label>'
+'<label style="display:block;margin-top:var(--sp-2);font-size:var(--text-body);color:var(--color-text-secondary)">Deskripsi kendala<textarea id="hdd" rows="4" placeholder="Ceritakan kendala yang Anda alami" style="width:100%;margin-top:var(--sp-1);padding:var(--sp-3) var(--sp-3);border:1px solid var(--color-border);border-radius:var(--r-sm);background:var(--color-surface);color:var(--color-text-primary);font:inherit"></textarea></label>'
+'<button class="cta" id="hdkirim" type="button" style="margin-top:var(--sp-3)">Kirim ke WhatsApp Admin PLT</button>'}
function hdDone(){return '<div style="font-size:var(--text-body);font-weight:700;margin-bottom:var(--sp-2)">Aduan terkirim</div><div style="font-size:var(--text-body);line-height:20px;color:var(--color-text-secondary)">Aduan Anda sudah diteruskan ke WhatsApp admin aduan PLT. Jika WhatsApp belum terbuka, ketuk tombol di bawah. Simpan nomor tiket untuk menanyakan perkembangan.</div>'
+'<div style="margin:var(--sp-3) 0 var(--sp-3);padding:var(--sp-3);border-radius:var(--r-sm);background:var(--color-surface-brand);color:var(--color-text-brand);font-size:var(--text-body);line-height:20px"><div>Nomor tiket: <b>'+HD.no+'</b></div><div>Kategori: <b>'+HD.cat+'</b></div><div>Status: <b>Diteruskan ke WhatsApp Admin PLT</b></div></div>'
+'<button class="cta" id="hdweb" type="button">Buka WhatsApp Admin PLT</button><button class="cta" id="hdbaru" type="button" style="margin-top:var(--sp-3);background:var(--color-surface);color:var(--color-text-brand);border:1px solid var(--color-border)">Buat Aduan Baru</button>'}
function hdWA(){var L=['Halo Admin Aduan PLT ITS NU Pekalongan,','','Saya ingin melaporkan kendala di SIMITNU.','','No. tiket: '+HD.no,'Nama: '+KTM.nama,'NIM: '+KTM.nim,'Program studi: '+KTM.prodi,'Kategori: '+HD.cat,'Kendala: '+HD.desc,'','Terima kasih.'];window.open('https://wa.me/'+PLT_WA+'?text='+L.map(encodeURIComponent).join('%0A'),'_blank');toast(PLT_WA?'Membuka WhatsApp admin aduan PLT...':'Nomor admin PLT belum diatur, pilih kontaknya di WhatsApp.')}
function hdBind(){var k=document.getElementById('hdkirim');if(k)k.onclick=function(){var d=document.getElementById('hdd').value.trim();if(!d){toast('Isi deskripsi kendala dulu.');return}
HD.cat=document.getElementById('hdk').value;HD.desc=d;HD.no='PLT-'+String(Date.now()).slice(-6);HD.sent=true;document.getElementById('hdc').innerHTML=hdDone();hdBind();hdWA()};
var w=document.getElementById('hdweb');if(w)w.onclick=hdWA;
var n=document.getElementById('hdbaru');if(n)n.onclick=function(){HD.sent=false;document.getElementById('hdc').innerHTML=hdForm();hdBind()}}
function profil(){return DC+'<div style="height:12px"></div>'+box('Foto Profil',FOTO.kotak(KTM.nim,ktmIni()))+ktm()+kv('Data Diri',[['Nama',KTM.nama],['NIM',KTM.nim],['Tempat, tanggal lahir',KTM.ttl],['Jenis kelamin',KTM.jk]])
+box('Kontak dan Alamat',inp('hp','Nomor HP')+inp('em','Email')+inp('al','Alamat')+'<button class="cta" id="simpan" type="button" style="margin-top:var(--sp-3)">Simpan Kontak</button>')
+kv('Data Akademik',[['Program studi',KTM.prodi],['Angkatan',KTM.angk],['Dosen wali',KTM.wali],['Status','Aktif']])
+'<button class="cta" id="verif" type="button"'+(VB?' disabled style="opacity:.5"':'')+'>'+(VB?'Biodata sudah diverifikasi':'Verifikasi Biodata')+'</button><button class="cta" id="sandi" type="button" style="margin-top:var(--sp-3);background:var(--color-surface);color:var(--color-text-brand);border:1px solid var(--color-border)">Ubah Kata Sandi</button>'}
function prBind(){var s=document.getElementById('simpan');if(!s)return;var kd=document.getElementById('ktmdl');if(kd)kd.onclick=ktmDl;s.onclick=function(){document.querySelectorAll('.kt').forEach(function(e){KT[e.getAttribute('data-k')]=e.value});toast('Simulasi: kontak disimpan.')};
document.getElementById('verif').onclick=function(){VB=true;this.disabled=true;this.style.opacity=.5;this.textContent='Biodata sudah diverifikasi';toast('Simulasi: biodata diverifikasi.')};
document.getElementById('sandi').onclick=sandiForm}
var SM=0;
var KL=[[['Agustus 2026',[['3–21 Agu','Pembayaran UKT/SPP'],['10–28 Agu','Her-registrasi & pengisian KRS']]],['September 2026',[['7 Sep','Awal perkuliahan'],['18 Sep','Batas akhir ubah KRS']]],['November 2026',[['2–7 Nov','Ujian Tengah Semester']]],['Januari 2027',[['11–23 Jan','Ujian Akhir Semester'],['1 Jan','PMB gelombang 1 dibuka'],['25 Jan–5 Feb','Input nilai & KHS']]]],
[['Februari 2027',[['8–20 Feb','Pembayaran & pengisian KRS'],['27 Feb','Batas daftar wisuda gel. 1']]],['Maret 2027',[['1 Mar','Awal perkuliahan'],['13 Mar','Yudisium gel. 1'],['27 Mar','Wisuda gelombang 1']]],['April 2027',[['26 Apr–1 Mei','Ujian Tengah Semester'],['30 Apr','PMB gelombang 1 ditutup']]],['Mei 2027',[['1 Mei','PMB gelombang 2 dibuka']]],['Juni 2027',[['28 Jun–10 Jul','Ujian Akhir Semester']]],['Juli 2027',[['31 Jul','PMB gelombang 2 ditutup']]],['Agustus 2027',[['1–31 Agu','PMB gelombang 3'],['28 Agu','Batas daftar wisuda gel. 2']]],['September 2027',[['11 Sep','Yudisium gel. 2'],['25 Sep','Wisuda gelombang 2']]]]];
function kalender(){var o='<span class="chip" style="background:var(--color-accent);color:var(--color-on-accent)">Tanggal contoh, bukan jadwal resmi</span><div style="display:flex;gap:var(--sp-2);margin:var(--sp-3) 0">';
['Gasal 2026/2027','Genap 2026/2027'].forEach(function(n,i){o+='<button class="det sm" type="button" data-k="'+i+'" aria-pressed="'+(SM===i)+'" style="flex:1;justify-content:center;border:0;cursor:pointer;font-family:inherit'+(SM===i?';background:var(--color-action-primary);color:#fff':'')+'">'+n+'</button>'});o+='</div>';
KL[SM].forEach(function(m){o+='<div style="font-size:var(--text-body);font-weight:800;text-transform:uppercase;color:var(--color-text-brand);margin:var(--sp-4) 0 var(--sp-2)">'+m[0]+'</div><div class="card" style="overflow:hidden">';m[1].forEach(function(r){o+='<div class="row" style="padding:var(--sp-3) var(--sp-4)"><b style="flex:none;width:96px;font-size:var(--text-body)">'+r[0]+'</b><span style="flex:1">'+r[1]+'</span></div>'});o+='</div>'});return o}
function klBind(){document.querySelectorAll('.sm').forEach(function(e){e.onclick=function(){SM=+e.getAttribute('data-k');route()}})}
var TG=[{n:'Termin 1',d:'28 Agu 2026',t:'2026-08-28',j:800000,l:true},{n:'Termin 2',d:'30 Nov 2026',t:'2026-11-30',j:800000,l:false},{n:'Termin 3 (sebelum UAS)',d:'8 Jan 2027',t:'2027-01-08',j:800000,l:false}];
var UK=TG,JN='UKT/SPP',SP=[];
function rp(x){return 'Rp'+x.toLocaleString('id-ID')}
function spi(){var TOT=3000000,paid=SP.reduce(function(a,x){return a+x.j},0),sisa=TOT-paid,tung=sisa&&'2026-12-13'>'2027-06-25';
var o='<div style="display:flex;gap:var(--sp-2);margin-bottom:var(--sp-3)">'+['SPI','UKT/SPP'].map(function(n){return '<button class="det jn" type="button" data-j="'+n+'" aria-pressed="'+(JN===n)+'" style="flex:1;justify-content:center;border:0;cursor:pointer;font-family:inherit'+(JN===n?';background:var(--color-action-primary);color:#fff':'')+'">'+n+'</button>'}).join('')+'</div><span class="chip" style="background:var(--color-accent);color:var(--color-on-accent)">Data contoh</span>'
+'<div class="card" style="padding:var(--sp-4);margin:var(--sp-3) 0"><div style="font-size:var(--text-label);color:var(--color-text-secondary)">SPI · '+rp(TOT)+'</div><div style="font-size:var(--text-headline);font-weight:800;color:'+(tung?'var(--color-feedback-error)':'var(--color-text-brand)')+'">'+(!sisa?'LUNAS':tung?'MENUNGGAK':'BELUM LUNAS')+'</div><div style="font-size:var(--text-body);margin-top:var(--sp-1)">Sudah dibayar: <b>'+rp(paid)+'</b><br>Sisa tagihan: <b>'+rp(sisa)+'</b><br>Batas pelunasan: <b>25 Jun 2027</b> (sebelum UAS Semester 2)</div></div>';
if(tung)o+='<div class="card" role="alert" style="padding:var(--sp-4);margin-bottom:var(--sp-3);border:2px solid var(--color-feedback-error)"><b style="color:var(--color-feedback-error)">Tagihan sudah jatuh tempo</b><div style="font-size:var(--text-body);margin:var(--sp-2) 0 var(--sp-3)">Silakan hubungi PLT.<br>Kontak: [nomor PLT]</div><button class="cta" id="plt" type="button">Hubungi PLT</button></div>';
else if(sisa)o+=box('Bayar Cicilan','Bebas berapa kali. Isi nominal (minimal Rp100.000 atau sebesar sisa).<input id="nom" type="number" inputmode="numeric" min="100000" max="'+sisa+'" placeholder="Contoh: 250000" aria-label="Nominal pembayaran SPI" style="'+FLD+'"><button class="cta" id="bayarspi" type="button" style="margin-top:var(--sp-3)">Bayar Cicilan</button>');
else o+='<div class="card" style="padding:var(--sp-4);margin-bottom:var(--sp-3)"><b>Pembayaran lunas</b><button class="cta" id="bukti" type="button" style="margin-top:var(--sp-3)">Unduh Bukti Lunas (PDF)</button><button class="cta" id="buktilihat" type="button" style="margin-top:var(--sp-3);background:var(--color-surface);color:var(--color-text-brand);border:1px solid var(--color-border)">Lihat Bukti</button><div id="buktiv" style="display:none;margin-top:var(--sp-3);border:1px solid var(--color-border);border-radius:var(--r-sm);overflow:hidden"></div></div>';
o+='<div style="font-size:var(--text-body);font-weight:700;margin-bottom:var(--sp-2)">Riwayat Pembayaran ('+SP.length+' kali)</div>'+(SP.length?'':box('Belum ada pembayaran','Cicilan yang dibayar akan muncul di sini.'));
SP.forEach(function(x,i){o+='<div class="card" style="padding:var(--sp-4);margin-bottom:var(--sp-2)"><div style="display:flex;justify-content:space-between"><b>'+x.n+'</b><b>'+rp(x.j)+'</b></div><div style="font-size:var(--text-label);color:var(--color-text-secondary)">Dibayar '+x.d+'</div><button class="cta bt" type="button" data-k="'+i+'" style="min-height:44px;margin-top:var(--sp-2);background:var(--color-surface-brand);color:var(--color-text-brand)">Lihat Bukti Pelunasan</button></div>'});
return o}
var PAY=null,BK2=null,MT='online';
/* Kode ITS 3 angka (contoh, ganti sesuai kode resmi kampus) + NIM = nomor Virtual Account */
var KODE_ITS='812',NIM_MHS='101260006',NAMA_MHS='Muhammad Arya Mahardhika';
function vaNo(){return KODE_ITS+NIM_MHS}
function vaFmt(v){return v.replace(/(\d{4})(?=\d)/g,'$1 ')}
function vaExp(){if(!PAY.exp)PAY.exp=Date.now()+864e5;return new Date(PAY.exp).toLocaleString('id-ID',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'}).replace(/\./g,':')+' WIB'}
function mtTab(){return '<div style="font-size:var(--text-body);font-weight:700;margin-bottom:var(--sp-2)">Metode Pembayaran</div><div style="display:flex;gap:var(--sp-2);margin-bottom:var(--sp-3)">'+[['online','Transfer'],['offline','Cash']].map(function(m){return '<button type="button" class="det mtd" data-m="'+m[0]+'" aria-pressed="'+(MT===m[0])+'" style="flex:1;justify-content:center;border:0;cursor:pointer;font-family:inherit'+(MT===m[0]?';background:var(--color-action-primary);color:#fff':'')+'">'+m[1]+'</button>'}).join('')+'</div>'}
function caraBayar(){
var BTL='<button class="cta" id="batal" type="button" style="margin-top:var(--sp-3);background:var(--color-surface);color:var(--color-text-brand);border:1px solid var(--color-border)">Batal</button>';
var head=kv(PAY.l,[['Atas nama',NAMA_MHS],['NIM',NIM_MHS],['Jumlah bayar',rp(PAY.j)]])+mtTab();
if(MT==='offline'){
 return '<span class="chip" style="background:var(--color-accent);color:var(--color-on-accent);margin-bottom:var(--sp-3)">Data contoh</span>'+head
 +box('Bayar Cash di PLT','1. Datang ke loket PLT kampus [lokasi dan jam layanan]<br>2. Sebutkan nama dan NIM <b style="color:var(--color-text-primary)">'+NIM_MHS+'</b> sebagai nomor pembayaran<br>3. Bayar sebesar <b style="color:var(--color-text-primary)">'+rp(PAY.j)+'</b> dan minta kuitansi<br>4. Status berubah setelah petugas PLT memverifikasi')
 +'<button class="cta" id="konfirm" type="button">Simulasi: Petugas PLT Memverifikasi</button>'+BTL}
var B=['BTN','BRI','BNI','Mandiri','Bank Jateng','BSI'];
var o='<span class="chip" style="background:var(--color-accent);color:var(--color-on-accent);margin-bottom:var(--sp-3)">Data contoh, belum terhubung ke bank</span>'+head
+'<div style="font-size:var(--text-body);font-weight:700;margin-bottom:var(--sp-2)">Pilih Bank</div><div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:var(--sp-2);margin-bottom:var(--sp-3)">'+B.map(function(b){return '<button type="button" class="det bnk" data-b="'+b+'" aria-pressed="'+(BK2===b)+'" style="justify-content:center;padding:0 var(--sp-2);border:0;cursor:pointer;font-family:inherit'+(BK2===b?';background:var(--color-action-primary);color:#fff':'')+'">'+b+'</button>'}).join('')+'</div>';
if(!BK2)return o+box('Nomor Virtual Account','Pilih salah satu bank di atas, nomor Virtual Account Anda akan muncul di sini.')+BTL;
var row=function(k,v){return '<div style="display:flex;justify-content:space-between;gap:var(--sp-3);padding:var(--sp-2) 0;border-top:1px solid var(--color-border);font-size:var(--text-body)"><span style="color:var(--color-text-secondary)">'+k+'</span><b style="text-align:right">'+v+'</b></div>'};
o+='<div class="card" style="padding:var(--sp-4);margin-bottom:var(--sp-3);border:2px solid var(--color-text-brand)">'
+'<div style="display:flex;align-items:center;justify-content:space-between;gap:var(--sp-2)"><b style="font-size:var(--text-title)">Virtual Account '+BK2+'</b><span class="chip" style="background:var(--color-surface-brand);color:var(--color-text-brand)">Dicek otomatis</span></div>'
+'<div style="font-size:var(--text-label);color:var(--color-text-secondary);margin-top:var(--sp-3)">Nomor Virtual Account</div>'
+'<div id="vano" aria-label="Nomor Virtual Account '+vaNo().split('').join(' ')+'" style="font-size:var(--text-headline);font-weight:800;letter-spacing:1.5px;font-variant-numeric:tabular-nums;color:var(--color-text-brand);margin:var(--sp-1) 0 var(--sp-3);word-break:break-all">'+vaFmt(vaNo())+'</div>'
+'<button class="det" id="vasalin" type="button" aria-label="Salin nomor Virtual Account" style="border:0;cursor:pointer;font-family:inherit;margin-bottom:var(--sp-3)"><span class="ico" data-i="doc"></span>Salin Nomor</button>'
+row('Penerima','ITS NU Pekalongan')+row('Atas nama',NAMA_MHS)+row('Total pembayaran',rp(PAY.j))+row('Bayar sebelum',vaExp())
+'<div style="font-size:var(--text-label);color:var(--color-text-secondary);margin-top:var(--sp-2)">Nomor VA = kode ITS <b>'+KODE_ITS+'</b> + NIM <b>'+NIM_MHS+'</b>.</div></div>'
+'<div class="card" style="overflow:hidden;margin-bottom:var(--sp-3)">'
+[['ATM','1. Masukkan kartu ATM '+BK2+' dan PIN<br>2. Pilih Transfer atau Pembayaran, lalu Virtual Account<br>3. Masukkan nomor VA <b>'+vaNo()+'</b><br>4. Cek nama '+NAMA_MHS+' dan nominal '+rp(PAY.j)+'<br>5. Konfirmasi dan simpan struk'],['Mobile Banking '+BK2,'1. Buka aplikasi '+BK2+' dan masuk<br>2. Pilih menu Bayar, lalu Virtual Account<br>3. Masukkan nomor VA <b>'+vaNo()+'</b><br>4. Cek nama dan nominal, lalu masukkan PIN<br>5. Simpan bukti pembayaran'],['Teller / Kantor '+BK2,'1. Ambil nomor antrean di teller '+BK2+'<br>2. Sebutkan pembayaran Virtual Account ITS NU Pekalongan<br>3. Berikan nomor VA <b>'+vaNo()+'</b><br>4. Bayar '+rp(PAY.j)+' dan simpan bukti']].map(function(x,i){return '<details class="skd"'+(i===1?' open':'')+'><summary>'+x[0]+'<span style="margin-left:auto" class="ico" data-i="chev"></span></summary><div class="skb" style="font-size:var(--text-body);line-height:21px;color:var(--color-text-secondary)">'+x[1]+'</div></details>'}).join('')
+'</div>'
+'<button class="cta" id="konfirm" type="button">Simulasikan Pembayaran Berhasil</button>';
return o+BTL}
function tagihan(){if(PAY)return caraBayar();if(JN==='SPI')return spi();var sisa=0,tung=0,now='2026-12-13';TG.forEach(function(x){if(!x.l){sisa+=x.j;if(x.t<now)tung+=x.j}});
var st=sisa===0?'LUNAS':tung?'MENUNGGAK':'BELUM LUNAS';
var o='<div style="display:flex;gap:var(--sp-2);margin-bottom:var(--sp-3)">'+['SPI','UKT/SPP'].map(function(n){return '<button class="det jn" type="button" data-j="'+n+'" aria-pressed="'+(JN===n)+'" style="flex:1;justify-content:center;border:0;cursor:pointer;font-family:inherit'+(JN===n?';background:var(--color-action-primary);color:#fff':'')+'">'+n+'</button>'}).join('')+'</div><span class="chip" style="background:var(--color-accent);color:var(--color-on-accent)">Data contoh</span><div class="card" style="padding:var(--sp-4);margin:var(--sp-3) 0"><div style="font-size:var(--text-label);color:var(--color-text-secondary)">'+(JN==='SPI'?'SPI (dilunasi sebelum UAS Semester 2)':'UKT/SPP Gasal 2026/2027')+' · '+rp(TG.reduce(function(a,x){return a+x.j},0))+'</div><div style="font-size:var(--text-headline);font-weight:800;color:'+(tung?'var(--color-feedback-error)':'var(--color-text-brand)')+'">'+st+'</div><div style="font-size:var(--text-body);margin-top:var(--sp-1)">Sisa tagihan: <b>'+rp(sisa)+'</b>'+(tung?'<br>Sudah lewat jatuh tempo: <b style="color:var(--color-feedback-error)">'+rp(tung)+'</b>':'')+'</div></div>'+(sisa===0?'<div class="card" style="padding:var(--sp-4);margin-bottom:var(--sp-3)"><div style="font-size:var(--text-body);font-weight:700">Pembayaran lunas</div><div style="font-size:var(--text-body);line-height:20px;color:var(--color-text-secondary);margin:var(--sp-2) 0 var(--sp-3)">Seluruh tagihan sudah lunas. Unduh bukti lunas dalam bentuk PDF, lalu cetak dari perangkat Anda.</div><button class="cta" id="bukti" type="button">Unduh Bukti Lunas (PDF)</button><button class="cta" id="buktilihat" type="button" style="margin-top:var(--sp-3);background:var(--color-surface);color:var(--color-text-brand);border:1px solid var(--color-border)">Lihat Bukti</button><div id="buktiv" style="display:none;margin-top:var(--sp-3);border:1px solid var(--color-border);border-radius:var(--r-sm);overflow:hidden"></div></div>':'')+(tung?'<div class="card" role="alert" style="padding:var(--sp-4);margin-bottom:var(--sp-3);border:2px solid var(--color-feedback-error)"><b style="font-size:var(--text-body);color:var(--color-feedback-error)">Tagihan sudah jatuh tempo</b><div style="font-size:var(--text-body);line-height:20px;margin:var(--sp-2) 0 var(--sp-3)">Silakan hubungi PLT untuk penyelesaian pembayaran.<br>Kontak: [nomor PLT]</div><button class="cta" id="plt" type="button">Hubungi PLT</button></div>':'')+'<div style="font-size:var(--text-body);font-weight:700;margin-bottom:var(--sp-2)">Cicilan 3 Termin</div>';
var next=true;TG.forEach(function(x,i){var k=x.l?'Lunas':x.t<now?'Menunggak':'Belum jatuh tempo';o+='<div class="card" style="padding:var(--sp-4);margin-bottom:var(--sp-2)"><div style="display:flex;justify-content:space-between;gap:var(--sp-2)"><b style="font-size:var(--text-body)">'+x.n+'</b><b style="font-size:var(--text-body)">'+rp(x.j)+'</b></div><div style="font-size:var(--text-label);color:var(--color-text-secondary);margin:var(--sp-1) 0">Jatuh tempo '+x.d+' · <span style="font-weight:700;color:'+(k==='Menunggak'?'var(--color-feedback-error)':'var(--color-text-brand)')+'">'+k+'</span></div>';if(!x.l&&next){o+='<button class="cta byr" type="button" data-k="'+i+'" style="min-height:44px;margin-top:var(--sp-2)">Bayar '+rp(x.j)+'</button>';next=false}if(x.l)o+='<button class="cta bt" type="button" data-k="'+i+'" style="min-height:44px;margin-top:var(--sp-2);background:var(--color-surface-brand);color:var(--color-text-brand)">Lihat Bukti Pelunasan</button>';o+='</div>'});
return o+(JN==='SPI'?box('Ketentuan','Semua termin SPI harus lunas sebelum UAS Semester 2 (28 Jun 2027).'):box('Semester Genap 2026/2027','Cicilan 3 termin: 20 Feb, 30 Apr, dan 25 Jun 2027 (sebelum UAS 28 Jun).')+box('Ketentuan','Semua termin harus lunas sebelum UAS semester berjalan.'))}
function buktiSVG(k){var one=k!==undefined,L=one?[TG[k]]:JN==='SPI'?[{n:'SPI ('+TG.length+' kali bayar)',d:TG[TG.length-1].d,j:TG.reduce(function(a,x){return a+x.j},0)}]:TG,tot=0,ty=364+(L.length-1)*34+18;L.forEach(function(x){tot+=x.j});
var d=new Date().toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'}),rows='';
L.forEach(function(x,i){var y=364+i*34;rows+='<rect x="48" y="'+(y-20)+'" width="499" height="30" fill="'+(i%2?'#fff':'#F3F6FA')+'"/><text x="58" y="'+y+'" font-size="11" fill="#0F1F1D">'+x.n+'</text><text x="300" y="'+y+'" font-size="11" fill="#55676A">'+(JN==='SPI'?'Dibayar ':'Jatuh tempo ')+x.d+'</text><text x="537" y="'+y+'" text-anchor="end" font-size="11" font-weight="700" fill="#0F1F1D">'+rp(x.j)+'</text>'});
function inf(y,a,b){return '<text x="48" y="'+y+'" font-size="11" fill="#55676A">'+a+'</text><text x="170" y="'+y+'" font-size="11" font-weight="700" fill="#0F1F1D">'+b+'</text>'}
return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 595 842" width="595" height="842" font-family="Plus Jakarta Sans,Arial,sans-serif">'
+'<rect width="595" height="842" fill="#fff"/><rect width="595" height="92" fill="#00703C"/><rect y="92" width="595" height="3" fill="#D4EE8A"/>'
+'<circle cx="62" cy="46" r="31" fill="#fff"/><image href="'+KTM.logo+'" x="38" y="22" width="48" height="48"/>'
+'<text x="108" y="42" font-size="19" font-weight="800" fill="#fff">ITS NU PEKALONGAN</text><text x="108" y="60" font-size="10" fill="#DDF3E6">Institut Teknologi dan Sains Nahdlatul Ulama</text>'
+'<text x="297" y="140" text-anchor="middle" font-size="18" font-weight="800" fill="#00703C">'+(one?'BUKTI PELUNASAN '+TG[k].n.split(' (')[0].toUpperCase():'BUKTI PEMBAYARAN LUNAS')+'</text>'
+'<text x="297" y="159" text-anchor="middle" font-size="11" fill="#55676A">'+(JN==='SPI'?'SPI, jatuh tempo sebelum UAS Semester 2':'UKT/SPP Semester Gasal 2026/2027')+'</text>'
+inf(205,'Nomor bukti','BKT/'+KTM.nim+'/2026-GASAL'+(one?'-T'+(k+1):''))+inf(226,'Nama',KTM.nama)+inf(247,'NIM',KTM.nim)+inf(268,'Program studi',KTM.prodi)+inf(289,'Tanggal cetak',d)
+'<rect x="48" y="318" width="499" height="28" fill="#00703C"/><text x="58" y="336" font-size="11" font-weight="700" fill="#fff">Rincian</text><text x="300" y="336" font-size="11" font-weight="700" fill="#fff">Keterangan</text><text x="537" y="336" text-anchor="end" font-size="11" font-weight="700" fill="#fff">Jumlah</text>'
+rows
+'<rect x="48" y="'+ty+'" width="499" height="32" fill="#DDF3E6"/><text x="58" y="'+(ty+21)+'" font-size="12" font-weight="800" fill="#00703C">'+(one?'Jumlah dibayar':'Total dibayar')+'</text><text x="537" y="'+(ty+21)+'" text-anchor="end" font-size="13" font-weight="800" fill="#00703C">'+rp(tot)+'</text>'
+'<g transform="rotate(-10 440 560)" opacity=".9"><rect x="370" y="522" width="140" height="58" rx="8" fill="none" stroke="#00703C" stroke-width="3"/><text x="440" y="563" text-anchor="middle" font-size="32" font-weight="800" fill="#00703C">LUNAS</text></g>'
+'<text x="48" y="560" font-size="10" fill="#55676A">'+(one?'Pembayaran '+TG[k].n.split(' (')[0]+' telah diterima dan dinyatakan lunas.':'Seluruh tagihan '+JN+' telah dibayar lunas.')+'</text>'
+'<text x="48" y="576" font-size="10" fill="#55676A">Simpan dokumen ini sebagai bukti pembayaran.</text>'
+'<line x1="48" y1="780" x2="547" y2="780" stroke="#E1E9E7"/><text x="297" y="798" text-anchor="middle" font-size="9" fill="#55676A">Dokumen dihasilkan oleh SIMITNU Mobile. Data untuk keperluan simulasi, bukan dokumen resmi.</text>'
+'</svg>'}
function mkPdf(jpg,w,h){var en=new TextEncoder(),ps=[],off=[],n=0;function add(x){var u=typeof x==='string'?en.encode(x):x;ps.push(u);n+=u.length}
function ob(i,b){off[i]=n;add(i+' 0 obj\n'+b+'\nendobj\n')}
add('%PDF-1.4\n');ob(1,'<< /Type /Catalog /Pages 2 0 R >>');ob(2,'<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
ob(3,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Im0 5 0 R >> >> /Contents 4 0 R >>');
var c='q 595 0 0 842 0 0 cm /Im0 Do Q';ob(4,'<< /Length '+c.length+' >>\nstream\n'+c+'\nendstream');
off[5]=n;add('5 0 obj\n<< /Type /XObject /Subtype /Image /Width '+w+' /Height '+h+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jpg.length+' >>\nstream\n');add(jpg);add('\nendstream\nendobj\n');
var x=n;add('xref\n0 6\n0000000000 65535 f \n');for(var i=1;i<=5;i++)add(('0000000000'+off[i]).slice(-10)+' 00000 n \n');
add('trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n'+x+'\n%%EOF');var o=new Uint8Array(n),p=0;ps.forEach(function(u){o.set(u,p);p+=u.length});return o}
function buktiDl(k){var fn=(k===undefined?'Bukti_Lunas_':'Bukti_Pelunasan_Termin'+(k+1)+'_')+KTM.nim+'.pdf',bad=function(){toast('Simulasi: bukti lunas gagal dibuat, coba lagi.')};try{var im=new Image();
im.onload=function(){var W=1190,H=1684,c=document.createElement('canvas');c.width=W;c.height=H;var x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,W,H);x.drawImage(im,0,0,W,H);
c.toBlob(function(b){if(!b){bad();return}b.arrayBuffer().then(function(ab){var pdf=new Blob([mkPdf(new Uint8Array(ab),W,H)],{type:'application/pdf'});
var dl=(window.claude&&claude.use)?claude.use('downloads'):Promise.resolve(null);
return Promise.resolve(dl).then(function(d){if(d)return d.save({filename:fn,data:pdf}).then(function(){toast('Simulasi: bukti lunas diunduh ('+fn+').')});
var a=document.createElement('a');a.href=URL.createObjectURL(pdf);a.download=fn;document.body.appendChild(a);a.click();a.remove();toast('Simulasi: bukti lunas diunduh ('+fn+').')})}).catch(function(e){if(e&&e.code==='declined')return;bad()})},'image/jpeg',0.92)};
im.onerror=bad;im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(buktiSVG(k))}catch(e){bad()}}
function tgBind(){document.querySelectorAll('.mtd').forEach(function(e){e.onclick=function(){MT=e.getAttribute('data-m');route()}});document.querySelectorAll('.bnk').forEach(function(e){e.onclick=function(){BK2=e.getAttribute('data-b');route()}});
var vs=document.getElementById('vasalin');if(vs)vs.onclick=function(){var t=vaNo();function ok(){toast('Nomor VA disalin: '+vaFmt(t))}function fb(){var a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();try{document.execCommand('copy');ok()}catch(e){toast('Salin manual: '+t)}document.body.removeChild(a)}if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(ok,fb);else fb()};
var kf=document.getElementById('konfirm');if(kf)kf.onclick=function(){PAY.f();PAY=null;BK2=null;MT='online';route();toast('Simulasi: pembayaran berhasil, status diperbarui.')};
var bt=document.getElementById('batal');if(bt)bt.onclick=function(){PAY=null;BK2=null;MT='online';route()};var by=document.getElementById('bayarspi');if(by)by.onclick=function(){var v=Number(document.getElementById('nom').value),sisa=3000000-SP.reduce(function(a,x){return a+x.j},0);
if(!Number.isInteger(v)||v<=0||v>sisa||(v<100000&&v!==sisa)){toast('Nominal minimal Rp100.000 dan tidak melebihi sisa.');return}PAY={j:v,l:'Cicilan SPI',f:function(){SP.push({n:'Cicilan '+(SP.length+1),d:'14 Des 2026',j:v,l:true})}};route()};document.querySelectorAll('.jn').forEach(function(e){e.onclick=function(){JN=e.getAttribute('data-j');TG=JN==='SPI'?SP:UK;route()}});document.querySelectorAll('.bt').forEach(function(e){e.onclick=function(){bkOpen(+e.getAttribute('data-k'))}});var bk=document.getElementById('bukti');if(bk)bk.onclick=function(){buktiDl()};var bv=document.getElementById('buktilihat');if(bv)bv.onclick=function(){var v=document.getElementById('buktiv'),on=v.style.display==='none';if(on)v.innerHTML=buktiSVG().replace('width="595" height="842"','style="display:block;width:100%;height:auto"');v.style.display=on?'block':'none';bv.textContent=on?'Sembunyikan Bukti':'Lihat Bukti'};var q=document.getElementById('plt');if(q)q.onclick=function(){toast('Simulasi: kontak PLT belum diisi.')};document.querySelectorAll('.byr').forEach(function(e){e.onclick=function(){var x=TG[+e.getAttribute('data-k')];PAY={j:x.j,l:JN+' '+x.n,f:function(){x.l=true}};route()}})}
var BM={n:12,st:'kosong',tg:'',log:[['12','Masukan: rapikan pembahasan.','revisi Bab 4.'],['11','Masukan: lengkapi data uji.','tambah hasil pengujian.']]};
function esc(t){return t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}
var FLD='width:100%;min-height:48px;margin-top:var(--sp-2);padding:var(--sp-2) var(--sp-3);border:1px solid var(--color-border);border-radius:var(--r-sm);background:var(--color-surface);color:var(--color-text-primary);font:inherit';
function skripsi(){var o=DC+'<div style="height:12px"></div>'+box('Judul','Perancangan Antarmuka Portal Akademik Berbasis Mobile<br>Pembimbing: [nama dosen]')+box('Jumlah Bimbingan','<b style="font-size:var(--text-headline);color:var(--color-text-brand)">'+BM.n+' / 14</b><progress max="14" value="'+Math.min(BM.n,14)+'" style="width:100%;accent-color:var(--brand)"></progress>');
if(BM.st==='kosong')o+=box('Ajukan Jadwal Bimbingan','Pilih tanggal dan jam<input id="tgl" type="datetime-local" min="2026-12-14T07:00" value="'+BM.tg+'" style="'+FLD+'"><button class="cta" id="ajukan" type="button"'+(BM.tg?'':' disabled style="margin-top:var(--sp-3);opacity:.5"')+(BM.tg?' style="margin-top:var(--sp-3)"':'')+'>Kirim Pengajuan</button><p id="hint" style="font-size:var(--text-label);color:var(--color-text-secondary);margin:var(--sp-2) 0 0">'+(BM.tg?'Tanggal dipilih. Kamu bisa mengirim pengajuan.':'Pilih tanggal dan jam dulu, baru tombol kirim aktif.')+'</p>');
if(BM.st==='tunggu')o+=box('Menunggu Persetujuan','Pengajuan sudah dikirim ke dosen pembimbing.<button class="cta" id="setuju" type="button" style="margin-top:var(--sp-3)">Simulasi: Dosen Menyetujui</button>');
if(BM.st==='setuju')o+=box('Jadwal Disetujui','<b style="color:var(--color-text-primary)">'+new Date(BM.tg).toLocaleString('id-ID',{dateStyle:'full',timeStyle:'short'})+'</b><button class="cta" id="selesai" type="button" style="margin-top:var(--sp-3)">Simulasi: Bimbingan Selesai</button>');
if(BM.st==='isi')o+=box('Isi Progres Bimbingan (wajib)','<textarea id="msk" placeholder="Masukan dosen" rows="3" style="'+FLD+'"></textarea><textarea id="tdk" placeholder="Tindak lanjut" rows="3" style="'+FLD+'"></textarea><button class="cta" id="prog" type="button" style="margin-top:var(--sp-3)">Simpan Progres</button>');
var ok=BM.n>=14;o+='<button class="cta" id="sidang" type="button"'+(ok?'':' disabled')+' style="margin-bottom:var(--sp-2)'+(ok?'':';opacity:.5')+'">Ajukan Sidang</button><p style="font-size:var(--text-label);color:var(--color-text-secondary);text-align:center;margin:0 0 var(--sp-4)">'+(ok?'Syarat minimal bimbingan terpenuhi.':'Kurang '+(14-BM.n)+' bimbingan lagi (minimal 14).')+'</p>';
BM.log.forEach(function(l){o+=box('Ringkasan Bimbingan '+l[0],l[1]+'<br>Tindak lanjut: '+l[2])});return o}
function skBind(){function on(i,fn){var e=document.getElementById(i);if(e)e.onclick=fn}
var tg=document.getElementById('tgl');if(tg)tg.oninput=function(){var b=document.getElementById('ajukan');var ok=!!tg.value&&tg.value>='2026-12-14';b.disabled=!ok;b.style.opacity=ok?1:.5;document.getElementById('hint').textContent=ok?'Tanggal dipilih. Kamu bisa mengirim pengajuan.':'Pilih tanggal dan jam dulu, baru tombol kirim aktif.'};
on('ajukan',function(){var v=document.getElementById('tgl').value;if(!v){toast('Pilih tanggal dan jam dulu.');return}if(v<'2026-12-14'){toast('Pilih tanggal setelah hari ini.');return}BM.tg=v;BM.st='tunggu';route()});
on('setuju',function(){BM.st='setuju';route()});
on('selesai',function(){BM.st='isi';route()});
on('prog',function(){var m=document.getElementById('msk').value.trim(),t=document.getElementById('tdk').value.trim();if(!m||!t){toast('Isi masukan dan tindak lanjut dulu.');return}BM.n++;BM.log.unshift([String(BM.n),'Masukan: '+esc(m),esc(t)]);BM.st='kosong';BM.tg='';route();toast('Progres tersimpan.')});
on('sidang',function(){toast('Simulasi: pengajuan sidang terkirim.')})}
var KK={st:'belum',ok:false,log:[]};
function kkn(){var sks=18,min=100,lunas=UK.every(function(x){return x.l}),syarat=[['Minimal '+min+' SKS lulus ('+sks+' SKS saat ini)',sks>=min||KK.ok],['Status mahasiswa aktif',true],['Tagihan UKT/SPP lunas',lunas||KK.ok]],ok=syarat.every(function(r){return r[1]});
var o=DC+'<span class="chip" style="background:var(--color-surface-brand);color:var(--color-text-brand);margin-left:var(--sp-2)">KKN 43</span><div style="height:12px"></div>'+kv('Informasi KKN 43',[['Periode','Juli–Agustus 2027'],['Status',{belum:'Belum terdaftar',menunggu:'Menunggu verifikasi',diterima:'Diterima',laksana:'Pelaksanaan',selesai:'Laporan terkumpul'}[KK.st]]]);
var steps=['Daftar','Verifikasi','Penempatan','Pelaksanaan','Laporan'],idx={belum:0,menunggu:1,diterima:2,laksana:3,selesai:5}[KK.st];
o+='<div class="card" style="padding:var(--sp-4);margin-bottom:var(--sp-3)"><div style="font-size:var(--text-body);font-weight:700;margin-bottom:var(--sp-3)">Tahapan</div><ol style="list-style:none;margin:0;padding:0;display:flex;gap:var(--sp-2)">'+steps.map(function(t,n){var d=n<idx,c=n===idx;return '<li style="flex:1"><div style="height:6px;border-radius:3px;background:'+(d||c?'var(--color-text-brand)':'var(--color-border)')+(c?';opacity:.55':'')+'"></div><div style="font-size:var(--text-label);margin-top:var(--sp-2);font-weight:'+(d||c?700:500)+';color:'+(d||c?'var(--color-text-primary)':'var(--color-text-secondary)')+'">'+t+'</div></li>'}).join('')+'</ol></div>';
if(KK.st==='belum'){o+=box('Syarat',syarat.map(function(r){return '<div style="display:flex;gap:var(--sp-2);align-items:center"><b style="color:'+(r[1]?'var(--color-text-brand)':'var(--color-feedback-error)')+'">'+(r[1]?'Terpenuhi':'Belum')+'</b><span>'+r[0]+'</span></div>'}).join(''))+'<button class="cta" id="kdaftar" type="button"'+(ok?'':' disabled style="opacity:.5"')+'>Daftar KKN 43</button>'+(ok?'':'<p style="font-size:var(--text-label);color:var(--color-text-secondary);margin:var(--sp-2) 0 var(--sp-3)">Syarat belum terpenuhi, jadi pendaftaran belum bisa dikirim.</p><button class="cta" id="kok" type="button" style="background:var(--color-surface-brand);color:var(--color-text-brand)">Simulasi: anggap syarat terpenuhi</button>')}
if(KK.st==='menunggu')o+=box('Menunggu Verifikasi','Berkas pendaftaran sudah dikirim ke panitia KKN.')+'<button class="cta" id="kverif" type="button">Simulasi: Panitia Menyetujui</button>';
if(KK.st==='diterima')o+=kv('Penempatan ',[['Kelompok','Kelompok [nomor]'],['Lokasi','Desa [nama], Kec. [nama]'],['Dosen pembimbing lapangan','[nama dosen]'],['Pembekalan','[tanggal pembekalan]']])+'<button class="cta" id="kmulai" type="button">Simulasi: Mulai Pelaksanaan</button>';
if(KK.st==='laksana'){var n=KK.log.length,sip=n>=3;o+=box('Logbook Harian','Tercatat <b style="color:var(--color-text-brand)">'+n+' / 3</b> (minimal untuk kumpul laporan)<textarea id="klog" placeholder="Kegiatan hari ini" rows="3" style="'+FLD+'"></textarea><button class="cta" id="ksim" type="button" style="margin-top:var(--sp-3)">Simpan Logbook</button>')+'<button class="cta" id="klap" type="button"'+(sip?'':' disabled style="opacity:.5"')+' style="margin-bottom:var(--sp-2)">Kumpulkan Laporan Akhir</button><p style="font-size:var(--text-label);color:var(--color-text-secondary);text-align:center;margin:0 0 var(--sp-4)">'+(sip?'Syarat logbook terpenuhi.':'Kurang '+(3-n)+' logbook lagi.')+'</p>';KK.log.forEach(function(l,i){o+=box('Logbook '+(n-i),l)})}
if(KK.st==='selesai')o+=box('Laporan Terkumpul','Laporan akhir KKN 43 sudah dikumpulkan dan menunggu penilaian.');
return o}
function kkBind(){function on(i,fn){var e=document.getElementById(i);if(e)e.onclick=fn}
on('kok',function(){KK.ok=true;route()});on('kdaftar',function(){KK.st='menunggu';route();toast('Simulasi: pendaftaran terkirim.')});on('kverif',function(){KK.st='diterima';route()});on('kmulai',function(){KK.st='laksana';route()});
on('ksim',function(){var t=document.getElementById('klog').value.trim();if(!t){toast('Isi kegiatan dulu.');return}KK.log.unshift(esc(t));route();toast('Logbook tersimpan.')});on('klap',function(){KK.st='selesai';route();toast('Simulasi: laporan terkumpul.')})}
var KAT=[['OSTAMARU',15],['Madrasah Al Mata\u2019adib',10],['Ormawa Ekstra Kampus (PMII/PKPT)',10],['Kepanitiaan Ormawa Ekstra Kampus (PMII/PKPT)',5],['Kepemimpinan',15],['Keterlibatan dalam Organisasi',5],['HIMA',10],['UKM (1 Periode)',10],['UKK (1 Periode)',10],['Coaching / Koordinator Kelas (Tiap Semester)',5],['PJ / Koordinator Mata Kuliah (Tiap Semester)',5],['Kepanitiaan',15],['Olimpiade, Bakat dan Minat (Olahraga, Seni, Budaya dan Lain-lain)',20],['Penelitian dan Penulisan',20],['Program Kemahasiswaan Nasional / Khusus',20],['Pendampingan Belajar Antar Mahasiswa',5],['Problem Solving',5],['Diskusi Keilmuan Pada Prodi',5],['Project Mandiri Dibaur Mata Kuliah / Produk Jadi',15],['Kegiatan Ilmiah (Seminar, Workshop, Konferensi, Lokakarya, Diskusi)',5],['Publikasi',15],['Sosial dan Kemasyarakatan',5],['Organisasi Kemasyarakatan',5],['Kesehatan (ada penyelenggara resmi)',5],['Social Media',5],['Asisten Dosen',10],['Tugas Pencegahan dan Penanganan Kekerasan di Perguruan Tinggi',10]];
var DRV='https://drive.google.com/file/d/1AbCdEfGhIjK/view';
var SK=[{c:0,n:'Ostamaru',no:'029/Sertifikat/ITSNU-PKL/IX/2026',p:15,st:'pending',u:DRV},{c:24,n:'Admin Media Sosial Prodi TIF',no:'031/SK/ITSNU-PKL/X/2026',p:5,st:'pending',u:DRV},{c:11,n:'Panitia Orientasi Mahasiswa Baru',no:'012/SK/ITSNU-PKL/IX/2026',p:15,st:'approved',u:DRV},{c:19,n:'Webinar Literasi Digital',no:'045/Sertifikat/ITSNU-PKL/X/2026',p:5,st:'approved',u:DRV},{c:19,n:'Workshop Desain UI/UX',no:'052/Sertifikat/ITSNU-PKL/X/2026',p:5,st:'approved',u:DRV},{c:19,n:'Seminar Nasional Teknologi',no:'060/Sertifikat/ITSNU-PKL/XI/2026',p:5,st:'approved',u:DRV},{c:12,n:'Lomba Karya Tulis Ilmiah',no:'018/Sertifikat/ITSNU-PKL/XI/2026',p:20,st:'rejected',u:DRV,r:'Dokumen bukti tidak dapat dibuka. Pastikan akses link Google Drive sudah diatur ke \u201cSiapa saja yang memiliki link\u201d.'}],DR=[],SKT='pending';
var CHV='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
function skJml(ok){var t=ok?'approved':'pending';return SK.reduce(function(a,x){return a+(x.st===t?x.p:0)},0)}
function skCnt(t){return SK.filter(function(x){return x.st===t}).length}
function skTot(){return DR.reduce(function(a,x){return a+x.p},0)}
function skHist(){var T=[['pending','Pending','var(--color-accent)','#3D2A00','Pending'],['approved','Approved','var(--color-surface-brand)','var(--color-text-brand)','Approved'],['rejected','Rejected','var(--rdb)','var(--color-feedback-error)','Rejected']];
var o='<div role="tablist" aria-label="Status pengajuan" style="display:flex;gap:var(--sp-1);border-bottom:1px solid var(--color-border);margin-bottom:var(--sp-3)">'+T.map(function(t){var on=SKT===t[0];return '<button type="button" role="tab" aria-selected="'+on+'" data-act="tab" data-t="'+t[0]+'" style="flex:1;min-height:48px;border:0;border-bottom:3px solid '+(on?'var(--color-text-brand)':'transparent')+';background:none;color:'+(on?'var(--color-text-brand)':'var(--color-text-secondary)')+';font:inherit;font-size:var(--text-body);font-weight:700;cursor:pointer">'+t[1]+' <span class="chip" style="background:'+t[2]+';color:'+t[3]+'">'+skCnt(t[0])+'</span></button>'}).join('')+'</div>';
var tt=T.filter(function(t){return t[0]===SKT})[0],n=0;
SK.forEach(function(x,k){if(x.st!==SKT)return;n++;o+='<div style="border:1px solid var(--color-border);border-radius:var(--r-sm);padding:var(--sp-3);margin-bottom:var(--sp-2)"><div style="display:flex;justify-content:space-between;align-items:flex-start;gap:var(--sp-2)"><b style="font-size:var(--text-body);min-width:0">'+KAT[x.c][0]+'</b><span class="chip" style="flex:none;background:'+tt[2]+';color:'+tt[3]+'">'+tt[4]+'</span></div><div style="font-size:var(--text-body);color:var(--color-text-secondary);margin-top:var(--sp-2);overflow-wrap:anywhere">'+x.n+'<br>'+x.no+'<br><a href="'+x.u+'" target="_blank" rel="noopener" style="display:inline-block;padding:var(--sp-2) 0;font-weight:700;color:var(--color-text-brand)">Lihat bukti</a></div><div style="font-size:var(--text-body);margin-top:var(--sp-2)">Poin: <b style="color:var(--color-text-brand)">'+x.p+'</b>'+(x.st==='approved'?'':' <span style="color:var(--color-text-secondary)">(belum dihitung)</span>')+'</div>'+(x.r?'<div style="font-size:var(--text-label);line-height:18px;color:var(--color-feedback-error);margin-top:var(--sp-2)">'+x.r+'</div>':'')+(x.st==='pending'?'<div style="display:flex;gap:var(--sp-2);margin-top:var(--sp-3)"><button class="det" type="button" data-act="ok" data-k="'+k+'" style="flex:1;justify-content:center;border:0;cursor:pointer;font-family:inherit">Simulasi: Approve</button><button class="det" type="button" data-act="no" data-k="'+k+'" style="flex:1;justify-content:center;border:0;cursor:pointer;font-family:inherit;background:var(--rdb);color:var(--color-feedback-error)">Simulasi: Reject</button></div>':'')+'</div>'});
if(!n)o+='<div style="text-align:center;font-size:var(--text-body);color:var(--color-text-secondary);padding:var(--sp-4) 0">Belum ada pengajuan.</div>';return o}
function skpiPage(){var L='font-size:var(--text-label);font-weight:700',V='font-size:var(--text-body);color:var(--color-text-secondary);margin-top:2px';
var o='<div style="text-align:center;margin:var(--sp-1) 0 var(--sp-4)"><div style="font-size:var(--text-headline);font-weight:800">Form Pengisian SKPI</div><div style="font-size:var(--text-label);color:var(--color-text-secondary);margin-top:2px">Sistem Informasi Akademik SIMITNU</div></div><div id="skroot">'
+'<div class="card" style="padding:var(--sp-4);margin-bottom:var(--sp-3)"><div style="display:flex;align-items:center;gap:var(--sp-2);font-size:var(--text-body);font-weight:700;margin-bottom:var(--sp-3)"><span style="color:var(--color-text-brand);display:flex">'+svg('user',20)+'</span>Informasi Mahasiswa</div><div style="display:flex;gap:var(--sp-3)"><div style="flex:1;min-width:0"><div style="'+L+'">Nama Lengkap:</div><div style="'+V+';text-transform:uppercase">'+KTM.nama+'</div></div><div style="flex:1;min-width:0"><div style="'+L+'">NIM:</div><div style="'+V+'">'+KTM.nim+'</div></div></div><div style="margin-top:var(--sp-3)"><div style="'+L+'">Program Studi:</div><div style="'+V+'">'+KTM.prodi+'</div></div><button class="det" type="button" data-act="ped" style="margin-top:var(--sp-4);border:0;cursor:pointer;font-family:inherit;background:var(--color-action-primary);color:#fff">Download Pedoman</button></div>'
+'<div style="background:var(--tl);color:var(--tlt);border-radius:var(--r-sm);padding:var(--sp-3) var(--sp-4);margin-bottom:var(--sp-3);font-size:var(--text-label);line-height:19px"><b>Petunjuk Link Bukti:</b><ul style="margin:var(--sp-2) 0 0;padding-left:18px"><li>Scan dokumen bukti (Sertifikat, SK, Foto Dokumentasi) menjadi file PDF untuk <b>masing-masing kegiatan</b>.</li><li>Unggah ke Google Drive, lalu tempel link-nya pada kegiatan yang sesuai.</li><li>Atur akses ke <b>\\u201cSiapa saja yang memiliki link dapat melihat\\u201d</b>.</li></ul></div>'
+'<div class="card" style="overflow:hidden;margin-bottom:var(--sp-3)">';
KAT.forEach(function(k,i){o+='<details class="skd"><summary><span style="flex:1;min-width:0">'+(i+1)+'. '+k[0]+'</span><span class="chip" id="skb'+i+'" style="background:var(--color-action-primary);color:#fff;display:none"></span>'+CHV+'</summary><div class="skb"><div style="font-size:var(--text-label);color:var(--color-text-secondary)">Poin contoh: <b style="color:var(--color-text-brand)">'+k[1]+' poin</b> per kegiatan</div><div id="skl'+i+'"></div><input id="skn'+i+'" aria-label="Peran" placeholder="Peran" autocomplete="off" style="'+FLD+'"><input id="sno'+i+'" aria-label="Nomor sertifikat atau SK" placeholder="Nomor sertifikat / SK" autocomplete="off" style="'+FLD+'"><label style="display:block;font-size:var(--text-body);font-weight:700;margin-top:var(--sp-3)">Link Bukti Kegiatan (Google Drive) *<input id="sku'+i+'" type="url" inputmode="url" autocomplete="off" placeholder="https://drive.google.com/file/d/..." style="'+FLD+';font-weight:400"></label><button class="det" type="button" data-act="add" data-i="'+i+'" style="margin-top:var(--sp-3);width:100%;justify-content:center;border:0;cursor:pointer;font-family:inherit">+ Tambah Kegiatan</button></div></details>'});
o+='</div>'
+'<div id="skdr" style="font-size:var(--text-body);color:var(--color-text-secondary);text-align:center;margin-bottom:var(--sp-3)"></div><button class="cta" type="button" data-act="send" style="background:var(--bl)">Kirim Data SKPI</button>'
+'<div class="card" style="padding:var(--sp-4);margin-top:var(--sp-4)"><div style="display:flex;align-items:center;gap:var(--sp-2);font-size:var(--text-body);font-weight:700;margin-bottom:var(--sp-3)"><span style="color:var(--color-text-brand);display:flex">'+svg('cal',20)+'</span>Riwayat Pengajuan SKPI</div><div id="skh">'+skHist()+'</div></div></div>';return o}
function skSync(){var a=document.getElementById('skA'),p=document.getElementById('skP');if(a)a.textContent=skJml(true);if(p)p.textContent=skJml(false)}
function skDrAll(){KAT.forEach(function(k,i){var l=document.getElementById('skl'+i);if(!l)return;var h='',n=0;DR.forEach(function(x,j){if(x.c!==i)return;n++;h+='<div style="display:flex;gap:var(--sp-2);align-items:center;padding:var(--sp-2) 0;margin-top:var(--sp-2);border-top:1px solid var(--color-border);font-size:var(--text-body)"><span style="flex:1;min-width:0;overflow-wrap:anywhere">'+x.n+'<span style="display:block;font-size:var(--text-label);color:var(--color-text-secondary)">'+x.no+'</span><a href="'+x.u+'" target="_blank" rel="noopener" style="display:inline-block;padding:var(--sp-2) 0;font-weight:700;color:var(--color-text-brand)">Lihat bukti</a></span><button type="button" data-act="del" data-k="'+j+'" aria-label="Hapus '+x.n+'" style="flex:none;min-width:44px;min-height:44px;border:0;background:none;color:var(--color-feedback-error);font:inherit;font-size:var(--text-body);font-weight:700;cursor:pointer">Hapus</button></div>'});l.innerHTML=h;var b=document.getElementById('skb'+i);b.textContent=n;b.style.display=n?'inline-block':'none'});var t=document.getElementById('skdr');if(t)t.innerHTML='Kegiatan siap dikirim: <b style="color:var(--color-text-primary)">'+DR.length+'</b> \u00b7 Estimasi poin: <b style="color:var(--color-text-primary)">'+skTot()+'</b>'}
function spBind(){var r=document.getElementById('skroot');if(!r)return;skDrAll();
r.onclick=function(e){var b=e.target.closest('[data-act]');if(!b)return;var a=b.getAttribute('data-act'),k=+b.getAttribute('data-k');
if(a==='ped'){toast('Simulasi: pedoman SKPI belum tersedia.');return}
if(a==='add'){var i=+b.getAttribute('data-i'),ne=document.getElementById('skn'+i),oe=document.getElementById('sno'+i),nv=ne.value.trim(),ov=oe.value.trim(),ue=document.getElementById('sku'+i),uv=ue.value.trim();
if(!nv){toast('Isi peran dulu.');return}if(!ov){toast('Isi nomor sertifikat / SK.');return}
if(!/^https:\/\/(drive|docs)\.google\.com\/\S+$/i.test(uv)){toast('Isi link Google Drive yang valid (https://drive.google.com/...).');return}
if(DR.concat(SK).some(function(x){return x.c===i&&x.st!=='rejected'&&x.no.toLowerCase()===esc(ov).toLowerCase()})){toast('Nomor sertifikat ini sudah dimasukkan.');return}
DR.push({c:i,n:esc(nv),no:esc(ov),p:KAT[i][1],u:esc(uv)});ne.value='';oe.value='';ue.value='';skDrAll();toast('Kegiatan ditambahkan ke daftar kirim.');return}
if(a==='del'){DR.splice(k,1);skDrAll();return}
if(a==='send'){if(!DR.length){toast('Tambahkan minimal satu kegiatan dulu.');return}SK=DR.map(function(x){return {c:x.c,n:x.n,no:x.no,p:x.p,st:'pending',u:x.u}}).concat(SK);DR=[];SKT='pending';skSync();route();var h=document.getElementById('skh');if(h)h.scrollIntoView({block:'start'});toast('Data SKPI terkirim. Menunggu verifikasi.');return}
if(a==='tab'){SKT=b.getAttribute('data-t');document.getElementById('skh').innerHTML=skHist();return}
if(a==='ok'||a==='no'){var x=SK[k];if(!x)return;x.st=a==='ok'?'approved':'rejected';if(a==='no')x.r='Dokumen bukti belum sesuai. Mohon perbaiki dan kirim ulang.';skSync();document.getElementById('skh').innerHTML=skHist();toast(a==='ok'?'Simulasi: pengajuan disetujui.':'Simulasi: pengajuan ditolak.')}}}

/* ===== Kartu Ujian: pratinjau + unduh PDF/PNG ===== */
var KX=[['UTS',Date.UTC(2026,10,2),Date.UTC(2026,10,7)],['UAS',Date.UTC(2027,0,11),Date.UTC(2027,0,23)],['UTS',Date.UTC(2027,3,26),Date.UTC(2027,4,1)],['UAS',Date.UTC(2027,5,28),Date.UTC(2027,6,10)]];
function kuJarak(x){var n=new Date(Date.now()+7*36e5),t=Date.UTC(n.getUTCFullYear(),n.getUTCMonth(),n.getUTCDate());return t<x[1]?x[1]-t:t>x[2]?t-x[2]:0}
function kuPick(j){var b=null;KX.forEach(function(x){if((!j||x[0]===j)&&(!b||kuJarak(x)<kuJarak(b)))b=x});return {j:b[0],st:b[1]}}
function kuAuto(){return kuPick().j}
var KJ=kuAuto();
function kuMk(){var o=[],seen={};JD.forEach(function(d){d[1].forEach(function(m){if(!seen[m[6]]){seen[m[6]]=1;o.push({n:m[2],r:m[3],k:m[6],d:d[0],a:m[0],b:m[1]})}})});return o}
function kuJadwal(j){var st=kuPick(j).st,H=['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'],B=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'],S=['08.00 – 09.40','10.00 – 11.40','13.00 – 14.40'];
return kuMk().map(function(m,i){var u=j==='UAS',t=new Date(st+(u?H.indexOf(m.d)-1:i%5)*864e5),sl=u?m.a+' – '+m.b:S[Math.floor(i/5)%3];return {n:m.n,r:m.r,h:H[t.getUTCDay()],t:t.getUTCDate()+' '+B[t.getUTCMonth()]+' '+t.getUTCFullYear(),j:sl}})}
function kuWrap(t,n){var w=t.split(' '),L=[],c='';w.forEach(function(x){if((c+' '+x).trim().length>n&&c){L.push(c);c=x}else c=(c+' '+x).trim()});if(c)L.push(c);return L}
function kuSvg(j){var D=kuJadwal(j),ttl=j==='UTS'?'KARTU PESERTA UJIAN TENGAH SEMESTER (UTS)':'KARTU PESERTA UJIAN AKHIR SEMESTER (UAS)',F='font-family="Arial,Helvetica,sans-serif"',X=[100,150,540,650,810,980,1140];
var o='<svg xmlns="http://www.w3.org/2000/svg" width="1240" height="1754" viewBox="0 0 1240 1754"><rect width="1240" height="1754" fill="#fff"/>'
+'<image href="'+KTM.logo+'" x="100" y="70" width="170" height="170"/>'
+'<text x="690" y="120" text-anchor="middle" '+F+' font-size="30" font-weight="700" fill="#0B2A4A">INSTITUT TEKNOLOGI DAN SAINS</text>'
+'<text x="690" y="162" text-anchor="middle" '+F+' font-size="34" font-weight="800" fill="#00703C">NAHDLATUL ULAMA PEKALONGAN</text>'
+'<text x="690" y="204" text-anchor="middle" '+F+' font-size="21" fill="#333">Jl. Raya Karangdowo No. 9, Kedungwuni, Kabupaten Pekalongan, Jawa Tengah</text>'
+'<rect x="100" y="262" width="1040" height="5" fill="#00703C"/><rect x="100" y="272" width="1040" height="2" fill="#00703C"/>'
+'<text x="620" y="338" text-anchor="middle" '+F+' font-size="30" font-weight="800" fill="#111">'+ttl+'</text>'
+'<text x="620" y="378" text-anchor="middle" '+F+' font-size="22" fill="#333">Tahun Akademik 2026/2027 Ganjil</text>';
[['Nama',KTM.nama],['NIM',KTM.nim],['Program Studi',KTM.prodi],['Angkatan',KTM.angk]].forEach(function(r,i){var y=450+i*44;o+='<text x="100" y="'+y+'" '+F+' font-size="25" fill="#111">'+r[0]+'</text><text x="320" y="'+y+'" '+F+' font-size="25" fill="#111">: '+esc(r[1])+'</text>'});
var y0=640,H=60,RH=70;o+='<rect x="100" y="'+y0+'" width="1040" height="'+H+'" fill="#00703C"/>';
[['No',1],['Mata Kuliah',2],['Hari',3],['Tanggal',4],['Jam',5],['Paraf',6]].forEach(function(c,i){var cx=[100,150,540,640,800,970];o+='<text x="'+(i===0?125:cx[i]+10)+'" y="'+(y0+39)+'" '+(i===0?'text-anchor="middle" ':'')+F+' font-size="23" font-weight="700" fill="#fff">'+c[0]+'</text>'});
D.forEach(function(d,i){var y=y0+H+i*RH,L=kuWrap(d.n,30);o+='<rect x="100" y="'+y+'" width="1040" height="'+RH+'" fill="'+(i%2?'#F3F8F5':'#fff')+'"/>'
+'<text x="125" y="'+(y+43)+'" text-anchor="middle" '+F+' font-size="22" fill="#111">'+(i+1)+'</text>';
L.forEach(function(t,k){o+='<text x="160" y="'+(y+(L.length>1?30+k*26:43))+'" '+F+' font-size="22" fill="#111">'+esc(t)+'</text>'});
o+='<text x="550" y="'+(y+43)+'" '+F+' font-size="22" fill="#111">'+d.h+'</text><text x="650" y="'+(y+43)+'" '+F+' font-size="22" fill="#111">'+d.t+'</text>';
o+='<text x="810" y="'+(y+43)+'" '+F+' font-size="22" fill="#111">'+d.j+'</text>'});
/* kolom Paraf: dipindah ke kanan dengan ruang kosong */
var yb=y0+H+D.length*RH;o+='<g stroke="#00703C" stroke-width="2" fill="none"><rect x="100" y="'+y0+'" width="1040" height="'+(yb-y0)+'"/>';
[150,540,640,800,970].forEach(function(x){o+='<line x1="'+x+'" y1="'+y0+'" x2="'+x+'" y2="'+yb+'"/>'});
for(var i=0;i<=D.length;i++)o+='<line x1="100" y1="'+(y0+H+i*RH)+'" x2="1140" y2="'+(y0+H+i*RH)+'"/>';o+='</g>';
o+='<text x="100" y="'+(yb+56)+'" '+F+' font-size="20" fill="#333">Kartu ini wajib dibawa saat ujian. Kolom paraf diisi oleh pengawas ruang.</text>'
+'<text x="100" y="'+(yb+92)+'" '+F+' font-size="18" font-style="italic" fill="#8A3500">Prototipe simulasi: jadwal ujian pada kartu ini adalah data contoh.</text></svg>';return o}
function kuPage(){KJ=kuAuto();var o=''
+'<div role="img" aria-label="Pratinjau kartu ujian '+KJ+'" style="border:1px solid var(--color-border);border-radius:var(--r-sm);overflow:hidden;background:#fff">'+kuSvg(KJ).replace('width="1240" height="1754"','style="display:block;width:100%;height:auto"')+'</div>'
+'<button class="cta" data-kd="pdf" type="button" style="margin-top:var(--sp-3)">Unduh Kartu '+KJ+' (PDF)</button><button class="cta" data-kd="png" type="button" style="margin-top:var(--sp-2);background:var(--color-surface);color:var(--color-text-brand);border:1px solid var(--color-border)">Unduh Kartu '+KJ+' (PNG)</button>';return o}
function kuRender(cb){var im=new Image();im.onload=function(){var c=document.createElement('canvas');c.width=1240;c.height=1754;var x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,1240,1754);x.drawImage(im,0,0,1240,1754);cb(c)};im.onerror=function(){toast('Kartu gagal dibuat, coba lagi.')};im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(kuSvg(KJ))}
function kuPdf(jpg){var E=new TextEncoder(),P=[],len=0,off=[];function add(x){if(typeof x==='string')x=E.encode(x);P.push(x);len+=x.length}
add('%PDF-1.4\n');function obj(n,body){off[n]=len;add(n+' 0 obj\n');add(body);add('\nendobj\n')}
obj(1,'<< /Type /Catalog /Pages 2 0 R >>');obj(2,'<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
obj(3,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Im0 5 0 R >> >> /Contents 4 0 R >>');
var cs='q 595 0 0 842 0 0 cm /Im0 Do Q';obj(4,'<< /Length '+cs.length+' >>\nstream\n'+cs+'\nendstream');
off[5]=len;add('5 0 obj\n<< /Type /XObject /Subtype /Image /Width 1240 /Height 1754 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jpg.length+' >>\nstream\n');add(jpg);add('\nendstream\nendobj\n');
var xr=len;add('xref\n0 6\n0000000000 65535 f \n');for(var i=1;i<=5;i++)add(('0000000000'+off[i]).slice(-10)+' 00000 n \n');
add('trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n'+xr+'\n%%EOF');var out=new Uint8Array(len),p=0;P.forEach(function(a){out.set(a,p);p+=a.length});return new Blob([out],{type:'application/pdf'})}
function kuSave(b,fn){var dl=(window.claude&&claude.use)?claude.use('downloads'):Promise.resolve(null);Promise.resolve(dl).then(function(d){if(d)return d.save({filename:fn,data:b}).then(function(){toast('Kartu ujian diunduh ('+fn+').')});
var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=fn;document.body.appendChild(a);a.click();a.remove();toast('Kartu ujian diunduh ('+fn+').')}).catch(function(e){if(e&&e.code==='declined')return;toast('Kartu gagal diunduh, coba lagi.')})}
function kuUnduh(f){kuRender(function(c){var fn='Kartu_'+KJ+'_'+KTM.nim+'.'+f;if(f==='png'){c.toBlob(function(b){b?kuSave(b,fn):toast('Kartu gagal dibuat.')},'image/png');return}
c.toBlob(function(b){if(!b){toast('Kartu gagal dibuat.');return}b.arrayBuffer().then(function(ab){kuSave(kuPdf(new Uint8Array(ab)),fn)})},'image/jpeg',.92)})}
document.addEventListener('click',function(e){var t=e.target.closest?e.target.closest('[data-kj],[data-kd]'):null;if(!t)return;if(t.getAttribute('data-kj')){KJ=t.getAttribute('data-kj');route();return}kuUnduh(t.getAttribute('data-kd'))});
function extra(h){
 if(h==='surat')return ['Surat Masuk',suratPage()];
 if(h==='kartu')return ['Kartu Ujian',kuPage()];
 if(h==='skpi')return ['SKPI',skpiPage()];
 if(h==='keuangan')return ['Keuangan & Tagihan',tagihan()];
 if(h==='profil')return ['Profil Saya',profil()];
 if(h==='krs'&&!EV)return ['Evaluasi Dosen',evForm()];
 if(h==='krs')return ['KRS Mahasiswa',krsForm()];
 if(h==='scan')return ['Scan Absen','<p style="text-align:center;font-size:var(--text-body);margin:0 0 var(--sp-4)">Arahkan kamera ke kode QR yang ditampilkan dosen. Absen hanya dibuka 15 menit.</p><div id="cd" role="timer" aria-live="off" style="text-align:center;border:2px solid var(--color-border);border-radius:var(--r-sm);padding:var(--sp-3);margin:0 0 var(--sp-4);font-size:var(--text-body);line-height:19px"></div>'
+'<div id="camwrap" role="img" aria-label="Area kamera" style="position:relative;width:280px;max-width:100%;height:240px;margin:0 auto var(--sp-3);border:4px solid var(--color-accent);border-radius:var(--r-lg);background:#0F1F1D;overflow:hidden">'
+'<video id="camv" playsinline muted autoplay style="width:100%;height:100%;object-fit:cover;display:none"></video>'
+'<div id="camph" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-align:center;padding:var(--sp-4);color:#B7EBCD;font-size:var(--text-body)">Kamera belum aktif</div>'
+'<div id="camline" style="position:absolute;left:10%;right:10%;top:50%;height:3px;background:var(--color-accent);box-shadow:0 0 8px var(--color-accent);display:none"></div></div>'
+'<div id="scst" role="status" aria-live="polite" style="text-align:center;font-size:var(--text-body);line-height:18px;color:var(--color-text-secondary);min-height:38px;margin-bottom:var(--sp-3)">Kamera terbuka otomatis. Arahkan ke kode QR dari dosen.</div>'

+'<button class="cta" id="camfoto" type="button" style="margin-top:var(--sp-3);background:var(--color-surface-brand);color:var(--color-text-brand)">Ambil Foto Kode QR Dosen</button><input id="camfile" type="file" accept="image/*" capture="environment" style="display:none">'
+'<p style="font-size:var(--text-label);line-height:18px;color:var(--color-text-secondary);margin:var(--sp-2) var(--sp-1) 0;text-align:center">Kalau kamera langsung diblokir, pakai Ambil Foto Kode QR: kamera bawaan HP terbuka tanpa perlu izin browser.</p>'
+'<button class="cta" id="pindai" type="button" style="margin-top:var(--sp-3);background:var(--color-surface);color:var(--color-text-brand);border:1px solid var(--color-border)">Simulasikan Scan Kode Dosen</button>'];
 if(h==='kulon')return ['Kulon (Kuliah Daring)',DC+'<div style="height:12px"></div>'+box('Pengantar Desain UI/UX','Materi dan tugas kelas')+box('Matematika Diskrit','Materi dan tugas kelas')+'<a class="cta" href="https://classroom.google.com" target="_blank" rel="noopener">Buka Google Classroom</a>'];
 if(h==='perpus')return ['Perpustakaan Daring',DC+'<input aria-label="Cari buku" placeholder="Cari judul buku" style="width:100%;min-height:48px;margin:var(--sp-3) 0;padding:0 var(--sp-4);border:1px solid var(--color-border);border-radius:var(--r-sm);background:var(--color-surface);color:var(--color-text-primary);font:inherit">'+box('E-book: Dasar Pemrograman','Tersedia untuk dibaca')+box('E-book: Basis Data','Tersedia untuk dibaca')+box('Repositori Skripsi','Kumpulan karya mahasiswa')];
 if(h==='kalender')return ['Kalender Akademik',kalender()];
 if(h==='registrasi')return ['Status Her-registrasi',DC+'<div style="height:12px"></div>'+box('Status mahasiswa','Aktif (bukan cuti)')+box('Pembayaran',UK.every(function(x){return x.l})?'Lunas':'Dicicil, cek sisa tagihan di menu Keuangan')+box('Pengisian KRS','Sudah diisi')];
 if(h==='skripsi')return ['Tugas Akhir / Skripsi',skripsi()];
 if(h==='kkn')return ['KKN 43',kkn()];
}
function build(h){
 var x=extra(h);if(x)return x;
 if(h==='audit')return ['Catatan Desain & Uji',auditPage()];
 if(h==='jadwal')return [G.jadwal[0],jadwal()];
 if(h==='krs')return [G.krs[0],krs()];
 if(h==='khs')return [G.khs[0],hasil('Indeks Prestasi Semester (IPS)','Nilai di atas hanya untuk keperluan simulasi.')];
 if(h==='transkrip')return [G.transkrip[0],hasil('Indeks Prestasi Kumulatif (IPK)','Baru satu semester pada data, sehingga IPK sama dengan IPS. Nilai hanya untuk simulasi.')];
 if(G[h])return [G[h][0],empty(G[h][2],G[h][1])];
 if(h==='pengumuman')return ['Papan Pengumuman','<span class="chip" style="background:var(--color-accent);color:var(--color-on-accent);margin-bottom:var(--sp-3)">2 Info Baru</span>'+ann('info-1')+ann('info-2')];
 if(I[h])return ['Detail Pengumuman','<div class="card" style="padding:18px"><span class="chip" style="background:var(--color-surface-brand);color:var(--color-text-brand)">Pengumuman Akademik</span><div style="font-size:var(--text-title);font-weight:700;line-height:24px;margin:var(--sp-3) 0">'+I[h]+'</div><p style="font-size:var(--text-body);line-height:22px;color:var(--color-text-secondary);margin:0">Pada prototipe ini, isi lengkap pengumuman ditampilkan di halaman ini.</p></div>'];
 if(h==='profil')return ['Profil Saya','<div class="card" style="padding:var(--sp-5) var(--sp-5);text-align:center"><div style="width:72px;height:72px;border-radius:36px;background:var(--color-surface-brand);color:var(--color-text-brand);font-size:var(--text-headline);font-weight:700;margin:0 auto var(--sp-3);display:flex;align-items:center;justify-content:center">'+ktmIni()+'</div><div style="font-size:var(--text-title);font-weight:700">'+KTM.nama.toUpperCase()+'</div><div style="font-size:var(--text-body);color:var(--color-text-secondary);margin:var(--sp-1) 0 var(--sp-3)">NIM '+KTM.nim+'</div><span class="chip" style="background:var(--tl);color:var(--tlt)">S1 '+KTM.prodi+'</span></div>'];
 if(h==='lainnya')return ['Semua Layanan','<div class="card" style="overflow:hidden">'+row('jadwal','cal','Jadwal Kuliah')+row('krs','doc','KRS Mahasiswa')+row('khs','award','KHS Mahasiswa')+row('transkrip','chart','Nilai Kumulatif (Transkrip)')+row('keuangan','card','Keuangan &amp; Tagihan')+row('profil','user','Profil Saya')+row('skpi','fplus','SKPI')+row('skripsi','book','Tugas Akhir / Skripsi')+row('surat','doc','Surat Masuk'+srBadge())+row('kkn','user','KKN 43 (Kuliah Kerja Nyata)')+row('kulon','doc','Kulon (Kuliah Daring)')+row('perpus','book','Perpustakaan Daring')+row('kalender','cal','Kalender Akademik')+row('registrasi','card','Status Her-registrasi')+row('audit','info','Catatan Desain &amp; Uji (UI Audit)')+'</div><button class="cta" id="blurb" type="button" aria-pressed="'+bl()+'" style="margin-top:var(--sp-4);background:var(--color-surface-brand);color:var(--color-text-brand)">Mode uji: Blur Test ('+(bl()?'nyala':'mati')+')</button><button class="cta" id="out" type="button" style="margin-top:var(--sp-4);background:var(--color-surface);color:var(--color-feedback-error);border:1px solid var(--color-border)">'+svg('power',20)+'Logout</button>'];
}
var DC='<span class="chip" style="background:var(--color-border);color:var(--color-text-secondary)">Data</span>';
var JD=[['Senin',[['18.30','19.30','Pengantar Sains dan Teknologi','Lab Desain Produk','2','Dewi Aminah, M.Kom.','ST111-25'],['19.30','20.30','Fisika Dasar','Lab. Fisika Dasar','2','Dian Arif Rachman, M.Si.','ST112-25'],['20.30','21.00','Praktikum Fisika Dasar','Lab. Fisika Dasar','1','Dian Arif Rachman, M.Si.','ST113-25']]],['Selasa',[['18.30','19.30','Dasar Pemrograman','Lab. Data Sains dan Tata Kelola IT','2','Nur Hayati, S.Kom., M.Kom.','TF101-25'],['19.30','21.00','Pengantar Desain User Experience','Lab Desain Produk','3','Husni Hidayat, S.Kom, M.Kom.','TF103-25']]],['Rabu',[['18.30','20.00','Kalkulus','B3.1','3','Andika Nugraha Firmansyah, S.Pd','TF102-25'],['20.00','21.00','B. Inggris','A3.1','2','Muhammad Ivan Fauzi, S.Pd., M.Li.','IS111-25']]],['Kamis',[['18.30','19.30','Pancasila','B3.1','2','Muhammad Nuskan Abdi, S.E., M.M.','NS112-25']]],['Jumat',[['18.30','19.30','Ke-NU-an','B3.1','2','Labib Maimun, M.Pd.','IS113-25']]]];
function jadwal(){var o='<div style="display:flex;align-items:center;gap:var(--sp-2);flex-wrap:wrap">'+DC+'<span style="font-size:var(--text-label);color:var(--color-text-secondary)">T.A 2026/2027 Ganjil</span></div>';JD.forEach(function(d){o+='<div style="font-size:var(--text-body);font-weight:700;color:var(--color-text-brand);margin:var(--sp-4) 0 var(--sp-2)">'+d[0]+'</div>';d[1].forEach(function(m){o+='<div class="card" style="padding:var(--sp-4);margin-bottom:var(--sp-2);display:flex;gap:var(--sp-3)"><div style="flex:none;width:52px;font-size:var(--text-body);font-weight:700;line-height:18px">'+m[0]+'<br><span style="color:var(--color-text-secondary);font-weight:400">'+m[1]+'</span></div><div style="flex:1;border-left:1px solid var(--color-border);padding-left:var(--sp-3)"><div style="font-size:var(--text-body);font-weight:600;line-height:20px">'+m[2]+'</div><div style="font-size:var(--text-label);color:var(--color-text-secondary);margin-top:2px">'+m[3]+' · '+m[4]+' SKS</div><div style="font-size:var(--text-label);color:var(--color-text-secondary);margin-top:2px">'+m[5]+'</div><div style="font-size:var(--text-label);color:var(--color-text-secondary);margin-top:2px">Kode MK: '+m[6]+'</div></div></div>'})});return o+'<p style="font-size:var(--text-label);color:var(--color-text-secondary);margin:var(--sp-4) 0 0">Jadwal Prodi TIF/I (Ganjil), T.A 2026/2027.</p>'}
function krs(){var n=0,s=0,r='';JD.forEach(function(d){d[1].forEach(function(m){n++;s+=+m[4];r+='<div class="row"><span style="flex:1">'+m[2]+'</span><span class="chip" style="background:var(--color-surface-brand);color:var(--color-text-brand)">'+m[4]+' SKS</span></div>'})});return '<div style="display:flex;align-items:center;gap:var(--sp-2);flex-wrap:wrap">'+DC+'<span style="font-size:var(--text-label);color:var(--color-text-secondary)">T.A 2026/2027 Ganjil</span></div><div class="card" style="padding:var(--sp-4);margin:var(--sp-3) 0;display:flex;gap:var(--sp-3)"><div style="flex:1"><div style="font-size:var(--text-label);color:var(--color-text-secondary)">Mata Kuliah</div><div style="font-size:var(--text-display);font-weight:700;color:var(--color-text-brand)">'+n+'</div></div><div style="flex:1;border-left:1px solid var(--color-border);padding-left:var(--sp-3)"><div style="font-size:var(--text-label);color:var(--color-text-secondary)">Total SKS</div><div style="font-size:var(--text-display);font-weight:700;color:var(--color-text-brand)">'+s+'</div></div></div><div class="card" style="overflow:hidden">'+r+'</div><p style="font-size:var(--text-label);color:var(--color-text-secondary);margin:var(--sp-4) 0 0">Daftar mata kuliah di atas hanya untuk keperluan simulasi.</p>'}
var GR={'Pengantar Sains dan Teknologi':'A','Fisika Dasar':'B+','Praktikum Fisika Dasar':'A','Dasar Pemrograman':'A','Pengantar Desain User Experience':'A','Kalkulus':'B','B. Inggris':'A','Pancasila':'B+','Ke-NU-an':'A'};
var PT={'A':4,'B+':3.5,'B':3};
function nilai(){var s=0,p=0,r='';JD.forEach(function(d){d[1].forEach(function(m){var g=GR[m[2]];s+=+m[4];p+=PT[g]*m[4];r+='<div class="row"><span style="flex:1">'+m[2]+'<span style="display:block;font-size:var(--text-label);font-weight:400;color:var(--color-text-secondary)">'+m[4]+' SKS · Bobot '+PT[g].toFixed(2)+'</span></span><span class="chip" style="background:var(--color-surface-brand);color:var(--color-text-brand);font-size:var(--text-body)">'+g+'</span></div>'})});return {s:s,i:(p/s).toFixed(2),r:r}}
function hasil(l,t){var n=nilai();return '<div style="display:flex;align-items:center;gap:var(--sp-2);flex-wrap:wrap">'+DC+'<span style="font-size:var(--text-label);color:var(--color-text-secondary)">T.A 2026/2027 Ganjil</span></div><div class="card" style="padding:var(--sp-4);margin:var(--sp-3) 0;display:flex;gap:var(--sp-3)"><div style="flex:1"><div style="font-size:var(--text-label);color:var(--color-text-secondary)">'+l+'</div><div style="font-size:var(--text-display);font-weight:700;color:var(--color-text-brand)">'+n.i+'</div></div><div style="flex:1;border-left:1px solid var(--color-border);padding-left:var(--sp-3)"><div style="font-size:var(--text-label);color:var(--color-text-secondary)">Total SKS</div><div style="font-size:var(--text-display);font-weight:700;color:var(--color-text-brand)">'+n.s+'</div></div></div><div class="card" style="overflow:hidden">'+n.r+'</div><p style="font-size:var(--text-label);color:var(--color-text-secondary);margin:var(--sp-4) 0 0">'+t+'</p>'}
var HDR={};
/* ===== SIMITNU SYNC (modul sama di Mobile & Layar Dosen) =====
   SYNC_URL kosong  : sinkron otomatis antar tab/jendela di browser & alamat situs yang sama (uji coba).
   SYNC_URL diisi   : sinkron lintas perangkat lewat server (lihat protokol di penjelasan). */
var SYNC=(function(){
var K='simitnu_absen_v1',ls=[],ch=null,DB=null;
try{ch=new BroadcastChannel('simitnu-absen')}catch(e){}
function baca(){try{var d=JSON.parse(localStorage.getItem(K));if(d&&d.hadir)return d}catch(e){}return{sesi:null,hadir:{}}}
function tulis(d){try{localStorage.setItem(K,JSON.stringify(d))}catch(e){}if(ch)try{ch.postMessage(1)}catch(e){}}
function ubah(){var d=baca();ls.forEach(function(f){try{f(d)}catch(e){}})}
function rid(k,i,n){return k+'_'+i+'_'+n}
function ref(p){try{return DB.doc(p)}catch(e){return null}}
function sim(fn){var r=fn();if(r&&r.catch)r.catch(function(){})}
window.addEventListener('storage',function(e){if(e.key===K)ubah()});
if(ch)ch.onmessage=ubah;
function getDb(){var F=window.FIREBASE_CONFIG;
if(F&&F.apiKey&&F.projectId)return new Promise(function(ok,no){function ld(u,cb){var x=document.createElement('script');x.src=u;x.onload=cb;x.onerror=no;document.head.appendChild(x)}
ld('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js',function(){ld('https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js',function(){try{firebase.initializeApp(F);ok(firebase.firestore())}catch(e){no(e)}})})});
if(window.claude&&claude.use)return claude.use('db');return Promise.reject()}
var READY=Promise.resolve();
try{READY=getDb().then(function(db){if(!db)return;DB=db;
db.collection('hadir').onSnapshot(function(s){if(s.metadata&&s.metadata.fromCache)return;var d=baca(),h={};
s.docs.forEach(function(x){var v=x.data()||{};if(!v.kode||!v.nim)return;var k=v.kode+'|'+v.iso;h[k]=h[k]||{};h[k][v.nim]={nama:v.nama,jam:v.jam,via:v.via||'scan'}});
d.hadir=h;tulis(d);ubah()},function(){});
db.doc('sesi/aktif').onSnapshot(function(x){if(x.metadata&&x.metadata.fromCache&&!x.exists)return;var v=x.exists?x.data():null;if(!v)return;var d=baca();if(JSON.stringify(d.sesi)===JSON.stringify({kode:v.kode,iso:v.iso,jam:v.jam}))return;d.sesi={kode:v.kode,iso:v.iso,jam:v.jam};tulis(d);ubah()},function(){});
ubah()}).catch(function(){})}catch(e){}
var TTL=120000,CFG=!!(window.FIREBASE_CONFIG&&FIREBASE_CONFIG.apiKey);
function kp(k){return 'sesi/akun_'+k}
function kl(k){return 'kunci_simitnu_'+k}
function kerr(e){var m=new Error('Gagal memeriksa sesi di server'+(e&&(e.code||e.message)?' ('+(e.code||e.message)+')':'')+'. Coba lagi.');m.kunci=1;return m}
function krd(k){if(DB){var d=DB.doc(kp(k));if(d.get)return d.get({source:'server'}).then(function(x){return x.exists?x.data():null});return new Promise(function(ok,no){var u=d.onSnapshot(function(x){try{u()}catch(e){}ok(x.exists?x.data():null)},no)})}
try{return Promise.resolve(JSON.parse(localStorage.getItem(kl(k))))}catch(e){return Promise.resolve(null)}}
function kwr(k,v){if(DB)return DB.doc(kp(k)).set(v);try{localStorage.setItem(kl(k),JSON.stringify(v))}catch(e){}return Promise.resolve()}
function kdl(k){if(DB)return DB.doc(kp(k)).delete();try{localStorage.removeItem(kl(k))}catch(e){}return Promise.resolve()}
function ksiap(){return Promise.race([READY,new Promise(function(ok){setTimeout(ok,8000)})]).then(function(){if(CFG&&!DB)throw kerr({message:'server belum siap'})})}
/* Kunci sesi: satu akun hanya aktif di satu perangkat. Disimpan di Firestore (sesi/akun_<id>), diperbarui tiap 15 dtk; basi bila 120 dtk tanpa denyut. */
var kunci={
ambil:function(k,sid,dev){return ksiap().then(function(){var now=Date.now();
 if(DB&&DB.runTransaction){var r=DB.doc(kp(k));return DB.runTransaction(function(t){return t.get(r).then(function(x){var c=x.exists?x.data():null;if(c&&c.sid!==sid&&now-c.t<TTL)return {ok:false,dev:c.dev||'perangkat lain'};t.set(r,{sid:sid,dev:dev,t:now});return {ok:true}})}).catch(function(e){throw kerr(e)})}
 return krd(k).then(function(c){if(c&&c.sid!==sid&&now-c.t<TTL)return {ok:false,dev:c.dev||'perangkat lain'};return kwr(k,{sid:sid,dev:dev,t:now}).then(function(){return {ok:true}})}).catch(function(e){throw kerr(e)})})},
denyut:function(k,sid){return krd(k).then(function(c){if(c&&c.sid!==sid)return {ok:false};return kwr(k,{sid:sid,dev:c?c.dev:'',t:Date.now()}).then(function(){return {ok:true}})}).catch(function(){return {ok:true}})},
lepas:function(k,sid){return krd(k).then(function(c){if(c&&c.sid===sid)return kdl(k)}).catch(function(){})},
lepasSync:function(k,sid){try{var c=JSON.parse(localStorage.getItem(kl(k)));if(c&&c.sid===sid)localStorage.removeItem(kl(k))}catch(e){}if(DB)try{DB.doc(kp(k)).delete()}catch(e){}}
};
/* Foto profil di server. ambil: '' = belum ada, undefined = server tidak dipakai. */
var batas=function(p){return Promise.race([p,new Promise(function(o,no){setTimeout(no,10000)})])};
var foto={
ambil:function(id){return ksiap().then(function(){if(!DB)return;var r=DB.doc('foto/'+id);if(!r.get)return;return batas(r.get({source:'server'})).then(function(x){var v=x.exists&&x.data();return v&&/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(v.data)?v.data:''})})},
tulis:function(id,data){return ksiap().then(function(){if(!DB)return true;var r=DB.doc('foto/'+id);return batas(data?r.set({data:data,t:Date.now()}):r.delete()).then(function(){return true})}).catch(function(){return false})}
};
/* Kata sandi di server (sandi/<nim>), supaya berlaku di semua perangkat. Selalu dibaca dari server, bukan cache. */
var sandi={
ambil:function(id){return ksiap().then(function(){
 if(!DB)return JSON.parse(localStorage.getItem('akun_sandi_'+id));
 var r=DB.doc('sandi/'+id);
 if(r.get)return batas(r.get({source:'server'})).then(function(x){return x.exists?x.data():null});
 return batas(new Promise(function(ok,no){var u=r.onSnapshot(function(x){try{u()}catch(e){}ok(x.exists?x.data():null)},no)}))})},
tulis:function(id,v){return ksiap().then(function(){
 if(!DB){localStorage.setItem('akun_sandi_'+id,JSON.stringify(v));return}
 var r=DB.doc('sandi/'+id);
 /* Transaksi gagal saat offline, jadi tidak ada perubahan yang tertunda diam-diam. */
 return batas(DB.runTransaction?DB.runTransaction(function(t){return t.get(r).then(function(){t.set(r,v)})}):r.set(v))})}
};
return{
kunci:kunci,
sandi:sandi,
foto:foto,
mode:function(){return DB?'server':'lokal'},
baca:baca,
pantau:function(f){ls.push(f)},
bukaSesi:function(s){var d=baca(),o=d.sesi;if(o&&o.kode===s.kode&&o.iso===s.iso&&o.jam===s.jam)return;d.sesi=s;tulis(d);if(DB){var r=ref('sesi/aktif');if(r)sim(function(){return r.set({kode:s.kode,iso:s.iso,jam:s.jam})})}ubah()},
kirim:function(kode,iso,nim,nama,jam,via){var d=baca(),k=kode+'|'+iso;d.hadir[k]=d.hadir[k]||{};if(d.hadir[k][nim])return;via=via||'scan';d.hadir[k][nim]={nama:nama,jam:jam,via:via};tulis(d);if(DB){var r=ref('hadir/'+rid(kode,iso,nim));if(r)sim(function(){return r.set({kode:kode,iso:iso,nim:nim,nama:nama,jam:jam,via:via})})}ubah()},
batal:function(kode,iso,nim){var d=baca(),k=kode+'|'+iso;if(d.hadir[k])delete d.hadir[k][nim];tulis(d);if(DB){var r=ref('hadir/'+rid(kode,iso,nim));if(r)sim(function(){return r.delete()})}ubah()}
}})();

function wib(){return new Date(Date.now()+7*36e5)}
function mnt(t){var a=t.split('.');return a[0]*60+ +a[1]}
function hariIni(t){
var H=['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'],B=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
var w=t.getUTCDay(),now=t.getUTCHours()*60+t.getUTCMinutes(),jam=('0'+t.getUTCHours()).slice(-2)+'.'+('0'+t.getUTCMinutes()).slice(-2)+'.'+('0'+t.getUTCSeconds()).slice(-2),mn=t.getUTCMinutes();
var d=JD.filter(function(x){return x[0]===H[w]})[0],ls=d?d[1]:[];
var akt=ls.filter(function(m){return now<mnt(m[1])})[0]||null;
var nx=null;for(var k=1;k<=7&&!nx;k++){var z=JD.filter(function(x){return x[0]===H[(w+k)%7]})[0];if(z)nx={h:k===1?'Besok, '+z[0]:z[0],m:z[1][0]}}
return {tgl:H[w]+', '+t.getUTCDate()+' '+B[t.getUTCMonth()]+' '+t.getUTCFullYear(),iso:t.toISOString().slice(0,10),jam:jam,mn:mn,now:now,ls:ls,akt:akt,nx:nx}}
var JMN=-1;
function jhi(){var e=document.getElementById('jhi');if(!e)return;var x=hariIni(wib()),mu='font-size:var(--text-label);color:var(--color-text-secondary)';
var o='<div style="display:flex;justify-content:space-between;align-items:baseline;gap:var(--sp-2)"><h2 style="font-size:var(--text-headline);font-weight:700;margin:0">Jadwal Hari Ini</h2><div id="jhij" style="'+mu+';font-variant-numeric:tabular-nums">'+x.jam+' WIB</div></div><div style="'+mu+';margin-top:2px">'+x.tgl+'</div>';
x.ls.forEach(function(m){var jalan=x.now>=mnt(m[0])&&x.now<mnt(m[1]),usai=x.now>=mnt(m[1]),st=usai?'Selesai':jalan?'Berlangsung':m===x.akt?'Berikutnya':'Nanti',hd=HDR[x.iso+m[0]],pri=jalan||m===x.akt;
o+='<div style="display:flex;gap:var(--sp-3);align-items:flex-start;border-top:1px solid var(--color-border);margin-top:var(--sp-3);padding-top:var(--sp-3)"><div style="flex:1;min-width:0"><div style="'+(pri?'font-size:var(--text-title);font-weight:700;line-height:24px':'font-size:var(--text-body);font-weight:600;line-height:20px')+'">'+m[2]+'</div><div style="'+(pri?'font-size:var(--text-body);font-weight:600;color:var(--color-text-primary)':mu)+'">'+m[0]+'–'+m[1]+' · '+m[3]+(hd?' · <b style="color:var(--color-text-brand)">Hadir '+hd+'</b>':(usai?' · <b style="color:var(--color-feedback-error)">Belum absen</b>':''))+'</div></div><span class="chip" style="flex:none;background:var('+(pri?'--tint':'--line')+');color:var('+(pri?'--gr':'--mu')+')">'+st+'</span></div>'});
if(!x.akt){o+='<div style="font-size:var(--text-body);color:var(--color-text-secondary);margin-top:var(--sp-3)">'+(x.ls.length?'Semua kuliah hari ini sudah selesai.':'Tidak ada kuliah hari ini.')+(x.nx?'<br>Berikutnya: <b style="color:var(--color-text-primary)">'+x.nx.m[2]+'</b> · '+x.nx.h+' '+x.nx.m[0]+' · '+x.nx.m[3]:'')+'</div>'}
JMN=x.mn;e.innerHTML=o}
function jtick(){var e=document.getElementById('jhij');if(!e)return;var x=hariIni(wib());if(x.mn!==JMN){jhi();return}e.textContent=x.jam+' WIB'}
function absen(){var x=hariIni(wib());if(!x.akt){toast('Tidak ada kelas yang bisa diabsen saat ini.');return}var k=x.iso+x.akt[0];if(HDR[k]){toast('Kamu sudah absen untuk mata kuliah ini, pukul '+HDR[k]+' WIB.');return}HDR[k]=x.jam;SYNC.kirim(x.akt[6],x.iso,KTM.nim,KTM.nama,x.jam);jhi();toast('Presensi '+x.akt[2]+' tercatat Hadir pukul '+x.jam+' WIB dan terkirim ke dosen.');return x.jam}

var SC={s:null,t:null,det:null,busy:false,last:0,perm:'unknown'};
function scanDlgClose(){var d=document.getElementById('scdlg');if(d)d.remove()}
function scanDialog(){if(document.getElementById('scdlg'))return;var a=document.querySelector('.app');if(!a)return;var d=document.createElement('div');d.id='scdlg';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-labelledby','scdt');
d.style.cssText='position:absolute;inset:0;z-index:60;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:var(--sp-5)';
d.innerHTML='<div style="width:100%;max-width:320px;background:var(--color-surface);color:var(--color-text-primary);border-radius:var(--r-md);overflow:hidden;box-shadow:0 12px 40px rgba(0,0,0,.4)">'
+'<div style="background:var(--brand);height:84px;display:flex;align-items:center;justify-content:center;color:#fff"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg></div>'
+'<div style="padding:var(--sp-5) var(--sp-5) var(--sp-2)"><div id="scdt" style="font-size:var(--text-title);line-height:24px;font-weight:600">Untuk memindai kode QR dosen dan absen, izinkan SIMITNU untuk mengakses kamera Anda.</div></div>'
+'<div style="display:flex;justify-content:flex-end;gap:var(--sp-2);padding:var(--sp-2) var(--sp-3) var(--sp-3)"><button id="scnanti" type="button" style="min-height:44px;padding:0 var(--sp-4);border:0;background:none;color:var(--color-text-brand);font-weight:700;font-size:var(--text-title);font-family:inherit;cursor:pointer">Nanti</button><button id="sclanjut" type="button" style="min-height:44px;padding:0 var(--sp-4);border:0;background:none;color:var(--color-text-brand);font-weight:700;font-size:var(--text-title);font-family:inherit;cursor:pointer">Lanjut</button></div></div>';
a.appendChild(d);
document.getElementById('scnanti').onclick=function(){scanDlgClose();scst('Izin kamera ditunda. Ketuk area kamera kapan saja untuk scan.')};
document.getElementById('sclanjut').onclick=function(){scanDlgClose();scanStart()};
document.getElementById('sclanjut').focus()}
document.addEventListener('keydown',function(e){if(e.key==='Escape')scanDlgClose()});
function scanAsk(){if(SC.s)return;if(SC.perm==='granted')scanStart();else if(SC.perm==='denied'){scanStart()}else scanDialog()}
function scst(m,c){var e=document.getElementById('scst');if(e){e.textContent=m;e.style.color=c||'var(--color-text-secondary)'}}
function scanStop(){clearInterval(SC.t);SC.t=null;SC.busy=false;if(SC.s){SC.s.getTracks().forEach(function(k){k.stop()});SC.s=null}
var v=document.getElementById('camv');if(v){try{v.pause()}catch(e){}v.srcObject=null;v.style.display='none'}
var p=document.getElementById('camph');if(p){p.style.display='flex';p.textContent='Ketuk area ini untuk memindai'}var l=document.getElementById('camline');if(l)l.style.display='none';}
var SES=null,SOFF=0;
function sesX(){return hariIni(new Date(Date.now()+SOFF+7*36e5))}
function dtk(t){var a=t.split('.');return a[0]*3600+a[1]*60+ +a[2]}
function wkAbsen(j){var n=dtk(j)+900,p=function(v){return ('0'+v).slice(-2)};return 'Mulai <b>'+j+'</b> WIB, selesai <b>'+p(Math.floor(n/3600)%24)+'.'+p(Math.floor(n%3600/60))+'.'+p(n%60)+'</b> WIB'}
function sesTutup(j){var n=dtk(j)+900,p=function(v){return ('0'+v).slice(-2)};return p(Math.floor(n/3600)%24)+'.'+p(Math.floor(n%3600/60))}
function qrSvg(t,px){var M=qrMake(t);if(!M)return '';var n=M.length,q=4,o='';for(var y=0;y<n;y++)for(var x=0;x<n;x++)if(M[y][x])o+='<rect x="'+(x+q)+'" y="'+(y+q)+'" width="1.02" height="1.02"/>';return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+(n+2*q)+' '+(n+2*q)+'" width="'+px+'" height="'+px+'" role="img" aria-label="Kode QR absen dosen" shape-rendering="crispEdges" style="display:block;max-width:100%;height:auto;background:#fff;border-radius:var(--r-sm)"><rect width="100%" height="100%" fill="#fff"/><g fill="#000">'+o+'</g></svg>'}
var CDT=null;
function cdAktif(){var x=sesX(),now=dtk(x.jam);
if(SES){var sisa=900-(now-dtk(SES.jam));return {mk:SES.mk,sisa:sisa,jam:SES.jam}}
var r=null;x.ls.forEach(function(m){var st=mnt(m[0])*60,sisa=st+900-now;if(!r&&now>=st&&sisa>0)r={mk:m[2],sisa:sisa,jam:m[0]+'.00'}});return r}
function cdTick(){var e=document.getElementById('cd');if(!e){clearInterval(CDT);return}var a=cdAktif(),p=function(v){return ('0'+v).slice(-2)};
if(!a){e.innerHTML='<b>Belum ada absen yang dibuka</b><br>Hitung mundur muncul saat kelas dimulai.';e.style.borderColor='var(--color-border)';return}
if(a.sisa<=0){e.innerHTML='<b style="color:var(--color-feedback-error)">Absen ditutup</b><br>'+a.mk+'<div style="font-size:var(--text-body);margin-top:var(--sp-2)">'+wkAbsen(a.jam)+'</div>';e.style.borderColor='var(--color-feedback-error)';return}
var k=a.sisa<180;e.style.borderColor=k?'var(--color-feedback-error)':'var(--color-text-brand)';
e.innerHTML='<div style="font-size:var(--text-label);color:var(--color-text-secondary)">Absen dibuka: <b>'+a.mk+'</b></div><div style="font-size:var(--text-display);font-weight:800;font-variant-numeric:tabular-nums;color:var('+(k?'--rd':'--gr')+')">'+p(Math.floor(a.sisa/60))+':'+p(a.sisa%60)+'</div><div style="font-size:var(--text-label);color:var(--color-text-secondary)">Sisa waktu absen</div><div style="font-size:var(--text-body);margin-top:var(--sp-2)">'+wkAbsen(a.jam)+'</div>'}
function sesInfo(){cdTick();var e=document.getElementById('sesinfo');if(!e)return;e.innerHTML=SES?'Sesi dosen: <b>'+SES.mk+'</b><br>Dibuka '+SES.jam.slice(0,5)+', ditutup '+sesTutup(SES.jam)+' WIB (15 menit)<br><div style="margin-top:var(--sp-3);display:flex;justify-content:center">'+qrSvg(SES.qr,220)+'</div>':'Belum ada sesi. Dosen membuka absen dengan menampilkan kode QR.'}
function scanHit(val,ph){if(!SC.s&&!ph)return;val=String(val||'').trim();var P=val.split('|');
if(P[0]==='SIMITNU-ABSEN'&&P.length===4){scanStop();if(navigator.vibrate)navigator.vibrate(80);var x=sesX(),m=null;JD.forEach(function(d){d[1].forEach(function(c){if(c[6]===P[1])m=c})});
if(!m){scst('Kode QR tidak dikenali sebagai kelas kamu.','var(--color-feedback-error)');return}
if(P[2]!==x.iso){scst('Kode QR sudah kedaluwarsa (bukan untuk hari ini).','var(--color-feedback-error)');return}
var sel=dtk(x.jam)-dtk(P[3]);
if(sel<0){scst('Kode QR belum berlaku.','var(--color-feedback-error)');return}
if(sel>900){scst('Absen ditutup. Batas absen 15 menit sejak dosen membuka sesi pukul '+P[3].slice(0,5)+' WIB.','var(--color-feedback-error)');toast('Absen ditutup, waktu 15 menit habis.');return}
var k=x.iso+m[0];if(HDR[k]){scst('Kamu sudah absen untuk '+m[2]+' pukul '+HDR[k]+' WIB.','var(--color-text-brand)');toast('Kamu sudah absen untuk mata kuliah ini.');return}
HDR[k]=x.jam;SYNC.kirim(m[6],P[2],KTM.nim,KTM.nama,x.jam);jhi();scst('Presensi '+m[2]+' tercatat Hadir pukul '+x.jam+' WIB dan otomatis masuk ke layar dosen.','var(--color-text-brand)');toast('Presensi '+m[2]+' tercatat dan terkirim ke dosen.')}
else if(/^\d{6,}$/.test(val)){scst('KTM tidak dipakai untuk absen. Scan kode QR yang ditampilkan dosen.','var(--color-feedback-error)')}
else if(Date.now()-SC.last>2500){SC.last=Date.now();scst('Kode QR ini bukan kode absen dosen.','var(--color-feedback-error)')}}
function scanZXLoad(cb){if(window.ZXing){cb(true);return}var e=document.createElement('script');e.src='https://cdn.jsdelivr.net/npm/@zxing/library@0.21.3/umd/index.min.js';e.onload=function(){cb(true)};e.onerror=function(){cb(false)};document.head.appendChild(e)}
function scanFoto(file){if(!file)return;scanStop();scst('Membaca kode QR dari foto...');var u=URL.createObjectURL(file),im=new Image();
var gagal=function(m){scst(m||'Kode QR tidak terbaca. Foto lebih dekat dan terang, dengan kode QR memenuhi bingkai, lalu coba lagi.','var(--color-feedback-error)')};
im.onerror=function(){URL.revokeObjectURL(u);gagal('Foto tidak bisa dibuka. Coba ambil foto lagi.')};
im.onload=function(){URL.revokeObjectURL(u);var k=Math.min(1,1600/Math.max(im.width,im.height)),cv=document.createElement('canvas');cv.width=Math.round(im.width*k);cv.height=Math.round(im.height*k);cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);
var zx=function(){scanZXLoad(function(ok){if(!ok){gagal('Pemindai gagal dimuat (perlu internet). Gunakan tombol simulasi.');return}var Z=window.ZXing,h=new Map();h.set(Z.DecodeHintType.POSSIBLE_FORMATS,[Z.BarcodeFormat.QR_CODE,Z.BarcodeFormat.CODE_128]);h.set(Z.DecodeHintType.TRY_HARDER,true);
try{var r=new Z.MultiFormatReader().decode(new Z.BinaryBitmap(new Z.HybridBinarizer(new Z.HTMLCanvasElementLuminanceSource(cv))),h);scanHit(r.getText(),true)}catch(e){gagal()}})};
if(window.BarcodeDetector){try{new BarcodeDetector({formats:['qr_code']}).detect(cv).then(function(r){if(r&&r.length)scanHit(r[0].rawValue,true);else zx()}).catch(zx)}catch(e){zx()}}else zx()};im.src=u}
function scanZX(){scst('Menyiapkan pemindai...');
function go(){if(!SC.s)return;var v=document.getElementById('camv'),cv=document.createElement('canvas'),cx=cv.getContext('2d',{willReadFrequently:true}),Z=window.ZXing,rd=new Z.MultiFormatReader(),h=new Map();
h.set(Z.DecodeHintType.POSSIBLE_FORMATS,[Z.BarcodeFormat.QR_CODE,Z.BarcodeFormat.CODE_128]);h.set(Z.DecodeHintType.TRY_HARDER,true);
scst('Arahkan kamera ke kode QR dosen...');
SC.t=setInterval(function(){if(!SC.s||v.readyState<2||!v.videoWidth)return;var k=Math.min(1,960/v.videoWidth);cv.width=Math.round(v.videoWidth*k);cv.height=Math.round(v.videoHeight*k);cx.drawImage(v,0,0,cv.width,cv.height);
try{var r=rd.decode(new Z.BinaryBitmap(new Z.HybridBinarizer(new Z.HTMLCanvasElementLuminanceSource(cv))),h);scanHit(r.getText())}catch(e){}},200)}
if(window.ZXing){go();return}
var s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/@zxing/library@0.21.3/umd/index.min.js';s.onload=go;s.onerror=function(){scst('Pemindai gagal dimuat (perlu internet). Gunakan tombol simulasi.','var(--color-feedback-error)')};document.head.appendChild(s)}
function scanBegin(){if(!SC.s)return;
if(window.BarcodeDetector){var want=['qr_code','code_128','ean_13'];
Promise.resolve(BarcodeDetector.getSupportedFormats?BarcodeDetector.getSupportedFormats():want).then(function(sf){var f=want.filter(function(x){return sf.indexOf(x)>=0});if(f.indexOf('qr_code')<0)throw 0;SC.det=new BarcodeDetector({formats:f});
scst('Arahkan kamera ke kode QR dosen...');var v=document.getElementById('camv');
SC.t=setInterval(function(){if(SC.busy||!SC.s||v.readyState<2)return;SC.busy=true;SC.det.detect(v).then(function(r){SC.busy=false;if(r&&r.length)scanHit(r[0].rawValue)}).catch(function(){SC.busy=false})},250)}).catch(scanZX)}
else scanZX()}
function scanStart(){if(SC.s)return;
if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){scst('Kamera tidak tersedia di browser ini. Buka lewat HTTPS dengan Chrome/Safari terbaru, atau pakai tombol simulasi.','var(--color-feedback-error)');return}
scst('Membuka kamera...');
navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1280},height:{ideal:720}},audio:false}).then(function(s){
var v=document.getElementById('camv');if(location.hash!=='#scan'||!v){s.getTracks().forEach(function(k){k.stop()});return}
SC.perm='granted';SC.s=s;v.srcObject=s;v.style.display='block';document.getElementById('camph').style.display='none';document.getElementById('camline').style.display='block';
return Promise.resolve(v.play()).catch(function(){}).then(scanBegin)}).catch(function(e){var n=e&&e.name;
scst(n==='NotAllowedError'||n==='SecurityError'?'Izin kamera ditolak. Aktifkan izin kamera di pengaturan browser, lalu tekan Buka Kamera.':n==='NotFoundError'?'Kamera tidak ditemukan di perangkat ini.':'Kamera tidak bisa dibuka. Pastikan tidak dipakai aplikasi lain.','var(--color-feedback-error)');if(n==='NotAllowedError'||n==='SecurityError'){SC.perm='denied';scanPrompt('denied')}})}
function scanPrompt(st){var p=document.getElementById('camph');if(!p)return;
if(st==='denied'){p.innerHTML='<div><div style="font-weight:700;color:#fff;margin-bottom:var(--sp-2)">Kamera diblokir di browser ini</div>Pakai tombol <b>Ambil Foto Kode QR Dosen</b> di bawah. Atau buka file ini lewat Chrome (bukan dari WhatsApp), lalu izinkan kamera.</div>';scst('Kamera diblokir. Pakai Ambil Foto Kode QR Dosen, atau buka lewat Chrome.','var(--color-feedback-error)');return}
p.innerHTML='<div><div style="font-weight:700;color:#fff;font-size:var(--text-title);margin-bottom:var(--sp-2)">Izinkan akses kamera?</div><div style="margin-bottom:var(--sp-4);line-height:18px">Kamera dipakai untuk memindai kode QR dosen saat absen.</div><button id="camizin" class="cta" type="button" style="min-height:44px;font-size:var(--text-body);padding:0 var(--sp-5);width:auto;margin:0 auto;background:var(--color-accent);color:var(--color-on-accent)">Izinkan Kamera</button></div>';
document.getElementById('camizin').onclick=scanAsk;scst('Ketuk Izinkan Kamera, lalu pilih Izinkan di kotak browser.')}
function scanBind(){var w=document.getElementById('camwrap');if(!w)return;var cf=document.getElementById('camfile'),cb=document.getElementById('camfoto');if(cb&&cf){cb.onclick=function(){cf.click()};cf.onchange=function(){var f=cf.files&&cf.files[0];cf.value='';scanFoto(f)}};w.style.cursor='pointer';w.onclick=function(){if(!SC.s&&!document.getElementById('camizin'))scanAsk()};
if(navigator.permissions&&navigator.permissions.query){navigator.permissions.query({name:'camera'}).then(function(r){SC.perm=r.state;if(r.state==='granted')scanStart();else if(r.state==='denied')scanStart();else{scanPrompt(r.state);scanDialog()}}).catch(function(){SC.perm='unknown';scanPrompt('prompt');scanDialog()})}else{SC.perm='unknown';scanPrompt('prompt');scanDialog()}}
document.addEventListener('visibilitychange',function(){if(document.hidden&&SC.s){scanStop();scst('Kamera dimatikan karena aplikasi ditinggalkan.')}});
function bl(){return document.querySelector('.app').classList.contains('blur')}
function toast(t){var e=document.getElementById('toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(function(){e.classList.remove('on')},2400)}

/* ===== Catatan Desain & Uji (berdasarkan materi Hierarki Visual) ===== */
var FCT={on:false,t0:0,k:0,res:[],fs:[]};
var FCK=[['Temukan jam dan ruang kuliah berikutnya','#jhi'],['Cari pengumuman akademik','a[href="#pengumuman"]'],['Lakukan absensi kuliah sekarang','nav a[data-n="scan"]']];
function auEsc(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function auTier(t){var m={Primary:'background:var(--color-action-primary);color:#fff',Secondary:'background:var(--color-surface-brand);color:var(--color-text-brand)',Tertiary:'background:var(--color-border);color:var(--color-text-secondary)'};return '<span class="chip" style="flex:none;'+m[t]+'">'+t.toUpperCase()+'</span>'}
function auRow(a,b,c){return '<li style="display:flex;gap:var(--sp-3);align-items:flex-start;border-top:1px solid var(--color-border);padding:var(--sp-3) 0"><div style="flex:1;min-width:0"><div style="font-size:var(--text-body);font-weight:700">'+a+'</div><div style="font-size:var(--text-label);color:var(--color-text-secondary);margin-top:2px">'+b+'</div></div>'+c+'</li>'}
function auHasil(){var o='';
 if(FCT.res.length){o+='<ul style="list-style:none;margin:0;padding:0">'+FCT.res.map(function(r){return auRow(auEsc(r.t),'Ketukan pertama: '+auEsc(r.lb)+' · '+(r.ms/1000).toFixed(1)+' dtk','<span class="chip" style="flex:none;background:var('+(r.ok?'--tint':'--line')+');color:var('+(r.ok?'--gr':'--rd')+')">'+(r.ok?'BENAR':'SALAH')+'</span>')}).join('')+'</ul>'}
 else o+='<p style="font-size:var(--text-label);color:var(--color-text-secondary);margin:0">Belum ada hasil First-Click.</p>';
 if(FCT.fs.length){o+='<ul style="list-style:none;margin:var(--sp-3) 0 0;padding:0">'+FCT.fs.map(function(t,i){return auRow('Five-Second #'+(i+1),auEsc(t),'')}).join('')+'</ul>'}
 return o}
function auditPage(){
 var P=[['Jadwal Kuliah Hari Ini','Tujuan utama pembukaan portal · kartu pertama, judul 20 px','Primary'],['Jam &amp; Ruang Kuliah','Penentu waktu dan lokasi · 14 px tebal, warna teks utama','Primary'],['Jadwal Berikutnya','Persiapan sesi lanjutan · kelas &quot;Nanti&quot; 14 px, keterangan 12 px','Secondary'],['Pengumuman Akademik','Pembaruan administrasi · baris ringkas di bawah jadwal','Secondary'],['IPK &amp; Profil Mahasiswa','Di luar tugas mendesak harian · 20 px netral, di bagian bawah','Tertiary']];
 var V=[['Ukuran &amp; Skala','5 peran huruf; jadwal 20 px vs label 12 px'],['Kontras','Teks utama 17:1, sekunder 5,9:1; fokus keyboard 2 warna'],['Warna','Hijau = aksi, emas = satu aksen (Scan Absen); status selalu disertai teks'],['Tipografi','Label 12, Body 14, Title 16, Headline 20, Display 32'],['Posisi','Jadwal di paling atas; urutan DOM = urutan visual'],['Whitespace','16 px antar kartu, 32 px antar tingkat prioritas'],['Grouping','Jam dan ruang menempel pada nama mata kuliah'],['Alignment','Tepi kiri 16 px konsisten; grid 4 kolom']];
 var T=function(a,b){return '<button class="cta" type="button" '+a+' style="min-height:48px;margin-top:var(--sp-2);background:var(--color-surface-brand);color:var(--color-text-brand);font-size:var(--text-body)">'+b+'</button>'};
 return '<p style="font-size:var(--text-body);color:var(--color-text-secondary);margin:0 0 var(--sp-3)">Ringkasan penerapan materi Hierarki Visual (Husni Hidayat, M.Kom.) pada prototipe ini.</p>'
 +'<div class="card" style="padding:var(--sp-4);margin-bottom:var(--sp-3)"><h2 style="font-size:var(--text-title);font-weight:700;margin:0 0 var(--sp-2)">Prioritas konten Beranda</h2><ul style="list-style:none;margin:0;padding:0">'+P.map(function(r){return auRow(r[0],r[1],auTier(r[2]))}).join('')+'</ul></div>'
 +'<div class="card" style="padding:var(--sp-4);margin-bottom:var(--sp-3)"><h2 style="font-size:var(--text-title);font-weight:700;margin:0 0 var(--sp-2)">Delapan variabel hierarki</h2><ol style="list-style:none;margin:0;padding:0">'+V.map(function(r,i){return auRow((i+1)+'. '+r[0],r[1],'')}).join('')+'</ol></div>'
 +'<div class="card" style="padding:var(--sp-4);margin-bottom:var(--sp-3)"><h2 style="font-size:var(--text-title);font-weight:700;margin:0 0 var(--sp-2)">Mode uji</h2><p style="font-size:var(--text-label);color:var(--color-text-secondary);margin:0">Squint Test: buramkan layar lalu lihat apa yang masih menonjol. Skala abu-abu: cek apakah makna tidak bergantung pada warna (WCAG 1.4.1).</p>'
 +T('id="blur2" aria-pressed="'+bl()+'"','Squint / Blur Test ('+(bl()?'nyala':'mati')+')')+T('id="grayb" aria-pressed="'+document.querySelector('.app').classList.contains('gray')+'"','Skala abu-abu ('+(document.querySelector('.app').classList.contains('gray')?'nyala':'mati')+')')
 +'<p style="font-size:var(--text-label);color:var(--color-text-secondary);margin:var(--sp-3) 0 0">First-Click Test: Beranda dibuka, ketukan pertama dicatat.</p>'
 +FCK.map(function(k,i){return T('data-fc="'+i+'"',(i+1)+'. '+k[0])}).join('')
 +'<p style="font-size:var(--text-label);color:var(--color-text-secondary);margin:var(--sp-3) 0 0">Five-Second Test: Beranda tampil 5 detik, lalu tulis apa yang diingat.</p>'+T('id="fsgo"','Mulai Five-Second Test')+'</div>'
 +'<div class="card" style="padding:var(--sp-4)"><h2 style="font-size:var(--text-title);font-weight:700;margin:0 0 var(--sp-2)">Hasil uji (sesi ini)</h2>'+auHasil()+'</div>'}
function fcBar(on,t){var a=document.querySelector('.app'),b=document.getElementById('fcbar');if(b)b.remove();if(!on)return;b=document.createElement('div');b.id='fcbar';b.setAttribute('role','status');b.style.cssText='position:absolute;left:var(--sp-3);right:var(--sp-3);top:var(--sp-3);z-index:60;padding:var(--sp-3) var(--sp-4);border-radius:var(--r-sm);background:var(--navy);color:#fff;font-size:var(--text-body);font-weight:700;pointer-events:none';b.textContent='Tugas: '+t;a.appendChild(b)}
function fcRun(i){FCT.k=i;location.hash='#beranda';setTimeout(function(){fcBar(true,FCK[i][0]);FCT.t0=performance.now();FCT.on=true},350)}
document.addEventListener('click',function(e){if(!FCT.on)return;var el=e.target.closest('a,button')||e.target.closest('.card')||e.target,k=FCK[FCT.k];e.preventDefault();e.stopPropagation();FCT.on=false;fcBar(false);
 var lb=el.id==='jhi'?'Kartu Jadwal Hari Ini':(el.getAttribute&&el.getAttribute('aria-label')||el.textContent||'(area kosong)').replace(/\s+/g,' ').trim().slice(0,40);
 FCT.res.push({t:k[0],ok:!!e.target.closest(k[1]),ms:Math.round(performance.now()-FCT.t0),lb:lb});location.hash='#audit'},true);
function fsRun(){location.hash='#beranda';setTimeout(function(){fcBar(true,'amati layar ini selama 5 detik');setTimeout(function(){fcBar(false);fsAsk()},5000)},350)}
function fsAsk(){var a=document.querySelector('.app'),d=document.createElement('div');d.id='fsov';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-labelledby','fsh');d.style.cssText='position:absolute;inset:0;z-index:70;background:var(--color-background);padding:var(--sp-5) var(--sp-4);overflow:auto';
 d.innerHTML='<h2 id="fsh" style="font-size:var(--text-headline);margin:0 0 var(--sp-2)">Waktu habis</h2><label for="fst" style="display:block;font-size:var(--text-body);color:var(--color-text-secondary)">Tulis hal yang kamu ingat dari layar tadi.</label><textarea id="fst" rows="5" style="width:100%;margin-top:var(--sp-2);padding:var(--sp-3);border:1px solid var(--color-border);border-radius:var(--r-sm);background:var(--color-surface);color:var(--color-text-primary);font:inherit;font-size:var(--text-body)"></textarea><button class="cta" id="fss" type="button" style="margin-top:var(--sp-3)">Simpan jawaban</button>';
 a.appendChild(d);document.getElementById('fst').focus();document.getElementById('fss').onclick=function(){FCT.fs.push(document.getElementById('fst').value.trim()||'(kosong)');d.remove();location.hash='#audit'}}
function auBind(){var a=document.querySelector('.app');
 var b=document.getElementById('blur2');if(b)b.onclick=function(){var on=a.classList.toggle('blur');b.setAttribute('aria-pressed',on);b.textContent='Squint / Blur Test ('+(on?'nyala':'mati')+')'};
 var g=document.getElementById('grayb');if(g)g.onclick=function(){var on=a.classList.toggle('gray');g.setAttribute('aria-pressed',on);g.textContent='Skala abu-abu ('+(on?'nyala':'mati')+')'};
 document.querySelectorAll('[data-fc]').forEach(function(x){x.onclick=function(){fcRun(+x.getAttribute('data-fc'))}});
 var f=document.getElementById('fsgo');if(f)f.onclick=fsRun}
function route(){
 if(window.authGate&&authGate()){scanStop();return}
 hdClose();bkClose();scanStop();clearInterval(CDT);scanDlgClose();
 var h=(location.hash||'#beranda').slice(1);
 var b=h==='beranda'?null:build(h);
 if(!b&&h!=='beranda'){h='beranda'}
 document.getElementById('v-beranda').classList.toggle('on',h==='beranda');var fb=document.getElementById('hdfab');if(fb)fb.style.display=h==='beranda'?'flex':'none';
 document.getElementById('v-bar').classList.toggle('on',h!=='beranda');
 if(b){document.getElementById('ttl').textContent=b[0];document.getElementById('body').innerHTML=b[1];var k=document.getElementById('back');k.classList.toggle('on',!!BK[h]);k.setAttribute('href','#'+(BK[h]||'beranda'));var o=document.getElementById('out');if(o)o.onclick=function(){logout()};var bb=document.getElementById('blurb');if(bb)bb.onclick=function(){var on=document.querySelector('.app').classList.toggle('blur');bb.setAttribute('aria-pressed',on);bb.textContent='Mode uji: Blur Test ('+(on?'nyala':'mati')+')'}}
 var a=NV[h]||(h==='beranda'||BK[h]?'beranda':'');if(h.indexOf('info')===0||h==='pengumuman')a='beranda';
 document.querySelectorAll('nav a').forEach(function(e){e.classList.toggle('on',e.getAttribute('data-n')===a);if(e.getAttribute('data-n')===a)e.setAttribute('aria-current','page');else e.removeAttribute('aria-current')});
 document.getElementById('main').scrollTop=0;
 krsBind();evBind();prBind();klBind();spBind();skBind();kkBind();tgBind();auBind();srBind();
 var p=document.getElementById('pindai');if(p)p.onclick=function(){if(!SES){var x=sesX(),m=x.akt||JD[1][1][0];SES={mk:m[2],jam:x.jam,qr:'SIMITNU-ABSEN|'+m[6]+'|'+x.iso+'|'+x.jam}}scanHit(SES.qr,true)};
 sesInfo();clearInterval(CDT);CDT=setInterval(cdTick,1000);scanBind();
 jhi();
}
icons();
var BKK;
function bkOpen(k){BKK=k;document.getElementById('bkt').textContent='Pratinjau Bukti Pelunasan '+TG[k].n.split(' (')[0];document.getElementById('bkv').innerHTML=buktiSVG(k).replace('width="595" height="842"','style="display:block;width:100%;height:auto"');var s=document.getElementById('bksheet');s.style.display='flex';document.getElementById('bkdl').focus()}
function bkClose(){var s=document.getElementById('bksheet');if(s)s.style.display='none'}
(function(){document.getElementById('bkx').onclick=bkClose;document.getElementById('bktutup').onclick=bkClose;document.getElementById('bkdl').onclick=function(){buktiDl(BKK)};var sh=document.getElementById('bksheet');sh.onclick=function(e){if(e.target===sh)bkClose()};document.addEventListener('keydown',function(e){if(e.key==='Escape')bkClose()})})();
function hdOpen(){document.getElementById('hdc').innerHTML=HD.sent?hdDone():hdForm();hdBind();document.getElementById('hdsheet').style.display='flex';var q=document.getElementById('hdd')||document.getElementById('hdweb');if(q)q.focus()}
function hdClose(){document.getElementById('hdsheet').style.display='none'}
(function(){document.getElementById('hdfab').onclick=hdOpen;document.getElementById('hdx').onclick=hdClose;var sh=document.getElementById('hdsheet');sh.onclick=function(e){if(e.target===sh)hdClose()};document.addEventListener('keydown',function(e){if(e.key==='Escape')hdClose()})})();
document.getElementById('kartu').onclick=function(){KJ=kuAuto();location.hash='#kartu'};
(function(){var b=document.getElementById('kartu');if(b&&b.lastChild&&b.lastChild.nodeType===3)b.lastChild.nodeValue='Unduh Kartu '+kuAuto()})();
function hidrat(d){HDR={};var k,p,c=null;for(k in d.hadir){p=k.split('|');JD.forEach(function(dd){dd[1].forEach(function(q){if(q[6]===p[0])c=q})});if(c&&d.hadir[k][KTM.nim])HDR[p[1]+c[0]]=d.hadir[k][KTM.nim].jam}}
function setSesi(d){var s=d.sesi,c=null;if(!s)return;JD.forEach(function(dd){dd[1].forEach(function(q){if(q[6]===s.kode)c=q})});if(!c||s.iso!==sesX().iso)return;SES={mk:c[2],jam:s.jam,qr:'SIMITNU-ABSEN|'+s.kode+'|'+s.iso+'|'+s.jam};if(location.hash==='#scan')try{sesInfo()}catch(e){}}
function sinkron(d){hidrat(d);setSesi(d);try{jhi()}catch(e){}}
SYNC.pantau(sinkron);sinkron(SYNC.baca());
window.addEventListener('hashchange',route);route();
setInterval(jtick,1000);document.addEventListener('visibilitychange',jtick);

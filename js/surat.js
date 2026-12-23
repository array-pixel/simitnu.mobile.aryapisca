/* Surat Masuk. Data per NIM; nanti bisa diganti dengan koleksi "surat" di database. */
var SURAT={'101260004':[{no:'303/S.Ket.D/ITSNU.Pkl/XII/2026',hal:'Surat Keterangan',tgl:'2026-12-21',jam:'08:43',baca:false}]};
var SF={q:'',st:'',a:'',b:'',cari:'',per:10,hal:1,buka:null};
function srData(){return SURAT[KTM.nim]||[]}
function srBaru(){return srData().filter(function(s){return !s.baca}).length}
function srTgl(s){return s.tgl.split('-').reverse().join('-')+' '+s.jam}
function srBadge(){var n=srBaru();return n?' <span class="chip sr-badge">'+n+'</span>':''}
function srList(){
  var d=srData().filter(function(s){var t=(s.no+' '+s.hal).toLowerCase();
    return t.indexOf(SF.q.toLowerCase())>=0&&t.indexOf(SF.cari.toLowerCase())>=0&&(!SF.st||(SF.st==='baru')===!s.baca)&&(!SF.a||s.tgl>=SF.a)&&(!SF.b||s.tgl<=SF.b)});
  var max=Math.max(1,Math.ceil(d.length/SF.per));SF.hal=Math.min(SF.hal,max);
  var i0=(SF.hal-1)*SF.per,isi=d.slice(i0,i0+SF.per);
  var o=isi.map(function(s,i){var k=srData().indexOf(s);
    return '<div class="card sr-item"><div class="sr-atas"><span>No. '+(i0+i+1)+'</span><span class="chip '+(s.baca?'sr-dibaca':'sr-baru')+'">'+(s.baca?'Dibaca':'Baru')+'</span></div><b>'+s.hal+'</b><div class="sr-kecil">'+s.no+'</div><div class="sr-kecil">Terbit: '+srTgl(s)+'</div><button type="button" class="det" data-sr="'+k+'" aria-expanded="'+(SF.buka===k)+'">Lihat Surat</button>'
    +(SF.buka===k?srContoh(s):'')+'</div>'}).join('')||'<div class="card sr-item sr-kecil">Tidak ada surat.</div>';
  return o+'<div class="sr-kecil">Menampilkan '+(d.length?i0+1:0)+' sampai '+(i0+isi.length)+' dari '+d.length+' entri</div><div class="sr-halaman"><button type="button" class="det" data-pg="-1"'+(SF.hal<=1?' disabled':'')+'>Sebelumnya</button><span class="chip sr-baru">'+SF.hal+'</span><button type="button" class="det" data-pg="1"'+(SF.hal>=max?' disabled':'')+'>Selanjutnya</button></div>';
}
function suratPage(){
  function f(l,el){return '<label class="sr-f">'+l+el+'</label>'}
  function op(v,t,c){return '<option value="'+v+'"'+(String(c)===String(v)?' selected':'')+'>'+t+'</option>'}
  return '<div class="card sr-item"><b>Kotak Masuk Surat Masuk</b>'
  +f('Nomor / Perihal','<input id="srq" placeholder="Cari nomor atau perihal..." value="'+SF.q.replace(/"/g,'&quot;')+'">')
  +f('Status Baca','<select id="srst">'+op('','Semua',SF.st)+op('baru','Baru',SF.st)+op('baca','Dibaca',SF.st)+'</select>')
  +'<div class="sr-dua">'+f('Tanggal Mulai','<input type="date" id="sra" value="'+SF.a+'">')+f('Tanggal Selesai','<input type="date" id="srb" value="'+SF.b+'">')+'</div>'
  +'<div class="sr-dua"><button type="button" class="det sr-utama" id="srfil">Filter</button><button type="button" class="det" id="srreset">Atur ulang</button></div></div>'
  +'<div class="sr-dua">'+f('Tampilkan entri','<select id="srper">'+op(10,10,SF.per)+op(25,25,SF.per)+op(50,50,SF.per)+'</select>')+f('Cari','<input id="srcari" type="search">')+'</div>'
  +'<div id="srlist">'+srList()+'</div>';
}
function srBind(){
  var t=document.querySelector('.sr-tile');if(t)t.innerHTML=srBadge();
  var box=document.getElementById('srlist');if(!box)return;
  function $(i){return document.getElementById(i)}
  function ulang(){box.innerHTML=srList()}
  $('srfil').onclick=function(){SF.q=$('srq').value;SF.st=$('srst').value;SF.a=$('sra').value;SF.b=$('srb').value;SF.hal=1;ulang()};
  $('srreset').onclick=function(){SF={q:'',st:'',a:'',b:'',cari:'',per:10,hal:1,buka:null};route()};
  $('srcari').value=SF.cari;$('srcari').oninput=function(){SF.cari=this.value;SF.hal=1;ulang()};
  $('srper').onchange=function(){SF.per=+this.value;SF.hal=1;ulang()};
  box.onclick=function(e){var b=e.target.closest('button');if(!b)return;
    if(b.dataset.pg){SF.hal+=+b.dataset.pg}else{var k=+b.dataset.sr;SF.buka=SF.buka===k?null:k;srData()[k].baca=true}ulang()};
}

/* Contoh isi surat (karangan untuk simulasi, bukan surat asli). */
function srContoh(s){
  return '<div class="sr-surat"><div class="sr-cap">CONTOH — BUKAN SURAT RESMI</div>'
  +'<div class="sr-kop"><b>INSTITUT TEKNOLOGI DAN SAINS<br>NAHDLATUL ULAMA PEKALONGAN</b></div>'
  +'<p class="sr-tengah"><b><u>SURAT KETERANGAN</u></b><br>Nomor: CONTOH/'+s.no.split('/').slice(1).join('/')+'</p>'
  +'<p>Yang bertanda tangan di bawah ini menerangkan bahwa:</p>'
  +'<p>Nama: '+KTM.nama+'<br>NIM: '+KTM.nim+'<br>Program Studi: S1 '+KTM.prodi+'<br>Tahun Akademik: 2026/2027 Ganjil</p>'
  +'<p>adalah benar mahasiswa aktif pada Institut Teknologi dan Sains Nahdlatul Ulama Pekalongan.</p>'
  +'<p>Surat keterangan ini dibuat untuk dipergunakan sebagaimana mestinya.</p>'
  +'<p class="sr-ttd">Pekalongan, 21 Desember 2026<br>Pejabat yang berwenang,<br><br><br>(Nama Pejabat)</p></div>';
}

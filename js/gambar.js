/* Lewat server (http/https): gambar diubah ke data URL agar ikut tampil di KTM/kartu yang diunduh.
   Dibuka langsung dari file: dipakai path biasa. */
function muatGambar(path){
  if(location.protocol==='file:')return path;
  try{
    var x=new XMLHttpRequest();x.open('GET',path,false);x.setRequestHeader('Cache-Control','no-cache');
    x.overrideMimeType('text/plain; charset=x-user-defined');x.send();
    if(x.status!==200)return path;
    var t=x.responseText,b='';for(var i=0;i<t.length;i++)b+=String.fromCharCode(t.charCodeAt(i)&255);
    return 'data:image/'+((/\.(png|webp)/.exec(path)||[0,'jpeg'])[1])+';base64,'+btoa(b);
  }catch(e){return path}
}

/* Coba beberapa format sampai ada file yang terbaca. */
function cariFoto(dasar,selesai){
  var ext=['jpg','jpeg','png','webp'],i=0,v=location.protocol==='file:'?'':'?v='+Date.now();
  (function coba(){
    if(i>=ext.length)return selesai('');
    var p=dasar+'.'+ext[i++]+v,im=new Image();
    im.onload=function(){selesai(muatGambar(p))};im.onerror=coba;im.src=p;
  })();
}

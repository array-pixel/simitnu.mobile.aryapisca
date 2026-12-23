(function(){function bersih(){try{sessionStorage.clear()}catch(e){}try{var d=[];for(var i=0;i<localStorage.length;i++){var n=localStorage.key(i);if(n&&n.indexOf('simitnu')===0)d.push(n)}d.forEach(function(n){localStorage.removeItem(n)})}catch(e){}}
window.addEventListener('pagehide',bersih);
window.addEventListener('pageshow',function(e){if(e.persisted){bersih();location.reload()}});
window.keluarBersih=bersih})();

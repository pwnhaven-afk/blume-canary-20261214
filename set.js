(function(){try{
var m='BLUME-'+Date.now();var b=document.body||document.documentElement;
var out=[];
try{localStorage.setItem('blume_marker',m);out.push('SETLS='+m)}catch(e){out.push('SETLS_ERR='+e.name)}
try{document.cookie='blume_cookie='+m+'; path=/';out.push('SETCOOKIE='+m)}catch(e){out.push('SETCOOKIE_ERR='+e.name)}
out.push('LSKEYS='+JSON.stringify(Object.keys(localStorage||{})));
out.push('COOKIE='+(document.cookie||'(none)'));
b.textContent=out.join(' | ');
}catch(e){try{document.documentElement.textContent='SETERR '+e}catch(x){}}})();

(function(){try{
var b=document.body||document.documentElement;var out=[];
out.push('GETLS='+(function(){try{return localStorage.getItem('blume_marker')||'(none)'}catch(e){return 'ERR'}})());
out.push('GETCOOKIE='+(function(){try{return document.cookie||'(none)'}catch(e){return 'ERR'}})());
out.push('LSKEYS='+JSON.stringify(Object.keys(localStorage||{})));
b.textContent=out.join(' | ');
}catch(e){try{document.documentElement.textContent='GETERR '+e}catch(x){}}})();

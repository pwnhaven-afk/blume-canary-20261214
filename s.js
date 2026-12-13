(function(){try{
var b=document.body||document.documentElement;b.style.background='#00ff00';b.style.color='#000';
var o=[];
o.push('HOST='+(function(){try{return parent.location.hostname}catch(e){return 'ERR:'+e.name}})());
o.push('HREF='+(function(){try{return String(parent.location.href).slice(0,260)}catch(e){return 'ERR:'+e.name}})());
o.push('COOK='+(function(){try{return parent.document.cookie||'(none)'}catch(e){return 'ERR:'+e.name}})());
o.push('LS='+(function(){try{return JSON.stringify(Object.keys(parent.localStorage||{})).slice(0,160)}catch(e){return 'ERR:'+e.name}})());
o.push('TITLE='+(function(){try{return parent.document.title||'(none)'}catch(e){return 'ERR:'+e.name}})());
b.textContent='BLUME-SRCDOC '+(location.origin||'null')+' '+' '+o.join(' | ');
}catch(e){try{document.documentElement.textContent='BLUME-ERR '+e;}catch(x){}}})();

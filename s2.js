(function(){var L=[];function d(){document.getElementById('o').textContent=L.join('\n')};function a(k,v){L.push(k+'='+String(v).slice(0,160));d()}
a('EXEC','1 '+(location.origin||'null'));a('UA',navigator.userAgent);a('REF',document.referrer||'(none)');a('COOK',document.cookie||'(none)');
try{a('PCOOK',parent.document.cookie||'(none)')}catch(e){a('PCOOK','ERR '+e.name)}
try{a('PHOST',parent.location.hostname)}catch(e){a('PHOST','ERR '+e.name)}
a('CHROME',typeof window.chrome+' wd='+(navigator.webdriver===true)+' plat='+navigator.platform);
a('DONE','1');})();

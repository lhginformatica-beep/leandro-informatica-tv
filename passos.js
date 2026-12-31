(function(){
var css='#passos-fundo{position:fixed;inset:0;background:rgba(2,12,28,.82);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px}#passos-caixa{background:#fff;color:#10204a;max-width:560px;width:100%;max-height:92vh;overflow:auto;border-radius:22px;padding:24px;text-align:left;box-shadow:0 20px 60px rgba(0,0,0,.45)}#passos-caixa h2{margin:0 36px 6px 0;font-size:26px}#passos-caixa .sub{color:#456;margin:0 0 16px}#passos-caixa ol{list-style:none;margin:0;padding:0;counter-reset:p}#passos-caixa li{counter-increment:p;position:relative;padding:12px 12px 12px 58px;margin:10px 0;background:#eef6ff;border-radius:14px;line-height:1.45}#passos-caixa li:before{content:counter(p);position:absolute;left:12px;top:12px;width:34px;height:34px;border-radius:50%;background:#0b5ed7;color:#fff;font-weight:800;display:flex;align-items:center;justify-content:center}#passos-caixa li b{display:block;font-size:17px}#passos-fechar{float:right;border:0;background:#e8eef7;width:36px;height:36px;border-radius:50%;font-size:20px;cursor:pointer}.passos-acao{display:block;text-align:center;background:#111;color:#fff!important;text-decoration:none;font-weight:800;padding:15px;border-radius:14px;margin-top:16px}.passos-ajuda{display:block;text-align:center;margin-top:12px;color:#0b5ed7;font-weight:700}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var guias={
android:{titulo:'📱 Instalar no Android',sub:'O download já começou. Siga até o fim sem fechar esta tela:',passos:[['Baixar','Aguarde o arquivo .apk terminar de baixar (veja a barra de downloads do navegador).'],['Permitir desconhecidos','Toque no arquivo baixado. Se aparecer o aviso, toque em Configurações e ative Permitir desta fonte / Instalar apps desconhecidos.'],['Instalar e abrir','Volte, toque em Instalar e depois em Abrir.'],['QR ou API','No app, leia o QR Code da sua lista ou digite os dados da API (servidor, usuário e senha) que você recebeu. Pronto!']]},
ios:{titulo:'🍎 Abrir no iPhone / iPad',sub:'Não precisa baixar nada da App Store. Faça assim:',passos:[['Abrir no Safari','Use o botão preto abaixo para abrir a versão iOS no navegador Safari.'],['Compartilhar','Toque no ícone Compartilhar (quadrado com seta para cima) na barra do Safari.'],['Adicionar à Tela de Início','Role as opções e toque em Adicionar à Tela de Início.'],['Adicionar','Toque em Adicionar no canto superior. O ícone Leandro TV aparece na tela inicial.'],['Abrir pelo ícone','Feche o Safari e abra pelo novo ícone, como um aplicativo.'],['Lista ou API','Cole o link da sua lista M3U ou informe os dados da API. Pronto!']],acao:['Abrir agora no iPhone / iPad','ios.html']},
roku:{titulo:'📺 Instalar no Roku',sub:'O download do ZIP já começou. Não descompacte o arquivo:',passos:[['Modo desenvolvedor','No controle do Roku, aperte: Início 3x, Cima 2x, Direita, Esquerda, Direita, Esquerda, Direita. Ative o modo desenvolvedor.'],['Anote IP e senha','Anote o endereço IP que aparece na TV e crie/anote a senha de desenvolvedor.'],['Mesma Wi-Fi','No celular ou computador na mesma Wi-Fi da TV, abra no navegador: http://IP-DA-SUA-TV (troque pelo IP anotado).'],['Entrar como rokudev','Usuário: rokudev — Senha: a senha que você criou no passo 2.'],['Enviar o ZIP','Toque em Upload / Enviar, escolha o arquivo .zip baixado (sem descompactar) e confirme a instalação.'],['Abrir nos canais','Volte para a TV: o Leandro Informática TV estará na lista de canais. Abra e informe sua lista/API. Pronto!']]}
};
function mostrar(tipo){
var g=guias[tipo];if(!g)return;
var antigo=document.getElementById('passos-fundo');if(antigo)antigo.remove();
var fundo=document.createElement('div');fundo.id='passos-fundo';
var itens=g.passos.map(function(p){return '<li><b>'+p[0]+'</b>'+p[1]+'</li>';}).join('');
var acao=g.acao?'<a class="passos-acao" href="'+g.acao[1]+'">'+g.acao[0]+'</a>':'';
fundo.innerHTML='<div id="passos-caixa" role="dialog" aria-modal="true"><button id="passos-fechar" aria-label="Fechar">×</button><h2>'+g.titulo+'</h2><p class="sub">'+g.sub+'</p><ol>'+itens+'</ol>'+acao+'<a class="passos-ajuda" href="https://wa.me/5521970542015" target="_blank" rel="noopener">Precisa de ajuda? Suporte no WhatsApp (21) 97054-2015</a></div>';
document.body.appendChild(fundo);
document.getElementById('passos-fechar').onclick=function(){fundo.remove();};
fundo.addEventListener('click',function(e){if(e.target===fundo)fundo.remove();});
}
document.addEventListener('click',function(e){
var a=e.target.closest?e.target.closest('a'):null;if(!a||a.closest('#passos-fundo'))return;
var href=(a.getAttribute('href')||'').toLowerCase();
if(href.indexOf('.apk')>-1){mostrar('android');}
else if(href.indexOf('roku')>-1&&href.indexOf('.zip')>-1){mostrar('roku');}
else if(href==='ios.html'||href.slice(-8)==='/ios.html'){e.preventDefault();mostrar('ios');}
});
})();

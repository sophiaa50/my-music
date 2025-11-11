function fazerLogin()  {

      const email = document.getElementById("email").value;
      const senha = document.getElementById("password").value;

  firebase.auth().signInWithEmailAndPassword(email, senha)
    .then(userCredential => {
      console.log("Login bem-sucedido:", userCredential.user);
   document.getElementById("login").style.display="none";
   document.getElementById("telaPrincipal").style.display="block";

   }).catch(error => {
     console.log('error', error)
       alert("Email ou senha incorretos.");

   });

}







const musicas = [
    { titulo: "Last Chrismans - WHAM!", link: "https://www.youtube.com/watch?v=E8gmARGvPlI", traducao: "https://www.letras.mus.br/wham/42667/" },
    { titulo: "Furioso Oceano - Jhonas Serra", link: "https://www.youtube.com/watch?v=bmAwpcTyKyo", traducao: "https://www.letras.mus.br/jhonas-serra/furioso-oceano/" },
    { titulo: "Nobdy Fools Me Twice - Now United", link: "https://www.youtube.com/watch?v=7Mo932dwAZA", traducao: "https://www.letras.mus.br/now-united/nobody-fools-me-twice/" },
    { titulo: "Habibi - Now United", link: "https://www.youtube.com/watch?v=Fp1AK7rFnRw", traducao: "https://www.letras.mus.br/now-united/habibi/" },
    { titulo: "Samba De Uma Nota Só - Lisa Ono", link: "https://www.youtube.com/watch?v=vk9S5lUfgEo", traducao: "https://www.letras.mus.br/lisa-ono/samba-de-uma-nota-so/" },
    { titulo: "Garota De Ipanema", link: "https://www.youtube.com/watch?v=WuenyQ4NCQE", traducao: "https://www.letras.mus.br/tom-jobim/20018/" },
    { titulo: "End of Beginning - Djo", link: "https://youtu.be/xy3AcmW0lrQ", traducao: "https://www.letras.mus.br/djo/end-of-beginning/traducao.html" },
    { titulo: "Céu Azul - Ana Gabriela", link: "https://www.youtube.com/watch?v=jKQAL5y0qf8", traducao: "https://www.letras.mus.br/ana-gabriela/ceu-azul/traducao.html" },
    { titulo: "Um Amor Puro - Djavan", link: "https://www.youtube.com/watch?v=hh9WgYHRuhU", traducao: "https://www.letras.mus.br/djavan/um-amor-puro/traducao.html" },
    { titulo: "Fiz Esse Som Pra Você - Gabriel Elias", link: "https://www.youtube.com/watch?v=VsikHGeTedo", traducao: "https://www.letras.mus.br/gabriel-elias/fiz-esse-som-pra-voce/traducao.html" },
    { titulo: "Matemática - Restart", link: "https://www.youtube.com/watch?v=SKi6eiN3qhc", traducao: "https://www.letras.mus.br/restart/matematica/traducao.html" },
    { titulo: "A Vida Tem Dessas Coisas - Gabriel Guerra", link: "https://www.youtube.com/watch?v=CSKJuok0Zus", traducao: "https://www.letras.mus.br/gabriel-guerra/a-vida-tem-dessas-coisas/traducao.html" },
    { titulo: "Fogo em Teus Olhos (Ao Vivo) - IIR Music, Rafael Faleiro", link: "https://www.youtube.com/watch?v=vqhkUOtnj14", traducao: "https://www.letras.mus.br/iir-music/fogo-em-teus-olhos/traducao.html" },
    { titulo: "Apenas Mais uma de Amor - Lulu Santos", link: "https://www.youtube.com/watch?v=HHNkleVOms0", traducao: "https://www.letras.mus.br/lulu-santos/apenas-mais-uma-de-amor/traducao.html" },
    { titulo: "Sozinho (Ao Vivo) - Caetano Veloso", link: "https://www.youtube.com/watch?v=e7utABB3V_A", traducao: "https://www.letras.mus.br/caetano-veloso/sozinho/traducao.html" },
    { titulo: "Heart To Heart - Mac DeMarco", link: "https://youtu.be/qBoQzo98EpQ?si=MbYI89fPV2pw-1D1", traducao: "https://www.letras.mus.br/mac-demarco/heart-to-heart/traducao.html" },
    { titulo: "Brilhe - Roberto Garcia", link: "https://youtu.be/fhVIvtg5540?si=7PsLCjMZ5Vfgaaef", traducao: "https://www.letras.mus.br/roberto-garcia/brilhe/traducao.html" },
    { titulo: "Last Christmas - Wham!", link: "https://www.youtube.com/watch?v=E8gmARGvPlI", traducao: "https://www.letras.mus.br/wham/last-christmas/traducao.html" },
    { titulo: "My Love Mine All Mine - Mitski", link: "https://www.youtube.com/watch?v=vx4kLgnFexo", traducao: "https://www.letras.mus.br/mitski/my-love-mine-all-mine/traducao.html" },
    { titulo: "Ainda Gosto Dela - Skank", link: "https://www.youtube.com/watch?v=FBVV13YiBCc", traducao: "https://www.letras.mus.br/skank/ainda-gosto-dela/traducao.html" },
    { titulo: "Velha Infância - Tribalistas", link: "https://youtu.be/iyJDuJggiEM?si=rKEk49uQNYjaOIIv", traducao: "https://www.letras.mus.br/tribalistas/velha-infancia/traducao.html" },
    { titulo: "Como Eu Quero (Live) - Kid Abelha, Edgard Scandurra", link: "https://www.youtube.com/watch?v=dV0xDUqMq_4", traducao: "https://www.letras.mus.br/kid-abelha/como-eu-quero/traducao.html" },
    { titulo: "Não Quero Dinheiro (Só Quero Amar) - Tim Maia", link: "https://www.youtube.com/watch?v=_HLsxDQ_98s", traducao: "https://www.letras.mus.br/tim-maia/nao-quero-dinheiro-so-quero-amar/traducao.html" },
    { titulo: "Esperando na Janela - Cogumelo Plutão", link: "https://www.youtube.com/watch?v=rnmrQuJOMEc", traducao: "https://www.letras.mus.br/cogumelo-plutao/esperando-na-janela/traducao.html" },
    { titulo: "Pequena Flor - Gabriel Elias", link: "https://www.youtube.com/watch?v=UxqvSj1hMp0", traducao: "https://www.letras.mus.br/gabriel-elias/pequena-flor/traducao.html" },
    { titulo: "O Sol e a Lua - Pequeno Cidadão", link: "https://www.youtube.com/watch?v=HbIC6c3p3Qo", traducao: "https://www.letras.mus.br/pequeno-cidadao/o-sol-e-a-lua/traducao.html" },
    { titulo: "Pai Eu Não Confio em Mim - Thalles Roberto", link: "https://youtu.be/c2SH5ehdmPE?si=jNwosIsAziQjeOUj", traducao: "https://www.letras.mus.br/thalles-roberto/pai-eu-nao-confio-em-mim/traducao.html" },
    { titulo: "Samba de Uma Nota Só - Lisa Ono", link: "https://youtu.be/GPjhc2wMM2I?si=Mnw7uPHUl2vAVoep", traducao: "https://www.letras.mus.br/lisa-ono/samba-de-uma-nota-so/traducao.html" },
    { titulo: "É Tudo Sobre Você (Ao Vivo) - Morada", link: "https://youtu.be/ePdRgBWhvog?si=oyPnoLuxRUcOD5ka", traducao: "https://www.letras.mus.br/ministerio-morada/e-tudo-sobre-voce/" },
    { titulo: "Carolina, Carol Bela - Toquinho", link: "https://youtu.be/_sTBI6EOUK0?si=h6qD2KgRKQGY9al6", traducao: "https://www.letras.mus.br/toquinho/49098/" },
    { titulo: "Coisa Linda - Tiago Iorc", link: "https://youtu.be/OBaEbTuDQEc", traducao: "https://www.letras.mus.br/tiago-iorc/coisa-linda" },
    { titulo: "Exagerado - Cazuza", link: "https://youtu.be/KmVmoHg9zuU", traducao: "https://www.letras.mus.br/cazuza/43861" },
    { titulo: "I Wanna Be Yours", link: "https://youtu.be/nyuo9-OjNNg", traducao: "https://www.letras.mus.br/arctic-monkeys/i-wanna-be-yours/traducao.html" },
    {titulo: "Pay & Display - Lovejoy" , link:"https://www.youtube.com/watch?v=o1MNXjsifZU&list=RDo1MNXjsifZU&start_radio=1", traducao: "https://www.letras.mus.br/lovejoy/pay-e-display/"},
    {titulo: "Lover Girl - Laufey",link: "https://www.youtube.com/watch?v=obLSGG-oEyw&list=RDobLSGG-oEyw&start_radio=1", traducao: "https://www.letras.mus.br/laufey/love-girl/traducao.html" },
    {titulo: "Eu ainda gosto dela - Shank", link:"https://www.youtube.com/watch?v=FBVV13YiBCc&list=RDFBVV13YiBCc&start_radio=1", traducao:"https://www.bing.com/search?q=letra+eu+ainda+gosto+dela&form=ANNTH1&refig=68bef14797db40cf939d500403362412&pc=U531"},
    {titulo: "Ainda gosto dela - skank", link: "https://www.youtube.com/watch?v=hFYL73n7Ktg",traducao: "https://www.letras.com.br/skank/ainda-gosto-dela/"},
    { titulo: "Snowman - Sia", link: "https://www.youtube.com/watch?v=gn10nLEx-GE", traducao: "https://www.letras.com.br/sia/snowman" },
    { titulo: "Adventure of a lifetime - coldplay", link: "https://www.youtube.com/watch?v=QtXby3twMmI", traducao: "https://www.letras.com.br/coldplay/adventure-of-a-lifetime" },
    { titulo: "Tempo perdido - legiao urbana", link: "https://www.youtube.com/watch?v=zpzoG5KGaHg", traducao: "https://www.letras.com.br/legiao-urbana/tempo-perdido" },
    { titulo: "From the start - Laufey" , link : "https://www.youtube.com/watch?v=lSD_L-xic9o&list=RDEMVr7C5wSe_Fxmw1ae9GqOcQ&start_radio=1&rv=rHvQakk1zMA" , traducao: "https://www.letras.mus.br/laufey/from-the-start/" }
];
    
function trocarMusica() {

    const musica = musicas[Math.floor(Math.random() * musicas.length)];

    document.getElementById("music-title").textContent = musica.titulo;
    document.getElementById("music-link").href = musica.link;
    document.getElementById("translation-link").onclick = function () {
        window.open(musica.traducao, "_blank");
    };
}

//troca a musica logo ao carregar
window.onload = trocarMusica;
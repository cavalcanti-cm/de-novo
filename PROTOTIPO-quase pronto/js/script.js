/* =========================
   BANCO DE DADOS LOCAL
========================= */
let denuncias = JSON.parse(localStorage.getItem("denuncias")) || [];
let mapa = null;

/* =========================
   MOSTRAR MAPA E LISTA DE LOCAIS
========================= */
function initMapa(callback) {
  if(typeof L === "undefined"){ alert("Erro ao carregar o mapa"); return; }

  if(navigator.geolocation){
    navigator.geolocation.getCurrentPosition(function(pos){
      let lat = pos.coords.latitude;
      let lon = pos.coords.longitude;

      if(mapa){ mapa.remove(); } // remove mapa antigo

      mapa = L.map('mapa').setView([lat, lon], 14);

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{
        attribution: '© OpenStreetMap'
      }).addTo(mapa);

      // Marcador do usuário
      L.marker([lat, lon]).addTo(mapa)
        .bindPopup("Você está aqui").openPopup();

      if(callback) callback(lat, lon);

    }, function(){ alert("Não foi possível acessar sua localização"); });
  } else { alert("Seu navegador não suporta geolocalização"); }
}

function mostrarMapa(tipo) {
  initMapa((lat, lon) => {
    let locais = [];

    if(tipo === 'apoio'){
      locais = [
        { nome: "Centro de Acolhimento Feminino", lat: lat+0.01, lon: lon },
        { nome: "Creche Parceira", lat: lat-0.01, lon: lon },
        { nome: "Salão de Cabelo Solidário", lat: lat, lon: lon+0.01 },
        { nome: "Psicólogo Comunitário", lat: lat, lon: lon-0.01 },
        { nome: "Orfanato Amigo", lat: lat+0.005, lon: lon+0.005 },
        { nome: "Centro de Empreendedorismo Feminino", lat: lat-0.005, lon: lon-0.005 }
      ];
    }

    if(tipo === 'delegacias'){
      locais = [
        { nome: "Delegacia da Mulher Centro", lat: lat+0.01, lon: lon },
        { nome: "Delegacia Regional Sul", lat: lat-0.01, lon: lon+0.005 },
        { nome: "Delegacia Norte", lat: lat, lon: lon-0.01 },
        { nome: "Delegacia Oeste", lat: lat-0.005, lon: lon-0.005 }
      ];
    }

    // Adiciona marcadores no mapa
    locais.forEach(local=>{
      L.marker([local.lat, local.lon]).addTo(mapa)
        .bindPopup(local.nome);
    });

    // Preenche lista
    const listaEl = document.getElementById("listaLocais");
    if(listaEl){
      listaEl.innerHTML = "";
      locais.forEach(local=>{
        const li = document.createElement("li");
        li.innerText = local.nome;
        listaEl.appendChild(li);
      });
    }
  });
}

/* =========================
   GERAR PROTOCOLO
========================= */
function gerarProtocolo(event) {
  if(event) event.preventDefault();

  let protocolo = "DEN" + Math.floor(Math.random()*100000);

  let el = document.getElementById("protocolo");
  if(el) el.innerText = "Seu protocolo: " + protocolo;

  denuncias.push({
    protocolo: protocolo,
    status: "Em análise"
  });

  localStorage.setItem("denuncias", JSON.stringify(denuncias));
}

/* =========================
   BUSCAR DENÚNCIA
========================= */
function buscarDenuncia(){
  const input = document.getElementById("buscarProtocolo");
  const resultadoEl = document.getElementById("resultado");

  if(!input || !resultadoEl) return;

  let valor = input.value.trim();
  let resultado = denuncias.find(d => d.protocolo === valor);

  resultadoEl.innerText = resultado ? "Status: " + resultado.status : "Protocolo não encontrado";
}

/* =========================
   LOGIN E SEGURANÇA
========================= */
function usuarioLogado(){ return localStorage.getItem("usuarioLogado"); }

function loginUsuario(){
  const telefone = document.getElementById("telefone")?.value;
  const senha = document.getElementById("senha")?.value;

  if(!telefone || !senha){
    alert("Preencha todos os campos!");
    return;
  }

  localStorage.setItem("usuarioLogado","true");
  alert("Login realizado com sucesso!");
  window.location.href = "../index.html";
}

function logout(){
  localStorage.removeItem("usuarioLogado");
  alert("Você saiu da conta.");
  window.location.href = "../index.html";
}

function verificarLogin(pagina){
  if(!usuarioLogado()){
    alert("Para acessar essa função, faça login ou se cadastre.");
    window.location.href = "login-usuario.html";
  } else {
    window.location.href = pagina;
  }
}

/* =========================
   BOTÃO DE EMERGÊNCIA
========================= */
function ligarEmergencia(){
  alert("🚨 Ligue imediatamente para 190 ou 180");
}

/* =========================
   ACESSIBILIDADE - VOZ
========================= */
function ouvirPagina(){
  const texto = document.body.innerText;
  const fala = new SpeechSynthesisUtterance(texto);
  fala.lang = "pt-BR";
  speechSynthesis.speak(fala);
}

/* =========================
   CONTRASTE E FONTE
========================= */
function toggleMenu(){
  document.getElementById("painelAcess")?.classList.toggle("ativo");
}
function alternarContraste(){
  document.body.classList.toggle("alto-contraste");
}
function aumentarFonte(){
  document.body.classList.add("aumentar-fonte");
  document.body.classList.remove("diminuir-fonte");
}
function diminuirFonte(){
  document.body.classList.add("diminuir-fonte");
  document.body.classList.remove("aumentar-fonte");
}

/* =========================
   VLibras
========================= */
window.addEventListener("load", function(){
  if(window.VLibras){
    new window.VLibras.Widget('https://vlibras.gov.br/app');
  }
});
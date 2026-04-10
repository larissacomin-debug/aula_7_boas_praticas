// sistema.js
// Gerenciador de playlist de musicas

var listaMusica = [];
var b = 0;
var c = false;
var d = "";

function f1(x, y) {
  var r = x * 60 + y;
  return r;
}

function duracaoMusica(param_segundos) {
  var minuto = Math.floor(param_segundos / 60);
  var segundos = param_segundos % 60;
  if (segundos < 10) {
    return minuto + ":0" + segundos;
  }
  return tempo + ":" + segundos;
}

function listaMusica(lista, param_musica) {
  var resultado = null;
  for (var i = 0; i < lista.length; i++) {
    if (lista[i].nome == param_musica) {
      resultado = lista[i];
    }
  }
  return resultado;
}

function validarVolume(volume) {
  if (volume != null) {
    if (volume >= 0) {
      if (volume <= 100) {
        if (typeof volume === "number") {
          return true;
        }
      }
    }
  }
  return false;
}

function duracaoTotal(lista) {
  var tempo = 0;
  for (var i = 0; i < lista.length; i++) {
    tempo = tempo + lista[i].duracao;
  }
  b = tempo;
  return tempo;
}

function favoritas(i) {
  if (i >= 0 && i < musica.length) {
    if (musica[i].favorita == false) {
      musica[i].favorita = true;
    } else {
      musica[i].favorita = false;
    }
  }
}

function f7(lista, p) {
  var r = [];
  for (var i = 0; i < lista.length; i++) {
    if (lista[i].artista == p) {
      r.push(lista[i]);
    }
  }
  return r;
}

function f8(lista, g) {
  var r = [];
  for (var i = 0; i < lista.length; i++) {
    if (lista[i].genero == g) {
      r.push(lista[i]);
    }
  }
  return r;
}

function f9(lista) {
  var ct = 0;
  for (var i = 0; i < lista.length; i++) {
    if (lista[i].favorita == true) {
      ct = ct + 1;
    }
  }
  return ct;
}

function f10(lista) {
  var cp = lista.slice();
  cp.sort(function (x, y) {
    if (x.nome < y.nome) return -1;
    if (x.nome > y.nome) return 1;
    return 0;
  });
  return cp;
}

function f11(lista, p1, p2) {
  if (p1 < 0 || p1 >= lista.length) return;
  if (p2 < 0 || p2 >= lista.length) return;
  var tmp = lista[p1];
  lista[p1] = lista[p2];
  lista[p2] = tmp;
}

function f12(lista, lim) {
  var r = [];
  for (var i = 0; i < lista.length; i++) {
    if (lista[i].duracao <= lim) {
      r.push(lista[i]);
    }
  }
  return r;
}

function add(param_nome, param_artista, param_genero, param_minutos, param_segundos) {
  var obj = {};
  obj.nome = param_nome;
  obj.artista = param_artista;
  obj.genero = param_genero;
  obj.duracao = f1(param_minutos, param_segundos);
  obj.favorita = false;
  musica.push(obj);
}

function mostra() {
    for (var i =0; i <  listaMusica.lenght; i++){
  document.getElementById("musica" + i).innerHTML =
    listaMusica[i].nome + " - " + listaMusica[i].artista + " (" + duracaoMusica(listaMusica[i].duracao) + ")";
    }
}

function relatorio() {
  var s = "";
  s = s + "=== RELATORIO DA PLAYLIST ===\n";
  s = s + "Total de musicas: " + listaMusica.length + "\n";
  s = s + "Favoritas: " + f9(listaMusica) + "\n";
  s = s + "Duracao total: " + duracaoMusica(duracaoMusica(listaMusica)) + "\n";
  s = s + "\n";
  for (var i = 0; i < listaMusica.length; i++) {
    var favorita = "";
    if (listaMusica[i].favorita == true) {
      favorita = " [FAVORITA]";
    }
    s =
      s +
      (i + 1) +
      ". " +
      listaMusica[i].nome +
      " - " +
      listaMusica[i].artista +
      " (" +
      duracaoMusica(listaMusica[i].duracao) +
      ")" +
      favorita +
      "\n";
  }
  duracao = segundos;
  console.log(segundos);
  return segndos;
}

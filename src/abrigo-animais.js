class AbrigoAnimais {
  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const animais = {
      Rex: {tipo: "cão", brinquedos: ["RATO", "BOLA"]},
      Mimi: {tipo: "gato", brinquedos: ["BOLA", "LASER"]},
      Fofo: {tipo: "gato", brinquedos: ["BOLA", "RATO", "LASER"]},
      Zero: {tipo: "gato", brinquedos: ["RATO", "BOLA"]},
      Bola: {tipo: "cão", brinquedos: ["CAIXA", "NOVELO"]},
      Bebe: {tipo: "cão", brinquedos: ["LASER", "RATO", "BOLA"]},
      Loco: {tipo: "jabuti", brinquedos: ["SKATE", "RATO"]}
    }

    const pessoa1 = brinquedosPessoa1.split(',').map(s => s.trim());
    const pessoa2 = brinquedosPessoa2.split(',').map(s => s.trim());
    const ordem = ordemAnimais.split(',').map(s => s.trim());

    for (let nome of ordem) {
      if (!animais[nome]) {
        return { erro: 'Animal inválido' };
      }
    }

    const todosBrinquedosValidos = new Set(
      Object.values(animais).flatMap(a => a.brinquedos)
    );

    function validarBrinquedos(lista) {
      const vistos = new Set();
      for (let b of lista) {
        if (!todosBrinquedosValidos.has(b)) return false;
        if (vistos.has(b)) return false;
        vistos.add(b);
      }
      return true;
    }

    if (!validarBrinquedos(pessoa1) || !validarBrinquedos(pessoa2)) {
      return { erro: 'Brinquedo inválido' };
    }
    
    function satisfaz(pessoa, brinquedosAnimal) {
      let i = 0;
      for (let brinquedo of pessoa) {
        if (brinquedo === brinquedosAnimal[i]) {
          i++;
          if (i === brinquedosAnimal.length) return true;
        }
      }
      return i === brinquedosAnimal.length;
    }

    let adotados = [];
    let contPessoa1 = 0;
    let contPessoa2 = 0;

    for (let nome of ordem) {
      const animal = animais[nome];
      let pessoa1Ok = satisfaz(pessoa1, animal.brinquedos);
      let pessoa2Ok = satisfaz(pessoa2, animal.brinquedos);

      if (animal.tipo === 'jabuti') {
        if (pessoa1Ok && contPessoa1 > 0 && contPessoa1 < 3) {
          adotados.push(`${nome} - pessoa 1`);
          contPessoa1++;
          continue;
        }
        if (pessoa2Ok && contPessoa2 > 0 && contPessoa2 < 3) {
          adotados.push(`${nome} - pessoa 2`);
          contPessoa2++;
          continue;
        }
        adotados.push(`${nome} - abrigo`);
        continue;
      }

      if (pessoa1Ok && contPessoa1 >= 3) pessoa1Ok = false;
      if (pessoa2Ok && contPessoa2 >= 3) pessoa2Ok = false;

      if (pessoa1Ok && !pessoa2Ok) {
        adotados.push(`${nome} - pessoa 1`);
        contPessoa1++;
      } else if (!pessoa1Ok && pessoa2Ok) {
        adotados.push(`${nome} - pessoa 2`);
        contPessoa2++;
      } else {
        adotados.push(`${nome} - abrigo`);
      }
    }

    adotados.sort((a, b) => a.localeCompare(b));

    return { lista: adotados };
  }
}

export { AbrigoAnimais as AbrigoAnimais };

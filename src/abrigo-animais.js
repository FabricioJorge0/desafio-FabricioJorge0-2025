class AbrigoAnimais {

    constructor() {
    this.animais = [
      { nome: 'Rex', tipo: 'cão', brinquedos: ['RATO', 'BOLA'] },
      { nome: 'Mimi', tipo: 'gato', brinquedos: ['BOLA', 'LASER'] },
      { nome: 'Fofo', tipo: 'gato', brinquedos: ['BOLA', 'RATO', 'LASER'] },
      { nome: 'Zero', tipo: 'gato', brinquedos: ['RATO', 'BOLA'] },
      { nome: 'Bola', tipo: 'cão', brinquedos: ['CAIXA', 'NOVELO'] },
      { nome: 'Bebe', tipo: 'cão', brinquedos: ['LASER', 'RATO', 'BOLA'] },
      { nome: 'Loco', tipo: 'jabuti', brinquedos: ['SKATE', 'RATO'] },
    ];
    this.brinquedosValidos = ['RATO', 'BOLA', 'LASER', 'CAIXA', 'NOVELO', 'SKATE'];
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {

     const resultado = { lista: [], erro: undefined };

    // 1. Validar animais e brinquedos
    const animaisParaConsiderar = ordemAnimais.split(',').map(a => a.trim());
    const brinquedosPessoa1Str = brinquedosPessoa1.split(',').map(b => b.trim());
    const brinquedosPessoa2Str = brinquedosPessoa2.split(',').map(b => b.trim());

    // Validação de animais
    for (const animalNome of animaisParaConsiderar) {
      if (!this.animais.some(a => a.nome === animalNome)) {
        resultado.erro = 'Animal inválido';
        resultado.lista = undefined; // Corrigido
        return resultado;
      }
    }
    if (new Set(animaisParaConsiderar).size !== animaisParaConsiderar.length) {
      resultado.erro = 'Animal inválido';
      resultado.lista = undefined; // Corrigido
      return resultado;
    }

    // Validação de brinquedos
    const todosBrinquedosEntrada = [...brinquedosPessoa1Str, ...brinquedosPessoa2Str];
    for (const brinquedo of todosBrinquedosEntrada) {
      if (!this.brinquedosValidos.includes(brinquedo)) {
        resultado.erro = 'Brinquedo inválido';
        resultado.lista = undefined; // Corrigido
        return resultado;
      }
    }
    if (new Set(brinquedosPessoa1Str).size !== brinquedosPessoa1Str.length ||
        new Set(brinquedosPessoa2Str).size !== brinquedosPessoa2Str.length) {
      resultado.erro = 'Brinquedo inválido';
      resultado.lista = undefined; // Corrigido
      return resultado;
    }

    const adocoes = {};
    const animaisAdotadosPorPessoa = { 'pessoa 1': 0, 'pessoa 2': 0 };

    for (const animalNome of animaisParaConsiderar) {
      const animal = this.animais.find(a => a.nome === animalNome);
      let pessoa1Apta = false;
      let pessoa2Apta = false;

      // Função auxiliar para verificar aptidão
      const verificarAptidao = (brinquedosPessoa, animal, isLoco = false) => {
        if (isLoco) {
          // Loco não se importa com a ordem, apenas se tem os brinquedos
          return animal.brinquedos.every(b => brinquedosPessoa.includes(b));
        } else {
          let animalBrinquedoIndex = 0;
          for (const bPessoa of brinquedosPessoa) {
            if (animalBrinquedoIndex < animal.brinquedos.length && bPessoa === animal.brinquedos[animalBrinquedoIndex]) {
              animalBrinquedoIndex++;
            }
          }
          return animalBrinquedoIndex === animal.brinquedos.length;
        }
      };

      if (animal.nome === 'Loco') {
        pessoa1Apta = verificarAptidao(brinquedosPessoa1Str, animal, true);
        pessoa2Apta = verificarAptidao(brinquedosPessoa2Str, animal, true);
      } else {
        pessoa1Apta = verificarAptidao(brinquedosPessoa1Str, animal);
        pessoa2Apta = verificarAptidao(brinquedosPessoa2Str, animal);
      }

      // Regra 3: Gatos não dividem seus brinquedos (já está implícito na verificação de aptidão)

      // Regra 4: Se ambas as pessoas tiverem condições de adoção, ninguém fica com o animal
      if (pessoa1Apta && pessoa2Apta) {
        adocoes[animal.nome] = 'abrigo';
      } else if (pessoa1Apta) {
        if (animaisAdotadosPorPessoa['pessoa 1'] < 3) {
          adocoes[animal.nome] = 'pessoa 1';
          animaisAdotadosPorPessoa['pessoa 1']++;
        } else {
          adocoes[animal.nome] = 'abrigo';
        }
      } else if (pessoa2Apta) {
        if (animaisAdotadosPorPessoa['pessoa 2'] < 3) {
          adocoes[animal.nome] = 'pessoa 2';
          animaisAdotadosPorPessoa['pessoa 2']++;
        } else {
          adocoes[animal.nome] = 'abrigo';
        }
      } else {
        adocoes[animal.nome] = 'abrigo';
      }
    }

    // Formatar saída
    resultado.lista = Object.keys(adocoes)
      .sort()
      .map(animalNome => `${animalNome} - ${adocoes[animalNome]}`);

    return resultado;
  }
}

export { AbrigoAnimais as AbrigoAnimais };

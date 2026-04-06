
/**
 * BASED ON https://github.com/gammasoft/ie/, 
 */


interface BigObject<T> {
  [index: string]: T
}

function eIndefinido(objeto: any) {
  return typeof objeto === 'undefined';
}

function tamanhoNaoE(string: { length: number; }, tamanho = 9) {
  return string.length !== tamanho;
}

function tamanhoE(string: any, tamanho: number) {
  return !tamanhoNaoE(string, tamanho);
}

function serie(de: number, ate: number) {
  const resultado = [];
  while (de <= ate) {
    resultado.push(de++);
  }
  return resultado;
}

function primeiros(string: string, quantidade = 8) {
  return string.substring(0, quantidade);
}

function substracaoPor11SeMaiorQue2CasoContrario0(valor: number) {
  return valor < 2 ? 0 : 11 - valor;
}

function mod(valor: string, multiplicadores = serie(2, 9), divisor = 11) {
  let i = 0;
  return valor.split('').reduceRight(function (anterior: number, atual: string) {
    if (i > multiplicadores.length - 1) {
      i = 0;
    }
    return (multiplicadores[i++] * parseInt(atual, 10)) + anterior;
  }, 0) % divisor;
}

function calculoTrivial(valor: string, base: string | null = null, validarTamanho = false) {
  if (!validarTamanho && tamanhoNaoE(valor)) return false;
  if (eIndefinido(base) || base === null) base = primeiros(valor);
  const digito = substracaoPor11SeMaiorQue2CasoContrario0(mod(base));
  return valor === base + digito;
}

function naoComecaCom(string: string, valor: string) {
  return string.substring(0, valor.length) !== valor;
}

function entre(valor: string | number, limiteInferior: number, limiteSuperior: number) {
  if (typeof valor === 'string') valor = parseInt(valor, 10);
  return valor >= limiteInferior && valor <= limiteSuperior;
}

function allNumbersAreSame(inputValue: string) {
  const input = inputValue.replace(/\D/g, '');
  if (input.length > 0) {
    const reg = new RegExp('^(\\d)(?!\\1+$)\\d{' + (input.length - 1) + '}$');
    return reg.test(input);
  }
  return false;
}

const VALIDATORS: BigObject<(valor: string) => boolean> = {
  ac: function (valor: string) {
    if (tamanhoNaoE(valor, 13) || naoComecaCom(valor, '01')) return false;
    const base = primeiros(valor, 11);
    const primeiroDigito = substracaoPor11SeMaiorQue2CasoContrario0(mod(base));
    const segundoDigito = substracaoPor11SeMaiorQue2CasoContrario0(mod(base + primeiroDigito));
    return valor === base + primeiroDigito + segundoDigito;
  },
  am: (valor: string) => calculoTrivial(valor),
  al: function (valor: string) {
    if (tamanhoNaoE(valor) || naoComecaCom(valor, '24')) return false;
    const base = primeiros(valor);
    const soma = base.split('').reduce((acc: number, v: string, i: number) => acc + (9 - i) * Number(v), 0);
    const produto = soma * 10;
    const resto = produto - Math.floor(produto / 11) * 11;
    const digito = resto === 10 ? 0 : resto;
    return valor === base + digito;
  },
  ap: function (valor: string) {
    if (tamanhoNaoE(valor) || naoComecaCom(valor, '03')) return false;
    const base = primeiros(valor);
    let p: number, d: number;
    if (entre(base, 3000001, 3017000)) { p = 5; d = 0; }
    else if (entre(base, 3017001, 3019022)) { p = 9; d = 1; }
    else { p = 0; d = 0; }
    const resto = mod(p + base, [2, 3, 4, 5, 6, 7, 8, 9, 1]);
    let digito: number;
    if (resto === 1) digito = 0;
    else if (resto === 0) digito = d;
    else digito = 11 - resto;
    return valor === base + digito;
  },
  ba: function (valor: string) {
    if (tamanhoNaoE(valor, 8) && tamanhoNaoE(valor)) return false;
    const base = primeiros(valor, valor.length - 2);
    const segundoMultiplicador = serie(2, 7);
    const primeiroMultiplicador = serie(2, 8);
    let digitoComparacao = valor.substring(0, 1);
    if (tamanhoE(valor, 9)) {
      segundoMultiplicador.push(8);
      primeiroMultiplicador.push(9);
      digitoComparacao = valor.substring(1, 2);
    }
    let p1: number, p2: number;
    if ('0123458'.split('').indexOf(digitoComparacao) !== -1) {
      const r2 = mod(base, segundoMultiplicador, 10);
      p2 = r2 === 0 ? 0 : 10 - r2;
      const r1 = mod(base + p2, primeiroMultiplicador, 10);
      p1 = r1 === 0 ? 0 : 10 - r1;
    } else {
      p2 = substracaoPor11SeMaiorQue2CasoContrario0(mod(base, segundoMultiplicador));
      p1 = substracaoPor11SeMaiorQue2CasoContrario0(mod(base + p2, primeiroMultiplicador));
    }
    return valor === base + p1 + p2;
  },
  ce: (valor: string) => calculoTrivial(valor),
  df: function (valor: string) {
    if (tamanhoNaoE(valor, 13) || (naoComecaCom(valor, '07') && naoComecaCom(valor, '08'))) return false;
    const base = primeiros(valor, 11);
    const p1 = substracaoPor11SeMaiorQue2CasoContrario0(mod(base));
    const p2 = substracaoPor11SeMaiorQue2CasoContrario0(mod(base + p1));
    return valor === base + p1 + p2;
  },
  es: (valor: string) => calculoTrivial(valor),
  go: function (valor: string) {
    if (tamanhoNaoE(valor) || ['10', '11', '15', '20'].indexOf(valor.substring(0, 2)) === -1) return false;
    const base = primeiros(valor);
    if (base === '11094402') return valor.substring(8) === '1' || valor.substring(8) === '0';
    const resto = mod(base);
    let digito: number;
    if (resto === 0) digito = 0;
    else if (resto === 1) digito = entre(base, 10103105, 10119997) ? 1 : 0;
    else digito = 11 - resto;
    return valor === base + digito;
  },
  ma: (valor: string) => (tamanhoNaoE(valor) || naoComecaCom(valor, '12')) ? false : calculoTrivial(valor),
  mg: function (valor: string) {
    if (!valor) return false;
    valor = valor.replace(/\D/g, '');
    if (valor.length < 13) {
      valor = valor.padStart(13, '0');
    }
    if (valor.length !== 13) return false;
    const base = valor.substring(0, 11);
    const baseComZero = base.substring(0, 3) + '0' + base.substring(3);
    let soma = 0;
    let multiplicador = 1;
    for (let i = 0; i < baseComZero.length; i++) {
      let resultado = Number(baseComZero[i]) * multiplicador;
      if (resultado >= 10) {
        resultado = Math.floor(resultado / 10) + (resultado % 10);
      }
      soma += resultado;
      multiplicador = multiplicador === 1 ? 2 : 1;
    }
    let dv1 = Math.ceil(soma / 10) * 10 - soma;
    if (dv1 === 10) dv1 = 0;
    const pesos = [3, 2, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2];
    const soma2 = (base + dv1)
      .split('')
      .reduce((acc, n, i) => acc + Number(n) * pesos[i], 0);
    const resto = soma2 % 11;
    const dv2 = (resto === 0 || resto === 1) ? 0 : 11 - resto;
    return valor === base + dv1 + dv2;
  },
  ms: (valor: string) => {
    if (tamanhoNaoE(valor, 9)) return false;
    const prefixo = valor.substring(0, 2);
    if (prefixo !== '28' && prefixo !== '50') return false;
    return calculoTrivial(valor);
  },
  mt: (valor: string) => {
    if (tamanhoNaoE(valor, 11) && tamanhoNaoE(valor)) return false;
    const base = tamanhoE(valor, 11) ? valor.substring(0, 10) : primeiros(valor);
    return calculoTrivial(valor, base, true);
  },
  pa: (valor: string) => (tamanhoNaoE(valor) || (naoComecaCom(valor, '15') && naoComecaCom(valor, '75'))) ? false : calculoTrivial(valor),
  pb: (valor: string) => calculoTrivial(valor),
  pe: function (valor: string) {
    const base = valor.substring(0, valor.length - 2);
    const r1 = mod(base);
    const p1 = 11 - r1 >= 10 ? 0 : 11 - r1;
    const r2 = mod(base + p1);
    const p2 = 11 - r2 >= 10 ? 0 : 11 - r2;
    return valor === base + p1 + p2;
  },
  pi: (valor: string) => calculoTrivial(valor),
  pr: function (valor: string) {
    if (tamanhoNaoE(valor, 10)) return false;
    const base = primeiros(valor);
    const r1 = mod(base, serie(2, 7));
    const p1 = 11 - r1 >= 10 ? 0 : 11 - r1;
    const r2 = mod(base + p1, serie(2, 7));
    const p2 = 11 - r2 >= 10 ? 0 : 11 - r2;
    return valor === base + p1 + p2;
  },
  rj: function (valor: string) {
    if (tamanhoNaoE(valor, 8)) return false;
    const base = primeiros(valor, 7);
    const digito = substracaoPor11SeMaiorQue2CasoContrario0(mod(base, serie(2, 7)));
    return valor === base + digito;
  },
  rn: function (valor: string) {
    if (tamanhoNaoE(valor) && tamanhoNaoE(valor, 10)) return false;
    if (naoComecaCom(valor, '20')) return false;
    const base = valor.substring(0, valor.length - 1);
    const mults = serie(2, 9);
    if (tamanhoE(valor, 10)) mults.push(10);
    const resto = (mod(base, mults) * 10) % 11;
    const digito = resto === 10 ? 0 : resto;
    return valor === base + digito;
  },
  ro: function (valor: string) {
    if (tamanhoE(valor, 9)) {
      const base = valor.substring(3, 8);
      const d = substracaoPor11SeMaiorQue2CasoContrario0(mod(base));
      return valor === valor.substring(0, 3) + base + d;
    } else if (tamanhoE(valor, 14)) {
      const base = primeiros(valor, 13);
      const rm = mod(base);
      const d = rm <= 1 ? 1 : 11 - rm;
      return valor === base + d;
    }
    return false;
  },
  rr: function (valor: string) {
    if (tamanhoNaoE(valor) || naoComecaCom(valor, '24')) return false;
    const base = primeiros(valor);
    const d = mod(base, [8, 7, 6, 5, 4, 3, 2, 1], 9);
    return valor === base + d;
  },
  rs: function (valor: string) {
    if (tamanhoNaoE(valor, 10)) return false;
    const base = primeiros(valor, 9);
    return calculoTrivial(valor, base, true);
  },
  sc: (valor: string) => calculoTrivial(valor),
  se: (valor: string) => calculoTrivial(valor),
  sp: function (valor: string) {
    valor = valor.toUpperCase();
    if (valor.substring(0, 1) === 'P') {
      if (tamanhoNaoE(valor, 13)) return false;
      const base = valor.substring(1, 9);
      const b2 = valor.substring(10, 13);
      const r = mod(base, [10, 8, 7, 6, 5, 4, 3, 1]).toString();
      const d = r.length > 1 ? r[1] : r[0];
      return valor === 'P' + base + d + b2;
    } else {
      if (tamanhoNaoE(valor, 12)) return false;
      const b1 = primeiros(valor);
      const b2 = valor.substring(9, 11);
      const r1 = mod(b1, [10, 8, 7, 6, 5, 4, 3, 1]).toString();
      const d1 = r1.length > 1 ? r1[1] : r1[0];
      const r2 = mod(b1 + d1 + b2, serie(2, 10)).toString();
      const d2 = r2.length > 1 ? r2[1] : r2[0];
      return valor === b1 + d1 + b2 + d2;
    }
  },
  to: function (valor: string) {
    if (tamanhoNaoE(valor) && tamanhoNaoE(valor, 11)) return false;
    let base: string;
    if (tamanhoE(valor, 11)) {
      if (['01', '02', '03', '99'].indexOf(valor.substring(2, 4)) === -1) return false;
      base = valor.substring(0, 2) + valor.substring(4, 10);
    } else {
      base = primeiros(valor);
    }
    const d = substracaoPor11SeMaiorQue2CasoContrario0(mod(base));
    return valor === valor.substring(0, valor.length - 1) + d;
  },
};

export function validate_inscricaoestadual(ie: string | string[], estado: string): boolean | Error | { valid: false, message: string } {
  if (!estado) return new Error('estado deve ser fornecido');
  estado = estado.toLowerCase();
  if (!(estado in VALIDATORS)) return new Error('estado não é válido');
  if (eIndefinido(ie) || ie === null) return new Error('ie deve ser fornecida');

  if (Array.isArray(ie)) {
    return ie.every(i => validate_inscricaoestadual(i, estado) === true);
  }

  if (typeof ie !== 'string') return new Error('ie deve ser string ou array de strings');
  if (ie.match(/^ISENTO$/i)) return true;

  const ieLimpa = ie.replace(/[\.|\-|\/|\s]/g, '');

  if (!allNumbersAreSame(ieLimpa)) {
    return { valid: false, message: 'ie com todos dígitos iguais' };
  }

  return VALIDATORS[estado](ieLimpa);
}

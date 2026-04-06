
import { validate_inscricaoestadual } from '../src/index';
import { expect } from 'chai';

describe('Validação de Inscrição Estadual', () => {
  const goodList = [
    { ie: '', uf: 'ac' }
  ];

  const badList = [
    { ie: '', uf: 'ac' }
  ];

  it('deve validar corretamente a goodList', () => {
    goodList.forEach(item => {
      const result = validate_inscricaoestadual(item.ie, item.uf);
      expect(result, `Falhou para IE: ${item.ie} UF: ${item.uf}`).to.be.true;
    });
  });

  it('deve invalidar corretamente a badList', () => {
    badList.forEach(item => {
      const result = validate_inscricaoestadual(item.ie, item.uf);
      expect(result, `Deveria ser inválido para IE: ${item.ie} UF: ${item.uf}`).to.be.false;
    });
  });

  it('deve retornar erro para estado inválido', () => {
    const result = validate_inscricaoestadual('123', 'xx');
    expect(result).to.be.an('error');
    if (result instanceof Error) {
      expect(result.message).to.equal('estado não é válido');
    }
  });

  it('deve aceitar "ISENTO"', () => {
    expect(validate_inscricaoestadual('ISENTO', 'sp')).to.be.true;
    expect(validate_inscricaoestadual('isento', 'mg')).to.be.true;
  });
});

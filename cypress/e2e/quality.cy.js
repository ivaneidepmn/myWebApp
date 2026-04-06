describe('QA - Página Quality (nível sênior)', () => {
  const baseUrl = 'http://localhost:5277';

  beforeEach(() => {
    cy.visit(baseUrl);
  });

  it('Deve acessar a página Quality pelo menu', () => {
    cy.contains('Qualidade').click();
    cy.url().should('include', '/Home/Quality');
  });

  it('Deve validar o título principal', () => {
    cy.visit(`${baseUrl}/Home/Quality`);
    cy.contains('Qualidade de Software').should('be.visible');
  });

  it('Deve validar os 3 pilares de QA', () => {
    cy.visit(`${baseUrl}/Home/Quality`);

    cy.contains('Validação QA').should('be.visible');
    cy.contains('Boas Práticas').should('be.visible');
    cy.contains('Visão DevOps').should('be.visible');
  });

  it('Deve validar textos estratégicos', () => {
    cy.visit(`${baseUrl}/Home/Quality`);

    cy.contains('Testes funcionais').should('be.visible');
    cy.contains('Pull Requests').should('be.visible');
    cy.contains('entregas contínuas').should('be.visible');
  });

  it('Deve validar navegação entre páginas', () => {
    cy.visit(`${baseUrl}/Home/Quality`);

    cy.contains('Home').click();
    cy.url().should('eq', `${baseUrl}/`);

    cy.contains('Qualidade').click();
    cy.url().should('include', '/Home/Quality');
  });
});
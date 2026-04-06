describe('QA - Página Quality', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('Deve acessar a página Quality pelo menu', () => {
    cy.contains('Qualidade')
      .should('be.visible')
      .click();

    cy.url().should('include', '/Home/Quality');
  });

  it('Deve validar o título principal', () => {
    cy.visit('/Home/Quality');

    cy.contains('Qualidade de Software')
      .should('be.visible');
  });

  it('Deve validar os 3 pilares de QA', () => {
    cy.visit('/Home/Quality');

    cy.contains('Validação QA').should('be.visible');
    cy.contains('Boas Práticas').should('be.visible');
    cy.contains('Visão DevOps').should('be.visible');
  });

  it('Deve validar textos estratégicos', () => {
    cy.visit('/Home/Quality');

    cy.contains('Testes funcionais').should('be.visible');
    cy.contains('Pull Requests').should('be.visible');
    cy.contains('entregas contínuas').should('be.visible');
  });

  it('Deve validar navegação entre páginas', () => {
    cy.visit('/Home/Quality');

    cy.contains('Home')
      .should('be.visible')
      .click();

    cy.url().should('eq', `${Cypress.config('baseUrl')}/`);

    cy.contains('Qualidade')
      .should('be.visible')
      .click();

    cy.url().should('include', '/Home/Quality');
  });
});
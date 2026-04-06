describe('QA - Página Quality (Nível Sênior)', () => {

  beforeEach(() => {
    cy.visit('/');
  });

  // 🔹 Navegação via menu (robusto)
  it('Deve acessar a página Quality pelo menu', () => {
    cy.contains('a', 'Qualidade')
      .should('be.visible')
      .click();

    cy.url().should('include', '/Home/Quality');
    cy.contains('Qualidade de Software').should('be.visible');
  });

  // 🔹 Título principal
  it('Deve validar o título principal', () => {
    cy.visit('/Home/Quality');

    cy.contains('h1', 'Qualidade de Software')
      .should('be.visible');
  });

  // 🔹 Cards principais (estrutura + conteúdo)
  it('Deve validar os 3 pilares de QA', () => {
    cy.visit('/Home/Quality');

    cy.get('.card').should('have.length.at.least', 3);

    cy.contains('Validação QA').should('be.visible');
    cy.contains('Boas Práticas').should('be.visible');
    cy.contains('Visão DevOps').should('be.visible');
  });

  // 🔹 Conteúdo estratégico (valor de negócio)
  it('Deve validar textos estratégicos', () => {
    cy.visit('/Home/Quality');

    cy.contains('Testes funcionais').should('exist');
    cy.contains('Pull Requests').should('exist');
    cy.contains('entregas contínuas').should('exist');
  });

  // 🔹 Seção QA / DevOps (🔥 diferencial sênior)
  it('Deve validar seção Visão QA / DevOps', () => {
    cy.visit('/Home/Quality');

    cy.contains('Visão QA / DevOps').should('be.visible');

    cy.contains('Integridade do código').should('exist');
    cy.contains('Ambiente consistente').should('exist');
    cy.contains('Pipeline ready').should('exist');
  });

  // 🔹 Identidade profissional (🔥 branding pessoal)
  it('Deve validar identidade profissional', () => {
    cy.visit('/Home/Quality');

    cy.contains('Ivaneide Pires Monteiro do Nascimento')
      .should('be.visible');

    cy.contains('QA')
      .should('exist');
  });

  // 🔹 Imagem de perfil (UX + branding)
  it('Deve validar imagem de perfil carregada', () => {
    cy.visit('/Home/Quality');

    cy.get('img[src*="ivaneide-profile"]')
      .should('be.visible');
  });

  // 🔹 Navegação completa (fluxo real do usuário)
  it('Deve validar navegação entre páginas', () => {
    cy.visit('/Home/Quality');

    cy.contains('a', 'Home')
      .should('be.visible')
      .click();

    cy.url().should('eq', `${Cypress.config('baseUrl')}/`);

    cy.contains('a', 'Qualidade')
      .should('be.visible')
      .click();

    cy.url().should('include', '/Home/Quality');
  });

});
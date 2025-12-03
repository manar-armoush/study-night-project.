describe("Navigation Tests", () => {
  beforeEach(() => {
    cy.visit("http://localhost:1234");
  });

  it("navigates to Card Sets page", () => {
    cy.get("#cardSetPage").click();
    cy.contains("Study Set Library").should("exist");
  });

  it("navigates to About page", () => {
    cy.get("#aboutPage").click();
    cy.contains("About").should("exist");
  });

  it("navigates to Home page", () => {
    cy.get("#homePage").click();
    cy.contains("Welcome").should("exist"); // حسب عنوان صفحتك
  });
});

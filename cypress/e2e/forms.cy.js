describe("Form Tests", () => {
  beforeEach(() => {
    // نزور الصفحة الرئيسية
    cy.visit("http://localhost:1234");

    // نذهب لصفحة Card Sets
    cy.get("#cardSetPage").click();
  });

  it("submits Create Set form with valid input", () => {
    // نكشف الفورم
    cy.get('[data-cy="toggle_form"]').click();

    // نكتب اسم جديد
    cy.get('input[name="titleInput"]').type("My New Set");

    // نضغط إرسال
    cy.get('input[type="submit"]').click();

    // نتحقق أن الاسم ظهر بين الـ sets
    cy.contains("My New Set");
  });

  it("shows error on empty input", () => {
    // نكشف الفورم
    cy.get('[data-cy="toggle_form"]').click();

    // تأكد أن input موجود
    cy.get('input[name="titleInput"]').should("exist");

    // نضغط submit بدون كتابة شيء
    cy.get('input[type="submit"]').click();

    // تحقق من رسالة الخطأ المحددة
    cy.contains("TITLE CANNOT BE EMPTY");
  });
});

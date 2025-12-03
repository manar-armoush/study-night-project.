//DO NOT CHANGE ANYTHING IN THIS FILE//
import {
  createLabel,
  createInput,
  createSubmitButton,
} from "./utilityRenderFunctions.js";
import { showError } from "./errors.js";
import { renderFlashCards } from "./cardsPage.js";

// Function to render form for creating new flashcards
const renderCardForm = (setCards) => {
  const form = document.createElement("form");
  form.setAttribute("data-cy", "card_form");

  const labelTerm = createLabel("Term", "term");
  const inputTerm = createInput("term");

  const labelDesc = createLabel("Description", "description");
  const inputDesc = createInput("description");

  const submitBtn = createSubmitButton("Add Card");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const term = inputTerm.value.trim();
    const description = inputDesc.value.trim();

    if (!term || !description) {
      showError("Term and Description cannot be empty");
      return;
    }

    setCards.push({ term, description });
    renderFlashCards(setCards);
    inputTerm.value = "";
    inputDesc.value = "";
  });

  form.append(labelTerm, inputTerm, labelDesc, inputDesc, submitBtn);
  return form;
};

export { renderCardForm };

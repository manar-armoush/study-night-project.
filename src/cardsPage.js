//DO NOT CHANGE ANYTHING IN THIS FILE//
import { renderCardForm } from "./createCard.js";
import { shuffle } from "./shuffle";
import { createToggleButton } from "./utilityRenderFunctions.js";

const renderSide = (text, className) => {
  const div = document.createElement("div");
  div.className = className;
  const p = document.createElement("p");
  p.textContent = text;
  div.append(p);
  return div;
};

const generateFlashCard = (card) => {
  const termSide = renderSide(card.term, "term");
  const descriptionSide = renderSide(card.description, "description");

  const innerCard = document.createElement("div");
  innerCard.className = "innerCard";
  innerCard.append(termSide, descriptionSide);

  const cardContainer = document.createElement("div");
  cardContainer.className = "cardContainer";
  cardContainer.append(innerCard);
  return cardContainer;
};

const renderFlashCards = (set, index = 0) => {
  const main = document.querySelector("main");
  main.innerHTML = "";

  const container = document.createElement("div");
  container.className = "cardPageContainer";

  if (set.length) {
    const currentCard = generateFlashCard(set[index]);

    const previousBtn = createNavigationButton("Previous", () => {
      index = index > 0 ? index - 1 : set.length - 1;
      renderFlashCards(set, index);
    });

    const nextBtn = createNavigationButton("Next", () => {
      index = index < set.length - 1 ? index + 1 : 0;
      renderFlashCards(set, index);
    });

    const nextAndPrevBtn = document.createElement("div");
    nextAndPrevBtn.className = "nextAndPrevBtnContainer";
    nextAndPrevBtn.append(previousBtn, nextBtn);

    container.append(currentCard, nextAndPrevBtn);
  }

  const form = renderCardForm(set);
  form.className = "notVisible";

  const addCardBtn = createToggleButton("Add New Card", form);
  addCardBtn.setAttribute("data-cy", "toggle_form");

  const shuffleBtn = document.createElement("button");
  shuffleBtn.textContent = "Shuffle Cards";
  shuffleBtn.addEventListener("click", () => shuffleCards(set));

  container.append(shuffleBtn, addCardBtn, form);
  main.append(container);
};

const createNavigationButton = (text, onClick) => {
  const btn = document.createElement("button");
  btn.textContent = text;
  btn.addEventListener("click", onClick);
  return btn;
};

const shuffleCards = (set) => {
  const shuffled = shuffle(set);
  renderFlashCards(shuffled);
};

export { renderSide, generateFlashCard, renderFlashCards };

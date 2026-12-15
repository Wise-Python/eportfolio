// Generate both views from the same element. Treat the visitor's text as text.
const choice = document.querySelector('#tag-choice');
const words = document.querySelector('#tag-text');
const explanations = {
  h3: 'An h3 introduces a subsection under an h2. Choose the level that fits the page outline.',
  p: 'A p groups a paragraph of text. A reader can move between paragraphs without treating each one as a heading.',
  strong: 'Strong marks important content, such as an allergy warning. Browsers usually show it in bold.',
  em: 'Em adds stress to a word or phrase. Read “only today” aloud and notice how the emphasis affects the offer.',
  mark: 'Mark highlights text that matters in context, such as a matching drink in a search result.'
};

function renderTag() {
  const element = document.createElement(choice.value);
  element.textContent = words.value;
  document.querySelector('#tag-source').textContent = element.outerHTML;
  document.querySelector('#tag-preview').replaceChildren(element);
}
function updateNote() {
  document.querySelector('#tag-note').textContent = explanations[choice.value];
  renderTag();
}
choice.addEventListener('change', updateNote);
words.addEventListener('input', renderTag);
document.querySelector('#tag-reset').addEventListener('click', () => {
  choice.selectedIndex = 0;
  words.value = words.defaultValue;
  updateNote();
});
document.querySelector('.lab-tools').hidden = false;
updateNote();

const form = document.querySelector('#contactForm');
const statusMessage = document.querySelector('#formStatus');
form.addEventListener('submit', event => {
  event.preventDefault();
  statusMessage.textContent = 'The browser accepted both fields. No details were sent.';
});
function clearMessage() {
  statusMessage.textContent = '';
}
form.addEventListener('input', clearMessage);
form.addEventListener('reset', clearMessage);

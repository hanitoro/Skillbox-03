'use strict';

const surveyForm = document.querySelector('.survey-form');
const ratingInput = document.querySelector('.rating');
const ratingValue = document.querySelector('.rating-value');
const surveyResults = document.querySelector('.survey-results');

const validators = {
  username: {
    isValid: value => value.trim() !== '',
    errorMessage: 'Введите имя пользователя.',
    errorElement: surveyForm.querySelector('.username-error')
  },
  email: {
    isValid: (value, field) => value.trim() !== '' && !field.validity.typeMismatch,
    errorMessage: 'Введите корректный адрес электронной почты.',
    errorElement: surveyForm.querySelector('.email-error')
  }
};

ratingInput.addEventListener('input', () => {
  ratingValue.value = ratingInput.value;
});

surveyForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(surveyForm);
  let firstInvalidField = null;

  for (const [name, validator] of Object.entries(validators)) {
    const field = surveyForm.elements.namedItem(name);
    const isValid = validator.isValid(formData.get(name), field);
    validator.errorElement.textContent = isValid ? '' : validator.errorMessage;
    field.setAttribute('aria-invalid', String(!isValid));
    if (!isValid) {
      firstInvalidField ??= field;
    }
  }

  if (firstInvalidField) {
    surveyResults.hidden = true;
    firstInvalidField.focus();
    return;
  }

  const interests = formData.getAll('interests');

  const heading = document.createElement('h2');
  heading.textContent = 'Результаты опроса:';
  surveyResults.replaceChildren(heading);

  const results = [
    ['Имя пользователя', formData.get('username').trim()],
    ['Email', formData.get('email').trim()],
    ['Пол', formData.get('gender') ?? 'Не указан'],
    ['Оценка сервиса', formData.get('rating')],
    ['Интересы пользователя', interests.length > 0 ? interests.join(', ') : 'Не выбраны'],
    ['Дополнительные комментарии', formData.get('comments').trim()]
  ];

  results.forEach((result) => {
    const paragraph = document.createElement('p');
    paragraph.textContent = result[0] + ': ' + result[1];
    surveyResults.append(paragraph);
  });

  surveyResults.hidden = false;
});

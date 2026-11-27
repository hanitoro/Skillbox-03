'use strict';

const deliveryForm = document.querySelector('.delivery-form');
const deliveryError = document.querySelector('.delivery-error');
const productList = document.querySelector('.product-list');

const isPositiveNumber = value => Number.isFinite(+value) && +value > 0;

const validators = {
  productName: { isValid: value => value !== '', errorMessage: 'Введите название товара.' },
  weight: { isValid: isPositiveNumber, errorMessage: 'Введите положительный вес товара.' },
  distance: { isValid: isPositiveNumber, errorMessage: 'Введите положительное расстояние доставки.' }
};

function appendProduct(product) {
  const row = document.createElement('tr');
  const values = [
    product.name,
    product.weight,
    product.distance,
    product.deliveryCost.toFixed(2) + ' руб.'
  ];

  values.forEach((value) => {
    const cell = document.createElement('td');
    cell.textContent = value;
    row.append(cell);
  });

  productList.appendChild(row);
}

deliveryForm.addEventListener('submit', (event) => {
  event.preventDefault();
  deliveryError.textContent = '';

  const formData = new FormData(deliveryForm);
  for (const [name, validator] of Object.entries(validators)) {
    if (!validator.isValid(formData.get(name).trim())) {
      deliveryError.textContent = validator.errorMessage;
      deliveryForm.elements.namedItem(name).focus();
      return;
    }
  }

  const name = formData.get('productName').trim();
  const weight = +formData.get('weight');
  const distance = +formData.get('distance');
  const deliveryCost = (weight * distance) / 10;

  if (!Number.isFinite(deliveryCost)) {
    deliveryError.textContent = 'Слишком большие значения для расчёта стоимости доставки.';
    return;
  }

  appendProduct({ name, weight, distance, deliveryCost });
  deliveryForm.reset();
});

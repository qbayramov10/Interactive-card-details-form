// 1. HTML elementlərini seçirik
const nameInput = document.getElementById('name-input');
const numberInput = document.getElementById('number-input');
const monthInput = document.getElementById('month-input');
const yearInput = document.getElementById('year-input');
const cvcInput = document.getElementById('cvc-input');

const cardName = document.getElementById('card-name-display');
const cardNumber = document.getElementById('card-number-display');
const cardMonth = document.getElementById('card-month-display');
const cardYear = document.getElementById('card-year-display');
const cardCvc = document.getElementById('card-cvc-display');

const form = document.getElementById('card-form');
const thankYou = document.getElementById('thank-you');
const continueBtn = document.getElementById('continue-btn');

// 2. Yazdıqca kartın üstündə canlı dəyişməsi
nameInput.addEventListener('input', () => {
  cardName.innerText = nameInput.value || 'JANE APPLESEED';
});

numberInput.addEventListener('input', (e) => {
  // Hər 4 rəqəmdən bir boşluq qoyur
  let formatted = e.target.value.replace(/\s+/g, '').replace(/(\d{4})/g, '$1 ').trim();
  e.target.value = formatted;
  cardNumber.innerText = formatted || '0000 0000 0000 0000';
});

monthInput.addEventListener('input', () => {
  cardMonth.innerText = monthInput.value || '00';
});

yearInput.addEventListener('input', () => {
  cardYear.innerText = yearInput.value || '00';
});

cvcInput.addEventListener('input', () => {
  cardCvc.innerText = cvcInput.value || '000';
});

// 3. Xəta göstərmə funksiyası
function setError(input, message, customErrorEl = null) {
  const errorEl = customErrorEl || input.parentElement.querySelector('.error-msg');
  if (message) {
    errorEl.innerText = message;
    input.classList.add('error-border');
    return false;
  } else {
    errorEl.innerText = '';
    input.classList.remove('error-border');
    return true;
  }
}

// 4. Confirm basılanda yoxlama
form.addEventListener('submit', (e) => {
  e.preventDefault(); // Səhifənin yenilənməsinin qarşısını alır
  let isValid = true;

  // Ad yoxlaması
  if (!nameInput.value.trim()) {
    isValid = setError(nameInput, "Can't be blank");
  } else {
    setError(nameInput, '');
  }

  // Kart nömrəsi yoxlaması (boşluqları çıxıb rəqəm olub-olmadığına baxırıq)
  const rawNumber = numberInput.value.replace(/\s/g, '');
  if (!rawNumber) {
    isValid = setError(numberInput, "Can't be blank");
  } else if (!/^\d+$/.test(rawNumber)) {
    isValid = setError(numberInput, "Wrong format, numbers only");
  } else if (rawNumber.length < 16) {
    isValid = setError(numberInput, "Must be 16 digits");
  } else {
    setError(numberInput, '');
  }

  // Tarix (MM/YY) yoxlaması
  const dateError = document.getElementById('date-error');
  if (!monthInput.value || !yearInput.value) {
    isValid = setError(monthInput, "Can't be blank", dateError);
    if (!yearInput.value) yearInput.classList.add('error-border');
  } else if (!/^\d+$/.test(monthInput.value) || !/^\d+$/.test(yearInput.value)) {
    isValid = setError(monthInput, "Numbers only", dateError);
  } else {
    setError(monthInput, '', dateError);
    yearInput.classList.remove('error-border');
  }

  // CVC yoxlaması
  if (!cvcInput.value) {
    isValid = setError(cvcInput, "Can't be blank");
  } else if (!/^\d{3}$/.test(cvcInput.value)) {
    isValid = setError(cvcInput, "Must be 3 digits");
  } else {
    setError(cvcInput, '');
  }

  // Hər şey düzdürsə ekranı dəyiş
  if (isValid) {
    form.classList.add('hidden');
    thankYou.classList.remove('hidden');
  }
});

// 5. Continue düyməsi formu sıfırlayır
continueBtn.addEventListener('click', () => {
  form.reset();
  cardName.innerText = 'JANE APPLESEED';
  cardNumber.innerText = '0000 0000 0000 0000';
  cardMonth.innerText = '00';
  cardYear.innerText = '00';
  cardCvc.innerText = '000';
  thankYou.classList.add('hidden');
  form.classList.remove('hidden');
});

var selectedPlan = 'Estudante VIP';
var monthlyPrice = 19.90;
var annualBilling = false;
var couponApplied = false;
var fluencyLevel = 'Iniciante';
var isSubmitting = false;

function formatPrice(value) {
  return 'R$ ' + value.toFixed(2).replace('.', ',');
}

function getCurrentPrice() {
  var price = monthlyPrice;
  if (annualBilling && price > 0) {
    price = price * 0.8;
  }
  if (couponApplied && price > 0) {
    price = price * 0.9;
  }
  return price;
}

function updatePlanSummary() {
  var name = document.getElementById('summaryPlanName');
  var price = document.getElementById('summaryPlanPrice');
  var currentPrice = getCurrentPrice();
  name.textContent = selectedPlan;
  if (monthlyPrice === 0) {
    price.textContent = 'R$ 0 / sempre';
  } else {
    price.textContent = formatPrice(currentPrice) + '/mês' + (annualBilling ? ' · anual' : '');
  }
}

function updatePrices() {
  var cards = document.getElementsByClassName('plan-card');
  var i;
  for (i = 0; i < cards.length; i++) {
    var basePrice = parseFloat(cards[i].getAttribute('data-monthly'));
    var priceValue = basePrice;
    var priceStrong = cards[i].getElementsByTagName('strong')[0];
    var priceSmall = cards[i].getElementsByTagName('small')[0];
    if (annualBilling && basePrice > 0) {
      priceValue = basePrice * 0.8;
    }
    priceStrong.textContent = basePrice === 0 ? 'R$ 0' : formatPrice(priceValue);
    priceSmall.textContent = basePrice === 0 ? '/ sempre' : (annualBilling ? '/ mês · anual' : '/ mês');
  }
  document.getElementById('billingNote').textContent = annualBilling ? 'Cobrança anual com 20% de desconto. Cancele quando quiser.' : 'Sem compromisso. Cancele quando quiser.';
  updatePlanSummary();
}

function setBilling(isAnnual) {
  annualBilling = isAnnual;
  document.getElementById('monthlyButton').className = isAnnual ? 'billing-button' : 'billing-button is-selected';
  document.getElementById('annualButton').className = isAnnual ? 'billing-button is-selected' : 'billing-button';
  document.getElementById('monthlyButton').setAttribute('aria-pressed', isAnnual ? 'false' : 'true');
  document.getElementById('annualButton').setAttribute('aria-pressed', isAnnual ? 'true' : 'false');
  updatePrices();
}

function selectPlan(card) {
  var cards = document.getElementsByClassName('plan-card');
  var i;
  for (i = 0; i < cards.length; i++) {
    cards[i].className = cards[i].className.replace(' is-selected', '');
    cards[i].setAttribute('aria-pressed', 'false');
  }
  card.className += ' is-selected';
  card.setAttribute('aria-pressed', 'true');
  selectedPlan = card.getAttribute('data-plan');
  monthlyPrice = parseFloat(card.getAttribute('data-monthly'));
  updatePlanSummary();
}

function validateForm() {
  var email = document.getElementById('email');
  var password = document.getElementById('password');
  var message = document.getElementById('formMessage');
  message.textContent = '';
  if (email.value.trim() === '' || !email.checkValidity()) {
    message.textContent = 'Digite um e-mail válido para continuar.';
    email.focus();
    return false;
  }
  if (password.value.length < 6) {
    message.textContent = 'Sua senha precisa ter pelo menos 6 caracteres.';
    password.focus();
    return false;
  }
  return true;
}

function showResult() {
  var finalPrice = getCurrentPrice();
  document.getElementById('resultEmail').textContent = document.getElementById('email').value.trim();
  document.getElementById('resultLanguage').textContent = document.getElementById('language').value;
  document.getElementById('resultLevel').textContent = fluencyLevel;
  if (monthlyPrice === 0) {
    document.getElementById('resultPlan').textContent = selectedPlan + ' — R$ 0';
  } else {
    document.getElementById('resultPlan').textContent = selectedPlan + ' — ' + formatPrice(finalPrice) + '/mês' + (annualBilling ? ' (cobrança anual)' : '') + (couponApplied ? ' (cupom aplicado)' : '');
  }
  document.getElementById('resultOverlay').hidden = false;
  document.getElementById('closeResult').focus();
}

window.onload = function () {
  var planCards = document.getElementsByClassName('plan-card');
  var i;
  for (i = 0; i < planCards.length; i++) {
    planCards[i].onclick = function () {
      selectPlan(this);
    };
  }

  var levelButtons = document.getElementsByClassName('level-button');
  for (i = 0; i < levelButtons.length; i++) {
    levelButtons[i].onclick = function () {
      var j;
      for (j = 0; j < levelButtons.length; j++) {
        levelButtons[j].className = 'level-button';
        levelButtons[j].setAttribute('aria-pressed', 'false');
      }
      this.className = 'level-button is-active';
      this.setAttribute('aria-pressed', 'true');
      fluencyLevel = this.getAttribute('data-level');
    };
  }

  document.getElementById('monthlyButton').onclick = function () { setBilling(false); };
  document.getElementById('annualButton').onclick = function () { setBilling(true); };

  document.getElementById('activePlan').onchange = function () {
    var plans = document.getElementById('plans');
    if (this.checked) {
      plans.className += ' is-hidden';
    } else {
      plans.className = plans.className.replace(' is-hidden', '');
    }
  };

  document.getElementById('togglePassword').onclick = function () {
    var password = document.getElementById('password');
    var isVisible = password.type === 'password';
    password.type = isVisible ? 'text' : 'password';
    this.textContent = isVisible ? 'OCULTAR' : 'VER';
    this.setAttribute('aria-label', isVisible ? 'Ocultar senha' : 'Mostrar senha');
    this.setAttribute('aria-pressed', isVisible ? 'true' : 'false');
  };

  document.getElementById('coupon').oninput = function () {
    var status = document.getElementById('couponStatus');
    couponApplied = this.value.trim().toUpperCase() === 'ESTUDANTE10';
    if (couponApplied) {
      status.textContent = '−10% APLICADO';
      status.className = 'coupon-valid';
    } else {
      status.textContent = this.value.trim() === '' ? 'OPCIONAL' : 'CÓDIGO INVÁLIDO';
      status.className = '';
    }
    updatePlanSummary();
  };

  var remember = document.getElementById('remember');
  var emailInput = document.getElementById('email');
  var savedEmail = localStorage.getItem('multilinguasEmail');
  if (savedEmail) {
    emailInput.value = savedEmail;
    remember.checked = true;
  }
  remember.onchange = function () {
    if (this.checked && emailInput.value.trim() !== '') {
      localStorage.setItem('multilinguasEmail', emailInput.value.trim());
    } else if (!this.checked) {
      localStorage.removeItem('multilinguasEmail');
    }
  };
  emailInput.onchange = function () {
    if (remember.checked && this.value.trim() !== '') {
      localStorage.setItem('multilinguasEmail', this.value.trim());
    }
  };

  document.getElementById('loginForm').onsubmit = function (event) {
    event.preventDefault();
    if (isSubmitting || !validateForm()) {
      return false;
    }
    if (remember.checked) {
      localStorage.setItem('multilinguasEmail', emailInput.value.trim());
    } else {
      localStorage.removeItem('multilinguasEmail');
    }
    isSubmitting = true;
    var track = document.getElementById('loadingTrack');
    track.className = 'loading-track is-visible';
    track.offsetWidth;
    track.className = 'loading-track is-visible is-loading';
    window.setTimeout(function () {
      track.className = 'loading-track';
      isSubmitting = false;
      showResult();
    }, 750);
    return false;
  };

  document.getElementById('googleLogin').onclick = function () {
    document.getElementById('formMessage').textContent = 'O acesso com Google estará disponível em breve.';
  };
  document.getElementById('githubLogin').onclick = function () {
    document.getElementById('formMessage').textContent = 'O acesso com GitHub estará disponível em breve.';
  };
  document.getElementById('forgotPassword').onclick = function () {
    document.getElementById('formMessage').textContent = 'Entre em contato com o suporte para recuperar sua senha.';
  };

  function closeResult() {
    document.getElementById('resultOverlay').hidden = true;
  }
  document.getElementById('closeResult').onclick = closeResult;
  document.getElementById('doneButton').onclick = closeResult;
  document.getElementById('resultOverlay').onclick = function (event) {
    if (event.target === this) {
      closeResult();
    }
  };

  updatePrices();
};

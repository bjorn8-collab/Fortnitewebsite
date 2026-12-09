const popup = document.querySelector('#login-popup');
const loginKnop = document.querySelector('#open-login');
const titel = document.querySelector('#login-titel');
const inlogformulier = document.querySelector('#inlogformulier');
const registratieformulier = document.querySelector('#registratieformulier');
const wachtwoord = document.querySelector('#registratie-wachtwoord');
const herhaaldWachtwoord = document.querySelector('#herhaal-wachtwoord');
const melding = document.querySelector('#login-melding');

function toonFormulier(registreren) {
  titel.textContent = registreren ? 'Registreren' : 'Inloggen';
  inlogformulier.hidden = registreren;
  registratieformulier.hidden = !registreren;
  melding.textContent = '';
}

function openLogin() {
  toonFormulier(false);
  popup.showModal();
  loginKnop.hidden = true;
}

loginKnop.addEventListener('click', openLogin);

document.querySelector('#sluit-login').addEventListener('click', () => {
  popup.close();
});

document.querySelector('#toon-registratie').addEventListener('click', () => {
  toonFormulier(true);
  document.querySelector('#registratie-email').focus();
});

document.querySelector('#toon-inloggen').addEventListener('click', () => {
  toonFormulier(false);
  document.querySelector('#email').focus();
});

inlogformulier.addEventListener('submit', (event) => {
  event.preventDefault();
  melding.textContent = 'Voor echt inloggen moet de site nog worden aangesloten op een inlogdienst.';
});

registratieformulier.addEventListener('submit', (event) => {
  event.preventDefault();

  if (wachtwoord.value !== herhaaldWachtwoord.value) {
    melding.textContent = 'De twee wachtwoorden komen niet overeen.';
    herhaaldWachtwoord.focus();
    return;
  }

  melding.textContent = 'Het formulier is gecontroleerd. Voor een echt account is een inlogdienst nodig.';
});

popup.addEventListener('close', () => {
  inlogformulier.reset();
  registratieformulier.reset();
  loginKnop.hidden = false;
  loginKnop.focus();
});

openLogin();

/**
       * Lógica de UI - Interação e Validação
       */

// 1. Alternância de Tema (Claro/Escuro)
const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;

themeToggle.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    htmlElement.setAttribute('data-theme', newTheme);
});

// 2. Menu Responsivo Mobile
const mobileToggle = document.getElementById('mobileToggle');
const navLinks = document.getElementById('navLinks');

mobileToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Fecha o menu mobile ao clicar num link
function closeMenu() {
    if (window.innerWidth <= 768) {
        navLinks.classList.remove('active');
    }
}

// 3. Validação e Submissão do Formulário
const form = document.getElementById('contactForm');

form.addEventListener('submit', function (event) {
    event.preventDefault(); // Impede o envio real do formulário (recarregamento da página)

    let isValid = true;

    // Elementos
    const nomeInput = document.getElementById('nome');
    const emailInput = document.getElementById('email');
    const msgInput = document.getElementById('mensagem');

    // RegEx seguro e eficiente para validação básica de e-mail
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Resetando erros visuais
    document.querySelectorAll('.error-msg').forEach(el => el.style.display = 'none');

    // Validação de Nome
    if (nomeInput.value.trim() === '') {
        document.getElementById('erroNome').style.display = 'block';
        isValid = false;
    }

    // Validação de E-mail
    if (!emailRegex.test(emailInput.value.trim())) {
        document.getElementById('erroEmail').style.display = 'block';
        isValid = false;
    }

    // Validação de Mensagem
    if (msgInput.value.trim() === '') {
        document.getElementById('erroMensagem').style.display = 'block';
        isValid = false;
    }

    // Se for válido, simula o envio
    if (isValid) {
        // Exibe Modal de sucesso
        document.getElementById('successModal').classList.add('active');

        // Limpa o formulário ***está com problema verificar a função***
        form.reset();
    }
});

// 4. Fechar Modal
function closeModal() {
    document.getElementById('successModal').classList.remove('active');
}
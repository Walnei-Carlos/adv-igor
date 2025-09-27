document.addEventListener('DOMContentLoaded', function() {
    
    // --- Lógica do Modal ---
    const modal = document.getElementById('contactModal');
    const openBtn = document.getElementById('openModalBtn');
    const closeBtn = document.querySelector('.close-btn');

    function openModal() {
        if (modal) modal.style.display = 'flex';
    }

    function closeModal() {
        if (modal) modal.style.display = 'none';
    }

    if (openBtn) openBtn.addEventListener('click', function(e) {
        e.preventDefault();
        openModal();
    });

    if (closeBtn) closeBtn.addEventListener('click', closeModal);

    window.addEventListener('click', function(event) {
        if (event.target == modal) {
            closeModal();
        }
    });

    window.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            closeModal();
        }
    });

    // --- Lógica de Envio de E-mail com EmailJS ---
    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Impede o envio padrão do formulário

            const btn = this.querySelector('button[type="submit"]');
            const originalBtnText = btn.textContent;
            btn.textContent = 'Enviando...'; // Feedback visual para o usuário
            btn.disabled = true;

            // Suas chaves do EmailJS
            const serviceID = 'SEU_SERVICE_ID'; // Cole seu Service ID aqui
            const templateID = 'SEU_TEMPLATE_ID'; // Cole seu Template ID aqui
            const userID = 'SEU_USER_ID';     // Cole seu User ID (Public Key) aqui (encontre em Account > API Keys)

            emailjs.init(userID);

            emailjs.sendForm(serviceID, templateID, this)
                .then(() => {
                    alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
                    contactForm.reset();
                    closeModal();
                    btn.textContent = originalBtnText;
                    btn.disabled = false;
                }, (err) => {
                    alert('Ocorreu um erro ao enviar a mensagem. Por favor, tente novamente.\n' + JSON.stringify(err));
                    btn.textContent = originalBtnText;
                    btn.disabled = false;
                });
        });
    }
});
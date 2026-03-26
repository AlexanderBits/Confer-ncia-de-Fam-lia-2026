document.addEventListener('DOMContentLoaded', () => {
    const registrationForm = document.getElementById('registrationForm');
    const registrationSection = document.getElementById('registration');
    const paymentSection = document.getElementById('payment');
    const copyButtons = document.querySelectorAll('.btn-copy');

    // Form Submission
    registrationForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Collect data
        const formData = new FormData(registrationForm);
        const data = Object.fromEntries(formData.entries());
        data.timestamp = new Date().toLocaleString('pt-BR');

        // Processing Visuals
        const submitBtn = registrationForm.querySelector('button');
        const originalText = submitBtn.innerText;
        submitBtn.disabled = true;
        submitBtn.innerText = 'ENVIANDO DADOS...';

        // --- INTEGRAÇÃO GOOGLE SHEETS ---
        // COLE SUA URL DO GOOGLE SCRIPT AQUI:
        // COLE SUA URL COMPLETA DO GOOGLE APPS SCRIPT AQUI:
        const WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbxHItz0xNx_H7r4YHe5o9M_4hQFogJ2UxFB6M7FxFYjL2aQEzkH7vcenMNUZcxZv5Song/exec";

        fetch(WEBHOOK_URL, {
            method: 'POST',
            mode: 'no-cors', // Necessário para Google Scripts
            cache: 'no-cache',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        }).then(() => {
            console.log('Dados enviados com sucesso!');
            finishRegistration();
        }).catch(err => {
            console.error('Erro ao enviar:', err);
            // Mesmo com erro, liberamos o pagamento para não travar o usuário
            finishRegistration();
        });

        function finishRegistration() {
            setTimeout(() => {
                registrationSection.classList.add('hidden');
                paymentSection.classList.remove('hidden');
                window.scrollTo({
                    top: paymentSection.offsetTop - 20,
                    behavior: 'smooth'
                });
            }, 800);
        }
    });

    // Copy to Clipboard functionality
    copyButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const textToCopy = btn.getAttribute('data-copy');
            navigator.clipboard.writeText(textToCopy).then(() => {
                const originalText = btn.innerText;
                btn.innerText = 'COPIADO!';
                btn.style.backgroundColor = '#25D366';

                setTimeout(() => {
                    btn.innerText = originalText;
                    btn.style.backgroundColor = '';
                }, 2000);
            });
        });
    });
});

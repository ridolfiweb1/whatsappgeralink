document.addEventListener('DOMContentLoaded', () => {
    const phoneInput = document.getElementById('phone');
    const messageInput = document.getElementById('message');
    const generateBtn = document.getElementById('generate-btn');
    const outputGroup = document.querySelector('.output-group');
    const generatedLinkInput = document.getElementById('generated-link');
    const copyBtn = document.getElementById('copy-btn');

    generateBtn.addEventListener('click', () => {
        const phone = phoneInput.value.replace(/\D/g, '');
        const message = encodeURIComponent(messageInput.value);

        if (phone) {
            const link = `https://wa.me/${phone}?text=${message}`;
            generatedLinkInput.value = link;
            outputGroup.style.display = 'flex';
        } else {
            alert('Por favor, insira um número de telefone válido.');
        }
    });

    copyBtn.addEventListener('click', () => {
        generatedLinkInput.select();
        document.execCommand('copy');
        alert('Link copiado para a área de transferência!');
    });
});

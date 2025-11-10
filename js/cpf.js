let currentCPF = '';

function generateCPF() {
    if (!checkLimit()) {
        showLimitWarning();
        return;
    }
    
    let cpf = '';
    for (let i = 0; i < 9; i++) {
        cpf += Math.floor(Math.random() * 10);
    }
    
    let soma = 0;
    for (let i = 0; i < 9; i++) {
        soma += parseInt(cpf.charAt(i)) * (10 - i);
    }
    let resto = soma % 11;
    let digito1 = resto < 2 ? 0 : 11 - resto;
    cpf += digito1;
    
    soma = 0;
    for (let i = 0; i < 10; i++) {
        soma += parseInt(cpf.charAt(i)) * (11 - i);
    }
    resto = soma % 11;
    let digito2 = resto < 2 ? 0 : 11 - resto;
    cpf += digito2;
    
    const cpfFormatado = cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
    
    currentCPF = cpfFormatado;
    document.getElementById('cpfNumber').textContent = cpfFormatado;
    document.getElementById('cpfDisplay').style.borderColor = '#6366f1';
    document.getElementById('cpfDisplay').style.borderStyle = 'solid';
    document.getElementById('btnCopy').disabled = false;
    
    incrementUsage();
}

function copyCPF() {
    if (!currentCPF) return;
    
    navigator.clipboard.writeText(currentCPF).then(() => {
        showToast('✅ CPF copiado!');
    }).catch(err => {
        const input = document.createElement('input');
        input.value = currentCPF;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
        showToast('✅ CPF copiado!');
    });
}

function showToast(message) {
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }
    
    const toast = document.createElement('div');
    toast.className = 'toast success';
    toast.innerHTML = `
        <span style="font-size: 1.5rem;">✓</span>
        <span>${message}</span>
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => toast.classList.add('show'), 100);
    
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}
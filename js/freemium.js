const FREE_LIMIT = 3;

function getToday() {
    return new Date().toDateString();
}

function getUsageData() {
    const data = localStorage.getItem('cpf_usage');
    if (!data) {
        return { date: getToday(), count: 0, total: 0 };
    }
    return JSON.parse(data);
}

function saveUsageData(data) {
    localStorage.setItem('cpf_usage', JSON.stringify(data));
}

function checkLimit() {
    const usage = getUsageData();
    const today = getToday();
    
    if (usage.date !== today) {
        usage.date = today;
        usage.count = 0;
        saveUsageData(usage);
    }
    
    if (usage.count >= FREE_LIMIT) {
        return false;
    }
    
    return true;
}

function incrementUsage() {
    const usage = getUsageData();
    const today = getToday();
    
    if (usage.date !== today) {
        usage.date = today;
        usage.count = 0;
    }
    
    usage.count++;
    usage.total++;
    saveUsageData(usage);
    
    updateStats();
}

function updateStats() {
    const usage = getUsageData();
    const today = getToday();
    
    if (usage.date !== today) {
        usage.count = 0;
    }
    
    const remaining = Math.max(0, FREE_LIMIT - usage.count);
    
    document.getElementById('statToday').textContent = usage.count;
    document.getElementById('statRemaining').textContent = remaining;
    
    if (remaining === 0) {
        showLimitWarning();
    }
}

function showLimitWarning() {
    document.getElementById('limitWarning').classList.remove('hidden');
}

window.addEventListener('load', () => {
    updateStats();
});
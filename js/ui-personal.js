// UI: Personal Finance
const UIPersonal = {
    render() {
        const container = document.getElementById('personal-container');
        if (!container) return;
        container.innerHTML = `
            <div class="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 shadow-xl backdrop-blur-md space-y-4">
                <h2 class="text-lg font-bold">Personal Finance Tracker</h2>
                <p class="text-xs text-slate-400">Track your personal income, pocket expenses, savings, and categories.</p>
                <div class="p-4 rounded-xl bg-slate-800/60 border border-slate-700/60">
                    <p class="text-sm text-slate-300">No personal expenses recorded yet.</p>
                </div>
            </div>
        `;
    }
};

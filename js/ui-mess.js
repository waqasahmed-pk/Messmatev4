// UI: Mess 8-Friends
const UIMess = {
    render() {
        const container = document.getElementById('mess-container');
        if (!container) return;
        container.innerHTML = `
            <div class="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 shadow-xl backdrop-blur-md space-y-4">
                <h2 class="text-lg font-bold">8-Friends Mess Ledger & Attendance</h2>
                <p class="text-xs text-slate-400">Manage daily cooked meal attendance and common grocery expenses for all 8 household members (${State.data.members.join(', ')}).</p>
                <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
                    ${State.data.members.map(m => `
                        <div class="p-4 rounded-xl bg-slate-800/60 border border-slate-700/60 flex flex-col justify-between">
                            <span class="font-semibold text-sm">${m}</span>
                            <span class="text-xs text-emerald-400 mt-2">Active Member</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }
};

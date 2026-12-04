// UI: Notes
const UINotes = {
    render() {
        const container = document.getElementById('notes-container');
        if (!container) return;
        container.innerHTML = `
            <div class="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 shadow-xl backdrop-blur-md space-y-4">
                <h2 class="text-lg font-bold">Household & Personal Notes</h2>
                <p class="text-xs text-slate-400">Jot down quick reminders, shopping lists, or maintenance logs.</p>
                <textarea class="w-full h-32 p-3 rounded-xl bg-slate-800/80 border border-slate-700 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Type notes here..."></textarea>
            </div>
        `;
    }
};

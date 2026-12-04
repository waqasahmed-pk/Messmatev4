// UI: Settings (Header Customization, Logo, Backup/Restore)
const UISettings = {
    render() {
        const container = document.getElementById('settings-container');
        if (!container) return;
        const config = State.data.headerConfig || { title: 'MessMate 2.0', subtitle: 'Shared Household & Expense Manager', logoUrl: '' };

        container.innerHTML = `
            <div class="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 shadow-xl backdrop-blur-md space-y-6">
                <h2 class="text-lg font-bold">Settings & Branding</h2>
                
                <div class="space-y-4 border-b border-slate-800 pb-6">
                    <h3 class="text-sm font-semibold text-indigo-400">Header Customization & Logo</h3>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label class="block text-xs font-medium text-slate-400 mb-1">App Title</label>
                            <input type="text" id="setting-header-title" value="${config.title}" class="w-full p-2.5 rounded-xl bg-slate-800 border border-slate-700 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500">
                        </div>
                        <div>
                            <label class="block text-xs font-medium text-slate-400 mb-1">Subtitle</label>
                            <input type="text" id="setting-header-subtitle" value="${config.subtitle}" class="w-full p-2.5 rounded-xl bg-slate-800 border border-slate-700 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500">
                        </div>
                        <div class="md:col-span-2">
                            <label class="block text-xs font-medium text-slate-400 mb-1">Logo URL (Optional image link)</label>
                            <div class="flex space-x-2">
                                <input type="text" id="setting-logo-url" value="${config.logoUrl || ''}" placeholder="https://example.com/logo.png" class="flex-1 p-2.5 rounded-xl bg-slate-800 border border-slate-700 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500">
                                <button id="setting-remove-logo" class="px-4 py-2.5 bg-red-600/20 hover:bg-red-600/30 text-red-400 rounded-xl text-xs font-medium border border-red-500/30 transition">Remove Logo</button>
                            </div>
                        </div>
                    </div>
                    <button id="save-header-settings" class="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-medium shadow-md shadow-indigo-600/30 transition">Save Header & Logo</button>
                </div>

                <div class="space-y-4">
                    <h3 class="text-sm font-semibold text-indigo-400">Data Backup & Restore</h3>
                    <div class="flex space-x-3">
                        <button id="export-json-btn" class="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-medium border border-slate-700 transition">Export Backup (JSON)</button>
                        <label class="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-medium border border-slate-700 transition cursor-pointer">
                            Import Backup <input type="file" id="import-json-file" accept=".json" class="hidden">
                        </label>
                    </div>
                </div>
            </div>
        `;

        // Event listeners for settings
        document.getElementById('save-header-settings').addEventListener('click', () => {
            const title = document.getElementById('setting-header-title').value;
            const subtitle = document.getElementById('setting-header-subtitle').value;
            const logoUrl = document.getElementById('setting-logo-url').value;
            State.data.headerConfig = { title, subtitle, logoUrl };
            State.save();
            this.applyHeaderConfig();
            alert('Header & logo updated successfully!');
        });

        document.getElementById('setting-remove-logo').addEventListener('click', () => {
            document.getElementById('setting-logo-url').value = '';
            State.data.headerConfig.logoUrl = '';
            State.save();
            this.applyHeaderConfig();
        });

        document.getElementById('export-json-btn').addEventListener('click', () => {
            State.exportJSON();
        });

        document.getElementById('import-json-file').addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (event) => State.importJSON(event.target.result);
                reader.readAsText(file);
            }
        });
    },
    applyHeaderConfig() {
        const config = State.data.headerConfig || { title: 'MessMate 2.0', subtitle: 'Shared Household & Expense Manager', logoUrl: '' };
        const titleEl = document.getElementById('header-title');
        const subtitleEl = document.getElementById('header-subtitle');
        const logoImg = document.getElementById('app-logo-img');
        const logoFallback = document.getElementById('app-logo-fallback');

        if (titleEl) titleEl.textContent = config.title;
        if (subtitleEl) subtitleEl.textContent = config.subtitle;

        if (logoImg && logoFallback) {
            if (config.logoUrl && config.logoUrl.trim() !== '') {
                logoImg.src = config.logoUrl;
                logoImg.classList.remove('hidden');
                logoFallback.classList.add('hidden');
            } else {
                logoImg.classList.add('hidden');
                logoFallback.classList.remove('hidden');
            }
        }
    }
};

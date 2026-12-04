// Main Application Entry Point
document.addEventListener('DOMContentLoaded', () => {
    State.init();
    Sync.init();
    
    // Tab Switching Logic
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');
            
            tabBtns.forEach(b => {
                b.classList.remove('bg-indigo-600', 'text-white', 'shadow-md', 'shadow-indigo-600/20');
                b.classList.add('text-slate-400', 'hover:text-slate-200', 'hover:bg-slate-800/60');
            });
            btn.classList.add('bg-indigo-600', 'text-white', 'shadow-md', 'shadow-indigo-600/20');
            btn.classList.remove('text-slate-400', 'hover:text-slate-200', 'hover:bg-slate-800/60');

            tabContents.forEach(content => {
                content.classList.add('hidden');
                if (content.id === `tab-${targetTab}`) {
                    content.classList.remove('hidden');
                }
            });

            // Trigger specific tab renders if needed
            if (targetTab === 'mess' && window.UIMess) UIMess.render();
            if (targetTab === 'personal' && window.UIPersonal) UIPersonal.render();
            if (targetTab === 'notes' && window.UINotes) UINotes.render();
            if (targetTab === 'settings' && window.UISettings) UISettings.render();
        });
    });

    // Theme Toggle
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const htmlEl = document.documentElement;

    const savedTheme = localStorage.getItem('messmate_theme') || 'dark';
    if (savedTheme === 'light') {
        htmlEl.classList.remove('dark');
        themeIcon.textContent = '☀️';
    } else {
        htmlEl.classList.add('dark');
        themeIcon.textContent = '🌙';
    }

    themeToggle.addEventListener('click', () => {
        if (htmlEl.classList.contains('dark')) {
            htmlEl.classList.remove('dark');
            localStorage.setItem('messmate_theme', 'light');
            themeIcon.textContent = '☀️';
        } else {
            htmlEl.classList.add('dark');
            localStorage.setItem('messmate_theme', 'dark');
            themeIcon.textContent = '🌙';
        }
    });

    // Apply saved Header & Logo settings
    UISettings.applyHeaderConfig();
});

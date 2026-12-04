// Global State Management
const State = {
    data: {
        members: ['Khaleeq', 'Abdul Wasay', 'Fahad', 'Abdullah', 'Asad', 'Anees', 'Usman', 'Waqas'],
        expenses: [],
        attendance: {},
        notes: [],
        headerConfig: {
            title: 'MessMate 2.0',
            subtitle: 'Shared Household & Expense Manager',
            logoUrl: ''
        }
    },
    init() {
        const local = localStorage.getItem('messmate_state_v2');
        if (local) {
            try {
                this.data = JSON.parse(local);
            } catch (e) {
                console.error('Error parsing local state', e);
            }
        }
    },
    save() {
        localStorage.setItem('messmate_state_v2', JSON.stringify(this.data));
        if (window.Sync && typeof window.Sync.pushToCloud === 'function') {
            window.Sync.pushToCloud(this.data);
        }
    },
    exportJSON() {
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(this.data, null, 2));
        const downloadAnchor = document.createElement('a');
        downloadAnchor.setAttribute("href", dataStr);
        downloadAnchor.setAttribute("download", "messmate_backup.json");
        document.body.appendChild(downloadAnchor);
        downloadAnchor.click();
        downloadAnchor.remove();
    },
    importJSON(jsonString) {
        try {
            const parsed = JSON.parse(jsonString);
            this.data = parsed;
            this.save();
            location.reload();
        } catch (e) {
            alert('Invalid JSON file.');
        }
    }
};

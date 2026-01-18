// Dashboard Logic

document.addEventListener('DOMContentLoaded', () => {
    const gravitySlider = document.getElementById('gravity-slider');
    const toggleGravityBtn = document.getElementById('toggle-gravity');
    const resetObjectsBtn = document.getElementById('reset-objects');

    // Load saved settings
    if (gravitySlider) {
        const savedStrength = localStorage.getItem('gravityStrength');
        if (savedStrength) gravitySlider.value = savedStrength;

        gravitySlider.addEventListener('input', (e) => {
            const val = e.target.value;
            localStorage.setItem('gravityStrength', val);
            // If we were on the same page as gravity, we'd update it live.
            // Since we are not, it will apply on reload of index.html
        });
    }

    if (toggleGravityBtn) {
        toggleGravityBtn.addEventListener('click', () => {
            const current = localStorage.getItem('gravityEnabled') !== 'false';
            localStorage.setItem('gravityEnabled', !current);
            alert(`Gravity ${!current ? 'Enabled' : 'Disabled'} (Apply on Home Page)`);
        });
    }

    if (resetObjectsBtn) {
        resetObjectsBtn.addEventListener('click', () => {
            // Logic to reset would require reloading the home page or sending a signal
            // For now, let's just alert
            alert("Settings saved. Go to Home Page to see changes.");
            window.location.href = 'index.html';
        });
    }
});

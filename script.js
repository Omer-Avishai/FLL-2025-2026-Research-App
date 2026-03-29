document.addEventListener('DOMContentLoaded', () => {
    // --- Navigation Logic ---
    const navButtons = document.querySelectorAll('.nav-btn');
    const viewSections = document.querySelectorAll('.view-section');

    navButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active state for buttons
            navButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Show corresponding view
            const targetId = `view-${button.getAttribute('data-target')}`;
            viewSections.forEach(section => {
                if (section.id === targetId) {
                    section.classList.add('active');
                } else {
                    section.classList.remove('active');
                }
            });
        });
    });

    // --- Expandable Folder Logic ---
    const folderToggles = document.querySelectorAll('.folder-toggle');

    folderToggles.forEach(toggle => {
        toggle.addEventListener('click', () => {
            toggle.classList.toggle('expanded');
            const content = toggle.nextElementSibling;
            content.classList.toggle('show');
        });
    });

    // --- Modal Hardcoded Data ---
    const clayData = {
        'R1': { colorName: 'Red', hex: '#E63946', dims: '12 x 12 x 5 mm' },
        'R2': { colorName: 'Red', hex: '#D62828', dims: '12 x 12 x 5 mm' },
        'Br1': { colorName: 'Brown', hex: '#8B4513', dims: '15 x 10 x 8 mm' },
        'Br2': { colorName: 'Brown', hex: '#A0522D', dims: '15 x 10 x 8 mm' },
        'Y1': { colorName: 'Yellow', hex: '#F4A261', dims: '10 x 10 x 10 mm' },
        'Y2': { colorName: 'Yellow', hex: '#E9C46A', dims: '10 x 10 x 10 mm' },
        'Bl1': { colorName: 'Blue', hex: '#457B9D', dims: '20 x 8 x 4 mm' },
        'Bl2': { colorName: 'Blue', hex: '#1D3557', dims: '20 x 8 x 4 mm' }
    };

    // --- Modal Logic ---
    const infoButtons = document.querySelectorAll('.info-btn');
    const modal = document.getElementById('info-modal');
    const modalBody = document.getElementById('modal-body');
    const closeModalBtn = document.getElementById('close-modal');

    // Function to generate HTML for a single component's data
    function generateDetailBlock(compId) {
        const data = clayData[compId];
        if (!data) return '';

        return `
            <div class="comp-detail-block" style="border-left-color: ${data.hex}">
                <h4>Component ${compId}</h4>
                <div class="comp-data-row">
                    <span class="comp-data-label">Dimensions:</span>
                    <span>${data.dims}</span>
                </div>
                <div class="comp-data-row">
                    <span class="comp-data-label">Color:</span>
                    <span class="color-swatch" style="background-color: ${data.hex}"></span>
                    <span>${data.colorName} (${data.hex})</span>
                </div>
            </div>
        `;
    }

    // Open Modal Event
    infoButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent folder from toggling
            
            const componentsStr = btn.getAttribute('data-components');
            const componentsArray = componentsStr.split(',');

            let bodyHtml = '';
            componentsArray.forEach(comp => {
                bodyHtml += generateDetailBlock(comp.trim());
            });

            modalBody.innerHTML = bodyHtml;
            modal.classList.remove('hidden');
        });
    });

    // Close Modal Events
    function closeModal() {
        modal.classList.add('hidden');
    }

    closeModalBtn.addEventListener('click', closeModal);

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // --- AI Training Logic ---
    const compA = document.getElementById('comp-a');
    const compB = document.getElementById('comp-b');
    const trainBtn = document.getElementById('run-training-btn');
    const toast = document.getElementById('toast-notification');
    const toastMessage = document.getElementById('toast-message');
    let toastTimeout;

    trainBtn.addEventListener('click', () => {
        const val1 = compA.value;
        const val2 = compB.value;

        if (!val1 || !val2) {
            showToast("Error\nPlease select both components.", "error");
            return;
        }

        const isCompatible = 
            (val1 === 'Y1' && val2 === 'Y2') || 
            (val1 === 'Y2' && val2 === 'Y1') || 
            (val1 === 'Bl1' && val2 === 'Bl2') || 
            (val1 === 'Bl2' && val2 === 'Bl1');

        const isSame = val1 === val2;

        if (isCompatible) {
            showToast("Compatible\nAI Trained", "success");
        } else {
            showToast("Incompatible\nAI Trained", "error");
        }
        if (isSame) {
            showToast("Same\nAI Trained", "error");
        }
    });

    function showToast(message, type) {
        clearTimeout(toastTimeout);
        
        toastMessage.textContent = message;
        toast.className = `toast ${type}`; 
        
        toastTimeout = setTimeout(() => {
            toast.classList.add('hidden');
        }, 3000);
    }
});
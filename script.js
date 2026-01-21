let subjectIdCounter = 0;

// Grade Point Mapping (Standard 4.0 Scale)
function getGradePoint(marks) {
    if (marks >= 90) return 4.0;
    if (marks >= 85) return 3.7;
    if (marks >= 80) return 3.3;
    if (marks >= 75) return 3.0;
    if (marks >= 70) return 2.7;
    if (marks >= 65) return 2.3;
    if (marks >= 60) return 2.0;
    if (marks >= 55) return 1.7;
    if (marks >= 50) return 1.3;
    if (marks >= 45) return 1.0;
    return 0.0;
}

// Create a new row
function createRowElement(id, name = '', credits = 3, marks = 75) {
    const div = document.createElement('div');
    div.className = 'subject-row row g-3 mb-3 p-3 bg-white rounded-3 border align-items-end';
    div.innerHTML = `
        <div class="col-md-5">
            <label class="form-label">Subject Name</label>
            <input type="text" class="subject-name form-control" value="${name}" placeholder="Calculus, Physics...">
        </div>
        <div class="col-md-3 col-6">
            <label class="form-label">Credits</label>
            <input type="number" class="credits form-control" value="${credits}" min="0.5" step="0.5">
        </div>
        <div class="col-md-3 col-6">
            <label class="form-label">Marks (0-100)</label>
            <input type="number" class="marks form-control" value="${marks}" min="0" max="100">
        </div>
        <div class="col-md-1 d-flex justify-content-end">
            <button class="btn btn-outline-danger btn-sm remove-btn">
               <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0V6z"/><path fill-rule="evenodd" d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1h2.5a1 1 0 0 1 1 1v1zM4.118 4L4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4H4.118zM2.5 3V2h11v1h-11z"/></svg>
            </button>
        </div>
    `;

    div.querySelector('.remove-btn').onclick = () => {
        div.remove();
        autoCalculate();
    };

    // Auto-calculate when values change
    div.querySelectorAll('input').forEach(input => {
        input.oninput = autoCalculate;
    });

    return div;
}

function autoCalculate() {
    const rows = document.querySelectorAll('.subject-row');
    let totalPoints = 0;
    let totalCredits = 0;
    const dataToSave = [];

    rows.forEach(row => {
        const name = row.querySelector('.subject-name').value;
        const credits = parseFloat(row.querySelector('.credits').value) || 0;
        const marks = parseFloat(row.querySelector('.marks').value) || 0;
        
        totalPoints += (getGradePoint(marks) * credits);
        totalCredits += credits;

        dataToSave.push({ name, credits, marks });
    });

    const cgpa = totalCredits > 0 ? (totalPoints / totalCredits) : 0;
    updateUI(cgpa, totalCredits);
    localStorage.setItem('cgpa_data', JSON.stringify(dataToSave));
}

function updateUI(cgpa, credits) {
    const cgpaEl = document.getElementById('cgpa-value');
    cgpaEl.textContent = cgpa.toFixed(2);
    document.getElementById('total-credits-val').textContent = credits;

    // Smart color coding
    cgpaEl.className = 'display-4 fw-bolder mb-0';
    if (cgpa >= 3.5) cgpaEl.classList.add('excellent');
    else if (cgpa >= 2.5) cgpaEl.classList.add('good');
    else if (cgpa > 0) cgpaEl.classList.add('warning');
}

// Initialize and Listeners
document.getElementById('add-subject-btn').onclick = () => {
    document.getElementById('subjects-container').appendChild(createRowElement(++subjectIdCounter));
    autoCalculate();
};

document.getElementById('clear-all-btn').onclick = () => {
    if(confirm('Clear all subjects?')) {
        document.getElementById('subjects-container').innerHTML = '';
        localStorage.removeItem('cgpa_data');
        autoCalculate();
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const saved = JSON.parse(localStorage.getItem('cgpa_data'));
    if (saved && saved.length > 0) {
        saved.forEach(s => {
            document.getElementById('subjects-container').appendChild(createRowElement(++subjectIdCounter, s.name, s.credits, s.marks));
        });
    } else {
        document.getElementById('add-subject-btn').click();
    }
    autoCalculate();
});
// 1. SELECT THE DISPLAY AREA
const displayArea = document.getElementById('content-display');

// 2. FUNCTION: Update the content based on which button is clicked
function updateContent(section) {
    let content = '';

    if (section === 'about') {
        content = `
            <h5 class="text-primary">About Me</h5>
            <ul class="list-unstyled text-start" style="padding-left: 10px;">
                <li><strong>Full Name:</strong> John Jeriel M. Albaran</li>
                <li><strong>Nickname:</strong> Jay / Jay Jay</li>
                <li><strong>Age:</strong> 19</li>
            </ul>
        `;
    } 
    else if (section === 'contact') {
        content = `
            <h5 class="text-success">Contact Details</h5>
            <p><strong>Email:</strong><br> <a href="mailto:qjjmalbaran@tip.edu.ph">qjjmalbaran@tip.edu.ph</a></p>
            <button class="btn btn-outline-success btn-sm" onclick="alert('Email address copied!')">Copy Email</button>
        `;
    }

    // Reset animation logic
    displayArea.classList.remove('fade-in');
    void displayArea.offsetWidth; // Trigger reflow
    displayArea.classList.add('fade-in');

    // Update the HTML inside the div
    displayArea.innerHTML = content;
}

// 3. FUNCTION: Change Background Color
function changeVibe() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    
    document.body.style.background = `rgb(${r}, ${g}, ${b})`;
    document.body.style.backgroundImage = 'none'; 
}
// Step 3: Using DoM Event Listeners to count characters, show tooltips, validate form, and display feedback

const feedbackForm = document.getElementById('feedback-form');
const feedbackDisplay = document.getElementById('feedback-display');
const commentsArea = document.getElementById('comments');
const charCountDisplay = document.getElementById('char-count');

feedbackForm.addEventListener('input', (event) => {
    if (event.target.id === 'comments') {
        const charCount = event.target.value.length;
        charCountDisplay.textContent = ` Characters: ${charCount}`;
    }
});

// Step 4: Use Event Bubbling And Delegation To Manage Events From All Input Fields
feedbackForm.addEventListener('mouseover', (event) => {
    if (event.target.matches('#username, #email, #comments')) {
        const tipId = event.target.id + '-tip';
        const tip = document.getElementById(tipId);
        if (tip) tip.style.display = 'block';
    }
});

feedbackForm.addEventListener('mouseout', (event) => {
    if (event.target.matches('#username, #email, #comments')) {
        const tipId = event.target.id + '-tip';
        const tip = document.getElementById(tipId);
        if (tip) tip.style.display = 'none';
    }
});

feedbackForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const nameValue = document.getElementById('username').value.trim();
    const emailValue = document.getElementById('email').value.trim();
    const commentsValue = commentsArea.value.trim();

    if (nameValue === "" || emailValue === "" || commentsValue === "") {
        alert("Please fill in all fields before submitting.");
        return;
    }

    const entry = document.createElement('div');
    entry.classList.add('feedback-entry');
    entry.innerHTML = `
        <p><strong>${nameValue}</strong> (${emailValue}) says:</p>
        <p>${commentsValue}</p>
        <hr>
    `;
    feedbackDisplay.appendChild(entry);

    feedbackForm.reset();
    charCountDisplay.textContent = " Characters: 0";
});

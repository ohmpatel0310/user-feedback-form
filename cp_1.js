// Step 3: Using DoM Event Listeners to count characters, show tooltips, validate form, and display feedback

const feedbackForm = document.getElementById('feedback-form');
const feedbackDisplay = document.getElementById('feedback-display');
const commentsArea = document.getElementById('comments');
const charCountDisplay = document.getElementById('char-count');

commentsArea.addEventListener('input', () => {
    const charCount = commentsArea.value.length;
    charCountDisplay.textContent = ` Characters: ${charCount}`;
});

const handleTooltip = (inputId, tipId) => {
    const input = document.getElementById(inputId);
    const tip = document.getElementById(tipId);

    if (input && tip) {
        input.addEventListener('mouseover', () => { tip.style.display = 'block'; });
        input.addEventListener('mouseout', () => { tip.style.display = 'none'; });
    }
};

handleTooltip('username', 'username-tip');
handleTooltip('email', 'email-tip');
handleTooltip('comments', 'comments-tip');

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

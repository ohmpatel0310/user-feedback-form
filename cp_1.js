// Step 3: Using DoM Event Listeners to count characters, show tooltips, validate form, and display feedback
// Step 4: Use Event Bubbling And Delegation To Manage Events From All Input Fields

const feedbackForm = document.getElementById('feedback-form');
const feedbackDisplay = document.getElementById('feedback-display');
const commentsArea = document.getElementById('comments');
const charCountDisplay = document.getElementById('char-count');
const formError = document.getElementById('form-error');

feedbackForm.addEventListener('input', (event) => {
    if (event.target.id === 'comments') {
        const charCount = event.target.value.length;
        charCountDisplay.textContent = ` Characters: ${charCount}`;
    }
});


const tooltips = {
  username: "Enter your full name",
  email: "Enter a valid email address",
  comments: "Share your thoughts or feedback"
};

feedbackForm.addEventListener('mouseover', (event) => {
  if (event.target.matches('input, textarea')) {
    event.stopPropagation();
    let tip = document.createElement('div');
    tip.classList.add('tooltip');
    tip.id = 'active-tooltip';
    tip.textContent = tooltips[event.target.id];
    event.target.parentElement.appendChild(tip);
  }
});

feedbackForm.addEventListener('mouseout', (event) => {
  if (event.target.matches('input, textarea')) {
    const tip = document.getElementById('active-tooltip');
    if (tip) tip.remove();
  }
});

feedbackForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const nameValue = document.getElementById('username').value.trim();
    const emailValue = document.getElementById('email').value.trim();
    const commentsValue = commentsArea.value.trim();

    if (nameValue === "" || emailValue === "" || commentsValue === "") {
        formError.textContent = "⚠️ Please fill in all fields before submitting.";
        formError.style.display = 'block';
        return;
    }
    formError.style.display = 'none';

    const entry = document.createElement('div');
    entry.classList.add('feedback-entry');

    const nameLine = document.createElement('p');
    const bold = document.createElement('strong');
    bold.textContent = nameValue;
    nameLine.appendChild(bold);
    nameLine.append(` (${emailValue}) says:`);

    const commentLine = document.createElement('p');
    commentLine.textContent = commentsValue;

    const hr = document.createElement('hr');

    entry.appendChild(nameLine);
    entry.appendChild(commentLine);
    entry.appendChild(hr);
    feedbackDisplay.appendChild(entry);

    feedbackForm.reset();
    charCountDisplay.textContent = " Characters: 0";
});


// Step 5: Prevent Background Clicks From Triggering Form-Related Events Using stopPropagation
document.body.addEventListener('click', () => {
    console.log("Background clicked");
    document.body.classList.toggle('active');
});

feedbackForm.addEventListener('click', (event) => {
    event.stopPropagation();
    console.log("Form clicked - propagation stopped");
});
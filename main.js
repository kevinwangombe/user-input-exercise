
    const nameInput = document.getElementById('nameInput');
    const ageInput = document.getElementById('ageInput');
    const submitBtn = document.getElementById('submitBtn');
    const outputDiv = document.getElementById('output');

    submitBtn.onclick = function() {
    const name = nameInput.value.trim();
    const age = ageInput.value;

    if(name === '' || age === '') {
    outputDiv.textContent = 'Please fill in all fields!';
    outputDiv.style.color = 'red';
    return;
}

    if(age < 0 || age > 120) {
    outputDiv.textContent = 'Please enter a valid age (0-120)!';
    outputDiv.style.color = 'red';
    return;
}

    outputDiv.textContent = `Hello ${name}, you are ${age} years old!`;
    outputDiv.style.color = 'green';

    // Clear inputs
    nameInput.value = '';
    ageInput.value = '';
    nameInput.focus(); // Put cursor back in first field
};

    // Bonus: Allow Enter key to submit
    nameInput.addEventListener('keypress', function(e) {
    if(e.key === 'Enter') {
    ageInput.focus();
}
});

    ageInput.addEventListener('keypress', function(e) {
    if(e.key === 'Enter') {
    submitBtn.click();
}
});

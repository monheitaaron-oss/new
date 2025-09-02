document.addEventListener('DOMContentLoaded', () => {
    // --- Page and button elements ---
    const page1 = document.getElementById('page1');
    const page2 = document.getElementById('page2');
    const page3 = document.getElementById('page3');
    const page4 = document.getElementById('page4');
    const confirmationPage = document.getElementById('confirmation');

    const yesBtn = document.getElementById('yesBtn');
    const noBtn = document.getElementById('noBtn');
    const learnYesBtn = document.getElementById('learnYesBtn');
    const learnNoBtn = document.getElementById('learnNoBtn');
    const timeSubmitBtn = document.getElementById('timeSubmitBtn');

    // --- Form elements and hidden inputs ---
    const detailsForm = document.getElementById('detailsForm');
    const howLongInput = document.getElementById('howLong');
    const forHowLongInput = document.getElementById('forHowLong');
    const comingInput = document.getElementById('coming');
    const learningInput = document.getElementById('learning');
    const whenToLearnInput = document.getElementById('whenToLearn');
    const howLongToLearnInput = document.getElementById('howLongToLearn');
    const nameInput = document.getElementById('name');
    const confirmationTitle = document.getElementById('confirmationTitle');

    // --- Dynamic styling elements ---
    const body = document.body;
    const colors = ['#f0e6ff', '#e6f7ff', '#ffe6f2', '#e6fff2', '#ffffe6'];
    let colorIndex = 0;

    // --- Countdown timer elements ---
    const countdownElement = document.getElementById('countdown');
    let countdownInterval;

    // --- Function for page navigation ---
    function navigateTo(targetPage) {
        document.querySelectorAll('.form-page').forEach(page => {
            page.classList.remove('active');
        });
        targetPage.classList.add('active');
    }

    // --- Function to change the background color ---
    function changeBackgroundColor() {
        colorIndex = (colorIndex + 1) % colors.length;
        body.style.backgroundColor = colors[colorIndex];
    }

    // Start the automatic background color change
    setInterval(changeBackgroundColor, 5000); // Change every 5 seconds

    // --- Function to update the countdown timer ---
    function updateCountdown(endTime) {
        const now = new Date().getTime();
        const distance = endTime - now;

        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        if (distance > 0) {
            countdownElement.innerHTML = `Time to arrival: ${minutes}m ${seconds}s`;
        } else {
            clearInterval(countdownInterval);
            countdownElement.innerHTML = 'He has arrived!';
        }
    }

    // --- Event listeners for navigation and logic ---
    yesBtn.addEventListener('click', () => {
        comingInput.value = 'Yes';
        navigateTo(page2);
    });

    noBtn.addEventListener('click', () => {
        comingInput.value = 'No';
        learningInput.value = 'N/A';
        whenToLearnInput.value = 'N/A';
        howLongToLearnInput.value = 'N/A';
        navigateTo(page4); // Skip to name page if not coming
    });

    learnYesBtn.addEventListener('click', () => {
        learningInput.value = 'Yes';
        navigateTo(page3);
    });

    learnNoBtn.addEventListener('click', () => {
        learningInput.value = 'No';
        whenToLearnInput.value = 'N/A';
        howLongToLearnInput.value = 'N/A';
        navigateTo(page4); // Skip to name page if not learning
    });

    timeSubmitBtn.addEventListener('click', () => {
        const whenMinutes = parseInt(howLongInput.value);
        const forMinutes = parseInt(forHowLongInput.value);

        if (whenMinutes < 0 || forMinutes < 0) {
            alert('Please enter positive numbers for the time fields.');
            return;
        }

        // Store time inputs in hidden fields
        whenToLearnInput.value = whenMinutes;
        howLongToLearnInput.value = forMinutes;

        // Calculate and start the countdown
        const endTime = new Date().getTime() + whenMinutes * 60 * 1000;
        countdownElement.style.display = 'block'; // Show countdown element
        if (countdownInterval) clearInterval(countdownInterval); // Clear any existing timer
        countdownInterval = setInterval(() => updateCountdown(endTime), 1000);

        navigateTo(page4);
    });

    // --- Formspree submission handler ---
    detailsForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        const form = event.target;
        const data = new FormData(form);

        try {
            const response = await fetch(form.action, {
                method: form.method,
                body: data,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                // Set the confirmation message with the user's name
                confirmationTitle.textContent = `Thank you, ${nameInput.value}!`;
                navigateTo(confirmationPage);
            } else {
                alert('Oops! There was a problem submitting your form.');
            }
        } catch (error) {
            alert('Oops! There was a network error.');
        }
    });
});
document.addEventListener('DOMContentLoaded', () => {
    // --- State & DOM Elements ---
    const quizSection = document.getElementById('quiz-section');
    const revealSection = document.getElementById('reveal-section');
    const decryptSection = document.getElementById('decrypt-section');

    // Quiz Elements
    const quizForm = document.getElementById('quiz-form');
    const quizError = document.getElementById('quiz-error');

    // Reveal Elements
    const nextStageBtn = document.getElementById('next-stage-btn');
    const copyBtn = document.getElementById('copy-btn');
    const copyConfirm = document.getElementById('copy-confirm');
    const cipherTextEl = document.getElementById('cipher-text');

    // Decrypt Elements
    const decryptBtn = document.getElementById('decrypt-btn');
    const codeInput = document.getElementById('code-input');
    const keyInput = document.getElementById('key-input');
    const resultArea = document.getElementById('result-area');
    const finalMessage = document.getElementById('final-message');

    // --- HELPER FUNCTIONS ---

    // Transition Helper
    function switchSection(from, to) {
        from.style.opacity = '0';
        setTimeout(() => {
            from.classList.add('hidden');
            to.classList.remove('hidden');
            // Allow render before fading in
            setTimeout(() => {
                to.style.opacity = '1';
            }, 50);
        }, 500);
    }

    // Decrypt Function (XOR Logic mirroring the Node.js one)
    function decrypt(base64Str, key) {
        try {
            // Decode Base64 to binary string
            const binaryStr = atob(base64Str);
            let result = '';

            for (let i = 0; i < binaryStr.length; i++) {
                let charCode = binaryStr.charCodeAt(i) ^ key.charCodeAt(i % key.length);
                result += String.fromCharCode(charCode);
            }
            return result;
        } catch (e) {
            return null; // Error in decoding
        }
    }

    // --- STAGE 1: QUIZ LOGIC ---

    const correctAnswers = {
        q1: 'winter',
        q2: 'agust d',
        q3: 'paper stars'
    };

    quizForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(quizForm);
        let allCorrect = true;

        // Check q1
        if (formData.get('q1') !== correctAnswers.q1) allCorrect = false;
        // Check q2
        if (formData.get('q2') !== correctAnswers.q2) allCorrect = false;
        // Check q3
        if (formData.get('q3') !== correctAnswers.q3) allCorrect = false;

        if (allCorrect) {
            quizError.classList.add('hidden');
            switchSection(quizSection, revealSection);
        } else {
            quizError.classList.remove('hidden');
            // Shake animation
            quizForm.style.transform = "translateX(5px)";
            setTimeout(() => {
                quizForm.style.transform = "translateX(-5px)";
                setTimeout(() => {
                    quizForm.style.transform = "translateX(0)";
                }, 100);
            }, 100);
        }
    });

    // --- STAGE 2: REVEAL LOGIC ---

    copyBtn.addEventListener('click', () => {
        const text = cipherTextEl.innerText.trim();
        navigator.clipboard.writeText(text).then(() => {
            copyConfirm.classList.remove('hidden');
            setTimeout(() => {
                copyConfirm.classList.add('hidden');
            }, 2000);
        });
    });

    nextStageBtn.addEventListener('click', () => {
        switchSection(revealSection, decryptSection);
    });

    // --- STAGE 3: DECRYPT LOGIC ---

    decryptBtn.addEventListener('click', () => {
        const code = codeInput.value.trim();
        const key = keyInput.value.trim();

        // Hardcoded key check as per instructions "correct key will be mid sommer"
        if (key.toLowerCase() !== 'mid sommer') {
            alert('Incorrect Key. Hints are in the stars.');
            return;
        }

        const decrypted = decrypt(code, key);

        if (decrypted) {
            finalMessage.textContent = decrypted;
            resultArea.classList.remove('hidden');
            // Scroll to result
            resultArea.scrollIntoView({ behavior: 'smooth' });
        } else {
            alert('Could not decrypt with that code/key combination.');
        }
    });
});

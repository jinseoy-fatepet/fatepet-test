document.addEventListener('DOMContentLoaded', () => {
    const results = document.getElementById('results');
    const generateButton = document.getElementById('generate-button');
    const setCountInput = document.getElementById('set-count');
    const setCountValue = document.getElementById('set-count-value');
    const themeToggle = document.getElementById('theme-toggle');
    const themeStorageKey = 'lotto-theme';

    const numberColor = (num) => {
        if (num <= 10) return '#ffd54f';
        if (num <= 20) return '#64b5f6';
        if (num <= 30) return '#ff8a80';
        if (num <= 40) return '#b0bec5';
        return '#81c784';
    };

    const pickNumbers = () => {
        const numbers = new Set();
        while (numbers.size < 7) {
            numbers.add(Math.floor(Math.random() * 45) + 1);
        }
        const allNumbers = Array.from(numbers);
        const bonus = allNumbers.pop();
        const main = allNumbers.sort((a, b) => a - b);
        return { main, bonus };
    };

    const createBall = (num, idx) => {
        const ball = document.createElement('div');
        ball.className = 'ball';
        ball.style.background = numberColor(num);
        ball.style.animationDelay = `${idx * 0.08}s`;
        ball.textContent = num;
        return ball;
    };

    const renderSet = (result, index) => {
        const { main, bonus } = result;
        const card = document.createElement('article');
        card.className = 'card';

        const title = document.createElement('h3');
        title.className = 'card-title';
        title.textContent = `추천 세트 ${index + 1}`;

        const ballRow = document.createElement('div');
        ballRow.className = 'ball-row';

        main.forEach((num, idx) => {
            ballRow.appendChild(createBall(num, idx));
        });

        const plus = document.createElement('span');
        plus.className = 'plus-sign';
        plus.textContent = '+';
        ballRow.appendChild(plus);

        const bonusBall = createBall(bonus, 6);
        bonusBall.classList.add('bonus-ball');
        ballRow.appendChild(bonusBall);

        card.appendChild(title);
        card.appendChild(ballRow);
        return card;
    };

    const generateSets = () => {
        const count = Number(setCountInput.value);
        setCountValue.textContent = String(count);

        results.innerHTML = '';

        for (let i = 0; i < count; i += 1) {
            const result = pickNumbers();
            results.appendChild(renderSet(result, i));
        }
    };

    setCountInput.addEventListener('input', () => {
        setCountValue.textContent = setCountInput.value;
    });

    const applyTheme = (theme) => {
        document.body.dataset.theme = theme;
        themeToggle.textContent = theme === 'light' ? '다크 모드' : '화이트 모드';
        localStorage.setItem(themeStorageKey, theme);
    };

    themeToggle.addEventListener('click', () => {
        const nextTheme = document.body.dataset.theme === 'light' ? 'dark' : 'light';
        applyTheme(nextTheme);
    });

    generateButton.addEventListener('click', generateSets);

    const storedTheme = localStorage.getItem(themeStorageKey);
    applyTheme(storedTheme === 'light' ? 'light' : 'dark');

    generateSets();
});

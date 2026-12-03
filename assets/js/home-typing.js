(function () {
    const target = document.querySelector('[data-typing]');
    if (!target) return;

    const phrases = [
        'I train long-horizon computer-use agents.',
        'I build real-world environments where agents act.',
        'I design harnesses that manage long contexts.',
        'I scale reinforcement learning for LLM agents.'
    ];

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        target.textContent = phrases[0];
        return;
    }

    let phraseIndex = 0;
    let characterIndex = 0;
    let deleting = false;

    function typeNext() {
        const phrase = phrases[phraseIndex];

        if (!deleting) {
            characterIndex += 1;
            target.textContent = phrase.slice(0, characterIndex);

            if (characterIndex === phrase.length) {
                deleting = true;
                window.setTimeout(typeNext, 1500);
                return;
            }

            window.setTimeout(typeNext, 48 + Math.random() * 34);
            return;
        }

        characterIndex -= 1;
        target.textContent = phrase.slice(0, characterIndex);

        if (characterIndex === 0) {
            deleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            window.setTimeout(typeNext, 360);
            return;
        }

        window.setTimeout(typeNext, 24 + Math.random() * 18);
    }

    target.textContent = '';
    window.setTimeout(typeNext, 500);
})();

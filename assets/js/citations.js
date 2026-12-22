document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.citation').forEach(citation => {
        const evidence = document.getElementById(citation.dataset.evidence);
        const answer = citation.closest('.answer-sentence');

        function highlight(active) {
            if (evidence) evidence.classList.toggle('evidence-highlight', active);
            if (answer) answer.classList.toggle('highlight', active);
        }

        citation.addEventListener('mouseenter', () => highlight(true));
        citation.addEventListener('mouseleave', () => highlight(false));
    });
});

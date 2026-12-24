// TOPKAPI SARAYI - YUMUŞAK SAYFA GEÇİŞLERİ

document.addEventListener("DOMContentLoaded", () => {

    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {

        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();

            const targetPosition =
                target.getBoundingClientRect().top + window.scrollY - 20;

            const startPosition = window.scrollY;
            const distance = targetPosition - startPosition;
            const duration = 1200;

            let startTime = null;

            function animateScroll(currentTime) {

                if (startTime === null) {
                    startTime = currentTime;
                }

                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);

                const ease = progress < 0.5
                    ? 4 * progress * progress * progress
                    : 1 - Math.pow(-2 * progress + 2, 3) / 2;

                window.scrollTo({
                    top: startPosition + distance * ease,
                    behavior: "instant"
                });

                if (progress < 1) {
                    requestAnimationFrame(animateScroll);
                } else {
                    history.replaceState(null, "", targetId);
                }
            }

            requestAnimationFrame(animateScroll);

        });

    });

});
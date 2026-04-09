document.addEventListener('DOMContentLoaded', () => {
    const container = document.querySelector('.glass-container');

    // Smooth fade-in effect on load
    setTimeout(() => {
        container.classList.add('is-visible');
        container.style.transform = `translateY(0)`; // Reset the starting Y offset
    }, 100);

    // Interactive 3D tilt effect on the card has been removed
    
    // Subtle parallax for background blobs
    const blobs = document.querySelectorAll('.blob');
    document.addEventListener('mousemove', (e) => {
        if (window.matchMedia("(pointer: fine)").matches) {
            const x = (e.clientX / window.innerWidth) - 0.5;
            const y = (e.clientY / window.innerHeight) - 0.5;

            blobs.forEach((blob, index) => {
                // Different speeds for depth effect
                const speed = (index + 1) * 30;
                blob.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
            });
        }
    });
});

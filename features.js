const waitForEvent = (target, event) =>
    new Promise(resolve => {
        target.addEventListener(event, resolve, { once: true });
    });

// setup the intro fadeout
Promise.all([
    waitForEvent(window, 'load'),
    waitForEvent(document, 'shaderloaded')
]).then(() => {
	document.getElementById('fadeoverlay').style.opacity = 0;
});

// setup hovering for interactable objects
window.addEventListener("pointermove", (e) => {
    document.querySelectorAll(".interactable").forEach(el => {
        const rect = el.getBoundingClientRect();

        const hovered =
            e.clientX >= rect.left &&
            e.clientX <= rect.right &&
            e.clientY >= rect.top &&
            e.clientY <= rect.bottom;

        el.classList.toggle("hover", hovered);
    });
}, { capture: true });

const toggleButton = document.getElementById('toggledvs');
function checkClickToggle() {
    if (toggleButton.classList.contains('hover')) {
        dvsenabled = !dvsenabled;
    }
}
document.addEventListener('click', checkClickToggle)

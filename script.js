document.querySelectorAll('header a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute('href'));

        target.scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Welcome Message
window.onload = function() {
    alert("Welcome to Rutuja Malode's Portfolio!");
};

// Skill Hover Effect
const skills = document.querySelectorAll('.skill');

skills.forEach(skill => {
    skill.addEventListener('mouseover', () => {
        skill.style.cursor = "pointer";
    });
});
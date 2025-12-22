document.getElementById('mobileBtn').addEventListener('click', () => {
    document.getElementById('mobileMenu').classList.toggle('hidden');
});

document.getElementById('mobileMenu').addEventListener("click", () => {
    document.getElementById('mobileMenu').classList.add('hidden');
})

const darkModeToggle = document.getElementById('darkModeToggle');
const html = document.documentElement;
const icon = darkModeToggle.querySelector('i');

const currentMode = localStorage.getItem('darkMode') || 'light';
if (currentMode === 'dark') {
    html.classList.add('dark');
    icon.classList.remove('fa-moon');
    icon.classList.add('fa-sun');
}

darkModeToggle.addEventListener('click', () => {
    html.classList.toggle('dark');
    
    if (html.classList.contains('dark')) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
        localStorage.setItem('darkMode', 'dark');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
        localStorage.setItem('darkMode', 'light');
    }
});

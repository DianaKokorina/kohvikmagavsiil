
function filterMenu(category, element) {

    const items = document.querySelectorAll('.menu-card, .menu-category-divider');
    const btns = document.querySelectorAll('.tab-btn');

    btns.forEach(btn => btn.classList.remove('active'));
    element.classList.add('active');

    items.forEach(item => {
        const itemCat = item.getAttribute('data-cat');
        if (category === 'all' || itemCat === category) {
            item.style.display = (item.classList.contains('menu-category-divider')) ? 'flex' : 'flex';
        } else {
            item.style.display = 'none';
        }
    });
}


function openPic(src) {
    if(!src || src.includes('undefined')) return;
    document.getElementById('imgModal').style.display = 'flex';
    document.getElementById('mImg').src = src;
}


document.getElementById('bookForm').onsubmit = (e) => {
    e.preventDefault();
    alert("Aitäh! Teie broneering on saadetud!");
};

document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-links a, .logo');
    const navbar = document.querySelector('.navbar');
    
    if (!navbar) return;
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');

            if (href && href.startsWith('#') && href !== '#') {
                e.preventDefault();
                
                const targetElement = document.querySelector(href);
                if (targetElement) {
                    const navbarHeight = navbar.offsetHeight + 20; // высота меню + отступ
                    const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
                    
                    window.scrollTo({
                        top: targetPosition - navbarHeight,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
});
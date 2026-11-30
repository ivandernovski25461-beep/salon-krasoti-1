// Глобальные переменные
let currentSection = 'home';

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    // Инициализация 3D моделей
    initThreeJSModels();
    
    // Инициализация навигации
    initNavigation();
    
    // Инициализация анимаций
    initAnimations();
    
    // Инициализация элементов на странице
    initElements();
});

// Функция инициализации 3D моделей
function initThreeJSModels() {
    // Инициализация модели для "Массаж лица"
    createFaceModel('model1');
    
    // Инициализация модели для "Лимфодренаж"
    createLymphModel('model2');
    
    // Инициализация модели для "Косметология"
    createSkinModel('model3');
    
    // Инициализация модели в разделе "О нас"
    createAboutModel('about-model');
}

// Создание 3D модели лица
function createFaceModel(elementId) {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    // Простая анимация для демонстрации
    element.innerHTML = `
        <div class="model-container">
            <div class="model-3d" style="
                background: linear-gradient(45deg, #e1d7ff, #b8a9ff);
                border-radius: 15px;
                display: flex;
                align-items: center;
                justify-content: center;
                height: 100%;
                animation: pulse 3s infinite;
            ">
                <div style="width: 80%; height: 80%; background: rgba(255,255,255,0.3); border-radius: 50%;"></div>
            </div>
        </div>
    `;
}

// Создание 3D модели лимфоузлов
function createLymphModel(elementId) {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    // Простая анимация для демонстрации
    element.innerHTML = `
        <div class="model-container">
            <div class="model-3d" style="
                background: linear-gradient(135deg, #a2d0ff, #69b7ff);
                border-radius: 15px;
                display: flex;
                align-items: center;
                justify-content: center;
                height: 100%;
                animation: rotate3d 8s infinite linear;
            ">
                <div style="width: 60%; height: 60%; background: rgba(255,255,255,0.4); border-radius: 50%;"></div>
            </div>
        </div>
    `;
}

// Создание 3D модели кожи
function createSkinModel(elementId) {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    // Простая анимация для демонстрации
    element.innerHTML = `
        <div class="model-container">
            <div class="model-3d" style="
                background: linear-gradient(135deg, #ffcc99, #ff9966);
                border-radius: 15px;
                display: flex;
                align-items: center;
                justify-content: center;
                height: 100%;
                animation: pulse 4s infinite;
            ">
                <div style="width: 70%; height: 70%; background: rgba(255,255,255,0.3); border-radius: 20px;"></div>
            </div>
        </div>
    `;
}

// Создание модели для раздела "О нас"
function createAboutModel(elementId) {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    // Простая анимация для демонстрации
    element.innerHTML = `
        <div class="model-container">
            <div class="model-3d" style="
                background: linear-gradient(45deg, #a8e6cf, #71c9b0);
                border-radius: 20px;
                display: flex;
                align-items: center;
                justify-content: center;
                height: 100%;
            ">
                <div style="width: 90%; height: 90%; background: rgba(255,255,255,0.4); border-radius: 15px; position: relative;">
                    <div style="position: absolute; top: 20%; left: 20%; width: 60%; height: 30%; background: rgba(0,0,0,0.1); border-radius: 50%;"></div>
                    <div style="position: absolute; bottom: 20%; right: 20%; width: 40%; height: 20%; background: rgba(0,0,0,0.1); border-radius: 30px;"></div>
                </div>
            </div>
        </div>
    `;
}

// Инициализация навигации
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Обработчик кликов по ссылкам навигации
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Удаление активного класса со всех ссылок
            navLinks.forEach(l => l.classList.remove('active'));
            
            // Добавление активного класса к текущей ссылке
            this.classList.add('active');
            
            // Получение целевой секции
            const targetId = this.getAttribute('href').substring(1);
            currentSection = targetId;
            
            // Плавный переход
            smoothScrollTo(targetId);
        });
    });
    
    // Обработчик скролла для обновления активной ссылки
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section');
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (pageYOffset >= (sectionTop - 100)) {
                current = section.getAttribute('id');
            }
        });
        
        // Обновление активной ссылки
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').substring(1) === current) {
                link.classList.add('active');
            }
        });
    });
    
    // Мобильное меню
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        
        // Анимация линий меню
        this.classList.toggle('active');
    });
}

// Плавный скролл к элементу
function smoothScrollTo(targetId) {
    const targetElement = document.getElementById(targetId);
    
    if (targetElement) {
        window.scrollTo({
            top: targetElement.offsetTop - 80,
            behavior: 'smooth'
        });
    }
}

// Инициализация анимаций
function initAnimations() {
    // Анимации при прокрутке
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('aos-animate');
            }
        });
    }, observerOptions);
    
    // Наблюдение за элементами с анимацией
    document.querySelectorAll('[data-aos]').forEach(el => {
        observer.observe(el);
    });
}

// Инициализация элементов на странице
function initElements() {
    // Адаптивная таблица
    const table = document.querySelector('.table-responsive');
    
    if (table) {
        table.addEventListener('scroll', function() {
            this.classList.add('scrolled');
        });
    }
    
    // Форма обратной связи
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Анимация отправки формы
            this.classList.add('submitted');
            
            setTimeout(() => {
                alert('Спасибо за ваше сообщение! Мы свяжемся с вами в ближайшее время.');
                this.reset();
                this.classList.remove('submitted');
            }, 1500);
        });
    }
    
    // Анимация звездочек при наведении
    const cards = document.querySelectorAll('.service-card, .gallery-item');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            createStarAnimation(this);
        });
        
        card.addEventListener('mouseleave', function() {
            removeStars();
        });
    });
}

// Создание анимации звездочек
function createStarAnimation(element) {
    const rect = element.getBoundingClientRect();
    
    // Удаляем старые звездочки
    removeStars();
    
    // Создаем новые
    for (let i = 0; i < 5; i++) {
        const star = document.createElement('div');
        star.className = 'star-float';
        star.style.left = `${Math.random() * rect.width}px`;
        star.style.top = `${Math.random() * rect.height}px`;
        star.style.animationDelay = `${i * 0.2}s`;
        
        element.appendChild(star);
    }
}

// Удаление звездочек
function removeStars() {
    const stars = document.querySelectorAll('.star-float');
    stars.forEach(star => star.remove());
}

// Обновление положения меню при скролле
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Адаптивная обработка
function handleResize() {
    // Проверяем размер экрана для адаптации
    const width = window.innerWidth;
    
    if (width <= 768) {
        // Мобильные стили
        document.body.classList.add('mobile');
    } else {
        document.body.classList.remove('mobile');
    }
}

window.addEventListener('resize', handleResize);
handleResize();

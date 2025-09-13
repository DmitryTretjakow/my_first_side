document.addEventListener('DOMContentLoaded', function () {
    console.log('DOM loaded - initializing portfolio...');

    // Получаем элементы
    const portfolioLink = document.querySelector('.nav-link[href="#portfolio"]');
    const mainElement = document.querySelector('.main-content');
    const welcomeContainer = document.querySelector('.welcome-container');
    const blogLink = document.querySelector('.nav-link[href="#blog"]');
    const blogContent = document.getElementById('blog-content');
    const contactsLink = document.querySelector('.nav-link[href="#contacts"]');
    const contactsWindow = document.getElementById('contacts-window');
    const contactsClose = document.getElementById('contacts-close');
    const overlay = document.querySelector('.overlay');
    

    // Debug информация
    console.log('Portfolio link:', portfolioLink);
    console.log('Main element:', mainElement);
    console.log('Welcome container:', welcomeContainer);
    console.log('Blog link:', blogLink);
    console.log('Blog content:', blogContent);
    console.log('Contacts link:', contactsLink);
    console.log('Contacts window:', contactsWindow);

    // Проверяем обязательные элементы
    if (!portfolioLink || !mainElement || !welcomeContainer || !blogLink || !blogContent || !contactsLink) {
        console.error('Critical elements not found:', {
            portfolioLink: !!portfolioLink,
            mainElement: !!mainElement,
            welcomeContainer: !!welcomeContainer,
            blogLink: !!blogLink,
            blogContent: !!blogContent,
            contactsLink: !!contactsLink
        });
        return;
    }

    // Инициализация: скрываем main-content и blog-content при загрузке
    mainElement.style.display = 'none';
    blogContent.style.display = 'none';
    console.log('Main element and blog content hidden on initialization');

    // Функция для скрытия всех разделов
    function hideAllSections() {
        // Скрываем welcome контейнер
        welcomeContainer.style.display = 'none';

        // Скрываем main-content
        mainElement.style.display = 'none';
        mainElement.classList.remove('visible');

        // Скрываем blog-content
        blogContent.style.display = 'none';
        blogContent.classList.remove('visible');

        // Скрываем окно контактов
        contactsWindow.classList.remove('active');
        overlay.classList.remove('active');
    }

    // Обработчик клика на "Портфолио"
    portfolioLink.addEventListener('click', function (e) {
        e.preventDefault();
        console.log('🎯 Portfolio link clicked!');

        // Скрываем все разделы
        hideAllSections();

        // Показываем main-content
        console.log('🚀 Showing main content');
        mainElement.style.display = 'flex';

        // Анимация появления
        setTimeout(() => {
            mainElement.classList.add('visible');
        }, 10);

        // Обновляем активную ссылку
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        this.classList.add('active');

        // Прокручиваем к main-content
        setTimeout(() => {
            mainElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }, 100);

        console.log('✅ Main content should be visible now');
    });

    // Обработчик клика на "Блог"
    blogLink.addEventListener('click', function (e) {
        e.preventDefault();
        console.log('🎯 Blog link clicked!');

        // Скрываем все разделы
        hideAllSections();

        // Показываем blog-content
        blogContent.style.display = 'block';

        // Анимация появления
        setTimeout(() => {
            blogContent.classList.add('visible');
        }, 10);

        // Обновляем активную ссылку
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        this.classList.add('active');

        // Прокручиваем к blog-content
        setTimeout(() => {
            blogContent.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }, 100);

        console.log('✅ Blog content should be visible now');
    });

    // Обработчик клика на "Контакты"
    contactsLink.addEventListener('click', function (e) {
        e.preventDefault();
        console.log('🎯 Contacts link clicked!');

        // Показываем окно контактов
        contactsWindow.classList.add('active');
        overlay.classList.add('active');

        // Скрываем основной контент если он открыт
        if (mainElement.classList.contains('visible')) {
            mainElement.style.display = 'none';
            mainElement.classList.remove('visible');
        }

        // Скрываем блог если открыт
        if (blogContent.classList.contains('visible')) {
            blogContent.style.display = 'none';
            blogContent.classList.remove('visible');
        }

        // Скрываем welcome
        welcomeContainer.style.display = 'none';

        // Обновляем активную ссылку
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        this.classList.add('active');
    });

    // Закрытие окна контактов
    contactsClose.addEventListener('click', function () {
        contactsWindow.classList.remove('active');
        overlay.classList.remove('active');
        contactsLink.classList.remove('active');
        
        // ПОКАЗЫВАЕМ ПРИВЕТСТВЕННУЮ НАДПИСЬ ПРИ ЗАКРЫТИИ КОНТАКТОВ
        welcomeContainer.style.display = 'flex';
    });

    // Закрытие по клику на overlay
    overlay.addEventListener('click', function () {
        contactsWindow.classList.remove('active');
        this.classList.remove('active');
        contactsLink.classList.remove('active');
        
        // ПОКАЗЫВАЕМ ПРИВЕТСТВЕННУЮ НАДПИСЬ ПРИ ЗАКРЫТИИ КОНТАКТОВ
        welcomeContainer.style.display = 'flex';
    });

    // Закрытие по клавише Esc
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && contactsWindow.classList.contains('active')) {
            contactsWindow.classList.remove('active');
            overlay.classList.remove('active');
            contactsLink.classList.remove('active');
            
            // ПОКАЗЫВАЕМ ПРИВЕТСТВЕННУЮ НАДПИСЬ ПРИ ЗАКРЫТИИ КОНТАКТОВ
            welcomeContainer.style.display = 'flex';
        }
    });

    // Карусель functionality
    const carousel = document.querySelector('.carousel');
    const items = document.querySelectorAll('.carousel-item');
    const indicators = document.querySelectorAll('.indicator');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    let currentIndex = 0;

    function updateCarousel() {
        carousel.style.transform = `translateX(-${currentIndex * 100}%)`;

        // Update indicators
        indicators.forEach((indicator, index) => {
            if (index === currentIndex) {
                indicator.classList.add('active');
            } else {
                indicator.classList.remove('active');
            }
        });
    }

    if (prevBtn && nextBtn) {
        nextBtn.addEventListener('click', function () {
            currentIndex = (currentIndex + 1) % items.length;
            updateCarousel();
        });

        prevBtn.addEventListener('click', function () {
            currentIndex = (currentIndex - 1 + items.length) % items.length;
            updateCarousel();
        });
    }

    // Click on indicators
    if (indicators.length > 0) {
        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', function () {
                currentIndex = index;
                updateCarousel();
            });
        });
    }

    // Auto-rotate carousel
    // setInterval(function () {
    //     if (mainElement.classList.contains('visible')) {
    //         currentIndex = (currentIndex + 1) % items.length;
    //         updateCarousel();
    //     }
    // }, 15000);

    // Функционал модального окна для медиа с избирательным листанием
    const modalOverlay = document.getElementById('mediaModal');
    const modalVideo = document.getElementById('modalVideo');
    const modalImage = document.getElementById('modalImage');
    const modalTitle = document.getElementById('modalTitle');
    const closeModal = document.getElementById('closeModal');
    const modalPrevBtn = document.querySelector('.modal-prev');
    const modalNextBtn = document.querySelector('.modal-next');

    // Переменные для листания в модальном окне
    let currentMediaIndex = 0;
    let currentMediaItems = [];
    let currentMediaType = '';

    // Функция для сбора медиа элементов из конкретного контейнера
    function collectMediaItemsFromContainer(container) {
        const mediaItems = [];
        
        // Проверяем, является ли контейнер элементом с несколькими изображениями
        const imageGrid = container.querySelector('.image-grid');
        const grid2x2 = container.querySelector('.grid-2x2');
        const mediaRow = container.querySelector('.media-row');
        const postGallery = container.querySelector('.post-gallery');
        
        if (imageGrid) {
            // Сетка 3x3 (9 изображений)
            imageGrid.querySelectorAll('.grid-image').forEach(image => {
                mediaItems.push({
                    type: 'image',
                    src: image.getAttribute('data-src'),
                    title: image.getAttribute('data-title'),
                    element: image
                });
            });
        } else if (grid2x2) {
            // Сетка 2x2 (4 изображения)
            grid2x2.querySelectorAll('.grid-image').forEach(image => {
                mediaItems.push({
                    type: 'image',
                    src: image.getAttribute('data-src'),
                    title: image.getAttribute('data-title'),
                    element: image
                });
            });
        } else if (mediaRow) {
            // Ряд с медиа (видео + изображение)
            mediaRow.querySelectorAll('.row-video, .row-image').forEach(media => {
                mediaItems.push({
                    type: media.getAttribute('data-type'),
                    src: media.getAttribute('data-src'),
                    title: media.getAttribute('data-title'),
                    element: media
                });
            });
        } else if (postGallery) {
            // Галерея в блоге
            postGallery.querySelectorAll('.gallery-image').forEach(image => {
                mediaItems.push({
                    type: 'image',
                    src: image.getAttribute('data-src'),
                    title: image.getAttribute('data-title'),
                    element: image
                });
            });
        }
        
        return mediaItems;
    }

    // Показываем медиа в модальном окне
    function showMediaInModal(index) {
        if (currentMediaItems.length === 0) return;
        
        const media = currentMediaItems[index];
        currentMediaIndex = index;
        currentMediaType = media.type;

        // Показываем/скрываем кнопки навигации
        if (currentMediaItems.length > 1) {
            modalPrevBtn.style.display = 'block';
            modalNextBtn.style.display = 'block';
        } else {
            modalPrevBtn.style.display = 'none';
            modalNextBtn.style.display = 'none';
        }

        if (media.type === 'video') {
            modalVideo.style.display = 'block';
            modalImage.style.display = 'none';
            modalVideo.src = media.src;
            modalTitle.textContent = media.title;
            modalVideo.play();
        } else if (media.type === 'image') {
            modalImage.style.display = 'block';
            modalVideo.style.display = 'none';
            modalImage.src = media.src;
            modalImage.alt = media.title;
            modalTitle.textContent = media.title;
        }
    }

    // Листание вперед/назад в модальном окне
    if (modalNextBtn) {
        modalNextBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            let nextIndex = (currentMediaIndex + 1) % currentMediaItems.length;
            showMediaInModal(nextIndex);
        });
    }

    if (modalPrevBtn) {
        modalPrevBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            let prevIndex = (currentMediaIndex - 1 + currentMediaItems.length) % currentMediaItems.length;
            showMediaInModal(prevIndex);
        });
    }

    // Листание стрелками клавиатуры в модальном окне
    document.addEventListener('keydown', function (e) {
        if (modalOverlay.classList.contains('active') && currentMediaItems.length > 1) {
            if (e.key === 'ArrowRight') {
                let nextIndex = (currentMediaIndex + 1) % currentMediaItems.length;
                showMediaInModal(nextIndex);
            } else if (e.key === 'ArrowLeft') {
                let prevIndex = (currentMediaIndex - 1 + currentMediaItems.length) % currentMediaItems.length;
                showMediaInModal(prevIndex);
            }
        }
    });

    // Общая функция открытия медиа в модальном окне
    function openMediaInModal(element) {
        // Находим родительский контейнер
        const container = element.closest('.carousel-item') || element.closest('.blog-post');
        
        // Собираем медиа элементы только из этого контейнера
        currentMediaItems = collectMediaItemsFromContainer(container);
        
        // Если в контейнере нет нескольких элементов, проверяем отдельные случаи
        if (currentMediaItems.length === 0) {
            // Для одиночных видео в карусели
            if (element.classList.contains('carousel-video')) {
                const item = element.closest('.carousel-item');
                currentMediaItems = [{
                    type: 'video',
                    src: item.getAttribute('data-src'),
                    title: item.getAttribute('data-title'),
                    element: element
                }];
            }
            // Для одиночных изображений/видео в блоге
            else if (element.classList.contains('post-video') || element.classList.contains('post-image')) {
                currentMediaItems = [{
                    type: element.getAttribute('data-type'),
                    src: element.getAttribute('data-src'),
                    title: element.getAttribute('data-title'),
                    element: element
                }];
            }
        }

        // Находим индекс текущего элемента
        let foundIndex = -1;
        currentMediaItems.forEach((item, index) => {
            if (item.element === element) {
                foundIndex = index;
            }
        });

        if (foundIndex !== -1) {
            showMediaInModal(foundIndex);
            modalOverlay.classList.add('active');
        }
    }

    // Обработчики кликов для всех медиа элементов
    document.querySelectorAll('.carousel-video').forEach(video => {
        video.addEventListener('click', function (e) {
            e.stopPropagation();
            openMediaInModal(this);
        });
    });

    document.querySelectorAll('.grid-image').forEach(image => {
        image.addEventListener('click', function () {
            openMediaInModal(this);
        });
    });

    document.querySelectorAll('.row-video, .row-image').forEach(media => {
        media.addEventListener('click', function () {
            openMediaInModal(this);
        });
    });

    document.querySelectorAll('.post-video').forEach(video => {
        video.addEventListener('click', function (e) {
            e.preventDefault();
            openMediaInModal(this);
        });
    });

    document.querySelectorAll('.post-image, .gallery-image').forEach(image => {
        image.addEventListener('click', function () {
            openMediaInModal(this);
        });
    });

    // Закрытие модального окна
    closeModal.addEventListener('click', function () {
        modalOverlay.classList.remove('active');
        if (currentMediaType === 'video') {
            modalVideo.pause();
            modalVideo.currentTime = 0;
        }
        // Сбрасываем текущие медиа элементы
        currentMediaItems = [];
    });

    // Закрытие по клику на overlay
    modalOverlay.addEventListener('click', function (e) {
        if (e.target === modalOverlay) {
            modalOverlay.classList.remove('active');
            if (currentMediaType === 'video') {
                modalVideo.pause();
                modalVideo.currentTime = 0;
            }
            // Сбрасываем текущие медиа элементы
            currentMediaItems = [];
        }
    });

    // Закрытие по клавише Esc
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
            modalOverlay.classList.remove('active');
            if (currentMediaType === 'video') {
                modalVideo.pause();
                modalVideo.currentTime = 0;
            }
            // Сбрасываем текущие медиа элементы
            currentMediaItems = [];
        }
    });

    // Дебаг: проверка hover
    portfolioLink.addEventListener('mouseover', function () {
        console.log('🐭 Mouse over portfolio link');
    });

    // Добавляем обработчик ошибок
    window.addEventListener('error', function (e) {
        console.error('❌ JavaScript error:', e.error);
    });
});

// Простая функция для тестирования из консоли
function testPortfolio() {
    const link = document.querySelector('.nav-link[href="#portfolio"]');
    if (link) {
        link.click();
        console.log('🧪 Test function executed');
    } else {
        console.error('❌ Test failed: portfolio link not found');
    }
}

console.log('✅ scripts.js loaded successfully');
'use strict';
(function(){
    document.querySelector('#OpenMobileMenu').addEventListener('click', () => {
        document.querySelector('#MobileHeader').classList.add('open');
    });

    document.querySelector('#CloseBtn').addEventListener('click', () => {
        document.querySelector('#MobileHeader').classList.remove('open');
    });

    const overlay = document.querySelector('#modalOverlay');
    const modal = document.querySelector('#modal');
    const closeBtn = document.querySelector('#modalClose');

    const modalImage = document.querySelector('#modalImage');
    const modalPrice = document.querySelector('#modalPrice');
    const modalName = document.querySelector('#modalName');
    const modalLocation = document.querySelector('#modalLocation');
    const modalRating = document.querySelector('#modalRating');
    const modalDescription = document.querySelector('#modalDescription');
    const modalActivities = document.querySelector('#modalActivities');
    const modalAmenities = document.querySelector('#modalAmenities');
    const modalCapacity = document.querySelector('#modalCapacity');

    let catalogData = [];

    function openModal(item) {
        modalImage.src = item.image;
        modalImage.alt = item.name;
        modalPrice.textContent = item.price;
        modalName.textContent = item.name;
        modalLocation.textContent = item.location;
        modalRating.textContent = '\u2605 '.repeat(Math.round(item.rating)) + item.rating.toFixed(1);
        modalDescription.textContent = item.description;
        modalActivities.textContent = item.activities.join(', ');
        modalAmenities.textContent = item.amenities.join(', ');
        modalCapacity.textContent = item.capacity;

        overlay.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        overlay.classList.remove('open');
        document.body.style.overflow = '';
    }

    function loadData() {
        fetch('./data.json')
            .then(response => response.json())
            .then(data => {
                catalogData = data;
            })
            .catch(error => {
                console.error('Failed to load catalog data:', error);
            });
    }

    document.querySelectorAll('.catalog__item-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const id = parseInt(this.getAttribute('data-id'));
            const item = catalogData.find(d => d.id === id);
            if (item) {
                openModal(item);
            }
        });
    });

    closeBtn.addEventListener('click', closeModal);

    overlay.addEventListener('click', function(e) {
        if (e.target === this) {
            closeModal();
        }
    });

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && overlay.classList.contains('open')) {
            closeModal();
        }
    });

    loadData();
})();

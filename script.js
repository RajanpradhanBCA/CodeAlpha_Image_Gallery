// Theme Toggle
function initThemeToggle() {
  const toggleBtn = document.getElementById('theme-toggle');

  if (!toggleBtn) return; // safety check

  // Load saved theme
  if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-theme');
    toggleBtn.textContent = '☀️';
  }

  toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');

    if (document.body.classList.contains('dark-theme')) {
      toggleBtn.textContent = '☀️';
      localStorage.setItem('theme', 'dark');
    } else {
      toggleBtn.textContent = '🌙';
      localStorage.setItem('theme', 'light');
    }
  });
}
document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("searchInput");
  const galleryItems = document.querySelectorAll(".gallery-item");

  searchInput.addEventListener("input", () => {
    const query = searchInput.value.toLowerCase().trim();
    let matchFound = false;

    galleryItems.forEach(item => {
      const caption = item.querySelector("h3").textContent.toLowerCase();
      const desc = item.querySelector("p").textContent.toLowerCase();
      const alt = item.querySelector("img").alt.toLowerCase();

      if (
        caption.includes(query) ||
        desc.includes(query) ||
        alt.includes(query)
      ) {
        item.style.display = "block";
        matchFound = true;
      } else {
        item.style.display = "none";
      }
    });

    // Optional: show a message when nothing matches
    let noResults = document.getElementById("no-results");
    if (!noResults) {
      noResults = document.createElement("p");
      noResults.id = "no-results";
      noResults.style.textAlign = "center";
      noResults.style.marginTop = "20px";
      noResults.style.fontSize = "1.2rem";
      noResults.style.color = "#777";
      document.querySelector(".gallery-container").after(noResults);
    }
   noResults.innerHTML = matchFound
  ? ""
  : `✨ Oops! We couldn’t find anything matching your search. <br>
     🔍 Try another keyword or explore our gallery!`;
  });
});

// Filters
function initFilters() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      const filter = button.dataset.filter;
      galleryItems.forEach(item => {
        if (filter === 'all' || item.dataset.category === filter) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });
}

// Lightbox
function initLightbox() {
  const lightbox = document.querySelector('.lightbox');
  const lightboxImage = document.getElementById('lightbox-image');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxDesc = document.getElementById('lightbox-desc');
  const closeLightbox = document.getElementById('close-lightbox');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  let currentIndex = 0;
  const images = Array.from(document.querySelectorAll('.gallery-item img'));

  if (!lightbox) return; // safety check

  images.forEach((img, index) => {
    img.addEventListener('click', () => openLightbox(index));
  });

  function openLightbox(index) {
    currentIndex = index;
    const imgElement = images[currentIndex];
    const item = imgElement.closest('.gallery-item');

    lightboxImage.src = imgElement.src;
    lightboxTitle.textContent = item.querySelector('h3').textContent;
    lightboxDesc.textContent = item.querySelector('p').textContent;

    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightboxFunc() {
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
  }

  function navigateLightbox(direction) {
    currentIndex += direction;
    if (currentIndex < 0) currentIndex = images.length - 1;
    if (currentIndex >= images.length) currentIndex = 0;
    openLightbox(currentIndex);
  }

  closeLightbox.addEventListener('click', closeLightboxFunc);
  lightboxPrev.addEventListener('click', () => navigateLightbox(-1));
  lightboxNext.addEventListener('click', () => navigateLightbox(1));

  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) closeLightboxFunc();
  });

  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightboxFunc();
    if (e.key === 'ArrowLeft') navigateLightbox(-1);
    if (e.key === 'ArrowRight') navigateLightbox(1);
  });
}

// Initialize everything once DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  initFilters();
  initLightbox();
  initThemeToggle(); // ✅ this will now work
});

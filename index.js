document.addEventListener('DOMContentLoaded', () => {
  // --- COOKIE CONSENT ---
  const cookieConsent = document.getElementById('cookieConsent');
  const allowCookies = document.getElementById('allowCookies');
  const denyCookies = document.getElementById('denyCookies');
  const closeCookie = document.getElementById('closeCookie');

  // Show cookie banner after a short delay
  setTimeout(() => {
    if (!localStorage.getItem('miniso_cookies_accepted')) {
      cookieConsent.classList.add('show');
    }
  }, 1000);

  function dismissCookieBanner(accepted) {
    cookieConsent.classList.remove('show');
    localStorage.setItem('miniso_cookies_accepted', accepted ? 'true' : 'false');
  }

  if (allowCookies) allowCookies.addEventListener('click', () => dismissCookieBanner(true));
  if (denyCookies) denyCookies.addEventListener('click', () => dismissCookieBanner(false));
  if (closeCookie) closeCookie.addEventListener('click', () => dismissCookieBanner(false));


  // --- MOBILE NAVIGATION SIDE PANEL ---
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileNav = document.getElementById('mobileNav');
  const mobileNavClose = document.getElementById('mobileNavClose');
  const overlay = document.getElementById('overlay');

  function openMobileNav() {
    mobileNav.classList.add('active');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileNav() {
    mobileNav.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = 'auto';
  }

  if (hamburgerBtn) hamburgerBtn.addEventListener('click', openMobileNav);
  if (mobileNavClose) mobileNavClose.addEventListener('click', closeMobileNav);
  if (overlay) overlay.addEventListener('click', closeMobileNav);


  // --- HERO SLIDER / CAROUSEL ---
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');
  const prevBtn = document.getElementById('prevSlide');
  const nextBtn = document.getElementById('nextSlide');
  let currentSlide = 0;
  let slideInterval;

  function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    // Wrap around index
    currentSlide = (index + slides.length) % slides.length;
    
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
  }

  function nextSlide() {
    showSlide(currentSlide + 1);
  }

  function prevSlide() {
    showSlide(currentSlide - 1);
  }

  function startAutoplay() {
    stopAutoplay();
    slideInterval = setInterval(nextSlide, 5000);
  }

  function stopAutoplay() {
    if (slideInterval) clearInterval(slideInterval);
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      nextSlide();
      startAutoplay();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      prevSlide();
      startAutoplay();
    });
  }

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      showSlide(index);
      startAutoplay();
    });
  });

  // Start initial autoplay
  startAutoplay();


  // --- ADD TO CART micro-interaction ---
  const cartBadge = document.getElementById('cartBadge');
  let cartCount = parseInt(cartBadge.textContent || '0');

  // Attach to primary shop buttons
  const shopButtons = document.querySelectorAll('.add-to-cart-trigger');
  shopButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      
      // Increment Count
      cartCount++;
      cartBadge.textContent = cartCount;
      
      // Button Feedback Effect
      const originalText = btn.innerHTML;
      btn.style.backgroundColor = '#28a745';
      btn.style.boxShadow = '0 4px 15px rgba(40, 167, 69, 0.4)';
      btn.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
        Added to Cart!
      `;
      
      // Pop Cart Badge animation
      cartBadge.style.transform = 'scale(1.3)';
      setTimeout(() => {
        cartBadge.style.transform = 'scale(1)';
      }, 300);

      setTimeout(() => {
        btn.style.backgroundColor = '';
        btn.style.boxShadow = '';
        btn.innerHTML = originalText;
      }, 1500);
    });
  });


  // --- SPOTLIGHT VIDEO MODAL ---
  const playSpotlight = document.getElementById('playSpotlight');
  const videoModal = document.getElementById('videoModal');
  const modalClose = document.getElementById('modalClose');
  const ytPlayer = document.getElementById('ytPlayer');
  
  // YouTube video ID for Miniso
  const ytVideoId = 'tK5qGf9eRuo'; // Generic aesthetic Miniso India vibe or promo video

  if (playSpotlight && videoModal && modalClose && ytPlayer) {
    playSpotlight.addEventListener('click', () => {
      ytPlayer.src = `https://www.youtube.com/embed/${ytVideoId}?autoplay=1&rel=0`;
      videoModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });

    const closeModal = () => {
      ytPlayer.src = '';
      videoModal.classList.remove('active');
      document.body.style.overflow = 'auto';
    };

    modalClose.addEventListener('click', closeModal);
    videoModal.addEventListener('click', (e) => {
      if (e.target === videoModal) {
        closeModal();
      }
    });
  }


  // --- NEWSLETTER FORM ---
  const newsletterForm = document.getElementById('newsletterForm');
  const newsletterInput = document.getElementById('newsletterInput');
  const newsletterFeedback = document.getElementById('newsletterFeedback');

  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const email = newsletterInput.value.trim();
      if (!email) return;

      // Simulate API submit
      const btn = newsletterForm.querySelector('button');
      const originalBtnText = btn.textContent;
      
      btn.disabled = true;
      btn.textContent = 'Subscribing...';

      setTimeout(() => {
        btn.textContent = 'Subscribed!';
        newsletterInput.value = '';
        newsletterFeedback.style.display = 'block';
        newsletterFeedback.textContent = '🎉 Thank you! Check your inbox for ₹200 off your first order.';
        
        setTimeout(() => {
          btn.disabled = false;
          btn.textContent = originalBtnText;
          newsletterFeedback.style.display = 'none';
        }, 6000);
      }, 1000);
    });
  }
});

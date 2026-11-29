const galleryPhotos = [
  { file: 1, type: 'wedding', alt: 'Floral stage arrangement in warm red and ivory tones' },
  { file: 2, type: 'wedding', alt: 'White garden ceremony pavilion surrounded by greenery' },
  { file: 3, type: 'wedding', alt: 'White and gold poruwa decorated with fresh flowers' },
  { file: 4, type: 'wedding', alt: 'Wedding stage with a white and gold ceremonial settee' },
  { file: 5, type: 'wedding', alt: 'Ivory floral ceremony canopy in an indoor venue' },
  { file: 6, type: 'devotion', alt: 'Buddhist devotional table with colorful traditional decorations' },
  { file: 7, type: 'devotion', alt: 'Intricate white devotional canopy and ceremonial altar' },
  { file: 8, type: 'devotion', alt: 'A small Buddhist devotional arrangement' },
  { file: 9, type: 'devotion', alt: 'Colorful devotional shrine arrangement with flowers' },
  { file: 10, type: 'devotion', alt: 'Buddhist devotional altar with traditional details' },
  { file: 11, type: 'wedding', alt: 'Ivory wedding arch with delicate floral accents' },
  { file: 12, type: 'devotion', alt: 'Wide devotional ceremony setting with altar and flowers' },
  { file: 13, type: 'devotion', alt: 'Blue and white Buddhist devotional arrangement' },
  { file: 14, type: 'devotion', alt: 'Ceremonial devotional stage with a Buddha statue and flowers' },
  { file: 15, type: 'devotion', alt: 'A small devotional canopy with blue fabric and flowers' },
  { file: 16, type: 'devotion', alt: 'Simple white devotional table setting' },
  { file: 17, type: 'wedding', alt: 'White ceremony pavilion with softly lit details' },
  { file: 18, type: 'devotion', alt: 'Traditional Buddhist devotional altar' },
  { file: 19, type: 'wedding', alt: 'Floral detail from a ceremonial arrangement' },
  { file: 20, type: 'culture', alt: 'Handcrafted traditional ceremonial structure' },
  { file: 21, type: 'devotion', alt: 'Devotional arrangement with a traditional wheel motif' },
  { file: 22, type: 'devotion', alt: 'Buddhist ceremony setting with vivid traditional colors' },
  { file: 23, type: 'devotion', alt: 'Close view of a devotional ceremonial table' },
  { file: 24, type: 'culture', alt: 'Traditional palm-leaf decorative motif' },
  { file: 25, type: 'devotion', alt: 'Traditional shrine arrangement with warm colors' },
  { file: 26, type: 'culture', alt: 'Kandyan-inspired ceremonial pavilion and altar' },
  { file: 27, type: 'wedding', alt: 'Ceremony pavilion with a bright white canopy' },
  { file: 28, type: 'culture', alt: 'Traditional red, white and gold ceremonial pavilion' },
  { file: 30, type: 'culture', alt: 'A white floral ceremonial structure created for Kandyan traditions' },
  { file: 31, type: 'devotion', alt: 'A Buddhist devotional ceremony with an altar and traditional arrangements' },
  { src: 'cultural.jpeg', type: 'culture', alt: 'Traditional cultural decorations around an entrance' },
  { src: 'devotional.jpeg', type: 'devotion', alt: 'Buddhist devotional altar decorated with flags, flowers and lights' },
  { src: 'devotional1.jpeg', type: 'devotion', alt: 'Buddhist ceremonial stage with Buddha statues and floral decorations' }
];

const gallery = document.querySelector('#gallery-grid');
const galleryButtons = [...document.querySelectorAll('.filter-button')];
const featuredPhotoIds = [3, 31, 30, 4, 21, 28];
let revealObserver;

function drawGallery(filter = 'all') {
  const collection = gallery.dataset.collection;
  const photos = galleryPhotos.filter(photo =>
    (collection !== 'preview' || featuredPhotoIds.includes(photo.file)) &&
    (filter === 'all' || photo.type === filter)
  );
  gallery.replaceChildren(...photos.map((photo, index) => {
    const figure = document.createElement('figure');
    figure.className = 'gallery-item reveal';
    figure.style.setProperty('--photo-order', index);
    figure.style.setProperty('--reveal-delay', `${(index % 4) * 70}ms`);
    figure.dataset.type = photo.type;
    figure.dataset.reveal = index % 2 ? 'up' : 'scale';
    const image = document.createElement('img');
    image.src = photo.src || `assets/images/portfolio-${String(photo.file).padStart(2, '0')}.webp`;
    image.alt = photo.alt;
    image.loading = index < 6 ? 'eager' : 'lazy';
    image.decoding = 'async';
    const imageButton = document.createElement('button');
    imageButton.className = 'gallery-image-button';
    imageButton.type = 'button';
    imageButton.setAttribute('aria-label', `View full image: ${photo.alt}`);
    imageButton.append(image);
    const caption = document.createElement('figcaption');
    caption.textContent = photo.type === 'wedding' ? 'Wedding traditions' : photo.type === 'devotion' ? 'Devotional occasions' : 'Culture & craft';
    figure.append(imageButton, caption);
    return figure;
  }));
  observeReveals(gallery.querySelectorAll('.gallery-item'));
}

drawGallery();
const galleryLightbox = document.createElement('dialog');
galleryLightbox.className = 'gallery-lightbox';
galleryLightbox.setAttribute('aria-label', 'Full-size gallery image');
const lightboxImage = document.createElement('img');
const lightboxClose = document.createElement('button');
lightboxClose.className = 'gallery-lightbox-close';
lightboxClose.type = 'button';
lightboxClose.setAttribute('aria-label', 'Close image preview');
lightboxClose.textContent = '×';
galleryLightbox.append(lightboxClose, lightboxImage);
document.body.append(galleryLightbox);
let activeGalleryButton;
gallery.addEventListener('click', event => {
  const imageButton = event.target instanceof Element ? event.target.closest('.gallery-image-button') : null;
  if (!imageButton || !gallery.contains(imageButton)) return;
  const image = imageButton.querySelector('img');
  if (!image) return;
  activeGalleryButton = imageButton;
  lightboxImage.src = image.currentSrc || image.src;
  lightboxImage.alt = image.alt;
  galleryLightbox.showModal();
  lightboxClose.focus();
});
lightboxClose.addEventListener('click', () => galleryLightbox.close());
galleryLightbox.addEventListener('click', event => {
  if (event.target === galleryLightbox) galleryLightbox.close();
});
galleryLightbox.addEventListener('close', () => {
  if (activeGalleryButton) activeGalleryButton.focus();
  activeGalleryButton = null;
});
galleryButtons.forEach(button => button.addEventListener('click', () => {
  galleryButtons.forEach(item => {
    const active = item === button;
    item.classList.toggle('is-active', active);
    item.setAttribute('aria-pressed', String(active));
  });
  drawGallery(button.dataset.filter);
}));

const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('#site-nav');
menuToggle.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') !== 'true';
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  siteNav.classList.toggle('is-open', open);
});
siteNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation');
  siteNav.classList.remove('is-open');
}));

const inquiryForm = document.querySelector('#inquiry-form');
if (inquiryForm) {
  const EMAILJS_SERVICE_ID = 'service_ldmzj4h';
  const EMAILJS_CUSTOMER_TEMPLATE_ID = 'template_jvlqjdh';
  const EMAILJS_NOTIFICATION_TEMPLATE_ID = 'template_lypt0ct';
  const EMAILJS_PUBLIC_KEY = 'uy-4PiG72HdDCbiO8';
  const deliveryMethod = inquiryForm.querySelector('#delivery-method');
  const emailInput = inquiryForm.querySelector('#email');
  const emailRequiredIndicator = inquiryForm.querySelector('#email-required-indicator');
  const submitButton = inquiryForm.querySelector('.form-submit');
  const submitLabel = inquiryForm.querySelector('.form-submit-label');
  const inquiryStatus = inquiryForm.querySelector('#inquiry-status');

  if (window.emailjs) window.emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });

  function updateDeliveryOptions() {
    const emailSelected = deliveryMethod.value === 'email';
    emailInput.required = emailSelected;
    emailRequiredIndicator.hidden = !emailSelected;
    submitLabel.textContent = emailSelected ? 'Send enquiry by email' : 'Continue to WhatsApp';
    inquiryStatus.removeAttribute('data-status');
    inquiryStatus.textContent = emailSelected
      ? 'Your enquiry will be sent to our team, and a confirmation email will be sent to you.'
      : 'Your enquiry will open in WhatsApp so you can review it.';
  }

  deliveryMethod.addEventListener('change', updateDeliveryOptions);
  updateDeliveryOptions();

  inquiryForm.addEventListener('submit', async event => {
    event.preventDefault();
    const data = new FormData(inquiryForm);

    if (deliveryMethod.value === 'whatsapp') {
      const occasion = data.get('occasion');
      const lines = [
        `Hi Minidu Kalayathanaya. I would like to get more details about ${occasion} from the form.`,
        `Name: ${data.get('name')}`,
        data.get('email') ? `Email: ${data.get('email')}` : '',
        `Occasion: ${occasion}`,
        data.get('date') ? `Event date: ${data.get('date')}` : '',
        data.get('location') ? `Event location: ${data.get('location')}` : '',
        data.get('message') ? `Details: ${data.get('message')}` : ''
      ].filter(Boolean);
      window.open(`https://wa.me/94769483078?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener,noreferrer');
      return;
    }

    if (!window.emailjs || typeof window.emailjs.sendForm !== 'function') {
      console.error('EmailJS is unavailable; the enquiry could not be sent.');
      inquiryStatus.dataset.status = 'error';
      inquiryStatus.textContent = 'Email is unavailable right now. Please choose WhatsApp or try again later.';
      return;
    }

    submitButton.disabled = true;
    submitLabel.textContent = 'Sending email...';
    inquiryStatus.removeAttribute('data-status');
    inquiryStatus.textContent = 'Sending your enquiry and confirmation email...';
    const sendTemplate = templateId => Promise.resolve().then(() =>
      window.emailjs.sendForm(EMAILJS_SERVICE_ID, templateId, inquiryForm)
    );
    const [customerResult, notificationResult] = await Promise.allSettled([
      sendTemplate(EMAILJS_CUSTOMER_TEMPLATE_ID),
      sendTemplate(EMAILJS_NOTIFICATION_TEMPLATE_ID)
    ]);
    const customerEmailSent = customerResult.status === 'fulfilled';
    const notificationSent = notificationResult.status === 'fulfilled';
    if (customerResult.status === 'rejected') {
      console.error('EmailJS failed to send the customer confirmation.', customerResult.reason);
    }
    if (notificationResult.status === 'rejected') {
      console.error('EmailJS failed to send the business notification.', notificationResult.reason);
    }
    if (customerEmailSent && notificationSent) {
      inquiryStatus.dataset.status = 'success';
      inquiryStatus.textContent = 'Your enquiry was sent to our team, and a confirmation email was sent to you.';
    } else if (notificationSent) {
      inquiryStatus.dataset.status = 'partial';
      inquiryStatus.textContent = 'Your enquiry reached our team, but the confirmation email could not be sent.';
    } else if (customerEmailSent) {
      inquiryStatus.dataset.status = 'partial';
      inquiryStatus.textContent = 'A confirmation email was sent, but we could not notify our team. Please contact us by WhatsApp.';
    } else {
      inquiryStatus.dataset.status = 'error';
      inquiryStatus.textContent = 'We could not send your enquiry or confirmation email. Please try WhatsApp or try again later.';
    }
    submitButton.disabled = false;
    submitLabel.textContent = deliveryMethod.value === 'email' ? 'Send enquiry by email' : 'Continue to WhatsApp';
  });
}

const yearDisplay = document.querySelector('#year');
if (yearDisplay) yearDisplay.textContent = new Date().getFullYear();

function observeReveals(elements = document.querySelectorAll('.reveal')) {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || !('IntersectionObserver' in window)) {
    elements.forEach(element => element.classList.add('is-visible'));
    return;
  }
  document.body.classList.add('motion-ready');
  if (!revealObserver) revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -28px 0px' });
  [...elements].forEach((element, index) => {
    if (!element.dataset.reveal) {
      element.dataset.reveal = element.matches('.process-step, .faq-list details') ? 'left' : index % 3 === 1 ? 'right' : 'up';
    }
    if (!element.style.getPropertyValue('--reveal-delay')) {
      element.style.setProperty('--reveal-delay', `${(index % 3) * 90}ms`);
    }
    if (!element.classList.contains('is-visible')) revealObserver.observe(element);
  });
}

const revealGroups = [
  '.hero-copy', '.hero-image-main', '.hero-image-inset', '.hero-stamp', '.hero-bottom',
  '.intro-band', '.intro-content', '.dance-content', '.offering-card', '.quote-strip', '.gallery-section .section-heading',
  '.gallery-foot', '.work-intro', '.work-toolbar', '.process-copy', '.process-step',
  '.faq-heading', '.faq-list details', '.contact-copy', '.inquiry-form', '.work-cta > div'
];
observeReveals(document.querySelectorAll(revealGroups.join(',')));

const progressLine = document.querySelector('.scroll-progress span');
const heroVisual = document.querySelector('.hero-visual');
let scrollFrame = 0;
function updateScrollEffects() {
  scrollFrame = 0;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  progressLine.style.transform = `scaleX(${maxScroll > 0 ? window.scrollY / maxScroll : 0})`;
  if (heroVisual && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const heroOffset = heroVisual.getBoundingClientRect().top;
    const shift = Math.max(-30, Math.min(28, (window.innerHeight * .48 - heroOffset) * -.045));
    heroVisual.style.setProperty('--hero-drift', `${shift}px`);
    heroVisual.style.setProperty('--hero-drift-inset', `${shift * -.6}px`);
  }
}
function requestScrollEffects() {
  if (!scrollFrame) scrollFrame = window.requestAnimationFrame(updateScrollEffects);
}
window.addEventListener('scroll', requestScrollEffects, { passive: true });
window.addEventListener('resize', requestScrollEffects, { passive: true });
updateScrollEffects();

function hideLoader() {
  document.body.classList.remove('is-loading');
  document.body.classList.add('page-ready');
}
const loaderStarted = performance.now();
const loaderFallback = window.setTimeout(hideLoader, 2600);
const finishLoading = () => {
  window.clearTimeout(loaderFallback);
  window.setTimeout(hideLoader, Math.max(0, 650 - (performance.now() - loaderStarted)));
};
if (document.readyState === 'complete') finishLoading();
else window.addEventListener('load', finishLoading, { once: true });

const heroCarousel = document.querySelector('.hero-image-main img');
if (heroCarousel) {
  const heroInset = document.querySelector('.hero-image-inset img');
  const heroPhotos = [
    { src: '1.hero.jpeg', alt: 'Wedding ceremony stages with floral arrangements' },
    { src: '2.hero.jpeg', alt: 'Buddhist devotional ceremonies with traditional altars' },
    { src: '3.hero.jpeg', alt: 'Traditional Udarata ceremonial decorations and craft' }
  ];
  heroPhotos.forEach(photo => {
    const preload = new Image();
    preload.src = photo.src;
  });
  const heroDots = [...document.querySelectorAll('.hero-dot')];
  let heroIndex = 0;
  function showHeroSlide(index) {
    heroIndex = index;
    heroCarousel.style.opacity = '0';
    window.setTimeout(() => {
      heroCarousel.src = heroPhotos[heroIndex].src;
      heroCarousel.alt = heroPhotos[heroIndex].alt;
      if (heroInset) {
        const insetPhoto = heroPhotos[(heroIndex + 1) % heroPhotos.length];
        heroInset.src = insetPhoto.src;
        heroInset.alt = insetPhoto.alt;
      }
      heroCarousel.style.opacity = '1';
    }, 220);
    heroDots.forEach((dot, dotIndex) => {
      const active = dotIndex === heroIndex;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-pressed', String(active));
    });
  }
  heroDots.forEach(dot => {
    dot.addEventListener('click', () => showHeroSlide(Number(dot.dataset.heroSlide)));
  });
  window.setInterval(() => {
    showHeroSlide((heroIndex + 1) % heroPhotos.length);
  }, 4000);
}

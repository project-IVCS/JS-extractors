document.querySelectorAll('.elementor-hidden-desktop, .elementor-hidden-tablet, .elementor-hidden-mobile')
  .forEach(el => {
    el.classList.remove('elementor-hidden-desktop', 'elementor-hidden-tablet', 'elementor-hidden-mobile');
    el.style.outline = '2px dashed red'; // Highlights previously hidden blocks
  });

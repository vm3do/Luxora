

document.addEventListener('DOMContentLoaded', () => {

  // Gallery Thumbnail Switching
  const galleryMainImg = document.getElementById('gallery-main-img');
  const thumbnails = document.querySelectorAll('.gallery-thumbnails .thumb');

  thumbnails.forEach(thumb => {
    thumb.addEventListener('click', () => {
      const imgSrc = thumb.getAttribute('data-img');
      galleryMainImg.src = imgSrc;
      galleryMainImg.alt = thumb.querySelector('img').alt;

      thumbnails.forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
    });
  });

  // Buttons
  const variationGroups = document.querySelectorAll('.variation-group');

  variationGroups.forEach(group => {
    const buttons = group.querySelectorAll('.variation-btn');
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
      });
    });
  });

  // Quantity Selector
  const qtyInput = document.getElementById('qty-input');
  const qtyMinus = document.getElementById('qty-minus');
  const qtyPlus = document.getElementById('qty-plus');

  qtyMinus.addEventListener('click', () => {
    const current = parseInt(qtyInput.value) || 1;
    if (current > 1) {
      qtyInput.value = current - 1;
    }
  });

  qtyPlus.addEventListener('click', () => {
    const current = parseInt(qtyInput.value) || 1;
    if (current < 99) {
      qtyInput.value = current + 1;
    }
  });

  qtyInput.addEventListener('change', () => {
    let val = parseInt(qtyInput.value);
    if (isNaN(val) || val < 1) val = 1;
    if (val > 99) val = 99;
    qtyInput.value = val;
  });

  // Add to Cart Feedback
  const btnAddCart = document.getElementById('btn-add-cart');

  btnAddCart.addEventListener('click', () => {
    const originalText = btnAddCart.innerHTML;
    btnAddCart.innerHTML = '<i class="fas fa-check"></i>&nbsp; Ajouté au panier';
    btnAddCart.style.background = '#2e7d32';

    setTimeout(() => {
      btnAddCart.innerHTML = originalText;
      btnAddCart.style.background = '';
    }, 2000);

    // Update cart count
    const cartCount = document.querySelector('.cart-count');
    const current = parseInt(cartCount.textContent) || 0;
    const qty = parseInt(qtyInput.value) || 1;
    cartCount.textContent = current + qty;
  });

  // Wishlist Toggle
  const btnWishlist = document.getElementById('btn-wishlist');
  let wishlisted = false;

  btnWishlist.addEventListener('click', () => {
    wishlisted = !wishlisted;
    const icon = btnWishlist.querySelector('i');

    if (wishlisted) {
      icon.classList.remove('far');
      icon.classList.add('fas');
      btnWishlist.style.color = '#c0392b';
      btnWishlist.style.borderColor = '#c0392b';
    } else {
      icon.classList.remove('fas');
      icon.classList.add('far');
      btnWishlist.style.color = '';
      btnWishlist.style.borderColor = '';
    }
  });

  // Smooth Scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      e.preventDefault();
      const target = document.querySelector(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

});

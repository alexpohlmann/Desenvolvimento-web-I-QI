document.addEventListener('DOMContentLoaded', () => {
    const sidebarWrapper = document.getElementById('sidebar-wrapper');
    let scrollToTopVisible = false;
    const menuToggle = document.querySelector('.menu-toggle');
    const menuIcon = menuToggle ? menuToggle.querySelector('i') : null;

    if (menuToggle && sidebarWrapper) {
        menuToggle.addEventListener('click', (e) => {
            e.preventDefault();
            sidebarWrapper.classList.toggle('active');
            menuToggle.classList.toggle('active');
            if (menuIcon) {
                menuIcon.classList.toggle('fa-bars');
                menuIcon.classList.toggle('fa-xmark');
            }
        });
    }

    document.addEventListener('scroll', () => {
        const scrollToTop = document.querySelector('.scroll-to-top');
        if (!scrollToTop) return;
        if (document.documentElement.scrollTop > 100) {
            if (!scrollToTopVisible) {
                fadeIn(scrollToTop);
                scrollToTopVisible = true;
            }
        } else {
            if (scrollToTopVisible) {
                fadeOut(scrollToTop);
                scrollToTopVisible = false;
            }
        }
    });

    const openBtn = document.getElementById('openStoryBtn');
    const storyBanner = document.getElementById('storyBanner');
    const discountBanner = document.getElementById('discountBanner');
    const discountSuccessBanner = document.getElementById('discountSuccessBanner');

    if (openBtn && storyBanner) {
        openBtn.addEventListener('click', () => {
            storyBanner.classList.remove('d-none');
            storyBanner.scrollIntoView({ behavior: 'smooth' });
        });

        const closeBtn = storyBanner.querySelector('.story-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                storyBanner.classList.add('d-none');

                if (discountBanner) {
                    discountBanner.classList.remove('d-none');
                    discountBanner.scrollIntoView({ behavior: 'smooth' });
                    const emailInput = document.getElementById('discount-email');
                    if (emailInput) emailInput.focus();
                }
            });
        }
    }

    if (discountBanner) {
        const discountClose = discountBanner.querySelector('.discount-close');
        const sendDiscountBtn = document.getElementById('sendDiscountBtn');
        const discountEmailInput = document.getElementById('discount-email');
        const discountInvalid = document.getElementById('discount-invalid');

        if (discountClose) {
            discountClose.addEventListener('click', () => {
                discountBanner.classList.add('d-none');
            });
        }

        if (sendDiscountBtn && discountEmailInput) {
            sendDiscountBtn.addEventListener('click', () => {
                const email = (discountEmailInput.value || '').trim();
                const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
                if (!valid) {
                    if (discountInvalid) discountInvalid.classList.remove('d-none');
                    discountEmailInput.focus();
                    return;
                }
                if (discountInvalid) discountInvalid.classList.add('d-none');

                discountBanner.classList.add('d-none');

                const sentSpan = document.getElementById('discountSentEmail');
                if (sentSpan) sentSpan.textContent = email;

                if (discountSuccessBanner) {
                    discountSuccessBanner.classList.remove('d-none');
                    discountSuccessBanner.scrollIntoView({ behavior: 'smooth' });
                }
            });
        }
    }

    if (discountSuccessBanner) {
        const successClose = discountSuccessBanner.querySelector('.success-close');
        const closeSuccessBtn = document.getElementById('closeSuccessBtn');
        const hideSuccess = () => discountSuccessBanner.classList.add('d-none');

        if (successClose) successClose.addEventListener('click', hideSuccess);
        if (closeSuccessBtn) closeSuccessBtn.addEventListener('click', hideSuccess);
    }

    const contactModal = document.getElementById('contactModal');
    const modalTitle = contactModal ? contactModal.querySelector('.modal-title') : null;
    const roleInput = contactModal ? contactModal.querySelector('input[name="role"]') : null;
    const contactForm = document.getElementById('contactForm');

    document.querySelectorAll('.open-contact-modal').forEach(btn => {
        btn.addEventListener('click', () => {
            const role = btn.dataset.role || 'Contato';
            if (modalTitle) modalTitle.textContent = `${role} - Contato`;
            if (roleInput) roleInput.value = role;
            if (contactForm) {
                contactForm.classList.remove('was-validated');
                contactForm.reset();
            }
        });
    });

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            if (!contactForm.checkValidity()) {
                contactForm.classList.add('was-validated');
                return;
            }
            const email = (contactForm.email.value || '').trim();
            const message = (contactForm.message.value || '').trim();
            const role = contactForm.role.value || 'Contato';

            contactForm.classList.remove('was-validated');
            contactForm.reset();

            const contactModalInstance = bootstrap.Modal.getInstance(contactModal);
            if (contactModalInstance) contactModalInstance.hide();

            const successModal = document.getElementById('successModal');
            if (successModal) {
                const successModalInstance = new bootstrap.Modal(successModal);
                successModalInstance.show();
            }
        });
    }

    const logo = document.querySelector('.masthead-logo');
    if (logo) {
        function markLoaded() { logo.classList.add('loaded'); }
        if (logo.complete === true) {
            markLoaded();
        } else {
            logo.addEventListener('load', markLoaded, { once: true });
            setTimeout(() => { if (!logo.classList.contains('loaded')) markLoaded(); }, 1200);
        }
    }
});

function fadeOut(el) {
    el.style.opacity = 1;
    (function fade() {
        if ((el.style.opacity -= 0.1) < 0) {
            el.style.display = "none";
        } else {
            requestAnimationFrame(fade);
        }
    })();
}

function fadeIn(el, display) {
    el.style.opacity = 0;
    el.style.display = display || "block";
    (function fade() {
        var val = parseFloat(el.style.opacity);
        if (!((val += 0.1) > 1)) {
            el.style.opacity = val;
            requestAnimationFrame(fade);
        }
    })();
}

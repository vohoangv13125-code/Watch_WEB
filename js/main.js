document.addEventListener("DOMContentLoaded", function () {
    const menuToggle = document.getElementById("menuToggle");
    const navbar = document.getElementById("navbar");
    const navLinks = document.querySelectorAll(".nav-link");

    function closeMenu() {
        if (!navbar || !menuToggle) return;
        navbar.classList.remove("show");
        menuToggle.classList.remove("active");
    }

    if (menuToggle && navbar) {
        menuToggle.addEventListener("click", function (event) {
            event.stopPropagation();
            navbar.classList.toggle("show");
            menuToggle.classList.toggle("active");
        });

        document.addEventListener("click", function (event) {
            if (!navbar.contains(event.target) && !menuToggle.contains(event.target)) {
                closeMenu();
            }
        });
    }

    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            closeMenu();
        });
    });

    /* Highlight menu khi cuộn trang */
    const pageSections = Array.from(navLinks)
        .map(function (link) {
            const href = link.getAttribute("href");
            if (!href || !href.startsWith("#")) return null;
            return document.querySelector(href);
        })
        .filter(Boolean);

    function activeMenuOnScroll() {
        const scrollPosition = window.scrollY + 110;
        let currentId = "";

        pageSections.forEach(function (section) {
            if (scrollPosition >= section.offsetTop) {
                currentId = section.getAttribute("id");
            }
        });

        navLinks.forEach(function (link) {
            link.classList.remove("active");
            if (link.getAttribute("href") === "#" + currentId) {
                link.classList.add("active");
            }
        });
    }

    window.addEventListener("scroll", activeMenuOnScroll);
    activeMenuOnScroll();

    /* Hero carousel */
    const slides = document.querySelectorAll(".hero-slide");
    const prevSlide = document.getElementById("prevSlide");
    const nextSlide = document.getElementById("nextSlide");
    let currentSlide = 0;
    let slideTimer = null;

    function showSlide(index) {
        if (slides.length === 0) return;

        if (index >= slides.length) currentSlide = 0;
        if (index < 0) currentSlide = slides.length - 1;

        slides.forEach(function (slide) {
            slide.classList.remove("active");
        });

        slides[currentSlide].classList.add("active");
    }

    function nextHeroSlide() {
        currentSlide++;
        showSlide(currentSlide);
    }

    function prevHeroSlide() {
        currentSlide--;
        showSlide(currentSlide);
    }

    function restartHeroTimer() {
        if (slideTimer) clearInterval(slideTimer);
        slideTimer = setInterval(nextHeroSlide, 5000);
    }

    if (slides.length > 0) {
        if (nextSlide) {
            nextSlide.addEventListener("click", function () {
                nextHeroSlide();
                restartHeroTimer();
            });
        }

        if (prevSlide) {
            prevSlide.addEventListener("click", function () {
                prevHeroSlide();
                restartHeroTimer();
            });
        }

        restartHeroTimer();
    }

    /* Tìm kiếm đơn giản */
    const searchForms = document.querySelectorAll(".search-form");
    const productItems = document.querySelectorAll(".product-item");

    searchForms.forEach(function (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();

            const input = form.querySelector("input");
            const keyword = input.value.trim().toLowerCase();

            if (keyword === "") {
                alert("Vui lòng nhập nội dung tìm kiếm.");
                input.focus();
                return;
            }

            if (productItems.length > 0) {
                productItems.forEach(function (item) {
                    const text = item.textContent.toLowerCase();
                    item.style.display = text.includes(keyword) ? "block" : "none";
                });

                const productsSection = document.getElementById("products");
                if (productsSection) {
                    productsSection.scrollIntoView({ behavior: "smooth" });
                }
            }
        });
    });

    /* Lọc sản phẩm */
    const filterButtons = document.querySelectorAll(".filter-btn");

    filterButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const filterValue = this.getAttribute("data-filter");

            filterButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            this.classList.add("active");

            productItems.forEach(function (item) {
                const itemCategory = item.getAttribute("data-category") || "";

                if (filterValue === "all" || itemCategory.includes(filterValue)) {
                    item.style.display = "block";
                } else {
                    item.style.display = "none";
                }
            });
        });
    });

    /* Modal dịch vụ */
    const bookingButtons = document.querySelectorAll(".booking-btn");
    const pricingModal = document.getElementById("pricingModal");
    const modalOverlay = document.getElementById("modalOverlay");
    const modalClose = document.getElementById("modalClose");
    const modalCancel = document.getElementById("modalCancel");
    const selectedService = document.getElementById("selectedService");
    const serviceCheckboxes = document.querySelectorAll(".checkbox-list input[type='checkbox']");

    function openPricingModal(service) {
        if (!pricingModal || !modalOverlay) return;

        pricingModal.classList.add("show");
        modalOverlay.classList.add("show");
        document.body.classList.add("modal-open");

        if (selectedService) {
            selectedService.value = service;
        }

        serviceCheckboxes.forEach(function (checkbox) {
            checkbox.checked = checkbox.value === service;
        });
    }

    function closePricingModal() {
        if (!pricingModal || !modalOverlay) return;

        pricingModal.classList.remove("show");
        modalOverlay.classList.remove("show");
        document.body.classList.remove("modal-open");
    }

    bookingButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const service = this.getAttribute("data-service");
            openPricingModal(service);
        });
    });

    if (modalClose) modalClose.addEventListener("click", closePricingModal);
    if (modalCancel) modalCancel.addEventListener("click", closePricingModal);
    if (modalOverlay) modalOverlay.addEventListener("click", closePricingModal);

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeMenu();
            closePricingModal();
        }
    });

    /* Feedback carousel */
    const feedbackItems = document.querySelectorAll(".feedback-item");
    const feedbackDots = document.querySelectorAll(".feedback-dot");
    const feedbackPrev = document.getElementById("feedbackPrev");
    const feedbackNext = document.getElementById("feedbackNext");
    let currentFeedback = 0;
    let feedbackTimer = null;

    function showFeedback(index) {
        if (feedbackItems.length === 0) return;

        if (index >= feedbackItems.length) currentFeedback = 0;
        if (index < 0) currentFeedback = feedbackItems.length - 1;

        feedbackItems.forEach(function (item) {
            item.classList.remove("active");
        });

        feedbackDots.forEach(function (dot) {
            dot.classList.remove("active");
        });

        feedbackItems[currentFeedback].classList.add("active");

        if (feedbackDots[currentFeedback]) {
            feedbackDots[currentFeedback].classList.add("active");
        }
    }

    function nextFeedbackSlide() {
        currentFeedback++;
        showFeedback(currentFeedback);
    }

    function restartFeedbackTimer() {
        if (feedbackTimer) clearInterval(feedbackTimer);
        feedbackTimer = setInterval(nextFeedbackSlide, 5000);
    }

    if (feedbackItems.length > 0) {
        if (feedbackNext) {
            feedbackNext.addEventListener("click", function () {
                nextFeedbackSlide();
                restartFeedbackTimer();
            });
        }

        if (feedbackPrev) {
            feedbackPrev.addEventListener("click", function () {
                currentFeedback--;
                showFeedback(currentFeedback);
                restartFeedbackTimer();
            });
        }

        feedbackDots.forEach(function (dot) {
            dot.addEventListener("click", function () {
                currentFeedback = Number(this.getAttribute("data-feedback"));
                showFeedback(currentFeedback);
                restartFeedbackTimer();
            });
        });

        restartFeedbackTimer();
    }

    /* Back to top */
    const backToTop = document.getElementById("backToTop");

    if (backToTop) {
        window.addEventListener("scroll", function () {
            if (window.scrollY > 400) {
                backToTop.classList.add("show");
            } else {
                backToTop.classList.remove("show");
            }
        });

        backToTop.addEventListener("click", function () {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }
});

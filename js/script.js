document.addEventListener("DOMContentLoaded", () => {
  // ========== TOAST HELPER (#toast) ==========
  const toast = document.getElementById("toast");
  let toastTimer;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2800);
  }

  // ========== 1. COLLECTION FILTERING (.filter-btn & .product-card) ==========
  const filterBtns = document.querySelectorAll(".filter-btn");
  const productCards = document.querySelectorAll(".product-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const selectedCategory = btn.getAttribute("data-category");

      productCards.forEach((card) => {
        const cardCategory = card.getAttribute("data-category");
        if (selectedCategory === "all" || cardCategory === selectedCategory) {
          card.classList.remove("hide");
        } else {
          card.classList.add("hide");
        }
      });
    });
  });

  // ========== 2. WISHLIST COUNTER (#wishlist-count) ==========
  let wishlistCount = 0;
  const wishlistDisplay = document.getElementById("wishlist-count");
  const wishlistBtns = document.querySelectorAll(".wishlist-btn");

  wishlistBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.classList.toggle("liked");
      if (btn.classList.contains("liked")) {
        btn.textContent = "♥";
        wishlistCount++;
        showToast("Added to your Glow Edit wishlist ♥");
      } else {
        btn.textContent = "♡";
        wishlistCount--;
        showToast("Removed from wishlist");
      }
      wishlistDisplay.textContent = wishlistCount;
    });
  });

  // ========== 3. QUICK VIEW MODAL (#quick-view-modal & .modal-close) ==========
  const modal = document.getElementById("quick-view-modal");
  const modalClose = document.querySelector(".modal-close");
  const quickViewTriggers = document.querySelectorAll(".quick-view-trigger");

  const modalImg = document.getElementById("modal-img");
  const modalCat = document.getElementById("modal-cat");
  const modalTitle = document.getElementById("modal-title");
  const modalPrice = document.getElementById("modal-price");
  const modalDesc = document.getElementById("modal-desc");
  const modalWishlistBtn = document.getElementById("modal-wishlist-btn");

  quickViewTriggers.forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      const card = e.target.closest(".product-card");
      modalImg.src = card.getAttribute("data-img");
      modalCat.textContent = card.getAttribute("data-category");
      modalTitle.textContent = card.getAttribute("data-title");
      modalPrice.textContent = card.getAttribute("data-price");
      modalDesc.textContent = card.getAttribute("data-desc");
      modal.classList.add("open");
    });
  });

  modalClose.addEventListener("click", () => modal.classList.remove("open"));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("open");
  });

  modalWishlistBtn.addEventListener("click", () => {
    wishlistCount++;
    wishlistDisplay.textContent = wishlistCount;
    modal.classList.remove("open");
    showToast("Added to your Glow Edit wishlist ♥");
  });

  // ========== 4. INTERACTIVE SKIN QUIZ (#quiz, .quiz-option, #quiz-progress) ==========
  const quizData = [
    {
      question: "How does your skin usually feel by midday?",
      options: [
        { text: "Tight, flaky, or craving moisture", type: "dry" },
        { text: "Shiny all over, especially T-zone", type: "oily" },
        { text: "Easily irritated, red, or reactive", type: "sensitive" },
        { text: "Tired, uneven tone, needing radiance", type: "dull" }
      ]
    },
    {
      question: "What is your #1 skincare goal right now?",
      options: [
        { text: "Deep, lasting glass-skin hydration", type: "dry" },
        { text: "Lightweight, breathable natural coverage", type: "oily" },
        { text: "Soothing redness & barrier repair", type: "sensitive" },
        { text: "Brightening dark spots & boosting glow", type: "dull" }
      ]
    },
    {
      question: "Which texture do you enjoy most on your skin?",
      options: [
        { text: "Plumping water-gel serums", type: "dry" },
        { text: "Weightless silky skin tints", type: "oily" },
        { text: "Cooling botanical mists & creams", type: "sensitive" },
        { text: "Concentrated antioxidant glow drops", type: "dull" }
      ]
    }
  ];

  const recommendations = {
    dry: {
      title: "Dewdrop Hyaluronic Serum",
      desc: "Multi-molecular hyaluronic acid + Vitamin B5 to quench thirsty skin and lock in dewy hydration all day.",
      category: "serums"
    },
    oily: {
      title: "Luminous Silk Skin Tint",
      desc: "Breathable, non-comedogenic serum tint with niacinamide that balances shine while evening your complexion.",
      category: "makeup"
    },
    sensitive: {
      title: "Cloud Whip Barrier Cream & Rose Mist",
      desc: "Ceramide-rich barrier repair paired with calming organic Damask rosewater to soothe reactive skin.",
      category: "skincare"
    },
    dull: {
      title: "Golden Hour Vitamin C Drops",
      desc: "15% stabilized Vitamin C + Ferulic acid to revive tired skin and deliver an instant golden-hour glow.",
      category: "serums"
    }
  };

  let currentStep = 0;
  let scores = { dry: 0, oily: 0, sensitive: 0, dull: 0 };

  const quizBox = document.getElementById("quiz-box");
  const quizResult = document.getElementById("quiz-result");
  const quizQuestionEl = document.getElementById("quiz-question");
  const quizOptionsEl = document.getElementById("quiz-options");
  const quizProgressEl = document.getElementById("quiz-progress");
  const quizStepText = document.getElementById("quiz-step-text");
  const retakeQuizBtn = document.getElementById("retake-quiz-btn");
  const resultShopBtn = document.getElementById("result-shop-btn");

  function renderQuizStep() {
    const current = quizData[currentStep];
    quizQuestionEl.textContent = current.question;
    quizStepText.textContent = `Question ${currentStep + 1} of ${quizData.length}`;
    quizProgressEl.style.width = `${((currentStep + 1) / quizData.length) * 100}%`;

    quizOptionsEl.innerHTML = "";
    current.options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.className = "quiz-option";
      btn.textContent = opt.text;
      btn.addEventListener("click", () => handleQuizAnswer(opt.type));
      quizOptionsEl.appendChild(btn);
    });
  }

  function handleQuizAnswer(type) {
    scores[type]++;
    currentStep++;

    if (currentStep < quizData.length) {
      renderQuizStep();
    } else {
      showQuizResult();
    }
  }

  function showQuizResult() {
    const topType = Object.keys(scores).reduce((a, b) => (scores[a] > scores[b] ? a : b));
    const match = recommendations[topType];

    document.getElementById("result-title").textContent = match.title;
    document.getElementById("result-desc").textContent = match.desc;
    resultShopBtn.setAttribute("data-filter-target", match.category);

    quizBox.style.display = "none";
    quizResult.style.display = "block";
    quizStepText.textContent = "Completed!";
  }

  resultShopBtn.addEventListener("click", () => {
    const targetCat = resultShopBtn.getAttribute("data-filter-target");
    const matchingFilter = document.querySelector(`.filter-btn[data-category="${targetCat}"]`);
    if (matchingFilter) matchingFilter.click();
  });

  retakeQuizBtn.addEventListener("click", () => {
    currentStep = 0;
    scores = { dry: 0, oily: 0, sensitive: 0, dull: 0 };
    quizResult.style.display = "none";
    quizBox.style.display = "block";
    renderQuizStep();
  });

  renderQuizStep();

  // ========== 5. CONTACT FORM VALIDATION (#contact-form, .error-msg) ==========
  const contactForm = document.getElementById("contact-form");
  const nameInput = document.getElementById("contact-name");
  const emailInput = document.getElementById("contact-email");
  const msgInput = document.getElementById("contact-message");

  const nameError = document.getElementById("name-error");
  const emailError = document.getElementById("email-error");
  const msgError = document.getElementById("message-error");

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    let isValid = true;

    // Reset errors
    nameError.textContent = "";
    emailError.textContent = "";
    msgError.textContent = "";

    if (nameInput.value.trim().length < 2) {
      nameError.textContent = "Please enter your full name.";
      isValid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailInput.value.trim())) {
      emailError.textContent = "Please enter a valid email address.";
      isValid = false;
    }

    if (msgInput.value.trim().length < 10) {
      msgError.textContent = "Message must be at least 10 characters long.";
      isValid = false;
    }

    if (isValid) {
      showToast("Message sent! Our beauty concierge will reply soon ✨");
      contactForm.reset();
    }
  });

  // ========== 6. ACTIVE NAV LINK HIGHLIGHTING (.nav-link) ==========
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section[id]");

  window.addEventListener("scroll", () => {
    let currentSection = "";
    sections.forEach((sec) => {
      const sectionTop = sec.offsetTop - 140;
      if (window.scrollY >= sectionTop) {
        currentSection = sec.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${currentSection}`) {
        link.classList.add("active");
      }
    });
  });
});
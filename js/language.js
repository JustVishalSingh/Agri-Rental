// Language Management System
class LanguageManager {
  constructor() {
    this.currentLang = localStorage.getItem("agriRentLang") || "en";
    this.translations = {};
    this.init();
  }

  async init() {
    await this.loadLanguage(this.currentLang);
    this.updateUI();
    this.setupLanguageSwitcher();
  }

  async loadLanguage(lang) {
    try {
      const response = await fetch(`../languages/${lang}.json`);
      this.translations = await response.json();
    } catch (error) {
      console.error("Error loading language:", error);
      // Fallback to English
      this.currentLang = "en";
      localStorage.setItem("agriRentLang", "en");
    }
  }

  getText(key) {
    const keys = key.split(".");
    let value = this.translations;
    for (const k of keys) {
      value = value?.[k];
    }
    return value || key;
  }

  updateUI() {
    // Update all elements with data-i18n attribute
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const key = element.getAttribute("data-i18n");
      const text = this.getText(key);
      if (element.tagName === "INPUT" && element.type === "placeholder") {
        element.placeholder = text;
      } else {
        element.textContent = text;
      }
    });

    // Update page title if it has data-i18n-title
    const titleElement = document.querySelector("[data-i18n-title]");
    if (titleElement) {
      document.title = this.getText(
        titleElement.getAttribute("data-i18n-title"),
      );
    }
  }

  async changeLanguage(lang) {
    this.currentLang = lang;
    localStorage.setItem("agriRentLang", lang);
    await this.loadLanguage(lang);
    this.updateUI();
  }

  setupLanguageSwitcher() {
    // Handle new language slider
    const languageOptions = document.querySelectorAll(".language-option");
    const langPrevBtn = document.getElementById("langPrevBtn");
    const langNextBtn = document.getElementById("langNextBtn");
    const languageSlider = document.getElementById("languageSlider");

    if (languageOptions.length > 0) {
      // Set active language
      languageOptions.forEach((option) => {
        if (option.dataset.lang === this.currentLang) {
          option.classList.add("active");
        } else {
          option.classList.remove("active");
        }

        // Add click event
        option.addEventListener("click", () => {
          const lang = option.dataset.lang;
          this.changeLanguage(lang);

          // Update active state
          languageOptions.forEach((opt) => opt.classList.remove("active"));
          option.classList.add("active");
        });
      });

      // Handle navigation buttons with improved scrolling
      if (langPrevBtn && langNextBtn && languageSlider) {
        const updateNavButtons = () => {
          const scrollLeft = languageSlider.scrollLeft;
          const scrollWidth = languageSlider.scrollWidth;
          const clientWidth = languageSlider.clientWidth;

          langPrevBtn.disabled = scrollLeft <= 0;
          langNextBtn.disabled = scrollLeft >= scrollWidth - clientWidth - 1;
        };

        // Calculate scroll distance based on language option width
        const getScrollDistance = () => {
          const firstOption = languageSlider.querySelector(".language-option");
          if (firstOption) {
            return firstOption.offsetWidth + 8; // 8px for gap
          }
          return 120; // fallback
        };

        langPrevBtn.addEventListener("click", () => {
          const scrollDistance = getScrollDistance();
          languageSlider.scrollBy({
            left: -scrollDistance * 2,
            behavior: "smooth",
          });
        });

        langNextBtn.addEventListener("click", () => {
          const scrollDistance = getScrollDistance();
          languageSlider.scrollBy({
            left: scrollDistance * 2,
            behavior: "smooth",
          });
        });

        // Touch/swipe support for mobile
        let isDown = false;
        let startX;
        let scrollLeft;

        languageSlider.addEventListener("mousedown", (e) => {
          isDown = true;
          startX = e.pageX - languageSlider.offsetLeft;
          scrollLeft = languageSlider.scrollLeft;
          languageSlider.style.cursor = "grabbing";
        });

        languageSlider.addEventListener("mouseleave", () => {
          isDown = false;
          languageSlider.style.cursor = "grab";
        });

        languageSlider.addEventListener("mouseup", () => {
          isDown = false;
          languageSlider.style.cursor = "grab";
        });

        languageSlider.addEventListener("mousemove", (e) => {
          if (!isDown) return;
          e.preventDefault();
          const x = e.pageX - languageSlider.offsetLeft;
          const walk = (x - startX) * 2;
          languageSlider.scrollLeft = scrollLeft - walk;
        });

        languageSlider.addEventListener("scroll", updateNavButtons);
        updateNavButtons(); // Initial check

        // Update on window resize
        window.addEventListener("resize", updateNavButtons);
      }
    }

    // Fallback for old select dropdown (if exists)
    const switcher = document.getElementById("languageSwitcher");
    if (switcher) {
      switcher.value = this.currentLang;
      switcher.addEventListener("change", (e) => {
        this.changeLanguage(e.target.value);
      });
    }
  }
}

// Initialize language manager when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  window.langManager = new LanguageManager();
});

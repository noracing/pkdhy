/* ==========================================
   SLIDER.JS
========================================== */

class HeroSlider {
    constructor(selector, interval = 5000) {
        this.slider = document.querySelector(selector);

        if (!this.slider) return;

        this.slides = this.slider.querySelectorAll(".slide");
        this.current = 0;
        this.interval = interval;

        this.init();
    }

    init() {

        if (this.slides.length === 0) return;

        this.slides[0].classList.add("active");

        this.createDots();

        this.autoPlay();

    }

    next() {

        this.slides[this.current].classList.remove("active");

        this.current++;

        if (this.current >= this.slides.length) {

            this.current = 0;

        }

        this.slides[this.current].classList.add("active");

        this.updateDots();

    }

    prev() {

        this.slides[this.current].classList.remove("active");

        this.current--;

        if (this.current < 0) {

            this.current = this.slides.length - 1;

        }

        this.slides[this.current].classList.add("active");

        this.updateDots();

    }

    autoPlay() {

        setInterval(() => {

            this.next();

        }, this.interval);

    }

    createDots() {

        const dots = document.createElement("div");

        dots.className = "slider-dots";

        this.slides.forEach((slide, index) => {

            const dot = document.createElement("span");

            dot.className = "dot";

            if (index === 0) dot.classList.add("active");

            dot.addEventListener("click", () => {

                this.slides[this.current].classList.remove("active");

                this.current = index;

                this.slides[this.current].classList.add("active");

                this.updateDots();

            });

            dots.appendChild(dot);

        });

        this.slider.appendChild(dots);

    }

    updateDots() {

        const dots = this.slider.querySelectorAll(".dot");

        dots.forEach(dot => dot.classList.remove("active"));

        dots[this.current].classList.add("active");

    }

}

new HeroSlider(".hero-slider", 4500);



/* ==========================================
   TESTIMONIAL SLIDER
========================================== */

class TestimonialSlider {

    constructor(selector) {

        this.container = document.querySelector(selector);

        if (!this.container) return;

        this.cards = this.container.querySelectorAll(".review-card");

        this.current = 0;

        this.show();

        setInterval(() => {

            this.current++;

            if (this.current >= this.cards.length) {

                this.current = 0;

            }

            this.show();

        }, 4000);

    }

    show() {

        this.cards.forEach(card => {

            card.style.display = "none";

        });

        this.cards[this.current].style.display = "block";

    }

}

new TestimonialSlider(".testimonial-slider");



/* ==========================================
   SWIPE MOBILE
========================================== */

let startX = 0;

let endX = 0;

const hero = document.querySelector(".hero-slider");

if (hero) {

    hero.addEventListener("touchstart", e => {

        startX = e.touches[0].clientX;

    });

    hero.addEventListener("touchend", e => {

        endX = e.changedTouches[0].clientX;

        if (startX - endX > 50) {

            document.dispatchEvent(new CustomEvent("nextSlide"));

        }

        if (endX - startX > 50) {

            document.dispatchEvent(new CustomEvent("prevSlide"));

        }

    });

}
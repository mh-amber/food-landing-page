      document.addEventListener("DOMContentLoaded", () => {
        const hamburger = document.querySelector(".hamburger");
        const navLinks = document.querySelector(".nav-links");

        hamburger.addEventListener("click", () => {
          navLinks.classList.toggle("active");
          hamburger.classList.toggle("toggle");
        });

        // Close menu when a link is clicked
        document.querySelectorAll(".nav-links a").forEach((link) => {
          link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            hamburger.classList.remove("toggle");
          });
        });
      
      
      
      const testimonials = document.querySelectorAll(".testimonial");
      const prevBtn = document.querySelector(".prev");
      const nextBtn = document.querySelector(".next");
      let currentIndex = 0;

      function showTestimonial(index) {
        testimonials.forEach((item, i) => {
          item.classList.remove("active");
          if (i === index) item.classList.add("active");
        });
      }

      function nextTestimonial() {
        currentIndex = (currentIndex + 1) % testimonials.length;
        showTestimonial(currentIndex);
      }

      function prevTestimonial() {
        currentIndex =
          (currentIndex - 1 + testimonials.length) % testimonials.length;
        showTestimonial(currentIndex);
      }

      nextBtn.addEventListener("click", nextTestimonial);
      prevBtn.addEventListener("click", prevTestimonial);

      // Auto-slide every 5 seconds
      setInterval(nextTestimonial, 5000);

      // Smooth scrolling
      document.querySelectorAll('nav a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", function (e) {
          e.preventDefault();
          document.querySelector(this.getAttribute("href")).scrollIntoView({
            behavior: "smooth",
          });
        });
      });

      // Active nav link highlight on scroll
      const sections = document.querySelectorAll("section");
      const navLinkss = document.querySelectorAll("nav a");

      

      window.addEventListener("scroll", () => {
        let current = "";
        sections.forEach((section) => {
          const sectionTop = section.offsetTop - 60;
          const sectionHeight = section.clientHeight;
          if (
            pageYOffset >= sectionTop &&
            pageYOffset < sectionTop + sectionHeight
          ) {
            current = section.getAttribute("id");
          }
        });

        navLinkss.forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${current}`) {
            link.classList.add("active");
          }
        });
      });
      });
      
      
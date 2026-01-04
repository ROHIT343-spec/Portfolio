// ====== Navigation Menu Toggle ======
const hamburger = document.getElementById("hamburger")
const navMenu = document.getElementById("navMenu")

hamburger.addEventListener("click", () => {
  navMenu.classList.toggle("active")
})

// Close menu when link is clicked
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active")
  })
})

// ====== Active Navigation Link Indicator ======
window.addEventListener("scroll", () => {
  let current = ""

  const sections = document.querySelectorAll("section, header")
  sections.forEach((section) => {
    const sectionTop = section.offsetTop
    const sectionHeight = section.clientHeight
    if (pageYOffset >= sectionTop - 200) {
      current = section.getAttribute("id")
    }
  })

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.classList.remove("active")
    if (link.getAttribute("href").slice(1) === current) {
      link.classList.add("active")
    }
  })
})

// ====== Smooth Scroll for Navigation Links ======
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// ====== Contact Form Handler ======
const contactForm = document.getElementById("contactForm")

contactForm.addEventListener("submit", (e) => {
  e.preventDefault()

  const name = document.getElementById("name").value.trim()
  const email = document.getElementById("email").value.trim()
  const message = document.getElementById("message").value.trim()

  // Basic validation
  if (!name || !email || !message) {
    showNotification("Please fill in all fields", "error")
    return
  }

  if (!isValidEmail(email)) {
    showNotification("Please enter a valid email address", "error")
    return
  }

  // Simulate form submission
  showNotification("Message sent successfully! I'll get back to you soon.", "success")

  // Reset form
  contactForm.reset()

  // In a real application, you would send this data to a server
  console.log({
    name,
    email,
    message,
    timestamp: new Date(),
  })
})

// ====== Email Validation ======
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// ====== Notification System ======
function showNotification(message, type) {
  const notification = document.createElement("div")
  notification.className = `notification notification-${type}`
  notification.textContent = message

  // Add styles dynamically
  notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        z-index: 10000;
        animation: slideIn 0.3s ease;
        max-width: 400px;
        ${
          type === "success"
            ? "background: #00d4ff; color: #1a1a2e; border: 1px solid #00a8cc;"
            : "background: #ff6b6b; color: white; border: 1px solid #ff5252;"
        }
    `

  document.body.appendChild(notification)

  // Remove notification after 3 seconds
  setTimeout(() => {
    notification.style.animation = "slideOut 0.3s ease"
    setTimeout(() => {
      document.body.removeChild(notification)
    }, 300)
  }, 3000)
}

// ====== Add Animation Styles ======
const style = document.createElement("style")
style.textContent = `
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    @keyframes slideOut {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }

    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: scale(0.95);
        }
        to {
            opacity: 1;
            transform: scale(1);
        }
    }
`
document.head.appendChild(style)

// ====== Scroll Animation for Elements ======
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1"
      entry.target.style.transform = "translateY(0)"
    }
  })
}, observerOptions)

// Observe all project cards and skill categories
document.querySelectorAll(".project-card, .skill-category").forEach((el) => {
  el.style.opacity = "0"
  el.style.transform = "translateY(20px)"
  el.style.transition = "opacity 0.6s ease, transform 0.6s ease"
  observer.observe(el)
})

// ====== Add Scroll Fade Effect ======
window.addEventListener("scroll", () => {
  const scrollPosition = window.scrollY
  const parallaxElements = document.querySelectorAll(".hero-decoration")

  parallaxElements.forEach((el) => {
    el.style.transform = `translateY(${scrollPosition * 0.5}px)`
  })
})

// ====== Project Filter Functionality ======
const filterButtons = document.querySelectorAll(".filter-btn")
const projectCards = document.querySelectorAll(".project-card")

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // Remove active class from all buttons
    filterButtons.forEach((btn) => btn.classList.remove("active"))
    // Add active class to clicked button
    button.classList.add("active")

    const filterValue = button.getAttribute("data-filter")

    // Show/hide projects based on filter
    projectCards.forEach((card) => {
      if (filterValue === "all") {
        card.classList.remove("hidden")
        card.style.animation = "fadeIn 0.3s ease"
      } else {
        const cardCategory = card.getAttribute("data-category")
        if (cardCategory === filterValue) {
          card.classList.remove("hidden")
          card.style.animation = "fadeIn 0.3s ease"
        } else {
          card.classList.add("hidden")
        }
      }
    })
  })
})

console.log("Portfolio website loaded successfully!")

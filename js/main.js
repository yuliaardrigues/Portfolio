// Estrelas do hero
const starsContainer = document.querySelector('.hero .stars')
if (starsContainer) {
  const total = 45
  for (let i = 0; i < total; i++) {
    const star = document.createElement('span')
    star.style.top = `${Math.random() * 100}%`
    star.style.left = `${Math.random() * 100}%`
    star.style.animationDelay = `${Math.random() * 4}s`
    starsContainer.appendChild(star)
  }
}

// Reveal on scroll (com rede de segurança: se algo falhar, o conteúdo
// nunca fica escondido — só ativa a animação quando ela realmente funciona)
const revealEls = document.querySelectorAll('.reveal')
if (revealEls.length && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('js-reveal-ready')

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view')
        revealObserver.unobserve(entry.target)
      }
    })
  }, { threshold: 0.15 })
  revealEls.forEach((el) => revealObserver.observe(el))

  // Rede de segurança: garante visibilidade mesmo se o observer nunca disparar
  setTimeout(() => {
    revealEls.forEach((el) => el.classList.add('in-view'))
  }, 2500)
}

// Scrollspy da navegação
const navLinks = document.querySelectorAll('.topnav a')
const sections = [...navLinks].map((link) => document.querySelector(link.getAttribute('href')))

const spyObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const id = `#${entry.target.id}`
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === id)
      })
    }
  })
}, { rootMargin: '-45% 0px -50% 0px' })

sections.forEach((section) => {
  if (section) spyObserver.observe(section)
})
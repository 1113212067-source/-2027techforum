import '../scss/styles.scss'

const menuToggle = document.querySelector('.menu-toggle')
const primaryNav = document.querySelector('#primary-nav')

menuToggle?.addEventListener('click', () => {
  const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true'
  menuToggle.setAttribute('aria-expanded', String(!isExpanded))
  menuToggle.setAttribute('aria-label', isExpanded ? '開啟導覽選單' : '關閉導覽選單')
  primaryNav?.classList.toggle('is-open', !isExpanded)
})

primaryNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle?.setAttribute('aria-expanded', 'false')
    menuToggle?.setAttribute('aria-label', '開啟導覽選單')
    primaryNav.classList.remove('is-open')
  })
})

const revealTargets = document.querySelectorAll(
  '.intro .section-kicker, .intro-content > h2, .intro-aside > *, .intro-stats > *, ' +
  '.agenda .section-heading, .agenda-item, .agenda-foot, ' +
  '.speakers .section-heading, .speaker-card, .speaker-note, ' +
  '.venue .section-heading, .venue-photo, .venue-block, .hotel-offer, ' +
  '.contact-copy > *, .contact-form > *',
)

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const revealGroups = new Map()
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return
      entry.target.classList.add('is-visible')
      observer.unobserve(entry.target)
    })
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' })

  revealTargets.forEach((element) => {
    const group = element.closest('.agenda-list, .speaker-grid, .venue-layout, .intro-stats, .contact-inner') || element.closest('section')
    const delay = revealGroups.get(group) || 0
    revealGroups.set(group, delay + 1)
    element.style.setProperty('--reveal-delay', `${Math.min(delay, 5) * 80}ms`)
    element.dataset.scrollReveal = ''
    revealObserver.observe(element)
  })
}

const contactForm = document.querySelector('#contact-form')
const formMessage = document.querySelector('#form-message')

contactForm?.addEventListener('submit', (event) => {
  event.preventDefault()

  if (!contactForm.reportValidity()) return

  const formData = new FormData(contactForm)
  const name = formData.get('name')
  const email = formData.get('email')
  const interest = formData.get('interest') || '未指定'
  const subject = encodeURIComponent('2027 未來科技論壇活動資訊')
  const body = encodeURIComponent(`姓名：${name}\n電子信箱：${email}\n感興趣的主題：${interest}`)
  const emailLink = document.createElement('a')
  emailLink.href = `mailto:hello@futureforward.tw?subject=${subject}&body=${body}`
  emailLink.textContent = '點此開啟郵件草稿'
  formMessage.textContent = '表單內容已整理完成，請透過郵件寄出：'
  formMessage.append(' ', emailLink)
  formMessage.classList.remove('is-error')
})
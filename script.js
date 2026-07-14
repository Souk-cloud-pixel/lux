const products = [
  { id: 1, title: 'Sac Bandoulière Noir', cat: 'homme', price: 15900, img: 'lux-3.jpg' },
  { id: 2, title: 'Sac À Dos Premium', cat: 'homme', price: 15900, img: 'lux-7.jpg' },
  { id: 3, title: 'Sac Beige', cat: 'homme', price: 15900, img: 'lux-10.jpg' },
  { id: 4, title: 'Sac Porté Main Chic', cat: 'femme', price: 15900, img: 'lux-4.jpg' },
  { id: 5, title: 'Sac Bandoulière Femme', cat: 'femme', price: 15900, img: 'lux-1.jpg' },
  { id: 6, title: 'Sac À Main Élégant', cat: 'femme', price: 15900, img: 'lux-2.jpg' },
  { id: 7, title: 'Portefeuille Homme Cuir', cat: 'wallets', price: 15900, img: 'lux-6.jpg' },
  { id: 8, title: 'Portefeuille Femme Rose', cat: 'wallets', price: 15900, img: 'lux-8.jpg' },
  { id: 9, title: 'Portefeuille Cuir Vintage', cat: 'wallets', price: 15900, img: 'lux-11.jpg' },
  { id: 10, title: 'Ceinture Cuir Marron', cat: 'accessories', price: 15900, img: 'lux-5.jpg' },
  { id: 11, title: 'Ceinture Cuir Noire', cat: 'accessories', price: 15900, img: 'lux-9.jpg' },
  { id: 12, title: 'Ensemble Portefeuille + Ceinture', cat: 'accessories', price: 15900, img: 'lux-12.jpg' },
]

const WHATSAPP_NUM = '212780460572'
const WHATSAPP_DISPLAY = '0780460572'

let activeCat = 'all'

function renderProducts() {
  const grid = document.getElementById('productsGrid')
  const filtered = activeCat === 'all' ? products : products.filter(p => p.cat === activeCat)
  grid.innerHTML = filtered.map(p => {
    const price = p.price ? `<p class="product-price">${(p.price / 100).toFixed(2)} <small>DH</small></p>` : ''
    const waText = `Bonjour Lux Accessoirs, je suis intéressé par: ${p.title}${p.price ? ' - ' + (p.price / 100).toFixed(2) + ' DH' : ''}`
    return `
      <div class="product-card fade-in-up">
        <div class="product-img"><img src="${p.img}" alt="${p.title}" loading="lazy"></div>
        <div class="product-body">
          <h3>${p.title}</h3>
          ${price}
          <a href="https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(waText)}" target="_blank" class="product-btn">
            Commander
          </a>
        </div>
      </div>
    `
  }).join('')
}

function filterProducts(cat) {
  activeCat = cat
  document.querySelectorAll('.cat-filter').forEach(b => b.classList.toggle('active', b.dataset.cat === cat))
  renderProducts()
}

document.getElementById('navToggle').addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('open')
})

window.addEventListener('scroll', () => {
  const sections = document.querySelectorAll('section[id]')
  const scrollY = window.scrollY + 100
  sections.forEach(s => {
    const top = s.offsetTop
    const height = s.offsetHeight
    const id = s.getAttribute('id')
    const link = id ? document.querySelector(`.nav-links a[href="#${id}"]`) : null
    if (scrollY >= top && scrollY < top + height && link) {
      document.querySelectorAll('.nav-links a').forEach(l => l.classList.remove('active'))
      link.classList.add('active')
    }
  })
})

renderProducts()
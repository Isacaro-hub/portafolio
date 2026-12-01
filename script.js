const menu = document.getElementById('menu')
const navegador = document.getElementById('nav-links')

menu.addEventListener('click', ()=>{
    navegador.classList.toggle('activo')
    menu.setAttribute('aria-expanded', navegador.classList.contains('activo'))
})

navegador.addEventListener('click', ()=>{
    navegador.classList.remove('activo')
    menu.setAttribute('aria-expanded', 'false')
})
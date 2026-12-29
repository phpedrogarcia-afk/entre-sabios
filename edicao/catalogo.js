// Todos os títulos já estão no HTML. A busca filtra a página no próprio navegador.
(() => {
  const campo = document.getElementById('procurar')
  const limpar = document.getElementById('limpar')
  const resultado = document.getElementById('resultado')
  const salto = document.getElementById('ir-mais')
  const secoes = [...document.querySelectorAll('#catalogo > section')]
  const normal = texto => texto.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
  const contos = [...document.querySelectorAll('#catalogo [data-obra]')].map(cartao => {
    const titulo = cartao.querySelector('h3').textContent
    const autor = cartao.querySelector('.es-nome, .essay-kicker').textContent
    const origem = cartao.dataset.fonte || ''
    return {cartao, termos:normal([titulo, autor, origem, cartao.dataset.obra].join(' ')).split(' ')}
  })
  function buscar() {
    const palavras = normal(campo.value).split(' ').filter(Boolean)
    let n = 0
    for (const {cartao, termos} of contos) {
      cartao.hidden = !palavras.every(t => termos.some(p => p.startsWith(t)))
      if (!cartao.hidden) n++
    }
    for (const s of secoes) s.hidden = !s.querySelector('[data-obra]:not([hidden])')
    salto.hidden = secoes[1].hidden
    limpar.hidden = !campo.value
    resultado.textContent = !n ? 'Nenhum conto encontrado. Tente outro título ou sobrenome.' :
      n === 1 ? '1 conto' : n + ' contos'
  }
  function recomecar() {
    campo.value = ''
    buscar()
    campo.focus()
  }
  campo.addEventListener('input', buscar)
  campo.addEventListener('keydown', e => {
    if (e.key === 'Escape' && campo.value) {
      e.preventDefault()
      recomecar()
    }
    if (e.key === 'Enter' && !e.isComposing && campo.value.trim()) {
      document.querySelector('#catalogo [data-obra]:not([hidden]) a')?.focus()
    }
  })
  limpar.addEventListener('click', recomecar)
  window.addEventListener('pageshow', buscar)
  buscar()
  document.getElementById('busca').hidden = false
})()

// Os links já estão no documento. O filtro não grava nem envia a consulta.
(() => {
  'use strict'
  const pesquisa = document.querySelector('#pesquisa')
  if (pesquisa) {
    const indice = pesquisa.closest('.alfabeto')
    const campo = pesquisa.querySelector('#buscar')
    const limpar = pesquisa.querySelector('#limpar-busca')
    const contagem = pesquisa.querySelector('#contagem')
    const normal = s => s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase()
      .replace(/[^\p{L}\p{N}]+/gu,' ').trim()
    const grupos = [...document.querySelectorAll('#resultados > section')].map(grupo => ({
      grupo,
      letra: document.querySelector('.sumario a[href="#'+grupo.id+'"]'),
      entradas: [...grupo.querySelectorAll('li')].map(li => {
        const texto = [...li.querySelectorAll('a')].map(a => a.textContent).join(' ')
        const termo = normal(texto+' '+li.dataset.indice+' '+li.dataset.tipo)
        return {li, termo, unido: termo.replace(/ /g, '')}
      })
    }))
    const filtrar = () => {
      const busca = normal(campo.value)
      const palavras = busca.split(' ').filter(x => !/^(?:a|o|de|da|do|das|dos|os|as|e|em|um|uma)$/.test(x))
      if (busca && !palavras.length) palavras.push(busca)
      let n = 0
      for (const {grupo,letra,entradas} of grupos) {
        let visiveis = 0
        for (const {li,termo,unido} of entradas) {
          li.hidden = !palavras.every(p => termo.includes(p) || (p.length > 5 && unido.includes(p)))
          if (!li.hidden) visiveis++
        }
        grupo.hidden = letra.hidden = !visiveis
        n += visiveis
      }
      indice.classList.toggle('filtrando', !!busca)
      indice.classList.toggle('poucos', !!busca && n < 9)
      indice.querySelector('.sumario').hidden = !!busca && n < 9
      limpar.disabled = !campo.value
      contagem.textContent = !busca ? '' : !n ? 'Nada encontrado. Tente uma parte do título ou do nome.'
        : n === 1 ? '1 resultado' : n+' resultados'
    }
    function reiniciar() {
      campo.value = ''
      filtrar()
      campo.focus()
    }
    campo.addEventListener('input',filtrar)
    campo.addEventListener('keydown',event => {
      if (event.key === 'Enter' && campo.value) {
        event.preventDefault()
        document.querySelector('#resultados li:not([hidden]) a')?.focus()
      }
      if (event.key === 'Escape' && campo.value) {
        event.preventDefault()
        reiniciar()
      }
    })
    limpar.addEventListener('click',reiniciar)
    window.addEventListener('pageshow',filtrar)
    filtrar()
    pesquisa.hidden = false
  }

  const hoje = document.querySelector('#hoje')
  if (hoje) {
    // Segunda a domingo na data civil do leitor, inclusive nas mudanças de fuso e de horário de verão.
    const opcoes = [...document.querySelectorAll('#semanas li a')]
    const d = new Date()
    const dia = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())
    const desde = (dia - Date.UTC(2026,11,28)) / 86400000
    const leitura = opcoes[((desde % opcoes.length) + opcoes.length) % opcoes.length]
    const semana = leitura.closest('section')
    const tempo = hoje.querySelector('time')
    tempo.dateTime = new Date(dia).toISOString().slice(0,10)
    tempo.textContent = 'Hoje · '+d.toLocaleDateString('pt-BR',{day:'numeric',month:'long'})
    hoje.querySelector('h2').textContent = semana.querySelector('h2').textContent
    const link = hoje.querySelector('.ir-cena')
    link.setAttribute('href',leitura.getAttribute('href'))
    link.querySelector('strong').textContent = leitura.firstChild.textContent.trim()
    link.querySelector('span').textContent = leitura.querySelector('span').textContent+' →'
    hoje.querySelector('.outra-semana').setAttribute('href','#'+semana.id)
    leitura.setAttribute('aria-current','date')
    hoje.hidden = false
  }
})()

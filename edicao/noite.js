// A rua da capa de Enquanto a luz está acesa, 11 de dezembro de 2026.
// A montagem retira a parte sonora diretamente da cópia preservada.
(() => {
  'use strict'
  const AC = window.AudioContext || window.webkitAudioContext
  if (window.NoiteEntreSabios) return
  let atual = null

  function desligar() {
    const velho = atual
    if (!velho) return
    atual = null
    clearTimeout(velho.espera)
    velho.cancelar.abort()
    velho.observador.disconnect()
    velho.botao.setAttribute('aria-pressed', 'false')
    const fechar = () => {
      velho.saida?.disconnect()
      if (velho.ctx.state !== 'closed') velho.ctx.close().catch(() => {})
    }
    if (velho.saida && velho.ctx.state === 'running' && !document.hidden) {
      // Mesmo fim suave da primeira edição.
      velho.saida.gain.setTargetAtTime(0,velho.ctx.currentTime,.05)
      setTimeout(fechar,400)
    } else fechar()
  }

  function iniciar(sessao) {
    const ctx = sessao.ctx
    const bus = sessao.saida = ctx.createGain()
    bus.gain.value = 0.72
    bus.connect(ctx.destination)
    function note(hz, t, d, v, to = hz, type = "sine") {
  const o = ctx.createOscillator(),
    g = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(hz, t);
  o.frequency.exponentialRampToValueAtTime(to, t + d);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(v, t + Math.min(0.018, d * 0.09));
  g.gain.exponentialRampToValueAtTime(0.00001, t + d);
  o.connect(g);
  g.connect(bus);
  o.start(t);
  o.stop(t + d);
}
    let turn = 0
    function rua() {
      if (atual !== sessao) return
      const t = ctx.currentTime + 0.05
      for (let i = 0; i < 4; i++)
        note(3650 + i * 12, t + 1 + i * 0.11, 0.1, 0.013, 3980);
      if (turn % 2 === 0) {
        note(329.63, t, 4, 0.067);
        note(658, t, 2, 0.018);
        note(492, t + 1.3, 4, 0.044);
      }
      turn++
      sessao.espera = setTimeout(rua, 7350)
    }
    rua()
  }

  async function tocar(botao) {
    if (atual?.botao === botao) { desligar(); return }
    desligar()
    const dialogo = botao.closest('dialog')
    // A estante pode estar por cima de Caminhos. Distinguir essa janela
    // anterior daquela que venha a cobrir a leitura depois do gesto.
    const abertos = () => Array.from(document.querySelectorAll('dialog[open]'))
    const anteriores = new Set(dialogo ? abertos() : [])
    const fora = () => document.hidden || !botao.isConnected ||
      (dialogo && !dialogo.open) || abertos().some(d => !anteriores.has(d))
    if (fora()) return
    let sessao
    try {
      const ctx = new AC()
      const cancelar = new AbortController()
      const observador = new MutationObserver(() => { if (fora() && atual === sessao) desligar() })
      sessao = atual = {botao, ctx, cancelar, observador}
      const opt = {signal:cancelar.signal}
      document.addEventListener('visibilitychange', () => { if (document.hidden) desligar() }, opt)
      window.addEventListener('pagehide', desligar, opt)
      window.addEventListener('hashchange', desligar, opt)
      document.addEventListener('keydown', e => { if (e.key === 'Escape') desligar() }, opt)
      observador.observe(document.body, {subtree:true, attributes:true, attributeFilter:['open'], childList:true})
      botao.setAttribute('aria-pressed', 'true')
      await ctx.resume()
      if (sessao !== atual) return
      if (fora()) { desligar(); return }
      iniciar(sessao)
    } catch {
      if (atual && atual !== sessao) return
      desligar()
      botao.setAttribute('aria-label', 'Som indisponível. Tentar novamente')
      botao.title = 'Som indisponível. Tentar novamente'
    }
  }

  function criar() {
    const b = document.createElement('button')
    b.type = 'button'
    b.className = 'es-noite'
    b.setAttribute('aria-pressed', 'false')
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path/></svg><span>Som</span>'
    const indicar = () => {
      const ligado = b.getAttribute('aria-pressed') === 'true'
      b.disabled = !AC
      b.title = AC ? ligado ? 'Silenciar a noite' : 'Ouvir a noite' : 'Som indisponível neste navegador'
      b.setAttribute('aria-label', !AC || ligado ? b.title : 'Som da noite')
      b.querySelector('path').setAttribute('d', ligado
        ? 'M2 10v4m5-8v12m5-16v20m5-16v12m5-8v4'
        : 'M2 10v4m5-6v10m5-5v9m0-20v5m5-1v6m0 5v1m5-8v4M2 2l20 20')
      b.lastElementChild.textContent = ligado ? 'Silenciar' : 'Som'
    }
    indicar()
    new MutationObserver(indicar).observe(b, {attributes:true,attributeFilter:['aria-pressed']})
    b.onclick = () => tocar(b)
    return b
  }

  window.NoiteEntreSabios = {criar}
  const acaso = document.querySelector('#palco #acaso')
  const caminhos = document.querySelector('#mapa .es-caminhos')
  if (acaso && caminhos && typeof acaso.onclick === 'function') {
    const sortear = acaso.onclick
    const botao = criar()
    botao.id = 'noite'
    acaso.before(botao)
    caminhos.prepend(acaso)
    acaso.onclick = () => {
      document.getElementById('mapa').close()
      sortear()
      document.getElementById('entrar').focus({preventScroll:true})
    }
  } else if (AC && document.body.hasAttribute('data-noite-contos')) {
    const botao = criar()
    botao.id = 'noite'
    document.querySelector('body > header nav').append(botao)
  }
})()

'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

const WA = '5544984383013'
const GOLD = '#d4a843'
const AZUL = '#9ecbff'

type Pacote = { id: string; nome: string; itens: string[]; preco: number; destaque?: boolean; entrada: number; parcelas: number; parcela: number }
type Dados = { entradaPercentual: number; aoVivo: Pacote[]; economico: Pacote[] }

const brl = (n: number) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 0 })

const VIDEOS = [
  { src: '/videos/story-1.mp4', poster: '/videos/story-1-poster.jpg', legenda: 'Para você viver tudo e reviver depois' },
  { src: '/videos/hero-video.mp4', poster: '/videos/hero-poster.jpg', legenda: 'Cobertura completa do seu evento' },
  { src: '/videos/story-2.mp4', poster: '/videos/story-2-poster.jpg', legenda: 'Making off da noiva em tempo real' },
]

/* ───────── EFEITOS ───────── */

const CSS = `
@keyframes subir{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}
@keyframes varre{from{transform:rotate(-24deg)}to{transform:rotate(24deg)}}
@keyframes flutua{0%,100%{transform:translate3d(0,0,0) scale(1)}50%{transform:translate3d(4vw,-3vh,0) scale(1.15)}}
@keyframes sobeBrilho{0%{transform:translate3d(0,0,0) scale(.4);opacity:0}15%{opacity:1}100%{transform:translate3d(var(--dx),-110vh,0) scale(1);opacity:0}}
@keyframes brilhoTexto{to{background-position:-200% center}}
@keyframes passa{0%,55%{left:-70%}100%{left:130%}}
@keyframes pulsa{0%,100%{box-shadow:0 0 0 0 rgba(212,168,67,.45)}50%{box-shadow:0 0 0 14px rgba(212,168,67,0)}}
@keyframes bob{0%,100%{transform:translateY(0) rotate(var(--r))}50%{transform:translateY(-8px) rotate(var(--r))}}
@keyframes gira{to{--a:360deg}}
@keyframes confete{0%{transform:translate3d(0,0,0) rotate(0);opacity:1}100%{transform:translate3d(var(--x),var(--y),0) rotate(var(--rot));opacity:0}}
@keyframes cortina{to{opacity:0;transform:scale(1.08)}}
@property --a{syntax:'<angle>';initial-value:0deg;inherits:false}

.sobe{animation:subir .6s ease both}
.rv{opacity:0;transform:translateY(26px) scale(.98);transition:opacity .75s ease,transform .75s cubic-bezier(.2,.7,.2,1)}
.rv.in{opacity:1;transform:none}
.camada{position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:0}
.feixe{position:absolute;top:-8%;width:46vw;max-width:520px;height:115%;transform-origin:top center;clip-path:polygon(46% 0,54% 0,100% 100%,0 100%);animation:varre 8s ease-in-out infinite alternate;opacity:.5}
.orbe{position:absolute;border-radius:50%;animation:flutua 14s ease-in-out infinite}
.fagulha{position:absolute;bottom:-12px;width:var(--s);height:var(--s);border-radius:50%;background:radial-gradient(circle,#fff6d6,#d4a843 60%,transparent 70%);animation:sobeBrilho var(--d) linear var(--l) infinite;opacity:0}
.brilho-texto{background:linear-gradient(110deg,#b8892b 20%,#fff2c0 40%,#d4a843 60%,#b8892b 80%);background-size:200% auto;-webkit-background-clip:text;background-clip:text;color:transparent;animation:brilhoTexto 3.5s linear infinite}
.brilha{position:relative;overflow:hidden}
.brilha::after{content:'';position:absolute;top:0;left:-70%;width:40%;height:100%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.6),transparent);transform:skewX(-20deg);animation:passa 3.2s ease-in-out infinite}
.borda-giro{position:relative;border:2px solid transparent !important;background:linear-gradient(180deg,#2a2012,#14100b) padding-box,conic-gradient(from var(--a),#7a5a14,#fff2c0,#d4a843,#7a5a14) border-box;animation:gira 5s linear infinite}
.card-azul.borda-giro{background:linear-gradient(180deg,#14202e,#0f141b) padding-box,conic-gradient(from var(--a),#3a5f86,#e4f1ff,#9ecbff,#3a5f86) border-box}
.pulsa{animation:pulsa 2.4s ease-in-out infinite}
.polaroid{--r:0deg;animation:bob 5s ease-in-out infinite}
.cartao{transition:transform .35s cubic-bezier(.2,.7,.2,1),box-shadow .35s ease}
.cartao:hover{transform:translateY(-6px)}
.confete{position:fixed;top:42%;left:50%;width:9px;height:14px;border-radius:2px;pointer-events:none;z-index:100;animation:confete 2.2s cubic-bezier(.15,.7,.3,1) forwards}
.cortina{animation:cortina .9s ease forwards}
html{scroll-behavior:smooth}
.sem-barra::-webkit-scrollbar{display:none}
.sem-barra{scrollbar-width:none}
@media (prefers-reduced-motion:reduce){
  .sobe,.feixe,.orbe,.fagulha,.brilho-texto,.brilha::after,.borda-giro,.pulsa,.polaroid,.confete,.cortina{animation:none !important}
  .rv{opacity:1;transform:none;transition:none}
  .fagulha{display:none}
  html{scroll-behavior:auto}
}
`

function Luzes() {
  return (
    <div className="camada" aria-hidden>
      <div className="orbe" style={{ left: '-10vw', top: '8vh', width: '60vw', height: '60vw', background: 'radial-gradient(circle,rgba(212,168,67,.22),transparent 65%)' }} />
      <div className="orbe" style={{ right: '-15vw', top: '45vh', width: '65vw', height: '65vw', background: 'radial-gradient(circle,rgba(158,203,255,.14),transparent 65%)', animationDelay: '-5s' }} />
      <div className="orbe" style={{ left: '15vw', bottom: '-20vh', width: '55vw', height: '55vw', background: 'radial-gradient(circle,rgba(255,158,196,.12),transparent 65%)', animationDelay: '-9s' }} />
      <div className="feixe" style={{ left: '-6vw', background: 'linear-gradient(180deg,rgba(212,168,67,.55),transparent 75%)' }} />
      <div className="feixe" style={{ right: '-6vw', background: 'linear-gradient(180deg,rgba(158,203,255,.4),transparent 75%)', animationDirection: 'alternate-reverse', animationDuration: '10s' }} />
    </div>
  )
}

function Fagulhas() {
  const itens = Array.from({ length: 22 }, (_, i) => ({
    left: (i * 37 + 11) % 100,
    s: 4 + ((i * 5) % 7),
    d: 7 + ((i * 3) % 8),
    l: -((i * 1.7) % 9),
    dx: ((i * 29) % 70) - 35,
  }))
  return (
    <div className="camada" aria-hidden style={{ zIndex: 1 }}>
      {itens.map((f, i) => (
        <span key={i} className="fagulha" style={{ left: `${f.left}%`, ['--s' as string]: `${f.s}px`, ['--d' as string]: `${f.d}s`, ['--l' as string]: `${f.l}s`, ['--dx' as string]: `${f.dx}vw` }} />
      ))}
    </div>
  )
}

function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') { el.classList.add('in'); return }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('in'); io.disconnect() } }, { threshold: 0.12 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return <div ref={ref} className={`rv ${className}`} style={{ transitionDelay: `${delay}s` }}>{children}</div>
}

function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [n, setN] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduz = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduz || typeof IntersectionObserver === 'undefined') { setN(to); return }
    let raf = 0
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now()
      const passo = (t: number) => {
        const k = Math.min(1, (t - t0) / 1100)
        setN(Math.round(to * (1 - Math.pow(1 - k, 3))))
        if (k < 1) raf = requestAnimationFrame(passo)
      }
      raf = requestAnimationFrame(passo)
    }, { threshold: 0.4 })
    io.observe(el)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [to])
  return <span ref={ref}>{brl(n)}</span>
}

function VideoCard({ v, rot = 0, delay = 0 }: { v: (typeof VIDEOS)[number]; rot?: number; delay?: number }) {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) el.play().catch(() => {}); else el.pause() }, { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div className="polaroid shrink-0 snap-center w-[64%] sm:w-[42%] md:w-auto" style={{ ['--r' as string]: `${rot}deg`, animationDelay: `${delay}s` }}>
      <div className="relative rounded-2xl overflow-hidden aspect-[9/16] border" style={{ borderColor: 'rgba(212,168,67,0.4)', boxShadow: '0 14px 50px rgba(212,168,67,0.18)', background: '#1c1610' }}>
        <video ref={ref} src={v.src} poster={v.poster} muted loop playsInline preload="metadata" aria-label={v.legenda} className="w-full h-full object-cover block" />
        <div className="absolute inset-x-0 bottom-0 p-3.5 text-[13px] font-semibold text-white leading-snug" style={{ background: 'linear-gradient(transparent,rgba(0,0,0,0.88))' }}>{v.legenda}</div>
      </div>
    </div>
  )
}

function Confete() {
  const cores = [GOLD, '#f0d98a', '#ffffff', AZUL, '#ff9ec4']
  return (
    <>
      {Array.from({ length: 46 }, (_, i) => {
        const ang = (i / 46) * Math.PI * 2
        const forca = 120 + ((i * 53) % 190)
        return (
          <span
            key={i}
            className="confete"
            style={{
              background: cores[i % cores.length],
              ['--x' as string]: `${Math.cos(ang) * forca}px`,
              ['--y' as string]: `${Math.sin(ang) * forca * 0.8 + 140}px`,
              ['--rot' as string]: `${(i * 97) % 720}deg`,
              animationDelay: `${(i % 6) * 0.03}s`,
            }}
          />
        )
      })}
    </>
  )
}

function Secao({ id, numero, titulo, selo, texto, pontos, lista, tipo, cor, azul, reservar }: {
  id: string; numero: string; titulo: string; selo: string; texto: string; pontos: string[]; lista: Pacote[]; tipo: string; cor: string; azul?: boolean
  reservar: (p: Pacote, tipo: string) => void
}) {
  return (
    <section id={id} className="scroll-mt-16 px-4 pt-14 max-w-5xl mx-auto relative z-10">
      <Reveal>
        <div className="rounded-3xl p-5 sm:p-8 mb-5 border relative overflow-hidden" style={{ background: 'linear-gradient(160deg,rgba(28,22,16,.92),rgba(15,12,8,.92))', borderColor: cor + '55' }}>
          <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full pointer-events-none" style={{ background: `radial-gradient(circle,${cor}33,transparent 70%)` }} />
          <span className="brilha inline-block text-[11px] font-bold tracking-widest px-3 py-1 rounded-full mb-4 text-black relative" style={{ background: cor }}>{numero} · {selo}</span>
          <h2 className="text-2xl sm:text-4xl font-bold leading-tight mb-3 relative">{titulo}</h2>
          <p className="text-gray-300 text-[15px] leading-relaxed mb-5 relative">{texto}</p>
          <ul className="grid sm:grid-cols-2 gap-2.5 relative">
            {pontos.map(t => (
              <li key={t} className="flex gap-2.5 text-sm text-gray-200 leading-snug"><span style={{ color: cor }} className="mt-0.5">●</span>{t}</li>
            ))}
          </ul>
        </div>
      </Reveal>

      <div className="grid md:grid-cols-3 gap-4">
        {lista.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.12}>
            <div
              className={`cartao relative rounded-2xl p-5 border flex flex-col h-full ${p.destaque ? 'borda-giro' : ''} ${p.destaque && azul ? 'card-azul' : ''}`}
              style={p.destaque ? { boxShadow: `0 12px 44px ${cor}33` } : { background: 'rgba(20,16,11,.92)', borderColor: 'rgba(255,255,255,0.08)' }}
            >
              {p.destaque && (
                <span className="absolute -top-2.5 right-4 text-[10px] font-bold px-3 py-0.5 rounded-full text-black z-10" style={{ background: cor }}>★ MAIS COMPLETO</span>
              )}
              <div className="flex items-baseline justify-between gap-3 mb-1">
                <p className="text-xs tracking-widest uppercase text-gray-400">{p.nome}</p>
                <p className="text-3xl font-bold" style={{ color: cor }}><CountUp to={p.preco} /></p>
              </div>
              <p className="text-xs text-gray-500 mb-4">Entrada de {brl(p.entrada)} + {p.parcelas}x de {brl(p.parcela)}</p>
              <ul className="space-y-2 mb-5 flex-1">
                {p.itens.map(it => (
                  <li key={it} className="flex gap-2 text-sm text-gray-200 leading-snug"><span style={{ color: cor }}>✓</span>{it}</li>
                ))}
              </ul>
              <button
                onClick={() => reservar(p, tipo)}
                className={`brilha w-full rounded-xl py-3.5 font-bold text-[15px] active:scale-[0.98] transition-transform ${p.destaque ? 'pulsa' : ''}`}
                style={p.destaque ? { background: cor, color: '#000' } : { border: `1px solid ${cor}`, color: cor }}
              >
                Quero este pacote
              </button>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/* ───────── PÁGINA ───────── */

export default function Orcamento() {
  const [code, setCode] = useState('')
  const [dados, setDados] = useState<Dados | null>(null)
  const [erro, setErro] = useState('')
  const [loading, setLoading] = useState(false)
  const [abrindo, setAbrindo] = useState(false)
  const [confete, setConfete] = useState(false)
  const [progresso, setProgresso] = useState(0)

  function liberar(d: Dados, animar: boolean) {
    if (!animar) { setDados(d); return }
    setAbrindo(true)
    setTimeout(() => {
      setDados(d)
      setAbrindo(false)
      setConfete(true)
      setTimeout(() => setConfete(false), 2600)
    }, 950)
  }

  async function entrar(c: string, silencioso = false) {
    setLoading(true)
    setErro('')
    try {
      const r = await fetch('/api/orcamento', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: c }),
      })
      if (r.ok) {
        const d: Dados = await r.json()
        try { sessionStorage.setItem('orc', c) } catch {}
        liberar(d, !silencioso)
      } else {
        try { sessionStorage.removeItem('orc') } catch {}
        if (!silencioso) {
          setErro(
            r.status === 429 ? 'Muitas tentativas. Aguarde alguns minutos e tente de novo.'
            : r.status === 503 ? 'Página temporariamente indisponível. Chame a Vânia no WhatsApp.'
            : 'Código incorreto. Confira com a Vânia e tente novamente.'
          )
        }
      }
    } catch {
      if (!silencioso) setErro('Sem conexão. Tente novamente.')
    }
    setLoading(false)
  }

  useEffect(() => {
    try {
      const salvo = sessionStorage.getItem('orc')
      if (salvo) entrar(salvo, true)
    } catch {}
  }, [])

  useEffect(() => {
    if (!dados) return
    const f = () => {
      const h = document.documentElement
      const max = h.scrollHeight - h.clientHeight
      setProgresso(max > 0 ? h.scrollTop / max : 0)
    }
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [dados])

  function reservar(p: Pacote, tipo: string) {
    const msg = `Olá Vânia! Vi os valores e quero reservar a minha data.\n\n📦 ${p.nome} — ${tipo}\n💰 ${brl(p.preco)}\n\nPode me passar os próximos passos?`
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`, '_blank')
  }

  /* ───────── TELA DO CÓDIGO ───────── */
  if (!dados) {
    return (
      <main className={`min-h-screen flex items-center justify-center px-5 py-10 relative overflow-hidden ${abrindo ? 'cortina' : ''}`} style={{ background: 'radial-gradient(ellipse at top,#1c1610,#0a0806 70%)' }}>
        <style dangerouslySetInnerHTML={{ __html: CSS }} />
        <Luzes />
        <Fagulhas />
        <form
          onSubmit={e => { e.preventDefault(); entrar(code) }}
          className="sobe w-full max-w-sm text-center rounded-3xl p-8 border relative z-10"
          style={{ background: 'rgba(28,22,16,0.82)', borderColor: 'rgba(212,168,67,0.3)', boxShadow: '0 20px 60px rgba(0,0,0,0.55)', backdropFilter: 'blur(6px)' }}
        >
          <div className="pulsa mx-auto mb-5 w-16 h-16 rounded-full flex items-center justify-center text-2xl" style={{ border: `2px solid ${GOLD}`, color: GOLD }}>✦</div>
          <h1 className="brilho-texto text-2xl font-bold mb-2">Giroto Story Maker</h1>
          <p className="text-sm text-gray-400 mb-6 leading-relaxed">Proposta exclusiva para você. Digite o código que a Vânia enviou para ver os valores.</p>
          <input
            value={code}
            onChange={e => setCode(e.target.value)}
            placeholder="Seu código"
            autoComplete="off"
            autoCapitalize="none"
            className="w-full text-center text-lg tracking-widest rounded-xl px-4 py-3 mb-3 outline-none bg-black/40 border text-white focus:border-[#d4a843] transition-colors"
            style={{ borderColor: 'rgba(212,168,67,0.35)' }}
          />
          {erro && <p className="text-sm text-red-400 mb-3">{erro}</p>}
          <button
            disabled={loading || abrindo || !code.trim()}
            className="brilha w-full rounded-xl py-3 font-bold text-black disabled:opacity-50 transition-transform active:scale-95"
            style={{ background: `linear-gradient(135deg,${GOLD},#f0d98a)` }}
          >
            {abrindo ? '✦ Abrindo sua proposta...' : loading ? 'Verificando...' : 'Ver valores'}
          </button>
          <a href={`https://wa.me/${WA}`} className="block mt-5 text-xs text-gray-500 underline">Não tenho o código · falar no WhatsApp</a>
        </form>
      </main>
    )
  }

  const irPara = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  return (
    <main className="min-h-screen pb-24 relative overflow-x-clip" style={{ background: '#0a0806' }}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <Luzes />
      <Fagulhas />
      {confete && <Confete />}
      <div className="fixed top-0 left-0 right-0 h-[3px] z-[60] origin-left" style={{ background: `linear-gradient(90deg,${GOLD},#fff2c0)`, transform: `scaleX(${progresso})` }} />

      <header className="text-center px-5 pt-10 pb-6 relative z-10">
        <p className="text-[11px] tracking-[0.3em] uppercase mb-3 sobe" style={{ color: GOLD }}>✦ Proposta exclusiva ✦</p>
        <h1 className="text-[30px] sm:text-5xl font-bold leading-tight mb-3 sobe" style={{ animationDelay: '.08s' }}>
          Seu casamento <span className="brilho-texto">eternizado</span>
        </h1>
        <p className="max-w-md mx-auto text-gray-400 text-[15px] leading-relaxed sobe" style={{ animationDelay: '.16s' }}>
          Vânia Giroto registra cada momento com olhar de quem vive o evento. Escolha a opção que combina com você.
        </p>

        <div className="mt-8 flex md:grid md:grid-cols-3 gap-4 md:gap-6 md:max-w-3xl mx-auto overflow-x-auto md:overflow-visible snap-x snap-mandatory sem-barra -mx-5 px-5 md:mx-auto md:px-0 py-3">
          <VideoCard v={VIDEOS[0]} rot={-3} delay={0} />
          <VideoCard v={VIDEOS[1]} rot={0} delay={0.6} />
          <VideoCard v={VIDEOS[2]} rot={3} delay={1.2} />
        </div>
        <p className="text-[11px] text-gray-500 mt-1 md:hidden">Deslize para ver mais →</p>
      </header>

      <nav className="sticky top-0 z-40 px-3 py-2.5 backdrop-blur-md border-y flex gap-2 justify-center" style={{ background: 'rgba(10,8,6,0.9)', borderColor: 'rgba(212,168,67,0.15)' }}>
        <button onClick={() => irPara('opcao-1')} className="flex-1 max-w-[210px] rounded-full py-2 text-xs font-semibold border active:scale-95 transition-transform" style={{ borderColor: GOLD, color: GOLD }}>1 · Story em tempo real</button>
        <button onClick={() => irPara('opcao-2')} className="flex-1 max-w-[210px] rounded-full py-2 text-xs font-semibold border active:scale-95 transition-transform" style={{ borderColor: AZUL, color: AZUL }}>2 · Vídeo privado</button>
      </nav>

      <Secao
        id="opcao-1" numero="OPÇÃO 1" selo="MAIS PROCURADA" cor={GOLD} tipo="Story em tempo real" reservar={reservar}
        titulo="Story em tempo real"
        texto="Seu casamento acontece e já vai para as redes. Eu gravo, edito na hora e posto no perfil da noiva durante o evento, para amigos e família que não puderam ir acompanharem em tempo real."
        pontos={['Stories e reels editados durante o evento', 'Postado direto no perfil da noiva', 'Todo mundo acompanha a festa na hora', 'Melhores momentos no final']}
        lista={dados.aoVivo}
      />

      <Secao
        id="opcao-2" numero="OPÇÃO 2" selo="MAIS ECONÔMICA" cor={AZUL} azul tipo="Vídeo privado (sem postagem)" reservar={reservar}
        titulo="Vídeo privado, sem postar"
        texto="Prefere guardar só para vocês? Eu gravo e edito o vídeo do seu evento e entrego o arquivo pronto para os noivos. Nada é postado nas redes: fica privado, do jeito que você quiser compartilhar."
        pontos={['Arquivo editado entregue para os noivos', 'Nenhuma postagem nas redes sociais', 'Privacidade total do seu evento', 'Melhores momentos incluídos']}
        lista={dados.economico}
      />

      <section className="px-4 pt-14 max-w-3xl mx-auto relative z-10">
        <Reveal>
          <div className="rounded-3xl p-5 sm:p-7 border text-sm text-gray-300 leading-relaxed" style={{ background: 'rgba(20,16,11,.92)', borderColor: 'rgba(212,168,67,0.2)' }}>
            <h2 className="font-bold text-lg mb-3" style={{ color: GOLD }}>Como funciona a reserva</h2>
            <ol className="space-y-2">
              <li><b className="text-white">1.</b> Escolha o pacote e fale com a Vânia no WhatsApp.</li>
              <li><b className="text-white">2.</b> A data é garantida com a entrada de {dados.entradaPercentual}%.</li>
              <li><b className="text-white">3.</b> O restante é dividido em 2 parcelas.</li>
              <li><b className="text-white">4.</b> No dia, é só curtir. Nós cuidamos do resto.</li>
            </ol>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-3xl p-5 sm:p-7 border mt-4 text-sm leading-relaxed" style={{ background: 'linear-gradient(160deg,rgba(28,22,16,.92),rgba(15,12,8,.92))', borderColor: 'rgba(212,168,67,0.35)' }}>
            <h2 className="font-bold text-lg mb-3" style={{ color: GOLD }}>📍 Deslocamento</h2>
            <ul className="space-y-3 text-gray-200">
              <li className="flex gap-2.5"><span style={{ color: GOLD }}>✓</span><span><b className="text-white">Dentro de Umuarama PR:</b> sem custo de deslocamento.</span></li>
              <li className="flex gap-2.5"><span style={{ color: GOLD }}>✓</span><span><b className="text-white">Fora de Umuarama:</b> cobramos o deslocamento. Consulte o valor para a sua região.</span></li>
            </ul>
            <button
              onClick={() => window.open(`https://wa.me/${WA}?text=${encodeURIComponent('Olá Vânia! Vi a proposta e quero consultar o valor do deslocamento para a minha região.\n\n📍 Cidade do evento: ')}`, '_blank')}
              className="brilha w-full mt-5 rounded-xl py-3.5 font-bold text-[15px] active:scale-[0.98] transition-transform"
              style={{ border: `1px solid ${GOLD}`, color: GOLD }}
            >
              Consultar deslocamento para minha região
            </button>
            <p className="text-xs text-gray-500 mt-4">Valores dos pacotes para casamentos. Outros tipos de evento: consulte a Vânia.</p>
          </div>
        </Reveal>

        <p className="text-center text-xs text-gray-600 mt-8">Giroto Story Maker · Umuarama PR<br />Proposta pessoal, não compartilhe este link.</p>
      </section>

      <a
        href={`https://wa.me/${WA}?text=${encodeURIComponent('Olá Vânia! Estou vendo a proposta e tenho uma dúvida.')}`}
        target="_blank" rel="noopener noreferrer"
        className="fixed bottom-4 right-4 z-50 h-12 w-12 sm:w-auto sm:h-14 sm:pl-4 sm:pr-5 rounded-full flex items-center justify-center gap-2 text-sm font-bold text-white"
        style={{ background: '#25d366', boxShadow: '0 4px 20px rgba(37,211,102,0.45)' }}
        aria-label="Falar no WhatsApp"
      ><span className="text-xl">💬</span><span className="hidden sm:inline">Tirar dúvida</span></a>
    </main>
  )
}

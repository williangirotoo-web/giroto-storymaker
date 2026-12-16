'use client'

import { useEffect, useState } from 'react'

const WA = '5544984383013'
const GOLD = '#d4a843'

type Pacote = { id: string; nome: string; itens: string[]; preco: number; destaque?: boolean; entrada: number; parcelas: number; parcela: number }
type Dados = { entradaPercentual: number; aoVivo: Pacote[]; economico: Pacote[] }

const brl = (n: number) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 0 })

export default function Orcamento() {
  const [code, setCode] = useState('')
  const [dados, setDados] = useState<Dados | null>(null)
  const [erro, setErro] = useState('')
  const [loading, setLoading] = useState(false)
  const [aba, setAba] = useState<'vivo' | 'eco'>('vivo')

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
        setDados(await r.json())
        try { sessionStorage.setItem('orc', c) } catch {}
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

  function reservar(p: Pacote, tipo: string) {
    const msg = `Olá Vânia! Vi os valores e quero reservar a minha data.\n\n📦 ${p.nome} — ${tipo}\n💰 ${brl(p.preco)}\n\nPode me passar os próximos passos?`
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`, '_blank')
  }

  /* ───────── TELA DO CÓDIGO ───────── */
  if (!dados) {
    return (
      <main className="min-h-screen flex items-center justify-center px-5 py-10" style={{ background: 'radial-gradient(ellipse at top,#1c1610,#0a0806 70%)' }}>
        <form
          onSubmit={e => { e.preventDefault(); entrar(code) }}
          className="w-full max-w-sm text-center rounded-3xl p-8 border"
          style={{ background: 'rgba(28,22,16,0.8)', borderColor: 'rgba(212,168,67,0.25)', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}
        >
          <div className="mx-auto mb-5 w-16 h-16 rounded-full flex items-center justify-center text-2xl" style={{ border: `2px solid ${GOLD}`, color: GOLD }}>✦</div>
          <h1 className="text-2xl font-bold mb-2" style={{ color: GOLD }}>Giroto Story Maker</h1>
          <p className="text-sm text-gray-400 mb-6 leading-relaxed">Proposta exclusiva para você. Digite o código que a Vânia enviou para ver os valores.</p>
          <input
            value={code}
            onChange={e => setCode(e.target.value)}
            placeholder="Seu código"
            autoComplete="off"
            autoCapitalize="none"
            className="w-full text-center text-lg tracking-widest rounded-xl px-4 py-3 mb-3 outline-none bg-black/40 border text-white"
            style={{ borderColor: 'rgba(212,168,67,0.35)' }}
          />
          {erro && <p className="text-sm text-red-400 mb-3">{erro}</p>}
          <button
            disabled={loading || !code.trim()}
            className="w-full rounded-xl py-3 font-bold text-black disabled:opacity-50 transition-transform active:scale-95"
            style={{ background: `linear-gradient(135deg,${GOLD},#f0d98a)` }}
          >
            {loading ? 'Verificando...' : 'Ver valores'}
          </button>
          <a href={`https://wa.me/${WA}`} className="block mt-5 text-xs text-gray-500 underline">Não tenho o código · falar no WhatsApp</a>
        </form>
      </main>
    )
  }

  /* ───────── PÁGINA DE VALORES ───────── */
  const lista = aba === 'vivo' ? dados.aoVivo : dados.economico
  const tipo = aba === 'vivo' ? 'Ao vivo nas redes' : 'Vídeo editado para os noivos'

  return (
    <main className="min-h-screen pb-20" style={{ background: '#0a0806' }}>
      <style>{`@keyframes subir{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}.sobe{animation:subir .6s ease both}`}</style>

      <header className="relative overflow-hidden text-center px-5 pt-12 pb-10" style={{ background: 'radial-gradient(ellipse at top,#2a2012,#0a0806 75%)' }}>
        <p className="text-xs tracking-[0.3em] uppercase mb-3 sobe" style={{ color: GOLD }}>Proposta exclusiva</p>
        <h1 className="text-3xl md:text-5xl font-bold mb-3 sobe" style={{ animationDelay: '.1s' }}>Seu casamento contado <span style={{ color: GOLD }}>em tempo real</span></h1>
        <p className="max-w-xl mx-auto text-gray-400 text-sm md:text-base leading-relaxed sobe" style={{ animationDelay: '.2s' }}>
          Vânia Giroto registra cada momento com olhar de quem vive o evento. Escolha como você quer receber e reserve sua data.
        </p>
        <div className="max-w-md mx-auto mt-8 rounded-2xl overflow-hidden border sobe" style={{ borderColor: 'rgba(212,168,67,0.25)', animationDelay: '.3s' }}>
          <video src="/videos/hero-video.mp4" poster="/videos/hero-poster.jpg" autoPlay muted loop playsInline preload="metadata" className="w-full block" />
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4">
        <div className="flex gap-2 p-1 rounded-full mx-auto max-w-md mb-8 border" style={{ background: '#14100b', borderColor: 'rgba(212,168,67,0.2)' }}>
          {([['vivo', 'Ao vivo nas redes'], ['eco', 'Vídeo para os noivos']] as const).map(([k, t]) => (
            <button
              key={k}
              onClick={() => setAba(k)}
              className="flex-1 rounded-full py-2.5 text-xs md:text-sm font-semibold transition-all"
              style={aba === k ? { background: `linear-gradient(135deg,${GOLD},#f0d98a)`, color: '#000' } : { color: '#9a9a9a' }}
            >
              {t}
            </button>
          ))}
        </div>

        <p className="text-center text-gray-400 text-sm max-w-xl mx-auto mb-8 leading-relaxed">
          {aba === 'vivo'
            ? 'Os stories e reels são gravados, editados e postados no perfil da noiva durante o evento, enquanto a festa acontece.'
            : 'Os vídeos do evento são gravados e editados, e você recebe o arquivo pronto para guardar e compartilhar quando quiser. Sem postagem durante o evento.'}
        </p>

        <div key={aba} className="grid md:grid-cols-3 gap-5">
          {lista.map((p, i) => (
            <div
              key={p.id}
              className="sobe relative rounded-3xl p-6 border flex flex-col"
              style={{
                animationDelay: `${i * 0.12}s`,
                background: p.destaque ? 'linear-gradient(180deg,#2a2012,#14100b)' : '#14100b',
                borderColor: p.destaque ? GOLD : 'rgba(212,168,67,0.2)',
                boxShadow: p.destaque ? '0 10px 40px rgba(212,168,67,0.15)' : 'none',
              }}
            >
              {p.destaque && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-[11px] font-bold px-4 py-1 rounded-full text-black whitespace-nowrap" style={{ background: GOLD }}>
                  ★ MAIS COMPLETO
                </span>
              )}
              <p className="text-sm tracking-widest uppercase text-gray-400 mb-1">{p.nome}</p>
              <p className="text-4xl font-bold mb-1" style={{ color: GOLD }}>{brl(p.preco)}</p>
              <p className="text-xs text-gray-500 mb-5">entrada de {brl(p.entrada)} + {p.parcelas}x de {brl(p.parcela)}</p>
              <ul className="space-y-2.5 mb-6 flex-1">
                {p.itens.map(it => (
                  <li key={it} className="flex gap-2 text-sm text-gray-200"><span style={{ color: GOLD }}>✓</span>{it}</li>
                ))}
              </ul>
              <button
                onClick={() => reservar(p, tipo)}
                className="w-full rounded-xl py-3 font-bold transition-transform active:scale-95"
                style={p.destaque ? { background: `linear-gradient(135deg,${GOLD},#f0d98a)`, color: '#000' } : { border: `1px solid ${GOLD}`, color: GOLD }}
              >
                Quero reservar minha data
              </button>
            </div>
          ))}
        </div>

        <section className="mt-12 rounded-3xl p-6 border text-sm text-gray-300 leading-relaxed" style={{ background: '#14100b', borderColor: 'rgba(212,168,67,0.2)' }}>
          <h2 className="font-bold text-lg mb-3" style={{ color: GOLD }}>Como funciona a reserva</h2>
          <ul className="space-y-2">
            <li>1. Você escolhe o pacote e chama a Vânia no WhatsApp.</li>
            <li>2. A data é garantida com a entrada de {dados.entradaPercentual}% do valor.</li>
            <li>3. O restante é dividido em 2 parcelas.</li>
            <li>4. No dia, é só curtir. Nós cuidamos do resto.</li>
          </ul>
          <p className="text-xs text-gray-500 mt-4">Valores para casamentos em Umuarama e região. Outras cidades e tipos de evento: consulte a Vânia.</p>
        </section>

        <p className="text-center text-xs text-gray-600 mt-8">Giroto Story Maker · Umuarama PR · Esta proposta é pessoal, não compartilhe o link.</p>
      </div>

      <a
        href={`https://wa.me/${WA}?text=${encodeURIComponent('Olá Vânia! Estou vendo a proposta e tenho uma dúvida.')}`}
        target="_blank" rel="noopener noreferrer"
        className="fixed bottom-5 right-5 z-50 w-14 h-14 rounded-full flex items-center justify-center text-2xl"
        style={{ background: '#25d366', boxShadow: '0 4px 20px rgba(37,211,102,0.45)' }}
        aria-label="Falar no WhatsApp"
      >💬</a>
    </main>
  )
}

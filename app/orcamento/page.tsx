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
  const irPara = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  const Secao = ({ id, numero, titulo, selo, texto, pontos, lista, tipo, cor }: {
    id: string; numero: string; titulo: string; selo: string; texto: string; pontos: string[]; lista: Pacote[]; tipo: string; cor: string
  }) => (
    <section id={id} className="scroll-mt-16 px-4 pt-12 max-w-5xl mx-auto">
      <div className="rounded-3xl p-5 sm:p-8 mb-5 border" style={{ background: 'linear-gradient(160deg,#1c1610,#0f0c08)', borderColor: cor + '55' }}>
        <span className="inline-block text-[11px] font-bold tracking-widest px-3 py-1 rounded-full mb-4 text-black" style={{ background: cor }}>{numero} · {selo}</span>
        <h2 className="text-2xl sm:text-4xl font-bold leading-tight mb-3">{titulo}</h2>
        <p className="text-gray-300 text-[15px] leading-relaxed mb-5">{texto}</p>
        <ul className="grid sm:grid-cols-2 gap-2.5">
          {pontos.map(t => (
            <li key={t} className="flex gap-2.5 text-sm text-gray-200 leading-snug"><span style={{ color: cor }} className="mt-0.5">●</span>{t}</li>
          ))}
        </ul>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {lista.map(p => (
          <div
            key={p.id}
            className="relative rounded-2xl p-5 border flex flex-col"
            style={{
              background: p.destaque ? 'linear-gradient(180deg,#2a2012,#14100b)' : '#14100b',
              borderColor: p.destaque ? cor : 'rgba(255,255,255,0.08)',
            }}
          >
            {p.destaque && (
              <span className="absolute -top-2.5 right-4 text-[10px] font-bold px-3 py-0.5 rounded-full text-black" style={{ background: cor }}>★ MAIS COMPLETO</span>
            )}
            <div className="flex items-baseline justify-between gap-3 mb-1">
              <p className="text-xs tracking-widest uppercase text-gray-400">{p.nome}</p>
              <p className="text-3xl font-bold" style={{ color: cor }}>{brl(p.preco)}</p>
            </div>
            <p className="text-xs text-gray-500 mb-4">Entrada de {brl(p.entrada)} + {p.parcelas}x de {brl(p.parcela)}</p>
            <ul className="space-y-2 mb-5 flex-1">
              {p.itens.map(it => (
                <li key={it} className="flex gap-2 text-sm text-gray-200 leading-snug"><span style={{ color: cor }}>✓</span>{it}</li>
              ))}
            </ul>
            <button
              onClick={() => reservar(p, tipo)}
              className="w-full rounded-xl py-3.5 font-bold text-[15px] active:scale-[0.98] transition-transform"
              style={p.destaque ? { background: cor, color: '#000' } : { border: `1px solid ${cor}`, color: cor }}
            >
              Quero este pacote
            </button>
          </div>
        ))}
      </div>
    </section>
  )

  return (
    <main className="min-h-screen pb-24" style={{ background: '#0a0806' }}>
      <style>{`
        @keyframes subir{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
        .sobe{animation:subir .55s ease both}
        @media (prefers-reduced-motion:reduce){.sobe{animation:none}}
        html{scroll-behavior:smooth}
      `}</style>

      <header className="text-center px-5 pt-10 pb-8" style={{ background: 'radial-gradient(ellipse at top,#2a2012,#0a0806 75%)' }}>
        <p className="text-[11px] tracking-[0.3em] uppercase mb-3 sobe" style={{ color: GOLD }}>Proposta exclusiva</p>
        <h1 className="text-[28px] sm:text-5xl font-bold leading-tight mb-3 sobe" style={{ animationDelay: '.08s' }}>
          Seu casamento <span style={{ color: GOLD }}>eternizado</span>
        </h1>
        <p className="max-w-md mx-auto text-gray-400 text-[15px] leading-relaxed sobe" style={{ animationDelay: '.16s' }}>
          Vânia Giroto registra cada momento com olhar de quem vive o evento. Escolha a opção que combina com você.
        </p>
        <div className="max-w-xs sm:max-w-sm mx-auto mt-6 rounded-2xl overflow-hidden border sobe" style={{ borderColor: 'rgba(212,168,67,0.25)', animationDelay: '.24s' }}>
          <video src="/videos/hero-video.mp4" poster="/videos/hero-poster.jpg" autoPlay muted loop playsInline preload="metadata" className="w-full block" />
        </div>
      </header>

      <nav className="sticky top-0 z-40 px-3 py-2.5 backdrop-blur-md border-y flex gap-2 justify-center" style={{ background: 'rgba(10,8,6,0.92)', borderColor: 'rgba(212,168,67,0.15)' }}>
        <button onClick={() => irPara('opcao-1')} className="flex-1 max-w-[190px] rounded-full py-2 text-xs font-semibold border" style={{ borderColor: GOLD, color: GOLD }}>1 · Story em tempo real</button>
        <button onClick={() => irPara('opcao-2')} className="flex-1 max-w-[190px] rounded-full py-2 text-xs font-semibold border" style={{ borderColor: '#9ecbff', color: '#9ecbff' }}>2 · Vídeo privado</button>
      </nav>

      <Secao
        id="opcao-1" numero="OPÇÃO 1" selo="MAIS PROCURADA" cor={GOLD} tipo="Story em tempo real"
        titulo="Story em tempo real"
        texto="Seu casamento acontece e já vai para as redes. Eu gravo, edito na hora e posto no perfil da noiva durante o evento, para amigos e família que não puderam ir acompanharem em tempo real."
        pontos={['Stories e reels editados durante o evento', 'Postado direto no perfil da noiva', 'Todo mundo acompanha a festa na hora', 'Melhores momentos no final']}
        lista={dados.aoVivo}
      />

      <Secao
        id="opcao-2" numero="OPÇÃO 2" selo="MAIS ECONÔMICA" cor="#9ecbff" tipo="Vídeo privado (sem postagem)"
        titulo="Vídeo privado, sem postar"
        texto="Prefere guardar só para vocês? Eu gravo e edito o vídeo do seu evento e entrego o arquivo pronto para os noivos. Nada é postado nas redes: fica privado, do jeito que você quiser compartilhar."
        pontos={['Arquivo editado entregue para os noivos', 'Nenhuma postagem nas redes sociais', 'Privacidade total do seu evento', 'Melhores momentos incluídos']}
        lista={dados.economico}
      />

      <section className="px-4 pt-12 max-w-3xl mx-auto">
        <div className="rounded-3xl p-5 sm:p-7 border text-sm text-gray-300 leading-relaxed" style={{ background: '#14100b', borderColor: 'rgba(212,168,67,0.2)' }}>
          <h2 className="font-bold text-lg mb-3" style={{ color: GOLD }}>Como funciona a reserva</h2>
          <ol className="space-y-2">
            <li><b className="text-white">1.</b> Escolha o pacote e fale com a Vânia no WhatsApp.</li>
            <li><b className="text-white">2.</b> A data é garantida com a entrada de {dados.entradaPercentual}%.</li>
            <li><b className="text-white">3.</b> O restante é dividido em 2 parcelas.</li>
            <li><b className="text-white">4.</b> No dia, é só curtir. Nós cuidamos do resto.</li>
          </ol>
        </div>

        <div className="rounded-3xl p-5 sm:p-7 border mt-4 text-sm leading-relaxed" style={{ background: 'linear-gradient(160deg,#1c1610,#0f0c08)', borderColor: 'rgba(212,168,67,0.35)' }}>
          <h2 className="font-bold text-lg mb-3" style={{ color: GOLD }}>📍 Deslocamento</h2>
          <ul className="space-y-3 text-gray-200">
            <li className="flex gap-2.5"><span style={{ color: GOLD }}>✓</span><span><b className="text-white">Dentro de Umuarama PR:</b> sem custo de deslocamento.</span></li>
            <li className="flex gap-2.5"><span style={{ color: GOLD }}>✓</span><span><b className="text-white">Fora de Umuarama:</b> cobramos o deslocamento. Consulte o valor para a sua região.</span></li>
          </ul>
          <button
            onClick={() => window.open(`https://wa.me/${WA}?text=${encodeURIComponent('Olá Vânia! Vi a proposta e quero consultar o valor do deslocamento para a minha região.\n\n📍 Cidade do evento: ')}`, '_blank')}
            className="w-full mt-5 rounded-xl py-3.5 font-bold text-[15px] active:scale-[0.98] transition-transform"
            style={{ border: `1px solid ${GOLD}`, color: GOLD }}
          >
            Consultar deslocamento para minha região
          </button>
          <p className="text-xs text-gray-500 mt-4">Valores dos pacotes para casamentos. Outros tipos de evento: consulte a Vânia.</p>
        </div>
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

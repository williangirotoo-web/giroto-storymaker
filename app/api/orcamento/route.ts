import { NextResponse } from 'next/server'
import { createHash, timingSafeEqual } from 'crypto'

export const dynamic = 'force-dynamic'

// ───────── PREÇOS (edite aqui) ─────────
const ENTRADA_PERCENTUAL = 30 // % para reservar a data
const PARCELAS_RESTANTE = 2   // restante dividido em quantas vezes

type Pacote = { id: string; nome: string; itens: string[]; preco: number; destaque?: boolean }

const AO_VIVO: Pacote[] = [
  { id: 'vivo-1', nome: 'Pacote 01', itens: ['Cerimônia (stories e reels)', 'Melhores momentos'], preco: 1500 },
  { id: 'vivo-2', nome: 'Pacote 02', itens: ['Cerimônia (stories e reels)', 'Recepção (stories e reels)', 'Melhores momentos'], preco: 2000 },
  { id: 'vivo-3', nome: 'Pacote 03', itens: ['Making off da noiva', 'Cerimônia (stories e reels)', 'Recepção (stories e reels)', 'Melhores momentos'], preco: 2300, destaque: true },
]
const ECONOMICO: Pacote[] = [
  { id: 'eco-1', nome: 'Pacote 01', itens: ['Cerimônia', 'Melhores momentos'], preco: 1200 },
  { id: 'eco-2', nome: 'Pacote 02', itens: ['Cerimônia', 'Recepção', 'Melhores momentos'], preco: 1500 },
  { id: 'eco-3', nome: 'Pacote 03', itens: ['Making off da noiva', 'Cerimônia', 'Recepção', 'Melhores momentos'], preco: 1800, destaque: true },
]
// ───────────────────────────────────────

const hash = (s: string) => createHash('sha256').update(s).digest()

// limitador simples em memória (melhor esforço): 8 tentativas / 10 min por IP
const tentativas = new Map<string, { n: number; reset: number }>()
function bloqueado(ip: string) {
  const now = Date.now()
  const t = tentativas.get(ip)
  if (!t || t.reset < now) return false
  return t.n >= 8
}
function falhou(ip: string) {
  const now = Date.now()
  const t = tentativas.get(ip)
  if (!t || t.reset < now) tentativas.set(ip, { n: 1, reset: now + 10 * 60 * 1000 })
  else t.n++
}

function montar(list: Pacote[]) {
  return list.map(p => {
    const entrada = Math.round((p.preco * ENTRADA_PERCENTUAL) / 100)
    const resto = p.preco - entrada
    return { ...p, entrada, parcelas: PARCELAS_RESTANTE, parcela: Math.round(resto / PARCELAS_RESTANTE) }
  })
}

export async function POST(req: Request) {
  const esperado = process.env.ORCAMENTO_CODE
  if (!esperado) return NextResponse.json({ ok: false, erro: 'indisponivel' }, { status: 503 })

  const ip = (req.headers.get('x-forwarded-for') || 'x').split(',')[0].trim()
  if (bloqueado(ip)) return NextResponse.json({ ok: false, erro: 'muitas' }, { status: 429 })

  let code = ''
  try {
    const body = await req.json()
    code = String(body?.code ?? '').trim().slice(0, 64)
  } catch {}

  const ok = code.length > 0 && timingSafeEqual(hash(code.toLowerCase()), hash(esperado.trim().toLowerCase()))
  if (!ok) {
    falhou(ip)
    return NextResponse.json({ ok: false, erro: 'codigo' }, { status: 401 })
  }
  return NextResponse.json(
    { ok: true, entradaPercentual: ENTRADA_PERCENTUAL, aoVivo: montar(AO_VIVO), economico: montar(ECONOMICO) },
    { headers: { 'Cache-Control': 'no-store' } }
  )
}

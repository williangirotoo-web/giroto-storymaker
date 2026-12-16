import type { Metadata } from 'next'

const titulo = 'Sua proposta exclusiva | Giroto Story Maker'
const descricao = 'Valores e pacotes para o seu casamento, preparados pela Vânia Giroto. Acesse com o código que você recebeu.'

export const metadata: Metadata = {
  title: titulo,
  description: descricao,
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  alternates: { canonical: 'https://eternamoments.com.br/orcamento' },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://eternamoments.com.br/orcamento',
    siteName: 'Giroto Story Maker',
    title: titulo,
    description: descricao,
    images: [{ url: 'https://eternamoments.com.br/og-orcamento.jpg', width: 1200, height: 630, alt: 'Giroto Story Maker, proposta exclusiva' }],
  },
  twitter: { card: 'summary_large_image', title: titulo, description: descricao, images: ['https://eternamoments.com.br/og-orcamento.jpg'] },
}

export default function OrcamentoLayout({ children }: { children: React.ReactNode }) {
  return children
}

import "./globals.css";
import ClientShell from '@/components/ClientShell';

const SITE_URL = 'https://www.educacaofinanceiram1.beieducacaopedagogico.com';
const TITULO = 'BEĨ Educação — Formação Aprendendo a Lidar com Dinheiro, Módulo 1';
const DESCRICAO = 'Introdução à educação financeira na escola: endividamento das famílias, formação cidadã, Aprendizagem Baseada em Projetos e o material didático da coleção.';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITULO,
  description: DESCRICAO,
  openGraph: {
    title: TITULO,
    description: DESCRICAO,
    url: SITE_URL,
    siteName: 'BEĨ Educação',
    locale: 'pt_BR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: TITULO,
    description: DESCRICAO,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <ClientShell>
          {children}
        </ClientShell>
      </body>
    </html>
  );
}
import './globals.css';

export const metadata = {
  title: 'Véu Áureo — O Trono do Deus Esquecido',
  description:
    'Leia O Trono do Deus Esquecido, uma fantasia épica sobre poder, monstros e um trono que até os deuses temem.',
  applicationName: 'Véu Áureo',
  openGraph: {
    title: 'O Trono do Deus Esquecido | Véu Áureo',
    description:
      'Os deuses criaram o mundo. Mas alguém criou o trono que eles temem.',
    locale: 'pt_BR',
    type: 'website'
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}

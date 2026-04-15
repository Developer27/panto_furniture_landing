import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import Container from '@/components/ui/Container';

const gilroy = localFont({
  src: [
    {
      path: '../../public/fonts/Gilroy-Light.otf',
      weight: '300',
      style: 'normal',
    },
    {
      path: '../../public/fonts/Gilroy-Regular.woff2',
      weight: '400',
      style: 'regular',
    },
    {
      path: '../../public/fonts/Gilroy-Medium.woff2',
      weight: '500',
      style: 'medium',
    },
    {
      path: '../../public/fonts/Gilroy-SemiBold.woff2',
      weight: '600',
      style: 'semibold',
    },
    {
      path: '../../public/fonts/Gilroy-Bold.woff2',
      weight: '700',
      style: 'bold',
    },
  ],
});

export const metadata: Metadata = {
  title: 'Panto furniture',
  description: 'Panto furniture landing page',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${gilroy.className} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#F7F7F7]">
        <Container>{children}</Container>
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import Script from 'next/script'
import './globals.css'

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
})

export const metadata: Metadata = {
  title: 'Digital Marketing & Growth Solutions | Gracious Marketing',
  description:
    'Grow your business with conversion-focused websites, eCommerce, sales funnels, automation and digital marketing. Get your free growth review today.',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#ffffff',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  // Gracious Marketing site assistant (chat + voice). Both values are public: the key only works on this site's domain.
  // NEXT_PUBLIC_ values are built into the pages, so set them before `npm run build`.
  const assistantUrl = process.env.NEXT_PUBLIC_ASSISTANT_URL || 'https://checkoutchamp-chatagent-t7dy.vercel.app'
  const assistantKey = process.env.NEXT_PUBLIC_ASSISTANT_KEY
  return (
    <html
      lang="en"
      className={`light bg-background ${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="font-sans antialiased">
        {children}
          <Script id="tawk-to" strategy="afterInteractive">
    {`
      var Tawk_API = Tawk_API || {},
          Tawk_LoadStart = new Date();

      (function () {
        var s1 = document.createElement("script"),
            s0 = document.getElementsByTagName("script")[0];

        s1.async = true;
        s1.src = "https://embed.tawk.to/6a84889c3993e2344f0741d8/1k0arb9fn";
        s1.charset = "UTF-8";
        s1.setAttribute("crossorigin", "*");

        s0.parentNode.insertBefore(s1, s0);
      })();
    `}
  </Script>
        {assistantKey && (
          <Script
            id="site-assistant"
            src={`${assistantUrl.replace(/\/+$/, '')}/voice-widget.js`}
            data-key={assistantKey}
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  )
}

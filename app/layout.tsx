import type { Metadata } from "next";
import "./globals.css";
import { ClerkProvider } from '@clerk/nextjs'
import ConvexClientProvider from "./providers/ConvexProviderWithClerk";
import AudioProvider from "./providers/AudioProviders";
// app/layout.js o pages/_app.js
import { Alice } from 'next/font/google'

// Si la fuente está en Google Fonts
const playwrite = Alice({
  subsets: ['latin'],
  weight: ['400'], // o los pesos disponibles
  display: 'swap',
})

export const metadata: Metadata = {
  title: "PodCastr",
  description: "Crea y comparte tus podcasts fácilmente",
  icons: {
    icon: "/icons/logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={playwrite.className}>
        <ClerkProvider publishableKey={process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY as string} appearance={{
          layout: {
            socialButtonsVariant: 'iconButton',
            logoImageUrl: '/icons/auth-logo.svg',

          },
          variables: {
            colorBackground: '#15171c',
            colorPrimary: '',
            colorText: '#ffffff',
            colorInput: '#fff',
            colorInputBackground: '#1b1f29',
          }
        }}>
          <ConvexClientProvider>
            <AudioProvider>
              {children}
            </AudioProvider>
          </ConvexClientProvider>
        </ClerkProvider>
      </body>
    </html>
  );
}

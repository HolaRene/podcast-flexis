import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from '@clerk/nextjs'
import ConvexClientProvider from "./providers/ConvexProviderWithClerk";

const inter = Inter({ subsets: ["latin"] });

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
      <body className={inter.className}>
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
            {children}
          </ConvexClientProvider>
        </ClerkProvider>
      </body>
    </html>
  );
}

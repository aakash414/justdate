import type { Metadata } from "next";
import { Geist, Geist_Mono, Open_Sans, Poppins } from "next/font/google";
import "./globals.css";
import { QueryClientProvider } from "@/providers/CustomQueryClientProvider";
import { Suspense } from "react";
import { ThemeProvider } from "@/lib/ThemeContext";
import { Toaster } from "@/components/ui/sonner";
import Script from "next/script";
import FirebaseProvider from "@/providers/FirebaseProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const opensans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
});

const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Just date",
  description: "Host Magical Dating Events at Your Community",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script type="text/javascript"></script>
        <Script id="clarity-script" strategy="afterInteractive">
          {`
             (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", ${`${process.env.NEXT_PUBLIC_CLARITY_ID}`});
            `}
        </Script>
      </head>
      <FirebaseProvider>
        <body
          className={`${geistSans.variable} ${geistMono.variable} ${opensans.variable} ${poppins.variable} antialiased`}
        >
          <ThemeProvider>
            <Suspense>
              <QueryClientProvider>
                {children}
                <Toaster position="top-center" richColors />
              </QueryClientProvider>
            </Suspense>
          </ThemeProvider>
        </body>
      </FirebaseProvider>
    </html>
  );
}

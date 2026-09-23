import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Geist, Inter, Inter_Tight, JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import "./globals.css";

const brigends = localFont({
  src: "../../public/fonts/brigends-expanded.woff2",
  variable: "--font-brigends",
  weight: "400",
  display: "swap",
});

const geist = Geist({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-geist-sans" });
// "Inter Display" da Framer = Inter com eixo óptico (aplicado em .font-ui)
const inter = Inter({ subsets: ["latin"], axes: ["opsz"], variable: "--font-inter" });
const interTight = Inter_Tight({ subsets: ["latin"], weight: ["500"], variable: "--font-inter-tight" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], weight: ["500"], variable: "--font-jetbrains" });
const bebas = Bebas_Neue({ subsets: ["latin"], weight: "400", variable: "--font-bebas-neue" });

export const metadata: Metadata = {
  title: "Atlas Fitness",
  description:
    "Treino personalizado, programas comprovados e uma comunidade que mantém você no foco — tudo o que você precisa para transformar seu corpo.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      className={`${brigends.variable} ${geist.variable} ${inter.variable} ${interTight.variable} ${jetbrains.variable} ${bebas.variable}`}
    >
      <body>
        <MotionProvider>
          <SmoothScroll />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}

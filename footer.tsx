import Image from "next/image"
import { Instagram, Linkedin } from "lucide-react"

export function Footer() {
  return (
    <footer className="relative bg-[#0A0A0A] py-16 overflow-hidden">
      {/* Watermark - Large K logo with low opacity */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <Image
          src="/images/kavix-logo.png"
          alt=""
          width={600}
          height={600}
          className="w-[600px] h-[600px] object-contain opacity-[0.08]"
          style={{ filter: "grayscale(100%) brightness(0.5)" }}
        />
      </div>

      {/* Content - Layered and centered */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col items-center gap-6 text-center">
          {/* Layer 1 - Slogan */}
          <h2 className="text-2xl md:text-3xl font-semibold text-white max-w-3xl">
            Design que constrói futuros. Sites que geram resultados!
          </h2>

          {/* Layer 2 - Navigation Links */}
          <nav className="flex flex-wrap items-center justify-center gap-2 text-base md:text-lg">
            <a href="#hero" className="text-white hover:text-[#AD2DFA] transition-colors px-2">
              Início
            </a>
            <span className="text-white/40">•</span>
            <a href="#servicos" className="text-white hover:text-[#AD2DFA] transition-colors px-2">
              Serviços
            </a>
            <span className="text-white/40">•</span>
            <a href="#portfolio" className="text-white hover:text-[#AD2DFA] transition-colors px-2">
              Portfólio
            </a>
            <span className="text-white/40">•</span>
            <a href="#contato" className="text-white hover:text-[#AD2DFA] transition-colors px-2">
              Contato
            </a>
          </nav>

          {/* Layer 3 - Contact Information */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-base md:text-lg">
            <a href="mailto:kavix.design@gmail.com" className="text-white hover:text-[#AD2DFA] transition-colors">
              📧 kavix.design@gmail.com
            </a>
            <a href="tel:+5561991107925" className="text-white hover:text-[#AD2DFA] transition-colors">
              📱 (61) 99110-7925
            </a>
          </div>

          {/* Layer 4 - Social Icons */}
          <div className="flex items-center gap-6">
            <a
              href="https://instagram.com/kavix.design"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-[#AD2DFA] transition-colors"
              aria-label="Instagram"
            >
              <Instagram size={28} strokeWidth={1.5} />
            </a>
            <a
              href="https://linkedin.com/company/kavix"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-[#AD2DFA] transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={28} strokeWidth={1.5} />
            </a>
          </div>

          {/* Layer 5 - Copyright */}
          <p className="text-sm text-[#A0A0A0]">© 2025 Kavix. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}

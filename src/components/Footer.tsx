export default function Footer() {
  return (
    <footer className="w-full bg-[#04050d] py-20 px-6 border-t border-border/40 relative z-20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-16">
        <div className="max-w-sm">
          <img src="/EXESOFT-vertical-logo.png" alt="EXESOFT" className="h-28 mb-8 object-contain opacity-95" />
          <p className="text-[16px] text-muted font-light">
            Consultoría estratégica en protección de datos y continuidad operativa para empresas nacionales.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-16 w-full md:w-auto">
          <div>
            <h4 className="text-text font-semibold mb-6">Empresa</h4>
            <ul className="space-y-4 text-[16px] text-muted font-light">
              <li><a href="#como-trabajamos" className="hover:text-brand transition-colors">Metodología</a></li>
              <li><a href="#contacto" className="hover:text-brand transition-colors">Contacto</a></li>
              <li><a href="#" className="hover:text-brand transition-colors">Casos</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-text font-semibold mb-6">Legal</h4>
            <ul className="space-y-4 text-[16px] text-muted font-light">
              <li><a href="#" className="hover:text-brand transition-colors">Privacidad</a></li>
              <li><a href="#" className="hover:text-brand transition-colors">Términos</a></li>
            </ul>
          </div>
          <div id="contacto" className="col-span-2 md:col-span-1">
            <h4 className="text-text font-semibold mb-6">Contacto</h4>
            <ul className="space-y-4 text-[16px] text-muted font-light">
              <li>Santiago, Chile</li>
              <li><a href="mailto:contacto@exesoft.cl" className="hover:text-brand transition-colors">contacto@exesoft.cl</a></li>
              <li><a href="https://wa.me/56900000000" target="_blank" rel="noreferrer" className="hover:text-brand transition-colors">WhatsApp</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-border/40 flex flex-col md:flex-row justify-between items-center gap-4 text-muted text-sm font-light">
        <p>&copy; {new Date().getFullYear()} EXESOFT SPA. Todos los derechos reservados.</p>
        <div className="flex gap-4">
          <a href="#" className="hover:text-text transition-colors">LinkedIn</a>
          <a href="#" className="hover:text-text transition-colors">Twitter</a>
        </div>
      </div>
    </footer>
  )
}

import Image from "next/image";

export function Hero() {
  return (
    <div className="flex flex-col gap-12 mt-16 md:mt-0">
      <div className="space-y-8">
        <h1 className="text-5xl font-extrabold tracking-tight text-slate-900 lg:text-7xl leading-[1.1] drop-shadow-sm">
          Fotos profissionais <br /> para o <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">LinkedIn</span>
        </h1>
        <p className="max-w-[600px] text-lg lg:text-2xl text-slate-600 leading-relaxed font-light">
          Transforme qualquer foto sua em um retrato corporativo de altíssimo nível.
          Use a inteligência artificial para elevar sua imagem profissional.
        </p>
      </div>

      <div className="flex items-end gap-6 pt-8">
        <div className="relative h-56 w-40 overflow-hidden rounded-2xl border-[6px] border-white shadow-xl transform -rotate-3 transition-transform hover:rotate-0 hover:scale-105 duration-300">
          <Image
            src="/examples/profile-1.png"
            alt="Exemplo Profissional 1"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative h-64 w-48 overflow-hidden rounded-2xl border-[6px] border-white shadow-2xl z-10 transition-transform hover:scale-105 duration-300">
          <Image
            src="/examples/profile-2.png"
            alt="Exemplo Profissional 2"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative h-56 w-40 overflow-hidden rounded-2xl border-[6px] border-white shadow-xl transform rotate-3 transition-transform hover:rotate-0 hover:scale-105 duration-300">
          <Image
            src="/examples/profile-3.png"
            alt="Exemplo Profissional 3"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
}

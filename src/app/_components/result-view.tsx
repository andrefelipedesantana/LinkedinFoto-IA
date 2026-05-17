import { Download, RefreshCcw } from "lucide-react";

interface ResultViewProps {
  selectedPhoto: string | null;
  generatedPhoto: string | null;
  onStartover: () => void;
}

export function ResultView({ selectedPhoto, generatedPhoto, onStartover }: ResultViewProps) {
  const handleDownload = async () => {
    if (!generatedPhoto) return;

    try {
      const response = await fetch(generatedPhoto);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = "foto-profissional.jpg";
      document.body.appendChild(link);
      link.click();

      // Clean up
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Erro ao baixar a imagem", error);
    }
  };

  return (
    <main className="container mx-auto px-4 py-24 flex flex-col items-center justify-center min-h-[calc(100vh-80px)]">
      <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-center text-slate-900 tracking-tight">Sua foto profissional</h1>
      <p className="text-slate-500 mb-12 text-center text-lg max-w-xl font-light">
        Compare o antes e depois. Faça o download da sua nova imagem corporativa e atualize seu perfil no LinkedIn.
      </p>

      <div className="flex flex-col md:flex-row gap-8 md:gap-16 mb-12">
        <div className="flex flex-col items-center group">
          <span className="text-slate-400 text-sm mb-4 font-semibold uppercase tracking-widest">Original</span>
          <div className="w-64 h-80 md:w-[340px] md:h-[420px] relative rounded-3xl overflow-hidden shadow-md ring-1 ring-slate-200 transition-all duration-300 group-hover:shadow-lg">
            {selectedPhoto ? (
              <img src={selectedPhoto} alt="Original" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-slate-100" />
            )}
          </div>
        </div>
        <div className="flex flex-col items-center group">
          <span className="text-blue-600 text-sm mb-4 font-semibold uppercase tracking-widest">Resultado Profissional</span>
          <div className="w-64 h-80 md:w-[340px] md:h-[420px] relative rounded-3xl overflow-hidden shadow-2xl ring-4 ring-blue-50 transition-all duration-300 group-hover:shadow-blue-200/50">
            {generatedPhoto ? (
              <img src={generatedPhoto} alt="Generated" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-slate-50 flex flex-col items-center justify-center gap-4">
                <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                <span className="text-blue-600 font-medium animate-pulse">Gerando sua foto...</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto px-4 sm:px-0">
        <button
          onClick={handleDownload}
          disabled={!generatedPhoto}
          className="flex items-center justify-center gap-3 bg-blue-600 text-white px-10 py-4 rounded-2xl font-semibold hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-600/20 transition-all w-full sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed text-lg"
        >
          <Download className="w-5 h-5" />
          Baixar foto
        </button>
        <button
          onClick={onStartover}
          className="flex items-center justify-center gap-3 bg-white border-2 border-slate-200 text-slate-700 px-10 py-4 rounded-2xl font-semibold hover:bg-slate-50 hover:border-slate-300 transition-all w-full sm:w-auto text-lg"
        >
          <RefreshCcw className="w-5 h-5" />
          Criar outra foto
        </button>
      </div>
    </main>
  );
}

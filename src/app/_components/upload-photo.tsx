"use client";

import { useState, useRef } from "react";
import { Upload, X, Sparkles, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useMutation } from "@tanstack/react-query";
import { generateProfessionalPhoto } from "@/lib/api/analyze";

interface UploadPhotoProps {
  selectedPhoto: string | null;
  onPhotoSelected: (photo: string) => void;
  onContinue: (url: string) => void;
}

export function UploadPhoto({ selectedPhoto, onPhotoSelected, onContinue }: UploadPhotoProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState<string>("");
  const [fileSize, setFileSize] = useState<number>(0);
  const [fileType, setFileType] = useState<string>("");

  const generateMutation = useMutation({
    mutationFn: generateProfessionalPhoto,

    onSuccess: (response: any) => {
      console.log("Sucesso na mutation:", response);

      const imageUrl = response.data?.generateImage || response.data?.generatedImage;

      if (imageUrl) {
        onContinue(imageUrl);
      } else {
        console.error("Nenhuma URL de imagem encontrada na resposta:", response.data);
      }
    },
    onError: (error: Error) => {
      console.error("Erro na mutation:", error);
    }
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile && selectedFile.type.startsWith("image/")) {

      setFileName(selectedFile.name);
      setFileSize(selectedFile.size);
      setFileType(selectedFile.type);

      const reader = new FileReader();
      reader.onload = (event) => {
        onPhotoSelected(event.target?.result as string);
      };

      reader.readAsDataURL(selectedFile);
    }
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    onPhotoSelected("");
    setFileName("");
    setFileSize(0);
    setFileType("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleGenerate = async () => {
    if (!selectedPhoto) return;

    try {
      await generateMutation.mutateAsync({
        imageUrl: selectedPhoto,
        fileName,
        fileSize,
        fileType,
      });
    } catch (error) {
      console.error("ERRO AO GERAR FOTO ", error);
    } finally {
      setIsGenerating(false);
    }
  };
  return (
    <div className="w-full max-w-xl mx-auto flex flex-col items-center gap-8 mt-16 md:mt-0">
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-extrabold tracking-tight text-slate-900">Envie sua foto</h2>
        <p className="text-lg text-slate-600 max-w-[450px] font-light">
          Escolha uma foto sua para transformar em um retrato profissional.
          Funciona melhor com fotos onde seu rosto está bem visível.
        </p>
      </div>

      <div className="w-full relative">
        {!selectedPhoto ? (
          <div
            onClick={() => fileInputRef.current?.click()}
            className="w-full aspect-[4/3] border-2 border-dashed border-slate-300 bg-slate-50/50 rounded-[2rem] flex flex-col items-center justify-center gap-6 cursor-pointer hover:bg-slate-50 hover:border-blue-400 transition-all group overflow-hidden"
          >
            <input
              type="file"
              className="hidden"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
            />
            <div className="p-6 rounded-full bg-white shadow-sm ring-1 ring-slate-100 group-hover:scale-110 group-hover:shadow-md transition-all duration-300">
              <Upload className="h-8 w-8 text-blue-600" />
            </div>
            <div className="text-center px-6">
              <p className="text-xl font-semibold text-slate-700">Arraste sua foto aqui</p>
              <p className="text-sm text-slate-500 mt-2">ou clique para selecionar (PNG, JPG, WEBP)</p>
            </div>
          </div>
        ) : (
          <div className="w-full space-y-8">
            <div className="relative w-full aspect-[4/3] rounded-[2rem] overflow-hidden shadow-xl ring-1 ring-slate-200 group">
              <Image
                src={selectedPhoto}
                alt="Sua foto selecionada"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <button
                onClick={handleRemove}
                className="absolute top-4 right-4 p-3 bg-white/90 hover:bg-white text-slate-800 rounded-full backdrop-blur-md shadow-lg transition-all transform hover:scale-110 active:scale-95"
                title="Remover foto"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <Button
              className="w-full h-16 text-xl font-semibold rounded-2xl bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-blue-600/30 hover:-translate-y-0.5 transition-all duration-300"
              size="lg"
              disabled={isGenerating}
              onClick={async () => {
                setIsGenerating(true);
                await handleGenerate();
              }}
            >
              {isGenerating ? (
                <>
                  <Loader2 className="mr-3 h-6 w-6 animate-spin" />
                  Transformando sua foto...
                </>
              ) : (
                <>
                  <Sparkles className="mr-3 h-6 w-6" />
                  Gerar foto profissional
                </>
              )}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

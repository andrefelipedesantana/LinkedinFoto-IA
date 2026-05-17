"use client";
import { Header } from "./header";
import { Hero } from "./hero";
import { UploadPhoto } from "./upload-photo";
import { ResultView } from "./result-view";
import { useState } from "react";

type Step = "home" | "result";

export function HomeContent() {
    const [selectedPhoto, setSelectedPhoto] = useState<string | null>("");
    const [generatedPhoto, setGeneratedPhoto] = useState<string | null>("");
    const [step, setStep] = useState<Step>("home");

    const handlePhotoSelected = (photo: string) => {
        setSelectedPhoto(photo || null);
    };

    const handleContinue = (url: string) => {
        setGeneratedPhoto(url || null);
        setStep("result");
    };

    const handleStartOver = () => {
        setGeneratedPhoto(null);
        setSelectedPhoto(null);
        setStep("home");
    }

    if (step === "result") {
        return (
            <>
                <Header />
                <ResultView
                    selectedPhoto={selectedPhoto}
                    generatedPhoto={generatedPhoto}
                    onStartover={handleStartOver}
                />
            </>
        );
    }

    return (
        <>
            <Header />
            <main className="container mx-auto px-4 py-8 items-center justify-center">
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[calc(100vh-200px)]">
                    <div className="flex items-center justify-center">
                        <Hero />
                    </div>

                    <div className="flex items-center justify-center">
                        <UploadPhoto
                            selectedPhoto={selectedPhoto}
                            onPhotoSelected={handlePhotoSelected}
                            onContinue={handleContinue}
                        />
                    </div>
                </div>
            </main>
        </>
    )
}
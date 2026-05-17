
interface GeneratePhotoRequest {
    imageUrl: string;
    fileName?: string;
    fileSize?: number;
    fileType?: string;
}

interface GeneratePhotoResponse {
    sucess: boolean;
    message: string;
    data: {
        originalImage: string;
        generatedImage: string[];
        fileName?: string;
        fileSize?: number;
        fileType?: string;
        [key: string]: any;
    }
    error?: string;
}

export async function generateProfessionalPhoto(request: GeneratePhotoRequest): Promise<GeneratePhotoResponse> {
    console.log("Executando mutation generateProfessionalPhoto");
    const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(request),
    });

    if (!response.ok) {
        throw new Error(`Failed to generate photo: ${response.statusText}`);
    }

    return response.json();
}
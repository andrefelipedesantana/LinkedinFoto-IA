export const maxDuration = 60;

import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const analyzePhotoSchema = z.object({
    imageUrl: z.string().min(1, "Imagem URL é obrigatória"),
    fileName: z.string().optional(),
    fileSize: z.number().optional(),
    fileType: z.string().optional(),
})

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const validation = analyzePhotoSchema.safeParse(body);

        if (!validation.success) {
            return NextResponse.json({ sucess: false, error: "Invalid request body" }, { status: 400 });
        }

        const { imageUrl, fileName, fileSize, fileType } = validation.data;

        const base64Data = imageUrl.split(",")[1];
        const mimeType = imageUrl.match(/data:([^;]+);/)?.[1] || "image/jpeg";
        const buffer = Buffer.from(base64Data, "base64");

        const blob = new Blob([buffer], { type: mimeType });

        const formData = new FormData();
        formData.append("data", blob, fileName);

        const n8nWebhookUrl = process.env.N8N_WEBHOOK_URL;
        
        if (!n8nWebhookUrl) {
            return NextResponse.json(
                { sucess: false, error: "Configuração do servidor incompleta: Webhook URL não definida" },
                { status: 500 }
            );
        }

        const n8nresponse = await fetch(n8nWebhookUrl, {
            method: "POST",
            body: formData,
        });

        if (!n8nresponse.ok) {
            return NextResponse.json(
                { sucess: false, error: "Erro ao analisar e gerar foto" },
                { status: 500 }
            );
        }

        const response = await n8nresponse.json();

        console.log("RESPONSE N8N", response);

        if (!n8nresponse.ok) {
            throw new Error(`Failed to generate photo: ${n8nresponse.statusText}`);
        }

        return NextResponse.json(
            {
                sucess: true,
                message: "Foto pofissional gerada com sucesso",
                data: {
                    originalImage: imageUrl,
                    ...response,
                    fileName,
                    fileSize,
                    fileType,
                }
            }
        );

    } catch (error) {
        console.log("FALHA NA API/ANALYZE: ", error)
        return NextResponse.json(
            {
                sucess: false,
                error: "Failed to generate photo"
            },
            { status: 500 }
        );
    }
}
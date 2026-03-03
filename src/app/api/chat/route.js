import OpenAI from "openai";

// ── OpenRouter API via OpenAI-compatible endpoint ──────────────
//    Base URL: https://openrouter.ai/api/v1
//    Docs:     https://openrouter.ai/docs
//    Models:   https://openrouter.ai/models?q=free
const openrouter = new OpenAI({
    apiKey: process.env.OPENROUTER_API_KEY,
    baseURL: "https://openrouter.ai/api/v1",
    defaultHeaders: {
        "HTTP-Referer": "http://localhost:3000",
        "X-Title": "CognitiveAI",
    },
});

const MODEL = process.env.OPENROUTER_MODEL || "qwen/qwen-2.5-72b-instruct:free";

const SYSTEM_PROMPT =
    process.env.OPENROUTER_SYSTEM_PROMPT ||
    "You are a helpful, friendly, and knowledgeable AI assistant called CognitiveAI. You provide clear, concise, and accurate answers. Format code with proper markdown code blocks.";

export async function POST(request) {
    try {
        // ── Validate API key ──────────────────────────────────────
        if (!process.env.OPENROUTER_API_KEY || process.env.OPENROUTER_API_KEY === "your_openrouter_key_here") {
            return Response.json(
                {
                    error:
                        "OpenRouter API key is not configured. Please add your OPENROUTER_API_KEY to the .env.local file. Get one free at https://openrouter.ai/keys",
                },
                { status: 500 }
            );
        }

        // ── Parse body ────────────────────────────────────────────
        const body = await request.json();
        const { messages, model } = body;

        if (!messages || !Array.isArray(messages)) {
            return Response.json({ error: "Invalid messages format." }, { status: 400 });
        }

        // Use model from request body (sidebar selection) or env default
        const selectedModel = model || MODEL;

        // ── Build message list with system prompt ─────────────────
        const fullMessages = [
            { role: "system", content: SYSTEM_PROMPT },
            ...messages,
        ];

        // ── Call OpenRouter with streaming ────────────────────────
        const stream = await openrouter.chat.completions.create({
            model: selectedModel,
            messages: fullMessages,
            stream: true,
            max_tokens: 2048,
            temperature: 0.7,
        });

        // ── Stream back to the client ─────────────────────────────
        const readableStream = new ReadableStream({
            async start(controller) {
                try {
                    for await (const chunk of stream) {
                        const content = chunk.choices[0]?.delta?.content;
                        if (content) {
                            controller.enqueue(new TextEncoder().encode(content));
                        }
                    }
                } catch (err) {
                    controller.error(err);
                } finally {
                    controller.close();
                }
            },
        });

        return new Response(readableStream, {
            headers: {
                "Content-Type": "text/plain; charset=utf-8",
                "Cache-Control": "no-cache",
                "X-Accel-Buffering": "no",
            },
        });
    } catch (error) {
        console.error("[/api/chat] Error:", error);

        if (error?.status === 401) {
            return Response.json(
                { error: "Invalid OpenRouter API key. Please check your OPENROUTER_API_KEY in .env.local. Get one at https://openrouter.ai/keys" },
                { status: 401 }
            );
        }
        if (error?.status === 429) {
            return Response.json(
                { error: "OpenRouter rate limit reached. Free models have usage limits — wait a moment or try a different model." },
                { status: 429 }
            );
        }
        if (error?.status === 503) {
            return Response.json(
                { error: "Model is temporarily unavailable on OpenRouter. Please try again or switch to a different model." },
                { status: 503 }
            );
        }
        if (error?.status === 403) {
            return Response.json(
                { error: "Access denied. This model may require credits on OpenRouter. Try a free model (those ending in :free)." },
                { status: 403 }
            );
        }

        return Response.json({ error: error.message || "An unexpected error occurred." }, { status: 500 });
    }
}

import { createOpenAI } from "@ai-sdk/openai"
import {
  convertToModelMessages,
  stepCountIs,
  streamText,
  tool,
  UIMessage,
} from "ai"
import { z } from "zod"

// Allow streaming responses up to 30 seconds
export const maxDuration = 30

type ErrorResponse = {
  error: {
    type: string
    message: string
    code?: string
  }
}

function createErrorResponse(
  type: string,
  message: string,
  code?: string,
  status: number = 400
): Response {
  const errorResponse: ErrorResponse = {
    error: {
      type,
      message,
      ...(code && { code }),
    },
  }
  return new Response(JSON.stringify(errorResponse), {
    status,
    headers: {
      "Content-Type": "application/json",
    },
  })
}

export async function POST(req: Request) {
  try {
    const { messages, apiKey }: { messages: UIMessage[]; apiKey?: string } =
      await req.json()

    if (!apiKey) {
      return createErrorResponse(
        "missing_api_key",
        "OpenAI API key is required. Please configure your API key to use this demo.",
        "MISSING_API_KEY",
        401
      )
    }

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return createErrorResponse(
        "invalid_request",
        "Messages are required and must be a non-empty array.",
        "INVALID_MESSAGES",
        400
      )
    }

    const openai = createOpenAI({ apiKey })

    try {
      const result = streamText({
        model: openai("gpt-4.1-nano"),
        system:
          "You are a helpful assistant with access to tools. Use the getCurrentDate tool when users ask about dates, time, or current information. You are also able to use the getTime tool to get the current time in a specific timezone.",
        messages: convertToModelMessages(messages),
        stopWhen: stepCountIs(5),
        tools: {
          getTime: tool({
            description: "Get the current time in a specific timezone",
            inputSchema: z.object({
              timezone: z
                .string()
                .describe("A valid IANA timezone, e.g. 'Europe/Paris'"),
            }),
            execute: async ({ timezone }) => {
              try {
                const now = new Date()
                const time = now.toLocaleString("en-US", {
                  timeZone: timezone,
                  hour: "2-digit",
                  minute: "2-digit",
                  second: "2-digit",
                  hour12: false,
                })

                return { time, timezone }
              } catch {
                return { error: "Invalid timezone format." }
              }
            },
          }),
          getCurrentDate: tool({
            description:
              "Get the current date and time with timezone information",
            inputSchema: z.object({}),
            execute: async () => {
              const now = new Date()
              return {
                timestamp: now.getTime(),
                iso: now.toISOString(),
                local: now.toLocaleString("en-US", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                  second: "2-digit",
                  timeZoneName: "short",
                }),
                timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
                utc: now.toUTCString(),
              }
            },
          }),
        },
        onError: ({ error }) => {
          console.error("Stream error:", error)
        },
      })

      return result.toUIMessageStreamResponse()
    } catch (apiError: any) {
      const errorMessage = apiError?.message || "An unexpected error occurred"
      const errorType = apiError?.statusCode
        ? `api_error_${apiError.statusCode}`
        : "api_error"

      if (
        apiError?.statusCode === 401 ||
        errorMessage.includes("Unauthorized")
      ) {
        return createErrorResponse(
          "invalid_api_key",
          "Invalid API key. Please check your OpenAI API key and try again.",
          "INVALID_API_KEY",
          401
        )
      }

      if (
        apiError?.statusCode === 429 ||
        errorMessage.includes("rate limit")
      ) {
        return createErrorResponse(
          "rate_limit_exceeded",
          "Rate limit exceeded. Please wait a moment and try again.",
          "RATE_LIMIT_EXCEEDED",
          429
        )
      }

      if (
        apiError?.statusCode === 403 ||
        errorMessage.includes("quota")
      ) {
        return createErrorResponse(
          "quota_exceeded",
          "API quota exceeded. Please check your OpenAI billing settings.",
          "QUOTA_EXCEEDED",
          403
        )
      }

      if (
        apiError?.statusCode === 404 ||
        errorMessage.includes("model not found")
      ) {
        return createErrorResponse(
          "model_not_found",
          "The specified model is not available. Please try a different model.",
          "MODEL_NOT_FOUND",
          404
        )
      }

      return createErrorResponse(
        errorType,
        `API Error: ${errorMessage}`,
        apiError?.statusCode?.toString(),
        500
      )
    }
  } catch (parseError: any) {
    return createErrorResponse(
      "invalid_request",
      "Invalid request format. Please check your request body.",
      "INVALID_REQUEST",
      400
    )
  }
}

"use client"

import {
  PromptInput,
  PromptInputAction,
  PromptInputActions,
  PromptInputTextarea,
} from "@/components/prompt-kit/prompt-input"
import { Button } from "@/components/ui/button"
import { ArrowUp, Square, Plus, Paperclip, Mic, MoreHorizontal } from "lucide-react"
import { useState } from "react"

export function PromptInputEdgeCases() {
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [showMultipleActions, setShowMultipleActions] = useState(true)

  const handleSubmit = () => {
    if (!input.trim()) return
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      setInput("")
    }, 2000)
  }

  return (
    <div className="flex w-full max-w-(--breakpoint-md) flex-col gap-6">
      <div>
        <div className="mb-2 flex items-center justify-between">
          <p className="text-muted-foreground text-sm">Empty input (button disabled):</p>
        </div>
        <PromptInput
          value=""
          onValueChange={() => {}}
          isLoading={false}
          onSubmit={() => {}}
          className="w-full"
        >
          <PromptInputTextarea placeholder="Type something to enable the send button..." />
          <PromptInputActions className="justify-end pt-2">
            <PromptInputAction tooltip="Send message">
              <Button
                variant="default"
                size="icon"
                className="h-8 w-8 rounded-full"
                disabled={true}
              >
                <ArrowUp className="size-5" />
              </Button>
            </PromptInputAction>
          </PromptInputActions>
        </PromptInput>
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <p className="text-muted-foreground text-sm">Whitespace-only input (button disabled):</p>
        </div>
        <PromptInput
          value="   "
          onValueChange={() => {}}
          isLoading={false}
          onSubmit={() => {}}
          className="w-full"
        >
          <PromptInputTextarea placeholder="Only whitespace..." />
          <PromptInputActions className="justify-end pt-2">
            <PromptInputAction tooltip="Send message">
              <Button
                variant="default"
                size="icon"
                className="h-8 w-8 rounded-full"
                disabled={true}
              >
                <ArrowUp className="size-5" />
              </Button>
            </PromptInputAction>
          </PromptInputActions>
        </PromptInput>
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <p className="text-muted-foreground text-sm">Valid input (button enabled):</p>
        </div>
        <PromptInput
          value="Hello, this is a valid message"
          onValueChange={() => {}}
          isLoading={false}
          onSubmit={() => {}}
          className="w-full"
        >
          <PromptInputTextarea placeholder="Type something..." />
          <PromptInputActions className="justify-end pt-2">
            <PromptInputAction tooltip="Send message">
              <Button
                variant="default"
                size="icon"
                className="h-8 w-8 rounded-full"
              >
                <ArrowUp className="size-5" />
              </Button>
            </PromptInputAction>
          </PromptInputActions>
        </PromptInput>
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <p className="text-muted-foreground text-sm">Multiple actions with tooltips:</p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowMultipleActions(!showMultipleActions)}
          >
            {showMultipleActions ? "Hide" : "Show"} actions
          </Button>
        </div>
        <PromptInput
          value={input}
          onValueChange={setInput}
          isLoading={isLoading}
          onSubmit={handleSubmit}
          className="w-full"
        >
          <PromptInputTextarea placeholder="Try hovering over the buttons to see tooltips..." />
          <PromptInputActions className="flex w-full items-center justify-between gap-2 pt-2">
            {showMultipleActions && (
              <div className="flex items-center gap-2">
                <PromptInputAction tooltip="Attach files">
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8 rounded-full"
                  >
                    <Paperclip className="size-4" />
                  </Button>
                </PromptInputAction>
                <PromptInputAction tooltip="Voice input">
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8 rounded-full"
                  >
                    <Mic className="size-4" />
                  </Button>
                </PromptInputAction>
                <PromptInputAction tooltip="More options">
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8 rounded-full"
                  >
                    <MoreHorizontal className="size-4" />
                  </Button>
                </PromptInputAction>
              </div>
            )}
            <div className="flex items-center gap-2">
              <PromptInputAction
                tooltip={isLoading ? "Stop generation" : input.trim() ? "Send message" : "Type something first"}
              >
                <Button
                  variant="default"
                  size="icon"
                  className="h-8 w-8 rounded-full"
                  onClick={handleSubmit}
                  disabled={!input.trim() || isLoading}
                >
                  {isLoading ? (
                    <Square className="size-5 fill-current" />
                  ) : (
                    <ArrowUp className="size-5" />
                  )}
                </Button>
              </PromptInputAction>
            </div>
          </PromptInputActions>
        </PromptInput>
      </div>

      <div>
        <p className="text-muted-foreground mb-2 text-sm">Submit behavior (Enter vs Shift+Enter):</p>
        <div className="text-muted-foreground rounded-lg border p-4 text-sm">
          <p><strong>Enter:</strong> Submits the message (when not disabled/loading)</p>
          <p><strong>Shift + Enter:</strong> Creates a new line</p>
          <p><strong>Disabled/Loading:</strong> Enter does nothing, Shift+Enter still works for new lines</p>
        </div>
      </div>
    </div>
  )
}

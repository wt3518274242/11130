"use client"

import {
  PromptInput,
  PromptInputAction,
  PromptInputActions,
  PromptInputTextarea,
} from "@/components/prompt-kit/prompt-input"
import { Button } from "@/components/ui/button"
import { ArrowUp, Square } from "lucide-react"
import { useState } from "react"

export function PromptInputStates() {
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isDisabled, setIsDisabled] = useState(false)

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
          <p className="text-muted-foreground text-sm">Interactive demo with states:</p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsDisabled(!isDisabled)}
          >
            {isDisabled ? "Enable" : "Disable"}
          </Button>
        </div>
        <PromptInput
          value={input}
          onValueChange={setInput}
          isLoading={isLoading}
          onSubmit={handleSubmit}
          disabled={isDisabled}
          className="w-full"
        >
          <PromptInputTextarea placeholder="Type something and press Enter..." />
          <PromptInputActions className="justify-end pt-2">
            <PromptInputAction
              tooltip={isLoading ? "Stop generation" : isDisabled ? "Input disabled" : "Send message"}
            >
              <Button
                variant="default"
                size="icon"
                className="h-8 w-8 rounded-full"
                onClick={handleSubmit}
                disabled={!input.trim() || isLoading || isDisabled}
              >
                {isLoading ? (
                  <Square className="size-5 fill-current" />
                ) : (
                  <ArrowUp className="size-5" />
                )}
              </Button>
            </PromptInputAction>
          </PromptInputActions>
        </PromptInput>
      </div>

      <div>
        <p className="text-muted-foreground mb-2 text-sm">Loading state:</p>
        <PromptInput
          value="Sending this message..."
          onValueChange={() => {}}
          isLoading={true}
          onSubmit={() => {}}
          className="w-full"
        >
          <PromptInputTextarea placeholder="Loading..." />
          <PromptInputActions className="justify-end pt-2">
            <PromptInputAction tooltip="Stop generation">
              <Button
                variant="default"
                size="icon"
                className="h-8 w-8 rounded-full"
              >
                <Square className="size-5 fill-current" />
              </Button>
            </PromptInputAction>
          </PromptInputActions>
        </PromptInput>
      </div>

      <div>
        <p className="text-muted-foreground mb-2 text-sm">Disabled state:</p>
        <PromptInput
          value="This input is disabled"
          onValueChange={() => {}}
          isLoading={false}
          onSubmit={() => {}}
          disabled={true}
          className="w-full"
        >
          <PromptInputTextarea placeholder="Disabled..." />
          <PromptInputActions className="justify-end pt-2">
            <PromptInputAction tooltip="Input disabled">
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
    </div>
  )
}

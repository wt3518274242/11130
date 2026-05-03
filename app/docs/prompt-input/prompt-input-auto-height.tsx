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

const longText = `This is a demonstration of the auto-height feature. As you type more content, the textarea will automatically expand to fit the content.

Try typing multiple lines to see how the height adjusts. The textarea will grow until it reaches the maxHeight limit, then it will show a scrollbar.

This is line 3.
This is line 4.
This is line 5.
This is line 6.
This is line 7.
This is line 8.
This is line 9.
This is line 10.`

export function PromptInputAutoHeight() {
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [maxHeight, setMaxHeight] = useState(240)

  const handleSubmit = () => {
    if (!input.trim()) return
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      setInput("")
    }, 2000)
  }

  const fillLongText = () => {
    setInput(longText)
  }

  return (
    <div className="flex w-full max-w-(--breakpoint-md) flex-col gap-6">
      <div>
        <div className="mb-2 flex items-center justify-between">
          <p className="text-muted-foreground text-sm">Auto-height demo:</p>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={fillLongText}
            >
              Fill long text
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setInput("")}
            >
              Clear
            </Button>
          </div>
        </div>
        <PromptInput
          value={input}
          onValueChange={setInput}
          isLoading={isLoading}
          onSubmit={handleSubmit}
          maxHeight={maxHeight}
          minHeight={60}
          className="w-full"
        >
          <PromptInputTextarea placeholder="Type something with multiple lines to see auto-height in action... (Use Shift+Enter for new lines)" />
          <PromptInputActions className="justify-end pt-2">
            <PromptInputAction
              tooltip={isLoading ? "Stop generation" : "Send message"}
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
          </PromptInputActions>
        </PromptInput>
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <p className="text-muted-foreground text-sm">Custom maxHeight ({maxHeight}px):</p>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setMaxHeight(120)}
            >
              120px
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setMaxHeight(240)}
            >
              240px
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setMaxHeight(400)}
            >
              400px
            </Button>
          </div>
        </div>
        <PromptInput
          value={longText}
          onValueChange={() => {}}
          isLoading={false}
          onSubmit={() => {}}
          maxHeight={maxHeight}
          className="w-full"
        >
          <PromptInputTextarea placeholder="This shows different maxHeight values..." />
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
        <p className="text-muted-foreground mb-2 text-sm">With disableAutosize:</p>
        <PromptInput
          value="This textarea has auto-height disabled. Notice how it doesn't expand when content exceeds the initial height."
          onValueChange={() => {}}
          isLoading={false}
          onSubmit={() => {}}
          className="w-full"
        >
          <PromptInputTextarea
            placeholder="Auto-height disabled..."
            disableAutosize={true}
            className="min-h-[80px]"
          />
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
    </div>
  )
}

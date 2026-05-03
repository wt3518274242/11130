"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { apiKeyManager, useApiKey } from "@/hooks/use-api-key"
import { useEffect, useState } from "react"

export function getOpenAIApiKey(): string | null {
  return apiKeyManager.getApiKey()
}

function maskApiKey(apiKey: string | null) {
  if (!apiKey) return ""
  return apiKey.slice(0, 4) + "..." + apiKey.slice(-4)
}

export function InputByok() {
  const { apiKey, hasApiKey, saveApiKey, deleteApiKey } = useApiKey()
  const [inputValue, setInputValue] = useState("")
  const [isEditing, setIsEditing] = useState(false)

  useEffect(() => {
    if (!isEditing) {
      if (apiKey) {
        setInputValue(maskApiKey(apiKey))
      } else {
        setInputValue("")
      }
    }
  }, [apiKey, isEditing])

  const handleSave = () => {
    if (inputValue.trim()) {
      saveApiKey(inputValue.trim())
      setIsEditing(false)
    }
  }

  const handleDelete = () => {
    deleteApiKey()
    setInputValue("")
    setIsEditing(false)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value)
    setIsEditing(true)
  }

  return (
    <div className="relative flex items-center gap-2">
      <div className="relative w-full max-w-xs">
        <Input
          placeholder="OPENAI_API_KEY"
          value={inputValue}
          onChange={handleInputChange}
        />
        {inputValue && (
          <div className="absolute top-[2px] right-0.5">
            <Button
              size="sm"
              onClick={handleSave}
              className="bg-primary text-primary-foreground relative h-8 rounded-[6px]"
            >
              Save
            </Button>
          </div>
        )}
      </div>
      {hasApiKey && (
        <div className="">
          <Button
            size="sm"
            onClick={handleDelete}
            className="h-8 rounded-[6px]"
            variant="destructive"
          >
            Delete
          </Button>
        </div>
      )}
    </div>
  )
}

"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Check } from "lucide-react"

interface Option {
  id: string
  label: string
  description?: string
}

interface CustomizerStepProps {
  step: number
  title: string
  description: string
  options: Option[]
  selected: string | string[]
  onSelect: (value: string | string[]) => void
  multiSelect?: boolean
}

export default function CustomizerStep({
  step,
  title,
  description,
  options,
  selected,
  onSelect,
  multiSelect = false,
}: CustomizerStepProps) {
  const handleClick = (id: string) => {
    if (multiSelect) {
      const selectedArray = Array.isArray(selected) ? selected : []
      if (selectedArray.includes(id)) {
        onSelect(selectedArray.filter((s) => s !== id))
      } else {
        onSelect([...selectedArray, id])
      }
    } else {
      onSelect(id)
    }
  }

  return (
    <Card>
      <CardHeader className="bg-gradient-to-r from-orange-50 to-amber-50 border-b">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">
            {step}
          </div>
          <div>
            <CardTitle>{title}</CardTitle>
            <CardDescription>{description}</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {options.map((option) => {
            const isSelected = Array.isArray(selected) ? selected.includes(option.id) : selected === option.id

            return (
              <button
                key={option.id}
                onClick={() => handleClick(option.id)}
                className={`p-4 rounded-lg border-2 transition-all text-left ${
                  isSelected ? "border-primary bg-primary/5" : "border-border hover:border-primary/50 hover:bg-muted/50"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-medium text-sm">{option.label}</p>
                    {option.description && <p className="text-xs text-muted-foreground mt-1">{option.description}</p>}
                  </div>
                  {isSelected && <Check className="w-5 h-5 text-primary flex-shrink-0 mt-1" />}
                </div>
              </button>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}

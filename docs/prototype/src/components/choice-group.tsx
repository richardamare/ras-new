import type { ReactNode } from "react"

import { Button } from "~/components/ui/button"

type Choice<Value extends string> = { value: Value; label: string; icon?: ReactNode }

type ChoiceGroupProps<Value extends string> = {
  label: string
  value: Value | undefined
  choices: readonly Choice<Value>[]
  onChange: (value: Value) => void
}

export const ChoiceGroup = <Value extends string>(props: ChoiceGroupProps<Value>) => (
  <fieldset className="flex shrink-0 gap-0.5 rounded-lg bg-secondary p-0.5">
    <legend className="sr-only">{props.label}</legend>
    {props.choices.map((choice) => (
      <Button
        key={choice.value}
        size="sm"
        variant="quiet"
        title={choice.label}
        className="gap-1.5 rounded-lg px-2.5 aria-pressed:bg-card aria-pressed:text-primary aria-pressed:shadow-sm max-sm:px-2"
        aria-pressed={choice.value === props.value}
        onClick={() => props.onChange(choice.value)}
      >
        {choice.icon}
        <span className="max-sm:sr-only">{choice.label}</span>
      </Button>
    ))}
  </fieldset>
)

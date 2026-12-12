import type { ComponentProps } from "react"

import { Button } from "~/components/ui/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "~/components/ui/tooltip"

type IconButtonProps = Omit<ComponentProps<typeof Button>, "size" | "aria-label" | "title"> & {
  label: string
  size?: "icon" | "icon-sm" | "icon-xs"
}

export const IconButton = (props: IconButtonProps) => {
  const { label, variant = "ghost", size = "icon", children, ...rest } = props

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant={variant} size={size} aria-label={label} {...rest}>
          {children}
        </Button>
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  )
}

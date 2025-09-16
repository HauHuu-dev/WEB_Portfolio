import { cn } from "@/lib/utils"

export const Skill = ({className, ...props}) => {
    return (
    <span
      className={cn(
        "inline-flex items-center rounded-lg border bg-muted/50 px-1.5 py-0.5 font-mono text-xs text-muted-foreground",
        className
      )}
      {...props}
    />
    )
}
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const appTextVariants = cva("", {
    variants: {
        variant: {
            displayLarge: "text-2xl md:text-3xl lg:text-5xl font-bold tracking-tight leading-[1.1]",
            h1: "text-xl md:text-2xl lg:text-3xl font-bold tracking-tight leading-tight",
            h2: "text-lg md:text-xl lg:text-2xl font-bold tracking-tight leading-tight",
            body: "text-sm lg:text-lg font-normal leading-relaxed",
            caption: "text-xs lg:text-sm font-normal text-muted-foreground",
            label: "text-xs lg:text-sm font-medium leading-none",
        },
    },
    defaultVariants: {
        variant: "body",
    },
})

const defaultElement: Record<
    NonNullable<VariantProps<typeof appTextVariants>["variant"]>,
    React.ElementType
> = {
    displayLarge: "h1",
    h1: "h1",
    h2: "h2",
    body: "p",
    caption: "p",
    label: "p",
}

export interface AppTextProps
    extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof appTextVariants> {
    as?: React.ElementType
}

const AppText = React.forwardRef<HTMLElement, AppTextProps>(
    ({ className, variant, as, ...props }, ref) => {
        const Comp = as ?? defaultElement[variant ?? "body"]
        return (
            <Comp
                ref={ref}
                className={cn(appTextVariants({ variant }), className)}
                {...props}
            />
        )
    }
)
AppText.displayName = "AppText"

export { AppText, appTextVariants }
"use client"

import {
    CircleCheckIcon,
    InfoIcon,
    Loader2Icon,
    OctagonXIcon,
    TriangleAlertIcon,
} from "lucide-react"
import { useTheme } from "next-themes"
import { Toaster as Sonner, type ToasterProps } from "sonner"

const Toaster = ({ ...props }: ToasterProps) => {
    const { theme = "light" } = useTheme()

    return (
        <Sonner
            position="top-right"
            theme={theme as ToasterProps["theme"]}
            toastOptions={{
                classNames: {
                    toast:
                        "rounded-2xl border border-border bg-[hsl(var(--popover))] text-[hsl(var(--popover-foreground))] backdrop-blur-md shadow-lg",
                    title: "font-medium",
                    description: "text-muted-foreground",
                },
            }}
        />

    )
}

export { Toaster }

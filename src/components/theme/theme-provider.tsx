"use client"

import { ThemeProvider as NextThemesProvider, ThemeProviderProps } from "next-themes"
import Header from "../layout/header"
import { cn } from "@/lib/utils"

interface ExtendedThemeProviderProps extends ThemeProviderProps{
    containerClassName?: string
}

export function ThemeProvider({
  children,
  containerClassName,
  ...props
}: ExtendedThemeProviderProps) {
  return <NextThemesProvider attribute="class" {...props}>
     <div className="flex flex-col min-h-screen bg-background text-foreground">
        <Header />
        <main className={cn("container mx-auto px-4 flex-1", containerClassName)}>
          {children}
        </main>
        {/* Footer component */}
      </div>
    </NextThemesProvider>
}
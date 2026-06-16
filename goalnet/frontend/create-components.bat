@echo off

mkdir components\providers 2>nul
mkdir components\ui 2>nul
mkdir lib 2>nul

echo Creating query-provider.tsx...
(
echo 'use client';
echo.
echo import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
echo import { useState } from 'react';
echo.
echo export function QueryProvider({ children }: { children: React.ReactNode }) {
echo   const [queryClient] = useState(() => new QueryClient());
echo.
echo   return (
echo     ^<QueryClientProvider client={queryClient}^>
echo       {children}
echo     ^</QueryClientProvider^>
echo   );
echo }
) > components\providers\query-provider.tsx

echo Creating utils.ts...
(
echo import { type ClassValue, clsx } from "clsx"
echo import { twMerge } from "tailwind-merge"
echo.
echo export function cn(...inputs: ClassValue[]) {
echo   return twMerge(clsx(inputs))
echo }
) > lib\utils.ts

echo Creating progress.tsx...
(
echo "use client"
echo.
echo import * as React from "react"
echo import * as ProgressPrimitive from "@radix-ui/react-progress"
echo.
echo import { cn } from "@/lib/utils"
echo.
echo const Progress = React.forwardRef^<
echo   React.ElementRef^<typeof ProgressPrimitive.Root^>,
echo   React.ComponentPropsWithoutRef^<typeof ProgressPrimitive.Root^>
echo ^>(({ className, value, ...props }, ref) => ^(
echo   ^<ProgressPrimitive.Root
echo     ref={ref}
echo     className={cn(
echo       "relative h-4 w-full overflow-hidden rounded-full bg-secondary",
echo       className
echo     )}
echo     {...props}
echo   ^>
echo     ^<ProgressPrimitive.Indicator
echo       className="h-full w-full flex-1 bg-primary transition-all"
echo       style={{ transform: `translateX(-${100 - (value || 0)}%)` }}
echo     /^>
echo   ^</ProgressPrimitive.Root^>
echo ^))
echo Progress.displayName = ProgressPrimitive.Root.displayName
echo.
echo export { Progress }
) > components\ui\progress.tsx

echo Creating checkbox.tsx...
(
echo "use client"
echo.
echo import * as React from "react"
echo import * as CheckboxPrimitive from "@radix-ui/react-checkbox"
echo import { Check } from "lucide-react"
echo.
echo import { cn } from "@/lib/utils"
echo.
echo const Checkbox = React.forwardRef^<
echo   React.ElementRef^<typeof CheckboxPrimitive.Root^>,
echo   React.ComponentPropsWithoutRef^<typeof CheckboxPrimitive.Root^>
echo ^>(({ className, ...props }, ref) => ^(
echo   ^<CheckboxPrimitive.Root
echo     ref={ref}
echo     className={cn(
echo       "peer h-4 w-4 shrink-0 rounded-sm border border-primary ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground",
echo       className
echo     )}
echo     {...props}
echo   ^>
echo     ^<CheckboxPrimitive.Indicator
echo       className={cn("flex items-center justify-center text-current")}
echo     ^>
echo       ^<Check className="h-4 w-4" /^>
echo     ^</CheckboxPrimitive.Indicator^>
echo   ^</CheckboxPrimitive.Root^>
echo ^))
echo Checkbox.displayName = CheckboxPrimitive.Root.displayName
echo.
echo export { Checkbox }
) > components\ui\checkbox.tsx

echo Done!
pause
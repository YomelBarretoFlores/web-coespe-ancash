import React from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary";
    className?: string;
    children: React.ReactNode;
    href?: string;
}

const CornerBracket = ({ className }: { className?: string }) => (
    <svg
        viewBox="0 0 10 10"
        className={cn("absolute w-3 h-3 pointer-events-none", className)}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
    >
        <path
            d="M1 9V1H9"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="square"
        />
    </svg>
);

export function Button({
    variant = "primary",
    className,
    children,
    href,
    ...props
}: ButtonProps) {
    const baseStyles =
        "relative inline-flex items-center justify-center px-6 py-3 text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";

    const variants = {
        primary: "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-600",
        secondary: "bg-white text-gray-900 border border-gray-200 hover:bg-gray-50 focus:ring-gray-200",
    };

    // Bracket colors need to contrast with the button or be specific
    // For primary button (blue), brackets should probably be blue but outside? 
    // Looking at the reference image, the brackets are blue and OUTSIDE the blue button for the primary one.
    // Actually, in the image, the user showed:
    // "Start Building" (Blue button) -> has blue brackets outside the corners? 
    // No, looking closely at "Start Building", the brackets are blue and offset from the button.
    // "Get a Demo" (White button) -> has black/dark brackets offset.

    const bracketColor = variant === "primary" ? "text-blue-600" : "text-gray-900";

    const Component = href ? "a" : "button";

    return (
        <div className="relative inline-block group">
            {/* Top Left */}
            <CornerBracket className={cn("top-[-6px] left-[-6px]", bracketColor)} />
            {/* Top Right */}
            <CornerBracket className={cn("top-[-6px] right-[-6px] rotate-90", bracketColor)} />
            {/* Bottom Right */}
            <CornerBracket className={cn("bottom-[-6px] right-[-6px] rotate-180", bracketColor)} />
            {/* Bottom Left */}
            <CornerBracket className={cn("bottom-[-6px] left-[-6px] -rotate-90", bracketColor)} />

            <Component
                href={href}
                className={cn(baseStyles, variants[variant], "rounded-none", className)}
                {...(props as any)}
            >
                {children}
            </Component>
        </div>
    );
}

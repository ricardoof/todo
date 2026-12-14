import { cva, type VariantProps } from "class-variance-authority";
import React from "react";


export const conteinerVariants = cva("mx-auto", {
    variants: {
        size: {
            md: "max-w-126 px-2"
        }
    },
    defaultVariants: {
        size: "md"
    }
});

interface ContainerProps extends VariantProps<typeof conteinerVariants>,
    React.ComponentProps<"div"> {
    as?: keyof React.JSX.IntrinsicElements;
}

export default function Container({
    as = "div",
    children,
    className,
    ...props
}: ContainerProps) {
    return React.createElement(
        as,
        {
            className: conteinerVariants({ size: "md", className }),
            ...props
        },
        children
    );
}
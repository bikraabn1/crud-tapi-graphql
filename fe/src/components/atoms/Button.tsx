import { BaseButton } from "@radix-ui/themes/components/_internal/base-button"
import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from "react"

type ButtonElement = ComponentRef<typeof BaseButton>
interface ButtonProps extends ComponentPropsWithoutRef<typeof BaseButton>{}

export const Button = forwardRef<ButtonElement, ButtonProps>(
    ({...props}, forwardedRef) => (
        <BaseButton {...props} ref={forwardedRef} className={props.className}/>
    )
)

Button.displayName = 'Button'

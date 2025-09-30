import { TextField } from '@radix-ui/themes'
import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from 'react'

type InputElement = ComponentRef<typeof TextField.Root>
interface InputProps extends ComponentPropsWithoutRef<typeof TextField.Root>{}

const Input = forwardRef<InputElement, InputProps>((props, ref) => {
  return (
    <TextField.Root {...props} ref={ref}/>
  )
})

export default Input
import { zodResolver } from "@hookform/resolvers/zod";
import { Cross2Icon } from "@radix-ui/react-icons";
import { Flex } from "@radix-ui/themes";
import { useMutation } from "@tanstack/react-query";
import { Dialog } from "radix-ui";
import { useState } from "react";
import { useForm } from "react-hook-form";
import z from "zod";
import { UPDATE_BOOK } from "../../graphql/mutation/addBook";
import { graphQLClient } from "../../lib/graphql-client";
import { queryClient } from "../../main";
import type { Book } from "../../types/book";
import Input from "../atoms/Input";

interface DialogProps {
    children: React.ReactNode,
    initialValue: Book
}

const formSchema = z.object({
    title: z.string().min(1, { message: 'Title Required' }),
    author: z.string().min(1, { message: 'Author Required' })
})

export type FormValues = z.infer<typeof formSchema>

const DialogDemo = ({ children, initialValue }: DialogProps) => {
    const [open, setOpen] = useState<boolean>(false)
    const { register, handleSubmit, reset } = useForm<FormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            title: initialValue.title,
            author: initialValue.author
        }
    })

    const udpateMutationBook = useMutation({
        mutationKey: ['updateBook'],
        mutationFn: async (variables: FormValues) => {
            const response = await graphQLClient.request(UPDATE_BOOK, { id: initialValue.id, ...variables })
            console.log(response)
            return response
        },
        onSuccess: () => {
            console.log('buku berhasil di udpate')
            queryClient.invalidateQueries({ queryKey: ['books'] })
            setOpen(false)
            reset()
        }
    })

    const onEdit = handleSubmit((data) => udpateMutationBook.mutate(data))

    return (
        <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger asChild>
                {children}
            </Dialog.Trigger>
            <Dialog.Portal>
                <Dialog.Overlay className="DialogOverlay" />
                <Dialog.Content className="DialogContent">
                    <Dialog.Title className="DialogTitle">Edit Book</Dialog.Title>
                    <Dialog.Description className="DialogDescription">
                        Make changes to your profile here. Click save when you're done.
                    </Dialog.Description>
                    <form onSubmit={onEdit}>
                        <Flex width={'100%'} height={'100%'} gap={"3"} direction={'column'}>
                            <Input style={{ width: '100%' }} placeholder='Title' {...register("title")} required />
                            <Input style={{ width: '100%' }} placeholder='Author' {...register("author")} required />
                            <button className="Button green">Save changes</button>
                        </Flex>
                    </form>
                    <Dialog.Close asChild>
                        <button className="IconButton" aria-label="Close">
                            <Cross2Icon />
                        </button>
                    </Dialog.Close>
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    );
}

export default DialogDemo;

import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Flex } from '@radix-ui/themes';
import { useMutation } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import z from 'zod';
import { ADD_BOOK } from '../../graphql/mutation/addBook';
import { graphQLClient } from '../../lib/graphql-client';
import { queryClient } from '../../main';
import Input from '../atoms/Input';

const formSchema = z.object({
    title: z.string().min(1, { message: 'Title Required' }),
    author: z.string().min(1, { message: 'Author Required' })
})

export type FormValues = z.infer<typeof formSchema>

const Form = () => {
    const { register, handleSubmit, reset } = useForm<FormValues>({
        resolver: zodResolver(formSchema)
    })

    const addBookMutation = useMutation({
        mutationKey: ['addBook'],
        mutationFn: async (variables: FormValues) => {
            const response = await graphQLClient.request(ADD_BOOK, variables)
            console.log(response)
            return response
        },
        onSuccess: () => {
            console.log('buku berhasil didapatkan')
            queryClient.invalidateQueries({ queryKey: ['books'] })
            reset()
        }
    })


    const onSubmit = handleSubmit((data) => {
        console.log(data)
        addBookMutation.mutate(data)
    })
    return (
        <form onSubmit={onSubmit}>
            <Flex width={'100%'} height={'100%'} gap={"3"} direction={'column'}>
                <Input style={{ width: '100%' }} placeholder='Title' {...register("title")} required />
                <Input style={{ width: '100%' }} placeholder='Author' {...register("author")} required />
                <Button
                    style={{
                        backgroundColor: 'var(--mauve-12)',
                        color: 'var(--mauve-1)'
                    }}
                    className='button-add'
                    type='submit'
                >Add</Button>
            </Flex>
        </form>
    )
}

export default Form
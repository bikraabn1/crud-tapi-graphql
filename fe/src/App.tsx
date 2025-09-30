import { Box, Button, Flex, Grid } from "@radix-ui/themes"
import { useMutation, useQuery } from "@tanstack/react-query"
import { createColumnHelper } from "@tanstack/react-table"
import AlertDialogCustom from "./components/organized/AlertDialog"
import DialogDemo from "./components/organized/Dialog"
import Form, { type FormValues } from "./components/organized/Form"
import DataTable from "./components/organized/Table"
import { DELETE_BOOK } from "./graphql/mutation/addBook"
import { GET_BOOKS } from "./graphql/query/getBook"
import { graphQLClient } from "./lib/graphql-client"
import { queryClient } from "./main"
import type { Book } from "./types/book"


function App() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['books'],
    queryFn: async () => {
      const response = await graphQLClient.request<{ books: Book[] }>(GET_BOOKS)
      return response
    }
  })

  const deleteMutationBook = useMutation({
    mutationKey: ['deleteBook'],
    mutationFn: async (variables: FormValues) => {
      const response = await graphQLClient.request(DELETE_BOOK, variables)
      console.log(response)
      return response
    },
    onSuccess: () => {
      console.log('buku berhasil diedit')
      queryClient.invalidateQueries({ queryKey: ['books'] })
    }
  })

  if (isLoading) {
    return <div style={{ width: '100%', height: '100%' }}>Loading...</div>
  }

  if (isError) {
    console.error(error.message)
  }

  const onDelete = (payload: Book) => {
    deleteMutationBook.mutate(payload)
  }

  const columnHelper = createColumnHelper<Book>()

  const columns = [
    columnHelper.accessor('title', {
      header: 'Judul Buku',
      cell: info => info.getValue(),
    }),
    columnHelper.accessor('author', {
      header: 'Penulis',
      cell: info => info.getValue(),
    }),
    columnHelper.display({
      id: 'actions',
      header: 'Aksi',
      cell: props => (
        <Flex gap={"3"}>
          <AlertDialogCustom onConfirm={() => onDelete(props?.row?.original)}>
            <Button
              style={{
                backgroundColor: 'var(--mauve-12)',
                color: 'var(--mauve-1)'
              }}
              className='button-delete'>Delete</Button>
          </AlertDialogCustom>

          <DialogDemo initialValue={props?.row?.original}>
            <Button
              style={{
                backgroundColor: 'var(--mauve-12)',
                color: 'var(--mauve-1)'
              }}
              className='button-edit'>Edit</Button>
          </DialogDemo >
        </Flex>
      ),
    }),
  ];
  return (
    <Grid columns={"14"} width={"100vw"} rows={"repeat(100vh)"}>
      <Box gridColumn="span 10" gridColumnStart={"2"} gridColumnEnd={"13"} style={{ padding: 16 }}>
        <Flex direction={'column'} gap={"5"}>
          <Form />
          <DataTable data={data?.books ?? []} columns={columns} />
        </Flex>
      </Box>
    </Grid>
  )
}

export default App

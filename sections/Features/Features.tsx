import Table from "@/components/Table/Table";
import TableData from "@/components/Table/TableData";
import TableHead from "@/components/Table/TableHead";
import TableRow from "@/components/Table/TableRow";
import { Stack } from "@/layouts/Stack";


function Features() {

  return (
    <Stack className='lg:px-16 px-4 py-24 items-center justify-center bg-white'>
        <div className='flex flex-col gap-12 items-center justify-center'>
            <h1 className='text-5xl font-bold lg:text-center text-start'>Plans</h1>
        </div>
        <Table className='w-full my-24'>
          <TableRow>
            <TableHead className='lg:text-base text-sm'>
              Feature
            </TableHead>
            <TableHead className='lg:text-base text-sm'>
              Starter
            </TableHead>
            <TableHead className='lg:text-base text-sm'>
              Growth
            </TableHead>
          </TableRow>
          <TableRow className='border-b border-x border-neutral-100'>
            <TableData>
              Lorem ipsum
            </TableData>
            <TableData>
              Yes
            </TableData>
            <TableData>
              Yes
            </TableData>
          </TableRow>
          <TableRow className='border-b border-x border-neutral-100'>
            <TableData>
              Lorem ipsum
            </TableData>
            <TableData>
              -
            </TableData>
            <TableData>
              Yes
            </TableData>
          </TableRow>
          <TableRow className='border-b border-x border-neutral-100'>
            <TableData>
              Lorem ipsum
            </TableData>
            <TableData>
              -
            </TableData>
            <TableData>
              Yes
            </TableData>
          </TableRow>
          <TableRow className='border-b border-x border-neutral-100'>
            <TableData>
              Lorem ipsum
            </TableData>
            <TableData>
              Yes
            </TableData>
            <TableData>
              Yes
            </TableData>
          </TableRow>
          <TableRow className='border-b border-x border-neutral-100'>
            <TableData>
              Lorem ipsum
            </TableData>
            <TableData>
              Starter
            </TableData>
            <TableData>
              Growth
            </TableData>
          </TableRow>
        </Table>
    </Stack>    
  );
}

export default Features;
import { Grid } from "@/layouts/Grid";
import { Stack } from "@/layouts/Stack";


function Ourvalues() {
  return (
     <Stack className='lg:px-16 px-4 py-24 gap-20'>
        <Stack className='gap-6 items-start justify-start'>
            <h3 className='text-4xl font-bold w-full'>Our Values</h3>
        </Stack>
        <Grid rows={2} cols={2} className='gap-12 items-start justify-start'>
            <Stack className='gap-6 items-start justify-start'>
                <p className='text-lg font-semibold'>Lorem ipsum dolor</p>
                <p className='text-lg font-normal'>Lorem ipsum dolor sit amet consectetur, elit. Autem iusto quos possimus commodi in porro.</p>
            </Stack> 
            <Stack className='gap-6 items-start justify-start'>
                <p className='text-lg font-semibold'>Lorem ipsum</p>
                <p className='text-lg font-normal'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Blanditiis harum dicta suscipit deserunt.</p>
            </Stack> 
            <Stack className='gap-6 items-start justify-start'>
                <p className='text-lg font-semibold'>Lorem ipsum</p>
                <p className='text-lg font-normal'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Rem id ea cumque praesentium tempore.</p>
            </Stack>  
            <Stack className='gap-6 items-start justify-start'>
                <p className='text-lg font-semibold'>Lorem ipsum</p>
                <p className='text-lg font-normal'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Consequatur impedit deserunt.</p>
            </Stack>
        </Grid>       
    </Stack>
  );
}

export default Ourvalues;
import { Grid } from "@/layouts/Grid";
import { Stack } from "@/layouts/Stack";

function Systembehindthework() {
  return (
     <Stack className='lg:px-16 px-4 py-24 gap-20'>
        <Stack className='gap-6 items-start justify-start'>
            <h3 className='text-4xl font-bold w-full'>How We Work</h3>
        </Stack>
        <Grid rows={2} cols={2} className='gap-20 items-start justify-start'>
            <Stack className='gap-6 items-start justify-start'>
                <p className='text-lg font-semibold'>Lorem</p>
                <p className='text-lg font-normal'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Dignissimos.</p>
            </Stack> 
            <Stack className='gap-6 items-start justify-start'>
                <p className='text-lg font-semibold'>Ipsum</p>
                <p className='text-lg font-normal'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Dignissimos animi numquam.</p>
            </Stack>
            <Stack className='gap-6 items-start justify-start'>
                <p className='text-lg font-semibold'>Sit</p>
                <p className='text-lg font-normal'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure animi molestiae sapiente, quasi vero.</p>
            </Stack>
            <Stack className='gap-6 items-start justify-start'>
                <p className='text-lg font-semibold'>Dolor</p>
                <p className='text-lg font-normal'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure animi molestiae.</p>
            </Stack>
        </Grid>       
    </Stack>
  );
}

export default Systembehindthework;
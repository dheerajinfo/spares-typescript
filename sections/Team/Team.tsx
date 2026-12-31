import { Frame } from "@/layouts/Frame";
import { Grid } from "@/layouts/Grid";
import { Inline } from "@/layouts/Inline";
import { Stack } from "@/layouts/Stack";

function Team() {
  return (
    <Stack className='lg:px-16 px-4 py-24 gap-20'>
            <h3 className='text-4xl font-bold w-full'>Meet The Team</h3>
            <Grid rows={1} cols={2}>
                <Stack className='gap-8 items-start justify-start lg:items-center lg:justify-center'> 
                    <div className='w-1/2 overflow-hidden flex items-center justify-center'>   
                        <Frame className="bg-neutral-000 w-full h-96" />
                    </div>
                    <Inline className="gap-2">
                        <p className='text-lg font-normal'>Name, Designation</p>
                    </Inline>
                </Stack>
                <Stack className='gap-4 lg:px-8 py-6 rounded-tiny flex-col items-start justify-center'>  
                    <Stack className='gap-6 items-start justify-start'>
                        <p className='text-lg font-normal'>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptates id tenetur incidunt amet, dolor animi sed optio unde debitis non quos fuga neque at, vero, aliquam autem cum reprehenderit? Beatae.
                        </p>  
                        <p className='text-lg font-normal'>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                        </p> 

                    </Stack>   
                </Stack> 
            </Grid>   
    </Stack>
  );
}

export default Team;
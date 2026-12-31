import { Stack } from '@/layouts/Stack';
import { Inline } from '@/layouts/Inline';
import { Grid } from '@/layouts/Grid';
import { AppLink } from '@/components/AppLink';

function Pricing() {

  const checkmarkIcon = (<svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 8.23539L5.41176 10L10 4" stroke="black" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ); 

  return (
    <Grid rows={1} cols={2} gap='gap-8' className='py-8'>
        <Stack className='p-6 bg-neutral-000 text-black rounded-sm w-full gap-20 justify-between'>
            <Stack className='gap-6'>
                <Stack className='gap-6'>
                    <h6 className='text-sm font-normal uppercase'>
                    Lorem ipsum dolor</h6>
                    <h6 className='text-xl font-bold'>Plan A</h6>
                    <h3 className='text-xl font-bold'>$X / month</h3>
                    <p className='text-base font-regular'>Lorem ipsum dolor sit amet adipisicing elit.</p>
                </Stack>
                <Stack className='gap-6'>
                    <h6 className='text-base font-medium'>Includes</h6>
                    <Stack className='gap-4'>
                        <Inline className='gap-2'>
                            {checkmarkIcon}
                            <p className='text-sm font-normal'>Limited time access</p>
                        </Inline>
                        <Inline className='gap-2'>
                            {checkmarkIcon}
                            <p className='text-sm font-normal'>Access to limited features</p>
                        </Inline>
                        <Inline className='gap-2'>
                            {checkmarkIcon}
                            <p className='text-sm font-normal'>No customization</p>
                        </Inline>
                        <Inline className='gap-2'>
                            {checkmarkIcon}
                            <p className='text-sm font-normal'>Compatible with</p>
                        </Inline>
                    </Stack>
                </Stack>
            </Stack>
            <AppLink variant={'primarybutton'} size={'sm'} className='items-center justify-center bg-neutral-800 hover:bg-neutral-700 active:bg-neutral-700' to='#'>
                Get Started
            </AppLink>
        </Stack>
        <Stack className='p-6 bg-neutral-000 text-black rounded-sm w-full gap-20 justify-between'>
            <Stack className='gap-6'>
                <Stack className='gap-6'>
                    <h6 className='text-sm font-normal uppercase'>
                    Lorem ipsum dolor</h6>
                    <h6 className='text-xl font-bold'>Plan B</h6>
                    <h3 className='text-xl font-bold'>$Y / month</h3>
                    <p className='text-base font-regular'>Lorem ipsum dolor sit amet adipisicing elit.</p>
                </Stack>
                <Stack className='gap-6'>
                    <h6 className='text-base font-medium'>Includes</h6>
                    <Stack className='gap-4'>
                        <Inline className='gap-2'>
                            {checkmarkIcon}
                            <p className='text-sm font-normal'>Limited time access</p>
                        </Inline>
                        <Inline className='gap-2'>
                            {checkmarkIcon}
                            <p className='text-sm font-normal'>Access to limited features</p>
                        </Inline>
                        <Inline className='gap-2'>
                            {checkmarkIcon}
                            <p className='text-sm font-normal'>No customization</p>
                        </Inline>
                        <Inline className='gap-2'>
                            {checkmarkIcon}
                            <p className='text-sm font-normal'>Compatible with</p>
                        </Inline>
                    </Stack>
                </Stack>
            </Stack>
            <AppLink variant={'primarybutton'} size={'sm'} className='items-center justify-center bg-neutral-800 hover:bg-neutral-700 active:bg-neutral-700' to='#'>
                Get Started
            </AppLink>
        </Stack>
    </Grid> 
  );
}

export default Pricing;
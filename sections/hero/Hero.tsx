import { Stack } from '@/layouts/Stack';
import { AppLink } from '@/components/AppLink';

function Hero() {
  return (
    <Stack className='lg:px-16 pt-16 px-4 items-center justify-center bg-white'>
        <div className='flex flex-col gap-14 items-center justify-center lg:max-w-180 w-full py-24'>
            <h1 className='text-5xl lg:text-6xl font-bold lg:text-center text-start'>Lorem ipsum dolor sit amet</h1>
            <p className='text-lg font-normal lg:text-center text-start'>Lorem ipsum, dolor sit amet consectetur adipisicing elit.</p>
            <div className='flex flex-col lg:flex-row gap-4 items-center w-full justify-center'>
               <AppLink to="/" variant={'primarybutton'} size='md' className='lg:w-fit w-full justify-center'>Features</AppLink>
            </div>
        </div>
    </Stack>
  );
}

export default Hero;
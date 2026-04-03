import { Stack } from '@/layouts/Stack';
import { AppLink } from '@/components/AppLink';

function CallToAction() {
  return (
    <Stack className='lg:px-16 px-4 bg-white text-black items-center justify-center py-24'>
        <Stack className='gap-12 items-center justify-center lg:max-w-180 w-full'>
            <Stack className='gap-4 items-center justify-center'>
                <h2 className='text-3xl lg:text-4xl font-bold lg:text-center text-start'>Lorem ipsum dolor sit amet consectetur, adipisicing elit</h2> 
                <p className='text-lg font-normal lg:text-center text-start'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptates fuga vitae laboriosam ipsa placeat eius distinctio minus.</p>
            </Stack>
            <div className='flex flex-col lg:flex-row gap-4 items-center w-full justify-center'>
                <AppLink to="/" variant={'primarybutton'} size='md' className='lg:w-fit w-full justify-center'>Features</AppLink>
                <AppLink to="/" variant={'secondarybutton'} size='md' className='lg:w-fit w-full justify-center'>Get Started</AppLink>
            </div>
        </Stack>
    </Stack>    
  );
}

export default CallToAction;
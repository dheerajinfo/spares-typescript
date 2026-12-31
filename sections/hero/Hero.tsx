import { Stack } from '@/layouts/Stack';
import { Frame } from '@/layouts/Frame';

function Hero() {
  return (
    <Stack className='lg:px-16 pt-16 pb-24 px-4 items-center justify-start bg-neutral-000'>
        <div className='flex flex-col gap-14 items-start justify-start lg:max-w-full w-full py-24'>
            <h1 className='text-4xl lg:text-6xl font-bold'>Value Proposition</h1>
            <p className='text-lg font-normal'>Supporting text</p>
        </div>
        <Frame className='bg-neutral-100 lg:max-w-full w-full h-96 rounded-tiny' />
    </Stack>
  );
}

export default Hero;
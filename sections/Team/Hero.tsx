import { Stack } from "@/layouts/Stack";

function Hero() {
  return (
    <Stack className='lg:px-16 pt-16 px-4 items-center justify-end bg-neutral-000 lg:h-screen'>
        <div className='flex flex-col gap-14 items-start justify-start w-full py-24'>
           <h1 className='text-5xl lg:text-6xl font-bold text-start'>Lorem ipsum dolor sit amet consectetur adipisicing elit</h1>
            <p className='text-xl lg:text-2xl font-normal text-start'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Suscipit, odio corporis sunt quibusdam iusto enim quo harum.</p>
        </div>
    </Stack>
  );
}

export default Hero;
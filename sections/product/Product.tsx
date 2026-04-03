import { Stack } from '@/layouts/Stack';
import { Split } from '@/layouts/Split';
import { AppLink } from '@/components/AppLink';
import { useState } from 'react';

function Product() {
  const [imgError, setImgError] = useState(false);

  return (
    <Stack className='lg:px-16 px-4 py-24'>
      <Split cols={2} className='gap-12 items-start justify-start py-24'>
        <div className='flex flex-col gap-12 items-start justify-start py-0'>
          
          <div className='flex flex-col gap-4'>
            <h6 className='text-sm font-normal uppercase'>Lorem ipsum dolor</h6>
            <h3 className='text-4xl font-bold w-full'>Lorem Ipsum Assembly</h3>   
            <p className='text-neutral-600 text-lg font-normal'>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque eget lacus nec purus pretium gravida.
            </p>
          </div> 

          <div className='flex flex-col gap-6'>
            <p className='text-base font-medium'>Lorem ipsum</p>
            <p className='text-base font-normal'>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
            <AppLink to="/" variant={'content'} size='md'>
              Lorem
            </AppLink>
          </div>

          <div className='flex flex-col gap-6'>
            <p className='text-base font-medium'>Lorem ipsum dolor</p>
            <p className='text-base font-normal'>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam, quis nostrud exercitation ullamco.
            </p>
            <AppLink to="/" variant={'content'} size='md'>
              Lorem
            </AppLink>
          </div>

        </div>

        <div className='w-full flex items-center justify-center h-full'>
          {!imgError ? (
            <img
              className='h-96 w-full bg-neutral-000 object-cover'
              src="/"
              alt="Placeholder Image"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className='h-96 w-full bg-neutral-000 rounded-md' />
          )}
        </div>
      </Split>
    </Stack>
  );
}

export default Product;
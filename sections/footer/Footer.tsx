import { Grid } from '@/layouts/Grid';
import { Split } from '@/layouts/Split';
import { Stack } from '@/layouts/Stack';
import { AppLink } from '@/components/AppLink';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <Stack className='lg:px-16 px-4 bg-white text-black items-center justify-center py-12'>
        <Stack className='gap-16 items-center justify-center w-full'>
            <div className='flex flex-row flex-wrap gap-12 items-start justify-start w-full'>
                <Link to="/" className='text-3xl font-bold'>LOGO</Link>
            <Grid rows={1} cols={4} className='gap-12 items-start justify-start w-full'>
                <Stack className='gap-6 items-start justify-start text-wrap'>
                    <h6 className='text-base font-medium'>PLATFORM</h6>
                    <AppLink to="/" variant={'menu'} size='sm'>Product Overview</AppLink>
                    <AppLink to="/" variant={'menu'} size='sm'>Features</AppLink>
                    <AppLink to="/" variant={'menu'} size='sm'>Integrations</AppLink>
                    <AppLink to="/" variant={'menu'} size='sm'>Latest</AppLink>
                </Stack>
                <Stack className='gap-6 items-start justify-start text-wrap'>
                    <h6 className='text-base font-medium'>AI</h6>
                    <AppLink to="/" variant={'menu'} size='sm'>AI Studio</AppLink>
                    <AppLink to="/" variant={'menu'} size='sm'>AI Assist</AppLink>
                    <AppLink to="/" variant={'menu'} size='sm'>AI Teammates</AppLink>
                </Stack>
                <Stack className='gap-6 items-start justify-start text-wrap'>
                    <h6 className='text-base font-medium'>PRICING</h6>
                    <AppLink to="/" variant={'menu'} size='sm'>Pricing Plans</AppLink>
                </Stack>
                <Stack className='gap-6 items-start justify-start text-wrap'>
                    <h6 className='text-base font-medium'>COMPANY</h6>
                    <AppLink to="/" variant={'menu'} size='sm'>About</AppLink>
                    <AppLink to="/" variant="menu" size="sm">Careers</AppLink>
                    <AppLink to="/" variant={'menu'} size='sm'>Contact</AppLink>
                </Stack>
            </Grid>  
            </div> 
            <Split cols={3} className='gap-12 lg:items-center justify-between px-0 w-full'>
                <div className='w-full'>
                    <a href="/" className='flex flex-row items-center gap-2'>
                        <p className='text-sm font-normal'>Social</p>
                    </a>
                </div>
                <div className='flex flex-col lg:flex-row gap-6 lg:items-center lg:justify-center lg:w-full px-0'>
                    <Link to={'/'}>
                        <p className='text-sm font-normal'>Terms & conditions</p>
                    </Link>
                    <Link to={'/'}>
                        <p className='text-sm font-normal'>Privacy policy</p>
                    </Link>
                </div>
                <div className='flex items-center lg:justify-end w-full '>
                    <p className='text-sm font-normal'>© 2026, LOGO</p>
                </div>
            </Split>
        </Stack>
    </Stack>    
  );
}

export default Footer;
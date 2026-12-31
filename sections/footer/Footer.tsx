import { Grid } from '@/layouts/Grid';
import { Split } from '@/layouts/Split';
import { Stack } from '@/layouts/Stack';
import { AppLink } from '@/components/AppLink';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <Stack className='lg:px-16 px-4 bg-neutral-100 text-black items-center justify-center py-24'>
        <Stack className='gap-24 items-center justify-center w-full'>
            <div className='flex flex-row flex-wrap gap-12 items-start justify-start w-full'>
                <Grid rows={1} cols={5} className='gap-12 items-start justify-start w-full'>
                    <Link to="/" className='text-3xl font-bold'>Logo</Link>
                    <div className='w-full'></div>
                    <Stack className='gap-6 items-start justify-start text-wrap'>
                        <h6 className='text-base font-medium'>TECH</h6>
                        <AppLink to="/login" variant={'menu'} size='sm'>Product</AppLink>
                    </Stack>
                    <Stack className='gap-6 items-start justify-start text-wrap'>
                        <h6 className='text-base font-medium'>ENGAGEMENT</h6>
                        <AppLink to="/pricing" variant={'menu'} size='sm'>Pricing</AppLink>
                    </Stack>
                    <Stack className='gap-6 items-start justify-start text-wrap'>
                        <h6 className='text-base font-medium'>COMPANY</h6>
                        <AppLink to="/about" variant={'menu'} size='sm'>About </AppLink>
                        <AppLink to="/about#careers" variant={'menu'} size='sm'>Careers</AppLink>
                        <AppLink to="/contact" variant={'menu'} size='sm'>Contact</AppLink>
                    </Stack>
                </Grid>  
            </div> 
            <Split cols={3} className='gap-12 lg:items-center justify-between px-0 w-full'>
                <div className='flex flex-row gap-4 w-full'>
                    <a href="#" target='_blank' className='flex flex-row items-center gap-2 text-sm font-normal'>
                        Socials
                    </a>
                </div>
                <div className='flex flex-col lg:flex-row gap-6 lg:items-center lg:justify-center lg:w-full px-0'>
                    <Link to={'/termsandconditions'}>
                        <p className='text-sm font-normal'>Terms & conditions</p>
                    </Link>
                    <Link to={'/privacy'}>
                        <p className='text-sm font-normal'>Privacy policy</p>
                    </Link>
                </div>
                <div className='flex items-center lg:justify-end w-full '>
                    <p className='text-sm font-normal'>© 2026, Logo</p>
                </div>
            </Split>
        </Stack>
    </Stack>    
  );
}

export default Footer;
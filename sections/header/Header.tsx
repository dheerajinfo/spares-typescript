import { useState } from 'react';
import { AppLink } from '@/components/AppLink';
import { DropdownButton } from '@/components/Dropdown/DropdownButton';
import { DropdownPanel } from '@/components/Dropdown/DropdownPanel';
import { Grid } from '@/layouts/Grid';
import { Link } from 'react-router-dom';
import { Stack } from '@/layouts/Stack';

function Header() {
  const [showPanel, setShowPanel] = useState(false)
  const MenuIcon = (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M4 5H11.5M4 8H11.5M4 11H11.5" stroke="black" strokeLinecap="round"/>
  </svg>  
  )
  return (
    <div className='h-16 w-full px-4 lg:px-16 flex flex-row items-center justify-between fixed top-0 left-0 bg-white text-black z-50 shadow-sm'>
        <div className='flex flex-row items-center gap-3'>
          <Link to="/" className='text-lg font-medium'>
            LOGO
          </Link>
        </div>
        <div className='hidden lg:flex flex-row items-center'>
              <AppLink to="/" variant="menu" size="sm" className='font-normal text-black hover:text-neutral-800 active:text-neutral-900 active:font-medium disabled:text-neutral-400 px-5'>Product</AppLink>
              <AppLink to="/" variant="menu" size="sm" className='font-normal text-black hover:text-neutral-800 active:text-neutral-900 active:font-medium disabled:text-neutral-400 px-5'>Pricing Plans</AppLink>
              <DropdownButton onClick={()=>setShowPanel(!showPanel)} className='font-normal text-black hover:text-neutral-800 hover:bg-white active:text-neutral-900 active:font-medium disabled:text-neutral-400 px-5'>
                ...
              </DropdownButton>
        </div>
        {showPanel && (
          <DropdownPanel className='hidden lg:flex lg:mx-16 fixed top-20 left-0 px-8 py-12 bg-white z-50 shadow-lg border border-black/10 w-[calc(100%-8rem)] text-black'>
            <Grid rows={1} cols={3} className='gap-12 items-start justify-start w-full'>
              <div className='lg:flex lg:flex-col w-full bg-white '>
                <h3 className='text-tiny font-medium'>PLATFORM</h3>
                  <div className='flex flex-col gap-4 my-8 '>
                    <AppLink to="/" variant="menu" size="sm">Product Overview</AppLink>
                    <AppLink to="/" variant="menu" size="sm">Features</AppLink>
                    <AppLink to="/" variant="menu" size="sm">Integrations</AppLink>
                    <AppLink to="/" variant="menu" size="sm">Latest</AppLink>
                  </div>
                </div>
                <div className='lg:flex lg:flex-col w-full bg-white '>
                  <h3 className='text-tiny font-medium opacity-100'>AI</h3>
                  <div className='flex flex-col gap-4 my-8 '>
                    <AppLink to="/" variant="menu" size="sm">AI Studio</AppLink>
                    <AppLink to="/" variant="menu" size="sm">AI Assist</AppLink>
                    <AppLink to="/" variant="menu" size="sm">AI Teammates</AppLink>
                  </div>
                </div>
                <div className='lg:flex lg:flex-col w-full bg-white '>
                  <h3 className='text-tiny font-medium opacity-100'>COMPANY</h3>
                  <div className='flex flex-col gap-4 my-8'>
                    <AppLink to="/" variant="menu" size="sm">About</AppLink>
                    <AppLink to="/" variant="menu" size="sm">Careers</AppLink>
                    <AppLink to="/" variant="menu" size="sm">Contact</AppLink>
                  </div>
                </div>
                </Grid>
          </DropdownPanel>
        )}
        <AppLink to="/" variant="primarybutton" size="md" className='hidden lg:flex'>Get started</AppLink>


        {/* Mobile Menu */}

        <div className='lg:hidden flex'>
              <DropdownButton onClick={()=>setShowPanel(!showPanel)} className='font-normal text-neutral-700 hover:text-neutral-800 active:text-neutral-900 active:font-medium disabled:text-neutral-400 px-5'>
                {MenuIcon}
              </DropdownButton>
        </div>
        {showPanel && (
          <DropdownPanel className='lg:hidden fixed top-14 left-0 w-full h-[calc(100vh-4rem)] overflow-y-auto overscroll-contain px-4 py-12 bg-white z-50 shadow-lg border border-black/10 text-black'>
            <Stack className='gap-12 items-start justify-start w-full'>
              <div className='lg:flex lg:flex-col w-full bg-white '>
                <h3 className='text-tiny font-medium'>PLATFORM</h3>
                  <div className='flex flex-col gap-4 my-8 '>
                    <AppLink to="/" variant="menu" size="sm">Product Overview</AppLink>
                    <AppLink to="/" variant="menu" size="sm">Features</AppLink>
                    <AppLink to="/" variant="menu" size="sm">Integrations UI</AppLink>
                    <AppLink to="/" variant="menu" size="sm">Latest</AppLink>
                  </div>
                </div>
                <div className='lg:flex lg:flex-col w-full bg-white '>
                  <h3 className='text-tiny font-medium opacity-100'>AI</h3>
                  <div className='flex flex-col gap-4 my-8 '>
                    <AppLink to="/" variant="menu" size="sm">AI Studio</AppLink>
                    <AppLink to="/" variant="menu" size="sm">AI Assist</AppLink>
                    <AppLink to="/" variant="menu" size="sm">AI Teammates</AppLink>
                  </div>
                </div>
                <div className='lg:flex lg:flex-col w-full bg-white '>
                  <h3 className='text-tiny font-medium opacity-100'>COMPANY</h3>
                  <div className='flex flex-col gap-4 my-8 '>
                    <AppLink to="/" variant={'menu'} size='sm'>Pricing Plans</AppLink>
                    <AppLink to="/" variant="menu" size="sm">About</AppLink>
                    <AppLink to="/" variant="menu" size="sm">Careers</AppLink>
                    <AppLink to="/" variant="menu" size="sm">Contact</AppLink>
                  </div>
                </div>
                <AppLink to="/" variant="primarybutton" size="md">Get started</AppLink>
            </Stack>
          </DropdownPanel>
        )}
    </div>
  );
}

export default Header;
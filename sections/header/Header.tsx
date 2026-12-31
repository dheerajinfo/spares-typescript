import { useState } from 'react';
import { AppLink } from '@/components/AppLink';
import { DropdownButton } from '@/components/Dropdown/DropdownButton';
import { DropdownPanel } from '@/components/Dropdown/DropdownPanel';
import { Link } from 'react-router-dom';
import { Stack } from '@/layouts/Stack';
import { Inline } from '@/layouts/Inline';

function Header() {
  const [showPanel, setShowPanel] = useState(false);
  const MenuIcon = (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M4 5H11.5M4 8H11.5M4 11H11.5" stroke="black" strokeLinecap="round"/>
  </svg>  
  )
  return (
    <div className='h-16 w-full px-4 lg:px-16 flex flex-row items-center justify-between fixed top-0 left-0 bg-white text-black z-50 shadow-sm'>
        <Link to="/" className='text-2xl font-normal'>
          Logo 
        </Link>
        <Inline className='gap-4 items-center justify-start'>
          <AppLink to="/login" variant="menu" size="sm" className=' hidden lg:flex font-normal text-black hover:text-neutral-800 active:text-neutral-900 active:font-medium disabled:text-neutral-400 px-5'>Product</AppLink>
          <AppLink to="/pricing" variant="menu" size="sm" className=' hidden lg:flex font-normal text-black hover:text-neutral-800 active:text-neutral-900 active:font-medium disabled:text-neutral-400 px-5'>Pricing</AppLink>
        </Inline>
        <AppLink to="/login" variant="primarybutton" size="sm" className='hidden lg:flex bg-neutral-900 hover:bg-neutral-800 text-white active:bg-neutral-700'>Get started</AppLink>


        {/* Mobile Menu */}

        <div className='lg:hidden flex'>
              <DropdownButton onClick={()=>setShowPanel(!showPanel)} className='font-normal text-neutral-700 hover:text-neutral-800 active:text-neutral-900 active:font-medium disabled:text-neutral-400 px-5'>
                {MenuIcon}
              </DropdownButton>
        </div>
        {showPanel && (
          <DropdownPanel className='lg:hidden fixed top-14 left-0 w-full h-full overflow-y-auto overscroll-contain px-4 py-12 bg-white z-50 shadow-lg border border-black/10 text-black'>
            <Stack className='gap-8 items-start justify-start w-full'>
              <AppLink className='hover:bg-neutral-000 hover:text-black rounded-tiny justify-start' to="/login" variant="menu" size="sm">Product</AppLink>
              <AppLink className='hover:bg-neutral-000 hover:text-black rounded-tiny justify-start' to="/pricing" variant="menu" size="sm">Pricing</AppLink>
            </Stack>
            <div className='flex flex-col gap-8 my-12'>
              <AppLink to="/login" variant="primarybutton" size="sm" className='lg:hidden flex bg-neutral-900 hover:bg-neutral-800 text-white justify-center active:bg-neutral-700'>Get started</AppLink>
            </div>
          </DropdownPanel>
        )}
    </div>
  );
}

export default Header;
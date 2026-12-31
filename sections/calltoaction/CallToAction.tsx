import { AppLink } from "@/components/AppLink";
import { Stack } from "@/layouts/Stack";
import { Avatar, AvatarFallback } from "@/components/Avatar";
import Inline from "@/layouts/Inline/Inline";

function CallToAction() {
  return (
    <Stack className='lg:px-16 py-24 px-4 items-center justify-center bg-neutral-000 gap-6'>
      <div className='flex flex-row gap-6 lg:items-center lg:justify-center items-center justify-center w-full'>
        <Inline className='gap-0'>
          <Avatar size="md">
            <AvatarFallback />
          </Avatar>
          <Avatar size="md" className="-ml-2">
            <AvatarFallback />
          </Avatar>
        </Inline>
        <p className='text-lg font-normal'>Supporting text</p>
      </div>
      <h3 className='text-4xl font-bold'>Call To Action</h3>
      <p className='text-lg font-normal'>Supporting text</p>
        <AppLink to="/contact" variant="primarybutton" size="md" className='w-fit bg-neutral-900 text-white hover:bg-neutral-700 items-center justify-center rounded-tiny active:bg-neutral-800'>Schedule A Meeting</AppLink>
    </Stack>
  );
}

export default CallToAction;
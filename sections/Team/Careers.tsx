import TabContent from '@/components/Tabs/TabContent';
import TabName from '@/components/Tabs/TabName';
import Tabs from '@/components/Tabs/Tabs';
import TabsNav from '@/components/Tabs/TabsNav';
import { Stack } from '@/layouts/Stack';
import { useState } from 'react';

function Careers() {

  const [selectedTabIndex, setSelectedTabIndex] = useState(0)

  return (
    <Stack id="careers" className='lg:px-16 px-4 py-24 gap-20'>

        <Stack className='gap-6 items-start justify-start'>
            <h3 className='text-4xl font-bold w-full'>Join Our Team</h3>
            <p className='text-sm text-neutral-600'>
            </p>
        </Stack>

        <Tabs className='flex flex-col gap-6'>

            <TabsNav className="bg-neutral-000 h-fit py-1 px-1 rounded">

                <TabName
                    onClick={() => setSelectedTabIndex(0)}
                    className={`h-8 font-medium ${
                    selectedTabIndex === 0
                        ? "bg-white shadow-sm text-neutral-700"
                        : "text-neutral-900"
                    }`}
                >
                    Tech
                </TabName>

                <TabName
                    onClick={() => setSelectedTabIndex(1)}
                    className={`h-8 font-medium ${
                    selectedTabIndex === 1
                        ? "bg-white shadow-sm text-neutral-700"
                        : "text-neutral-900"
                    }`}
                >
                    Marketing & Sales
                </TabName>

            </TabsNav>

            {selectedTabIndex === 0 && (
                <TabContent className='bg-neutral-000 px-5 py-12 rounded flex flex-col gap-8'>
                    <h3 className='text-3xl text-neutral-700 font-bold'>Technology</h3>

                    <p className='text-tiny font-normal'>
                        We rely on modern web technologies to build and operate product interface.
                        If you enjoy working with MERN based environments, component systems, and scalable architecture, we would love to connect.
                    </p>

                    <p className='text-tiny font-normal underline cursor-pointer'>
                        Connect with our engineering team
                    </p>

                    <p className='text-tiny text-neutral-400 font-medium'>
                        We are not actively hiring currently, but we are always open to meeting engineers who enjoy building structured product interfaces.
                    </p>
                </TabContent>
            )}

            {selectedTabIndex === 1 && (
                <TabContent className='bg-neutral-000 px-5 py-12 rounded flex flex-col gap-8'>
                    <h3 className='text-3xl text-neutral-700 font-bold'>Marketing & Sales</h3>

                    <p className='text-tiny font-normal'>
                        If you enjoy building strategies, identifying partnerships, and running outbound sales funnels, we would be happy to connect.
                    </p>

                    <p className='text-tiny font-normal underline cursor-pointer'>
                        Connect regarding partnerships
                    </p>

                    <p className='text-tiny text-neutral-400 font-medium'>
                        We are not actively hiring at the moment, but we welcome conversations with individuals interested in partnerships and client relationships.
                    </p>
                </TabContent>
            )}

        </Tabs>

    </Stack>
  );
}

export default Careers;
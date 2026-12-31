import { useState } from 'react';
import { Stack } from '@/layouts/Stack';
import Tabs from "@/components/Tabs/Tabs";
import TabsNav from "@/components/Tabs/TabsNav";
import TabName from "@/components/Tabs/TabName";
import TabContent from "@/components/Tabs/TabContent";

function Careers() {

  const [selectedTabIndex, setSelectedTabIndex] = useState(0)

  return (
    <Stack id="careers" className='lg:px-16 px-4 py-24 gap-20'>
        <Stack className='gap-6 items-start justify-start'>
            <h3 className='text-4xl font-bold w-full'>Opportunities at</h3>
            <p className='text-sm text-neutral-600'>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsa, sunt illo delectus nesciunt, unde iste, hic nisi.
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
                    Design
                </TabName>
                <TabName
                    onClick={() => setSelectedTabIndex(1)}
                    className={`h-8 font-medium ${
                    selectedTabIndex === 1
                        ? "bg-white shadow-sm text-neutral-700"
                        : "text-neutral-900"
                    }`}
                >
                    Sales
                </TabName>
                <TabName
                    onClick={() => setSelectedTabIndex(2)}
                    className={`h-8 font-medium ${
                    selectedTabIndex === 2
                        ? "bg-white shadow-sm text-neutral-700"
                        : "text-neutral-900"
                    }`}
                >
                    Technology
                </TabName>
            </TabsNav>

            {selectedTabIndex === 0 && (
                <TabContent className='bg-neutral-000 px-5 py-12 rounded flex flex-col gap-8'>
                    <h3 className='text-3xl text-neutral-700 font-bold'>Product Design</h3>

                    <p className='text-tiny font-normal'>
                        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Sint consectetur maxime obcaecati porro sed magni! Eos.
                    </p>

                    <p className='text-tiny font-normal underline cursor-pointer'>
                        Connect with our design team
                    </p>

                    <p className='text-tiny text-neutral-400 font-medium'>
                        Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                    </p>
                </TabContent>
            )}

            {selectedTabIndex === 1 && (
                <TabContent className='bg-neutral-000 px-5 py-12 rounded flex flex-col gap-8'>
                    <h3 className='text-3xl text-neutral-700 font-bold'>Sales & Partnerships</h3>

                    <p className='text-tiny font-normal'>
                        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Sint consectetur maxime obcaecati porro sed magni! Eos.
                    </p>

                    <p className='text-tiny font-normal underline cursor-pointer'>
                        Connect regarding partnerships
                    </p>

                    <p className='text-tiny text-neutral-400 font-medium'>
                        Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                    </p>
                </TabContent>
            )}

            {selectedTabIndex === 2 && (
                <TabContent className='bg-neutral-000 px-5 py-12 rounded flex flex-col gap-8'>
                    <h3 className='text-3xl text-neutral-700 font-bold'>Technology</h3>

                    <p className='text-tiny font-normal'>
                        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Sint consectetur maxime obcaecati porro sed magni! Eos.
                    </p>

                    <p className='text-tiny font-normal underline cursor-pointer'>
                        Connect with our engineering team
                    </p>

                    <p className='text-tiny text-neutral-400 font-medium'>
                        Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                    </p>
                </TabContent>
            )}
        </Tabs>
    </Stack>  
  );
}

export default Careers;
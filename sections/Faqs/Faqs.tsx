import { Stack } from '@/layouts/Stack';
import { Accordion, AccordionButton, AccordionContent, AccordionItem } from "@/components/Accordion";
import { useState } from 'react';

function Faqs() {
    
  const [openItem, setOpenItem] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    setOpenItem(openItem === index ? null : index);
  };  

  return (
    <Stack className='lg:px-16 px-4 bg-white text-black items-start justify-start gap-20 py-24'>
        <h3 className='text-4xl font-bold'>FAQs</h3> 
        <Accordion className="max-w-full box-border py-6 px-0 rounded-4 m-0 space-y-12">

            <AccordionItem>
                <AccordionButton className="py-8 h-8 w-full text-lg"
                onClick={() => toggleItem(0)}
                isOpen={openItem === 0}
                >
                Lorem ipsum dolor sit ?
                </AccordionButton>
                <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                    openItem === 0 ? "max-h-96" : "max-h-0"
                }`}
                >
                <AccordionContent className="py-8 text-lg">
                    Lorem ipsum dolor sit amet consectetur, adipisicing elit. Corporis facere tempore odio iure minus, placeat beatae. 
                </AccordionContent>
                </div>
            </AccordionItem>


            <AccordionItem>
                <AccordionButton className="py-8 h-8 w-full text-lg"
                onClick={() => toggleItem(1)}
                isOpen={openItem === 1}
                >
                Lorem ipsum dolor sit amet ?
                </AccordionButton>
                <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                    openItem === 1 ? "max-h-96" : "max-h-0"
                }`}
                >
                <AccordionContent className="py-8 text-lg">
                    Lorem ipsum dolor sit amet consectetur, adipisicing elit. Corporis facere tempore odio iure minus, placeat beatae. 
                </AccordionContent>
                </div>
            </AccordionItem>

            <AccordionItem>
                <AccordionButton className="py-8 h-8 w-full text-lg"
                onClick={() => toggleItem(2)}
                isOpen={openItem === 2}
                >
                    Lorem ipsum dolor ? 
                </AccordionButton>
                <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                    openItem === 2 ? "max-h-96" : "max-h-0"
                }`}
                >
                <AccordionContent className="py-8 text-lg">
                    Lorem ipsum dolor sit amet consectetur, adipisicing elit. Corporis facere tempore odio iure minus, placeat beatae. 
                </AccordionContent>
                </div>
            </AccordionItem>
            
        </Accordion>
    </Stack>
  );
}

export default Faqs;
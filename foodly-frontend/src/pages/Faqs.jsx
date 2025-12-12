
import { Accordion, AccordionContent, AccordionPanel, AccordionTitle } from "flowbite-react";

const Faqs = () => {
  return (
    <>
    <section className="pt-24">
    <Accordion collapseAll className="w-[80%] justify-self-center my-20 " >
      <AccordionPanel >
        <AccordionTitle className="!text-black">How do I place an order?</AccordionTitle>
        <AccordionContent>
          <p>
            You can browse restaurants, select your favorite dishes, add them to the cart, and then proceed to checkout. Once the order is confirmed, you’ll receive an estimated delivery time.
          </p>
        </AccordionContent>
      </AccordionPanel>
      <AccordionPanel>
        <AccordionTitle className="!text-black">What payment methods do you accept?</AccordionTitle>
        <AccordionContent>
          <p>
            We accept digital wallets (eSewa, Khalti), debit/credit cards, and cash on delivery. You can choose your preferred method during checkout.
          </p>
        </AccordionContent>
      </AccordionPanel>
      <AccordionPanel>
        <AccordionTitle className="!text-black">Can I track my order in real-time?</AccordionTitle>
        <AccordionContent>
         <p>Yes! Once your order is confirmed, you can track its status in the “My Orders” section — from preparation to dispatch and delivery.</p>
        </AccordionContent>
      </AccordionPanel>
        <AccordionPanel>
        <AccordionTitle className="!text-black">What if my food arrives late or is incorrect?</AccordionTitle>
        <AccordionContent>
         <p>
            If your order is delayed or incorrect, please contact our support team through the Help section. We’ll either replace the order or provide a refund/credit.
         </p>
        </AccordionContent>
      </AccordionPanel>
      <AccordionPanel>
        <AccordionTitle className="!text-black">Do you charge a delivery fee?</AccordionTitle>
        <AccordionContent>
         <p>
            Delivery fees vary depending on the restaurant and your location. The exact fee will be shown at checkout before you confirm the order.  
       </p>
        </AccordionContent>
      </AccordionPanel>
    </Accordion>
    </section>
    </>
  );
}

export default Faqs;
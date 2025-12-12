import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import { SubmitButton, TextAreaInputComponent, TextInputComponent } from "../components/input-component";
import * as yup from "yup";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
const Contact = () => {
  const ContactSchema = yup.object({
    name: yup.string().required(),
    email: yup.string().email().required(),
    message: yup.string().required(),
    subject: yup.string().required(),
  });

  const {handleSubmit, control, formState:{errors}} = useForm({
    resolver: yupResolver(ContactSchema)
  })
  return (
    <section className="py-16 bg-white max-w-6xl mx-auto px-6 mt-5 pt-36">
      <div className="grid md:grid-cols-2 gap-2">
        <div data-aos="fade-right" >
        <div>
          <h2 className="text-3xl font-bold mb-6 text-gray-600">CONTACT US</h2>
          <ul className="space-y-6 text-gray-700">
            <li className="flex items-center gap-4">
              <FaMapMarkerAlt className="text-yellow-500 text-xl" />
              <span>GM Complex, Mahalaxmisthan Road, Lagankhel, Lalitpur, Nepal.</span>
            </li>
            <li className="flex items-center gap-4">
              <FaPhoneAlt className="text-yellow-500 text-xl" />
              <span>+977-9800000000</span>
            </li>
            <li className="flex items-center gap-4">
              <FaEnvelope className="text-yellow-500 text-xl" />
              <span>foodly@gmail.com</span>
            </li>
          </ul>
          </div>
        <div className="mt-5">
          <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3533.6630031448135!2d85.31829767525225!3d27.665896276206407!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb19000a4f32cf%3A0x53f71813950137ff!2sEvolve%20IT%20Hub!5e0!3m2!1sen!2snp!4v1763098134110!5m2!1sen!2snp" className="w-120 h-100 mt-5" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
        </div>
</div>
    
        <div data-aos="fade-left" >
          <h2 className="text-3xl font-bold mb-6 text-gray-600">Get in touch with us</h2>
          <form className="bg-gray-50 p-6 rounded-lg shadow space-y-4 flex flex-col items-center" onSubmit={handleSubmit()}>
           <TextInputComponent
           name="name"
           control={control}
           errMsg={errors.name?.message}
           placeholder="Name"
           />
           
            <TextInputComponent
            name="email"
            control={control}
            errMsg={errors.email?.message}
            placeholder="Email"
            />
            <TextInputComponent
           name="subject"
           control={control}
           errMsg={errors.subject?.message}
           placeholder="Subject"
           />
           <TextAreaInputComponent
            row={4}
            name="message"
            control={control}
            errMsg={errors.message?.message}
            placeholder="Your Message"
           />
         
         <SubmitButton className="">Send Message</SubmitButton>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;

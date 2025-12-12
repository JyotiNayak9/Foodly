import { Link } from "react-router-dom";
import { InputLabel, SubmitButton, TextInputComponent } from "../components/input-component";
import { Eye, EyeOff } from "lucide-react"
import * as yup from "yup";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useState } from "react";

const Register = () => {
  const registerDTO = yup.object({
    name: yup.string().required().matches(/^[A-Z][a-z]+(?: [A-Z][a-z]+)+$/,"Invalid name format").min(2).max(50),
    email: yup.string().email().required(),
    password: yup.string().required(),
    confirmPassword: yup.string().oneOf([yup.ref('password')], "Password and confirm password must match"),

  });

    const {
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(registerDTO),
  });
  const [showPassword, setShowPassword] = useState(false)
  return (
    <>
      <h2 className="text-3xl font-bold text-center my-8 pt-36">
        Register Here
        <span className="block h-1 w-16 bg-yellow-500 mx-auto mt-2 rounded"></span>
      </h2>
   
      <section className="flex justify-center items-center">
      <form className="flex w-96 flex-col bg-slate-100 p-8 rounded-lg" onSubmit={handleSubmit()}>
        <div className=" my-2">
          <div className="mb-2 block">
<InputLabel htmlFor="name">Full Name</InputLabel>          </div>
        <TextInputComponent
        control={control}
        name="name" 
        errMsg={errors.name?.message}
        />
        </div>
        <div className=" my-2">
          <div className="mb-2 block">
<InputLabel htmlFor="email">Email</InputLabel>          </div>
        <TextInputComponent
        control={control}
        name="email" 
        errMsg={errors.email?.message}
        />
        </div>
        <div className="my-2">
          <div className="mb-2 block">
            <InputLabel htmlFor="password">Password</InputLabel>
          </div>
          <div className="relative">
          <TextInputComponent
           type={showPassword ? "text" : "password"}
            
            control={control}
            name="password"
            errMsg={errors.password?.message }
          />
           <span
        onClick={() => setShowPassword(!showPassword)}
        className="absolute right-3 top-1/2 -translate-y-1/2   cursor-pointer text-gray-600"
      >
        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
       
      </span>
      </div>
        </div>
        <div className=" my-2">
          <div className="mb-2 block">
            <InputLabel htmlFor="confirmPassword">Confirm Password</InputLabel>
          </div>
          <div className="relative">
          <TextInputComponent
           type={"password"}
            
            control={control}
            name="confirmPassword"
            errMsg={errors.confirmPassword?.message }
          />
           
      </div>
        </div>
        <div className="">
          <span>Already Registered?</span>{" "}
          <Link to="/login" className="text-yellow-600 hover:text-yellow-500">
            Login Here
          </Link>
        </div>
     <SubmitButton > Register </SubmitButton>
      </form>
      </section>
    </>
  );
};
export default Register;


// import { yupResolver } from "@hookform/resolvers/yup";
// import { useForm } from "react-hook-form";
// import * as Yup from "yup";
// import { toast } from "react-toastify";
// import { NavLink, useNavigate } from "react-router-dom";
// import { useState ,useEffect, useContext} from "react";


// const RegisterPage = () => {

//   const registerDTO = Yup.object({
//     name: Yup.string().required().matches(/^[A-Z][a-z]+(?: [A-Z][a-z]+)+$/,"Invalid name format").min(2).max(50),
//     email: Yup.string().email().required(),
//     password: Yup.string().matches(/^(?=.*[\d])(?=.*[a-z])(?=.*[A-Z])(?=.*\W)(?!.* ).{8,25}$/,"password must contain small letter, capital letter, number and special character").required(),
//     confirmPassword: Yup.string().oneOf([Yup.ref('password')], "Password and confirm password must match"),
//     role: Yup.string().matches(/^(seller|customer)$/).default('customer').required(),
//   })

//   const navigate = useNavigate();
//   const [loading, setLoading] = useState(false);

//   const {control, handleSubmit,setError, setValue, formState: {errors}} = useForm({
//     resolver: yupResolver(registerDTO)
//   });

 

//   console.log(errors)
//     return(
//         <>
       
// <section className="bg-white">
//   <div className="lg:grid lg:min-h-screen lg:grid-cols-12">
  

//     <main
//       className="flex items-center justify-center px-8 py-8 sm:px-12 lg:col-span-7 lg:px-16 lg:py-12 xl:col-span-6"
//     >
//       <div className="max-w-xl lg:max-w-3xl">
        
//         <h1 className=" text-2xl font-bold text-gray-900 sm:text-3xl md:text-4xl">
//           Welcome to <strong className="text-violet-700">ShopNest</strong>
//         </h1>
//         <p className="mt-4 leading-relaxed text-gray-500">
//         Create your account to enjoy a personalized shopping experience, track your orders, and stay updated with our latest deals and offers.
//         Sign Up Today!
//         </p>

//         <form onSubmit={handleSubmit(submitForm)} className="mt-8 grid grid-cols-6 gap-6">
       

//           <div className="col-span-6">
//           <InputLabel htmlFor="name">Name</InputLabel>
            
//             <TextInputComponent
//             name= "name"
//             errMsg={errors.name?.message}
         
//             control = {control}
//             />
//           </div>

//           <div className="col-span-6">
//           <InputLabel htmlFor="email">Email</InputLabel>
            
//            <TextInputComponent
//            name="email"
//            type="email"
//            errMsg={errors?.email?.message }
      
//            control={control}
//            />
//           </div>
//           <div className="col-span-6 sm:col-span-3">
//           <InputLabel htmlFor="password">Password</InputLabel>
            
//             <TextInputComponent
//             name= "password"
//             type="password"
//             errMsg={errors?.password?.message }
         
//            control={control}
//             />
//           </div>

//           <div className="col-span-6 sm:col-span-3">
//             <label htmlFor="PasswordConfirmation" className="block text-sm font-medium text-gray-700">
//               Password Confirmation
//             </label>

//             <TextInputComponent
//             name= "confirmPassword"
//             type="password"
//             errMsg={errors?.confirmPassword?.message }
         
//            control={control}
//             />
//           </div>

//           {/* <div className="col-span-6">
//             <InputLabel htmlFor="address">Address</InputLabel>
//             <TextAreaInputComponent
//               name="address"
//               errMsg={errors?.address?.message as string}
          
//               control={control}
//             />
//             </div> */}
//           {/* <div className="col-span-6">
//           <InputLabel htmlFor="phone">Phone</InputLabel>
           
//             <TextInputComponent
//            name="phone"
//            errMsg={errors?.phone?.message as string}
    
//            control={control}
//            />
//           </div> */}
//           <div className="col-span-6">
//           <InputLabel htmlFor="role">Role</InputLabel>

//             <RoleSelectComponent
//              name="role"
//              errMsg={errors?.role?.message }
           
//              control={control}
//             />
//           </div>
//           {/* <div className="col-span-6">
//           <InputLabel htmlFor="image">Image</InputLabel>

//             <input 
//             className="block w-full text-sm text-gray-900 border border-gray-300 rounded-lg cursor-pointer bg-gray-50 dark:text-gray-400 focus:outline-none dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400"  
//              type="file"
//              onChange={(e: any) =>{
//               const image = e.target.files['0']
//               setValue('image', image);
//              }}
//              ></input>
           
//           </div> */}

          
        

//           <div className="col-span-6 sm:flex sm:items-center sm:gap-4">
//             <button disabled = {loading}
//               className="inline-block shrink-0 rounded-md border border-blue-600 bg-blue-600 px-12 py-3 text-sm font-medium text-white transition hover:bg-transparent hover:text-blue-600 focus:outline-none focus:ring active:text-blue-500"
//             >
             
//               {loading? <LoadingComponent/> : ' Create an account'}
//             </button>

//             <p className="mt-4 text-sm text-gray-500 sm:mt-0">
//               Already have an account?
//              <NavLink
//                            className={"text-sm text-gray-900 hover:text-violet-800"}
//                            to={"/login"}
//                          >
//                            {" "}
//                           Login
//                          </NavLink>
//             </p>
//           </div>
//         </form>
//       </div>
//     </main>
//   </div>
// </section>
//         </>
//     )
// }

// export default RegisterPage;
import { Link } from "react-router-dom";
import { InputLabel, SubmitButton, TextInputComponent } from "../components/input-component";
import { Eye, EyeOff } from "lucide-react";
import * as yup from "yup";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

const Login = () => {
  const loginDTO = yup.object({
    email: yup.string().email().required(),
    password: yup.string().required(),
  });

    const {
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(loginDTO),
  });
  const [showPassword, setShowPassword] = useState(false);
  return (
    <>
      <h2 className="text-3xl font-bold text-center my-8 pt-36">
        Login Here
        <span className="block h-1 w-16 bg-yellow-500 mx-auto mt-2 rounded"></span>
      </h2>
   
      <section className="flex justify-center items-center">
      <form className="flex w-96 flex-col bg-slate-100 p-8 rounded-lg" onSubmit={handleSubmit()}>
        <div className=" my-2">
          <div className="mb-2 block">
<InputLabel htmlFor="email">Email</InputLabel>          </div>
        <TextInputComponent
        control={control}
        name="email" 
        errMsg={errors.email?.message}
        />
        </div>
        <div className=" my-2">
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
        <div className="">
          <span> Not registered yet?</span>{" "}
          <Link to="/register" className="text-yellow-600 hover:text-yellow-500">
            Register Here
          </Link>
        </div>
     <SubmitButton > Login </SubmitButton>
      </form>
      </section>
    </>
  );
};
export default Login;

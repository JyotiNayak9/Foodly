import { useController } from "react-hook-form"
import Select from "react-select"

// export interface InputLabelProps{
//     children: any, 
//     htmlFor: string
// }

// export interface TextInputInterface {
//     control: any
//     name: string
//     defaultValue?: string | undefined
//     errMsg?: string | null
//     type?: string
//     row?:number
// }
// export interface ImageInputInterface{
//     type: any
//     name:string
//     errMsg?: string 
//     control: any
//     onChange: any
// }
export const InputLabel = ({children, htmlFor}) => {
    return(
        <>
        <label htmlFor={htmlFor} className=""> {children} </label>
        </>
    )
}

export const TextInputComponent = ({type="text",control,name, defaultValue, errMsg=null,placeholder=null}) => {
    const {field} = useController({
        control: control,
        name:name,
        defaultValue: defaultValue,
      
    })
    return(
        <>
        <input
              type={type}           
              {...field}
              placeholder={placeholder}
            className={`mt-1 w-full rounded-md  ${errMsg? 'border-red-500' : 'border-black-100'} bg-white text-sm text-gray-700 shadow-sm focus:border-yellow-500 focus:ring-yellow-500`}
            />
            <span className="text-sm italic text-red-800">
             {errMsg}
            </span>
        </>
    )
}

export const TextAreaInputComponent = ({row=5,control,name, defaultValue,  errMsg=null,placeholder=null}) => {
    const {field} = useController({
        control: control,
        name:name,
        defaultValue: defaultValue,
       
    })
    return(
        <>
       <textarea 
       {...field}
       rows={row} 
       placeholder={placeholder}
       style={{resize:"none"}} 
       className={`mt-1 w-full rounded-md ${errMsg? 'border-red-500' : 'border-black-100'}  bg-white text-sm text-gray-700 shadow-sm focus:border-yellow-500 focus:ring-yellow-500`}>{defaultValue}</textarea>
            <span className="text-sm italic text-red-800">
             {errMsg}
            </span>
        </>
    )
}

export const SelectOptionComponent = ({options,control, name, errMsg=""}) => {
    const {field} = useController({
        name: name,
        control: control,      
       
    })
    return(
        <>
        <select
             {...field}
              className="mt-1 w-full rounded-md border-gray-200 bg-white text-sm text-gray-700 shadow-sm focus:border-violet-600 focus:ring-violet-600"
            >
                {
                options && options.map((row, i)=>(
                    <option key={i} value={row.value}>{row.label}</option>
                ))
            }
          </select>
          <span className="text-sm italic text-red-800">
             {errMsg}
            </span>
        </>
    )
}

export const SelectComponent = ({options,control, name, errMsg=""}) => {
    const {field} = useController({
        name: name,
        control: control,      
       
    })
    return(
        <>
        <Select options={options} {...field}  className=" mt-1 w-full rounded-md border-gray-200 bg-white text-sm text-gray-700 shadow-sm focus:border-violet-600 focus:ring-violet-600 " />
        
          <span className="text-sm italic text-red-800">
             {errMsg}
            </span>
        </>
    )
}

export const RoleSelectComponent = ({control, name, errMsg=""}) => {
    return(
        <>
        <SelectOptionComponent
        options= {
            [{label:"Buyer",value:"customer"},{label:"Seller",value:"seller"}]
        }
        control={control}
         name={name}
    
          errMsg={errMsg}
        />
        </>
    )
}

export const StatusSelectComponent = ({control, name, errMsg=""}) => {
return(
    <>
     <SelectComponent
        options= {
            [{label:"Publish",value:"active"},{label:"Unpublish",value:"inactive"}]
        }
        control={control}
         name={name}
    
          errMsg={errMsg}
        />
    </>
)
}


export const SubmitButton = ({loading = false, children}) => {
    return (
        <>
          <button disabled={loading} type="submit" className="disabled:cursor-not-allowed disabled:bg-yellow-300 mx-3  px-5 py-3 mt-4 sm:mt-6  text-sm font-medium text-center text-white bg-yellow-500 rounded-lg focus:ring-4 focus:ring-yellow-200  hover:bg-yellow-600">
            {children}
        </button>
        </>
    )
}

export const CancelButton = ({loading = false, children}) => {
    return (
        <>
          <button disabled={loading} type="submit" className="disabled:cursor-not-allowed mx-3 op disabled:bg-red-300 inline-flex items-center px-5 py-3 mt-4 sm:mt-6 text-sm font-medium text-center text-white bg-red-700 rounded-lg focus:ring-4 focus:ring-red-200 dark:focus:ring-red-900 hover:bg-red-800">
            {children}
        </button>
        </>
    )
}


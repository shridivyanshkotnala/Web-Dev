import React from 'react'
import clsx from 'clsx'


const Textbox =  React.forwardRef(({
    type,
    placeholder,
    label,
    className,
    register,
    name, 
    error

}, ref)=> {
    return(
        <div className='w-full flex flex-col gap-1'>
            {label && <label htmlFor={name} className='text-slate-800'> {label} </label>}

            <div>
                <input type={type}
                placeholder={placeholder}
                name={name}
                ref={ref}
                aria-invalid={error ? "true" : "false"} // accessibility : you can also use here {!!error} as it will return true when error is present
                className = {clsx("bg-transparent px-3 py-2.5 2xl:py-3 border border-gray-300  placeholder-gray-400 text-gray-900 outline-none text-base focus:ring-2 ring-blue-300" , className)}
                //dont use {...register} as it degrades component reusability as you are tightly coupling it with react-hook-form from core component only , instead pass register as prop from parent component as in <Textbox  register={register("email", {required: "Email is required"})} in the login.jsx 
                 />
            </div>
            {error && (<span role="alert" className='text-xs text-red-600 mt-0.5'> {error.message} </span>)}
        </div>

    )
})

export default Textbox

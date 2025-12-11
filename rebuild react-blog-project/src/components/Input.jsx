import React, { useId } from 'react'

function Input({
    label,
    type = "text",
    ref,
    className = "",
    ...props
}) {
    const id = useId()
    return (
        <>
            {label && <label className='inline-block mb-1 pl-1' htmlFor={id}>{label}</label>}

            <input
                id={id}
                type={type}
                ref={ref}
                className={`${className} px-3 py-2 rounded-lg bg-white text-black outline-none focus:bg-gray-50 duration-200 border border-gray-200 w-full`}
                {...props}
            />
        </>
    )
}

export default Input
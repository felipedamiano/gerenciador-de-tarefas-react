function Button (props) {
    return (
        <button
            className="bg-slate-400 p-2 rounded-md text-white hover:cursor-pointer hover:bg-slate-400/70"
            {...props}
        >
            {props.children}
        </button>
    )
}

export default Button;
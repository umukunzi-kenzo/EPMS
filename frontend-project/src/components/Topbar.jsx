export default function Topbar ({title}) {
    return(
        <div className="bg-white border-b px-6 py-3 flex items-center justify-between">
            <h1 className="text-xl font-semibold text-gray-800">{title}</h1>
            <span  className=" text-sm text-gray-500">Hi, <strong>{localStorage.getItem("username")}</strong></span>
        </div>
    )
}
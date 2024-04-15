'use client'

function PoweredBy({ labelClassName, containerClassName, imgClassName }) {
    console.log("labelClassName "+labelClassName);
  return (
    <div className={"flex flex-1 justify-center items-end pb-10 "+containerClassName} >
        <div className="flex flex-col justify-center items-center" >
            <p className={"text-sm font-Poppins font-medium text-white "+labelClassName} >Powered By</p>
            <img src="/images/simpra-logo.png" className={"object-cover h-10 "+imgClassName} />
        </div>
    </div>
  )
}

// PoweredBy.defaultProps = {
//     labelClassName: "",
//     containerClassName: "", 
//     imgClassName: ""
// }

export default PoweredBy;
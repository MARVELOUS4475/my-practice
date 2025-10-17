import React from 'react'

const CustomButton = ({ bgcolor,txcolor,bradius, btnFunc, cname,children}) => {
      const btnstyle = {
        padding:"10px 20px",
        margin:"5px",
        background: bgcolor ||"#007bff",
        color:txcolor ||"white",
        border:"none",
        borderRadius:bradius ||"4px",
        cursor:"pointer",
      };
    
      
  return (
    <button  onClick={btnFunc} className={cname} style={btnstyle}>{children ||"click me"}</button>
  )
}


export default CustomButton
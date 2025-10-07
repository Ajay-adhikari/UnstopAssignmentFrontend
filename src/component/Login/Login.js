import React from 'react'
import LoginCard from './LoginCard'
import MyImage from "../../image/loginpageimage.png"; // path relative to your component

const login = () => {
  return (
    <>
     <div className="loginPage w-full bg-primary min-h-screen flex flex-col lg:flex-row items-center justify-between px-6 sm:px-10 lg:px-[74px] py-[60px] lg:py-[75px] gap-10">
  {/* Left Image Section */}
  <div className="flex items-center justify-center w-full lg:w-1/2">
    <div className="w-[300px] sm:w-[400px] lg:w-[541px] h-[300px] sm:h-[400px] lg:h-[541px]">
      <img
        src={MyImage}
        alt="Description"
        className="w-full h-full object-cover rounded-xl"
      />
    </div>
  </div>

  {/* Right Login Card Section */}
  <div className="w-full lg:w-1/2 flex justify-center">
    <LoginCard />
  </div>
</div>



    </>
  )
}

export default login
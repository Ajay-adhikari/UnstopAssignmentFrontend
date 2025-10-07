import React, { useEffect } from 'react'
import Girl from "../../image/girl.jpg"
import { Button } from '../ui/button';
import { useNavigate } from 'react-router-dom';
const Main = () => {
    const token = localStorage.getItem("user");
    const name = JSON.parse(token).username;
    const gmail = JSON.parse(token).email;
    const gender = JSON.parse(token).gender;
    const navigate = useNavigate();
    const handlesubmit=()=>{
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate('/');
    }
    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) {
            navigate('/');
        }
    }, []);
    return (
        <div className='flex flex-col  items-center justify-center h-screen gap-[113px] '>
            <div className="text-center mb-8">
                <h1 className="text-3xl font-bold font-poppins font-medium text-[36px] leading-[136%] text-gray-900 s">Welcome to</h1>
                <h2 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent ">
                    Unstop
                </h2>
            </div>

                <div className='w-fill max-w-[267px]  h-[311px] bg-[ rgba(226, 226, 226, 1)] border border-gray-300 rounded-[20px] gap-[20px] p-[20px] shadow-lg '>
                    <div className='w-[120px] h-[120px] rounded-full overflow-hidden mx-auto mb-[20px]'>
                        <img alt='Welcome to Unstop' src={Girl}></img>

                    </div>
                    <div className='text-center gap-[10px]'>
                        <h1>{name}</h1>
                        <h1>{gmail}</h1>
                        <h1>{gender}</h1>
                    </div>
                    <div className='text-center mt-[20px] h-[48px]'>
                        
                        <Button
                            type="submit"
                            onClick={()=>handlesubmit()}
                            className="w-[137px] h-full bg-[#6358DC] rounded-[16px] text-white font-medium"
                        >
                            Logout
                        </Button>
                    </div>

                </div>
            </div>

        
    )
}

export default Main
import React from 'react'
import { useContext } from 'react'
import { dataContext } from '../context/UserContext'
import axios from 'axios'

function Home() {

    const { userData, setUserData, serverUrl } = useContext(dataContext)

    const handleLogout = async () => {
        try {

            await axios.post(`${serverUrl}/logout`, {}, {
                withCredentials: true
            })

            setUserData(null)

        } catch (error) {
            console.log(error)
        }
    }

    return (
        <div className='w-full h-screen bg-gray-800 flex flex-col items-center justify-center gap-[20px]'>

            <div className='w-[100px] h-[100px] rounded-full bg-white overflow-hidden relative border-2 border-white'>
                <img src={userData?.profileImage} className='w-full h-full' />
            </div>

            <p className='text-white text-[20px]'>Hey <span className='text-[#0eb6c2] font-semibold'>{userData?.firstName}</span>, Welcome!</p>

            <button className='px-[20px] bg-[#0eb6c2] outline-none border-none px-[10px] py-[5px] rounded-lg text-white font-semibold hover:bg-[#0fabb6] transition-all' onClick={handleLogout}>Logout</button>
        </div>
    )
}

export default Home
import React, { useContext, useRef, useState } from 'react'
import dp from '../assets/empty.webp'
import { dataContext } from '../context/UserContext'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function Signup() {

    const { serverUrl, userData, setUserData, getUserData } = useContext(dataContext)

    const [firstName, setFirstName] = useState('')
    const [lastName, setLastName] = useState('')
    const [userName, setUserName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')


    const navigate = useNavigate()

    const handleSignUp = async (e) => {
        e.preventDefault()
        try {
            let formData = new FormData()
            formData.append("firstName", firstName)
            formData.append("lastName", lastName)
            formData.append("userName", userName)
            formData.append("email", email)
            formData.append("password", password)

            if (backendImage) {
                formData.append("profileImage", backendImage)
            }

            let { data } = await axios.post(`${serverUrl}/signup`, formData, {
                withCredentials: true,
                headers: {
                    "Content-Type": "multipart/form-data"
                }
            })
            await getUserData()
            setUserData(data.user)

            navigate('/home')

            console.log(data)

        } catch (error) {
            console.log(error.message)
        }
    }

    const file = useRef(null)

    const [frontendImage, setFrontendImage] = useState(dp)
    const [backendImage, setBackendImage] = useState(null)

    const handleImage = (e) => {
        let file = e.target.files[0]
        setBackendImage(file)
        let image = URL.createObjectURL(file)
        setFrontendImage(image)
    }

    return (
        <div className='w-full h-[100vh] flex items-center justify-center bg-black'>
            <div className='w-[90%] max-w-[500px] h-[600px] bg-gray-800 rounded flex flex-col justify-center items-center gap-[20px]'>
                <h1 className='text-white text-[20px] font-semibold'>Sign Up</h1>
                <form className='w-full flex flex-col items-center justify-center gap-[20px]'
                    onSubmit={handleSignUp}>

                    <input type='file' hidden ref={file} onChange={handleImage} />

                    <div className='w-[100px] h-[100px] rounded-full bg-white overflow-hidden relative border-2 border-white'>
                        <img src={frontendImage} className='w-full h-full' />
                        <div className='absolute w-full h-full bg-black top-0 opacity-0 hover:opacity-20 transition-all cursor-pointer flex items-center justify-center text-white font-bold text-[20px]' onClick={() => file.current.click()}>
                            +
                        </div>
                    </div>

                    <div className='w-[80%] h-[50px] flex justify-center items-center gap-[10px]'>
                        <input type='text' placeholder='first name' className='w-[50%] h-full bg-white outline-none border-none px-[10px] py-[5px] rounded-lg' value={firstName} onChange={e => setFirstName(e.target.value)} />
                        <input type='text' placeholder='last name' className='w-[50%] h-full bg-white outline-none border-none px-[10px] py-[5px] rounded-lg' value={lastName} onChange={e => setLastName(e.target.value)} />
                    </div>

                    <input type='text' placeholder='username' className='w-[80%] h-[50px] bg-white outline-none border-none px-[10px] py-[5px] rounded-lg' value={userName}
                        onChange={e => setUserName(e.target.value)} />
                    <input type='email' placeholder='email' className='w-[80%] h-[50px] bg-white outline-none border-none px-[10px] py-[5px] rounded-lg' value={email}
                        onChange={e => setEmail(e.target.value)} />
                    <input type='password' placeholder='password' className='w-[80%] h-[50px] bg-white outline-none border-none px-[10px] py-[5px] rounded-lg' value={password}
                        onChange={e => setPassword(e.target.value)} />

                    <button className='w-[80%] h-[50px] bg-[#0eb6c2] outline-none border-none px-[10px] py-[5px] rounded-lg text-white font-semibold hover:bg-[#0fabb6] transition-all'>Sign Up</button>

                    <p className='text-white text-[16px]'>Already have an account? <span className='text-[#11d2e0] hover:underline hover:text-[#11b8c4] transition-all cursor-pointer font-semibold' onClick={() => navigate('/login')}>Login</span></p>
                </form>
            </div>
        </div>
    )
}

export default Signup
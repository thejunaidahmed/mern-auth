import React, { useContext, useState } from 'react'
import { dataContext } from '../context/UserContext'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function Login() {

    const { serverUrl, userData, setUserData, getUserData } = useContext(dataContext)

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const navigate = useNavigate()


    const handleLogin = async (e) => {
        e.preventDefault()

        try {

            const { data } = await axios.post(`${serverUrl}/login`, {
                email,
                password
            }, {
                withCredentials: true
            })

            setUserData(data.user)
            await getUserData()

            navigate('/')

            console.log(data)


        } catch (error) {
            console.log(error.message)
            const message =
                error?.response?.data?.message ||
                error.message ||
                "Login failed";

            alert(message)
        }
    }


    return (
        <div className='w-full h-[100vh] flex items-center justify-center bg-black'>
            <div className='w-[90%] max-w-[500px] h-[600px] bg-gray-800 rounded flex flex-col justify-center items-center gap-[20px]'>
                <h1 className='text-white text-[20px] font-semibold'>Login</h1>
                <form className='w-full flex flex-col items-center justify-center gap-[20px]'
                    onSubmit={handleLogin}>

                    <input type='email' placeholder='email' className='w-[80%] h-[50px] bg-white outline-none border-none px-[10px] py-[5px] rounded-lg' value={email}
                        onChange={e => setEmail(e.target.value)} />
                    <input type='password' placeholder='password' className='w-[80%] h-[50px] bg-white outline-none border-none px-[10px] py-[5px] rounded-lg' value={password}
                        onChange={e => setPassword(e.target.value)} />

                    <button className='w-[80%] h-[50px] bg-[#0eb6c2] outline-none border-none px-[10px] py-[5px] rounded-lg text-white font-semibold hover:bg-[#0fabb6] transition-all'>Login</button>

                    <p className='text-white text-[16px]'>Want to create new account? <span className='text-[#11d2e0] hover:underline hover:text-[#11b8c4]  transition-all cursor-pointer font-semibold' onClick={() => navigate('/signup')}>Sign Up</span></p>
                </form>
            </div>
        </div>
    )
}

export default Login
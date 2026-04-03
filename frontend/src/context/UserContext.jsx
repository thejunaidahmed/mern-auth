import axios from 'axios'
import React, { createContext } from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export const dataContext = createContext()

function Usercontext({ children }) {

    let navigate = useNavigate()

    const [userData, setUserData] = useState(null)

    const serverUrl = "http://localhost:5000/api"

    const getUserData = async () => {
        try {
            let { data } = await axios.get(`${serverUrl}/getUserData`, {
                withCredentials: true
            })
            setUserData(data)

        } catch (error) {
            navigate('/login')
            console.log(error)
        }
    }

    const data = {
        serverUrl,
        userData,
        setUserData,
        getUserData

    }

    useEffect(() => {
        getUserData()
    }, [])

    return (
        <dataContext.Provider value={data}>
            {children}
        </dataContext.Provider>
    )
}

export default Usercontext
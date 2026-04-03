import uploadOnCloudinary from "../config/cloudinary.js"
import generateToken from "../config/token.js"
import User from "../model/user.model.js"
import bcrypt from "bcryptjs"


export const signup = async (req, res) => {
    try {

        const { firstName, lastName, email, password, userName } = req.body

        if (!firstName || !lastName || !email || !password || !userName) {
            return res.status(400).json({
                message: "Send all details"
            })
        }

        let profileImage;
        if (req.file) {
            profileImage = await uploadOnCloudinary(req.file.path)
        }


        let existUser = await User.findOne({ email })

        if (existUser) {
            return res.status(400).json({
                message: "User already exist"
            })
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const user = await User.create({
            firstName,
            lastName,
            email,
            password: hashedPassword,
            userName,
            profileImage
        })


        let token;
        try {
            token = generateToken(user._id)
        } catch (error) {
            console.log(error)
        }


        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENVIRONMENT == "production",
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        })


        return res.status(201).json(user)

    } catch (error) {
        res.status(500).json({
            message: "Internal Server Error"
        })
    }
}



export const login = async (req, res) => {
    try {

        const { email, password } = req.body

        if (!email || !password) {
            return res.status(400).json({
                message: "Send all details"
            })
        }

        const existUser = await User.findOne({ email })

        if (!existUser) {
            return res.status(400).json({
                message: "User does'nt exist"
            })
        }


        let matchPassword = await bcrypt.compare(password, existUser.password)

        if (!matchPassword) {
            return res.status(400).json({
                message: "Incorrect Password"
            })
        }

        let token;
        try {
            token = generateToken(existUser._id)
        } catch (error) {
            console.log(error)
        }

        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENVIRONMENT == 'production',
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        })


        res.status(201).json({
            message: "User LoggedIn Successfully",
            user: {
                firstName: existUser.firstName,
                lastName: existUser.lastName,
                email: existUser.email,
                password: existUser.password,
                userName: existUser.userName,
                profileImage: existUser.profileImage
            }
        })


    } catch (error) {
        res.status(500).json({
            message: "Internal Server Error"
        })
    }
}




export const logout = async (req, res) => {
    try {
        res.clearCookie("token", {
            httpOnly: true,
            sameSite: "strict",
            secure: process.env.NODE_ENVIRONMENT == 'production',
        })
        res.status(200).json({
            message: "Logout Successfully"
        })
    } catch (error) {
        res.status(500).json({
            message: "Internal Server Error"
        })
    }
}



export const getUserData = async (req, res) => {
    try {
        let userId = req.userId

        if (!userId) {
            return res.status(400).json({
                message: "User id is not found"
            })
        }

        let user = await User.findById(userId)

        if (!user) {
            return res.status(400).json({
                message: "User is not found"
            })
        }

        return res.status(200).json(user)

    } catch (error) {
        res.status(500).json({
            message: error
        })
    }
}
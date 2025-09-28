import jwt from 'jsonwebtoken'
const generateAccessToken = (userdetail) => {
    return jwt.sign(
        {   
            user_id:userdetail._id,
            email:userdetail.email
        },
        process.env.ACCESS_TOKEN_SECRET,
        {
            expiresIn : process.env.ACCESS_TOKEN_EXPIRY
        }
    )
}

const generateRefreshToken = (email) => {
     return jwt.sign(
        {   
            email
        },
        process.env.REFRESH_TOKEN_SECRET,
        {
            expiresIn : process.env.REFRESH_TOKEN_EXPIRY
        }
    )
}

export {generateAccessToken,generateRefreshToken}
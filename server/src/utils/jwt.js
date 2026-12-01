import jwt from "jsonwebtoken";

export const generateAccessToken = (user)=>{
    return jwt.sign(
        {
           userId: user.id,
           username: user.username,
           isDeleted: user.isDeleted
        },
        process.env.JWT_SECRET,
       {
         expiresIn: "7d",
       }
    );
};
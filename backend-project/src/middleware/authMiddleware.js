import jwt from "jsonwebtoken";

class AuthMiddleware{
     protect(req, res, next){
        try {
            const token = req.headers.authorization?.split(" ")[1];

            if(!token){
                return res.status(401).json({ message:"no token" })
            }

            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.userId = decoded.id;
             
            next();
        } catch (error) {
             if (error.name === 'JsonWebTokenError') {
                return res.status(401).json({ message: "Invalid token" });
            }
            if (error.name === 'TokenExpiredError') {
                return res.status(401).json({ message: "Token expired" });
            }
            res.status(500).json({ message: error.message})
        }

    }
}

export default new AuthMiddleware();
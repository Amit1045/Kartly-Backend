// middleware/auth.js
import jwt from "jsonwebtoken";

export function authenticate(req, res, next) {
  const token = req.headers["authorization"]?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "No token provided" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;  // { id, role }
    next();
  } catch (err) {
    return res.status(403).json({ error: "Invalid token" });
  }
}



export function authorize(...roles) {
  return (req, res, next) => {
    console.log( "Role Got:", req.user.role);
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ error: "Forbidden" });
    }
    next();
  };
}

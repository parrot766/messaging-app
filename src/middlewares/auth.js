import jwt from "jsonwebtoken";

function authenticate(req, res, next) {
  const bearerHeader = req.headers.authorization;

  if (!bearerHeader) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  const bearer = bearerHeader.split(" ");
  const token = bearer[1];

  jwt.verify(token, process.env.JWT_SECRET, (err, data) => {
    if (err) {
      return res.status(401).json({ error: "Invalid token" });
    }

    req.user = {
      id: data.user.id,
    };

    next();
  });
}

export default authenticate;

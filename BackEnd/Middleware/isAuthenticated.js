import jwt from "jsonwebtoken";
const isUserAuthenticated = async (req, res, next) => {
  try {
    const token = req.cookies.token; //hame vo token mile gya
    if (!token) {
      return res.status(404).json({
        message: "Authentication Token is not found",
        success: false,
      });
    }
    const decodeData = jwt.verify(token, process.env.TOKEN_SECRET_KEY); // here we verify that to extract the token

    if (!decodeData) {
      return res.status(401).json({
        message: "Logged in User not found..",
        success:false,
      });
    }
    const loggedInUserId = decodeData?.userId; //jo id hamne di thi//ye wahi data hai jo hum jwt me dalte hai
    if (!loggedInUserId) {
      return res.status(400).json({
        message: "Logged in User id not found..",
        success: false,
      });
    }
    //agar logged in id mil gya
    req.id = loggedInUserId; //here we fetch then
    next();
  } catch (error) {
    console.log(error);
  }
};

export default isUserAuthenticated;

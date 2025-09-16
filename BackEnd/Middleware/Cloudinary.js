import { v2 as cloudinary } from 'cloudinary';
import dotenv from "dotenv"
dotenv.config()
cloudinary.config({
        cloud_name: process.env.CLOUD_NAME,
        api_key: process.env.CLOUD_API_KEY, 
        api_secret: process.env.CLOUD_API_SECRET // Click 'View API Keys' above to copy your API secret
    });

console.log("Cloudinary credentials:", {
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUD_API_KEY,
  api_secret: process.env.CLOUD_API_SECRET,
});
    
// const UploadOnCloudinary =async({file}) =>{
//     try {
//         const res =await cloudinary.uploader.upload(`${file}`)
//         if(res){
//             console.log("Uploaded file on the Cloudinary");
//         }
//     } catch (error) {
//         console.log(error)
//     }
// }
export default cloudinary;//export default cloudinary to upload file on the Cloudinary
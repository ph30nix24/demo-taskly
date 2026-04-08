import {v2 as cloudinary} from 'cloudinary';
import dotenv from "dotenv";
import fs from "fs";

dotenv.config({
    path: "./.env"
})

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
})

export const cloudinaryUpload = async (filepath) => {
    try {
        if(!filepath) return null;
    const response = await cloudinary.uploader.upload(filepath);
    console.log(`Uploaded to cloudinary ${response.secure_url}`);
    fs.unlinkSync(filepath); 
    return response
    }
    catch(error) {
        fs.unlinkSync(filepath);
        console.log('error while uploading image ',error);
        throw error
    }
}
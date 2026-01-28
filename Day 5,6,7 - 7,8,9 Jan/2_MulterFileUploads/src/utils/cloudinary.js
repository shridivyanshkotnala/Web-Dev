import {v2 as cloudinary} from 'cloudinary';
import dotenv from 'dotenv';
dotenv.config();
const fs = require('fs');


cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
})


const uploadToCloudinary = async (filePath)=>{
    try {
        if(!filePath) return null;
        const response = await cloudinary.uploader.upload(filePath,
            { resource_type : 'auto' }
        )
        console.log('Cloudinary upload response:', response.url);
        return response;

        // delete the file from local storage after succcessful upload
        fs.unlinkSync(filePath);
        
    } catch (error) {
        fs.unlinkSync(filePath); //Delete the file from local storage in case of error

        //here synchronous version is used because we want to ensure that the file is deleted before proceeding further

    
        console.error('Error uploading to Cloudinary:', error);
        throw error;
    }
}


export {uploadToCloudinary};
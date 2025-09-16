import multer from "multer"

const storage =multer.memoryStorage();//define which type he will use for file uploading though multar

export const singleUpload =multer({storage}).single("file")//fileName should be same as the file we upload from 
// FrontEnd
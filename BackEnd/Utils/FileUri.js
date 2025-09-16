import DataUriParser from "datauri/parser.js"

import path from "path"

const getDataUri =(file)=>{
const parser =new DataUriParser();
const extName =path.extname(file?.originalname).toString()//convert into string

return parser.format(extName, file.buffer);//Here we get that file Uri by using "dataUri parser" + "path"
}

export default getDataUri;
import path from "path";

const getDataUri = (file) => {
    if (!file) return null;

    const extName = path.extname(file.originalname).toString();
    return `data:image/${extName.split(".")[1]};base64,${file.buffer.toString("base64")}`;
};

export default getDataUri;

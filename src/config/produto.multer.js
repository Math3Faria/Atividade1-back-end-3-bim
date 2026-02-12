import multer from "multer";
import path from 'path';
import crypto from 'crypto';
import fs from 'fs';

const baseUploadDir = path.resolve(process.cwd(), 'uploads');

const createMulter = ({ folder }) => {
    const uploadDir = path.join(baseUploadDir, folder);
    if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

    const storage = multer.diskStorage({
        destination: (req, file, cb) => cb(null, uploadDir),
        filename: (req, file, cb) => {
            const hash = crypto.randomBytes(12).toString('hex');
            
            cb(null, `${hash}-${file.originalname}`);
        },
    });

    return multer({ storage });
};

export default createMulter;
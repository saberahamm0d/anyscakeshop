import { CldImage } from 'next-cloudinary';

export { CldImage };

export const cloudinaryConfig = {
  cloudName: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || 'demo',
};

export default cloudinaryConfig;

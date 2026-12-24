import cloudinary, { isCloudinaryConfigured } from '../config/cloudinary.js';

/**
 * Uploads an image buffer to Cloudinary.
 * Falls back to a base64 data URI when Cloudinary credentials are not configured
 * so local development works out of the box.
 */
export const uploadBufferToCloudinary = (buffer, mimetype, folder = 'new_year_surprise_2027') => {
  if (!isCloudinaryConfigured()) {
    const base64 = buffer.toString('base64');
    return Promise.resolve({
      url: `data:${mimetype};base64,${base64}`,
      isFallback: true,
    });
  }

  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: 'image',
        transformation: [{ quality: 'auto', fetch_format: 'auto' }],
      },
      (error, result) => {
        if (error) {
          return reject(error);
        }
        resolve({
          url: result.secure_url,
          publicId: result.public_id,
          isFallback: false,
        });
      }
    );

    stream.end(buffer);
  });
};


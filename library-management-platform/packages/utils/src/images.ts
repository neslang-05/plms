import sharp from 'sharp';

export const resizeImage = async (
  buffer: Buffer,
  width: number,
  height: number,
  fit: keyof sharp.FitEnum = 'cover',
): Promise<Buffer> => {
  return sharp(buffer).resize(width, height, { fit }).toBuffer();
};

export const generateThumbnail = async (buffer: Buffer): Promise<Buffer> => {
  return resizeImage(buffer, 300, 400, 'cover');
};

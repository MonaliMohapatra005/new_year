import { nanoid } from 'nanoid';
import Surprise from '../models/Surprise.js';
import { uploadBufferToCloudinary } from '../utils/uploadToCloudinary.js';

/**
 * @desc    Upload single or multiple images to Cloudinary
 * @route   POST /api/surprises/upload
 * @access  Public
 */
export const uploadImages = async (req, res, next) => {
  try {
    if (!req.files || req.files.length === 0) {
      res.status(400);
      throw new Error('Please select at least one image to upload.');
    }

    const uploads = await Promise.all(
      req.files.map((file) => uploadBufferToCloudinary(file.buffer, file.mimetype))
    );

    res.status(200).json({
      success: true,
      urls: uploads.map((u) => u.url),
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create a new personalized New Year surprise
 * @route   POST /api/surprises
 * @access  Public
 */
export const createSurprise = async (req, res, next) => {
  try {
    const {
      senderName,
      receiverName,
      message,
      signature,
      theme,
      backgroundColor,
      music,
      senderPhoto,
      receiverPhoto,
      galleryPhotos,
      expiresAt,
    } = req.body;

    if (!senderName?.trim() || !receiverName?.trim() || !message?.trim()) {
      res.status(400);
      throw new Error('Sender name, receiver name, and New Year message are required.');
    }

    let parsedExpiresAt = null;
    if (expiresAt) {
      const date = new Date(expiresAt);
      if (Number.isNaN(date.getTime()) || date <= new Date()) {
        res.status(400);
        throw new Error('Expiration date must be a valid future date.');
      }
      parsedExpiresAt = date;
    }

    const uniqueId = nanoid(8);

    const surprise = await Surprise.create({
      uniqueId,
      senderName: senderName.trim(),
      receiverName: receiverName.trim(),
      message: message.trim(),
      signature: signature?.trim() || '',
      theme: theme || 'golden-luxury',
      backgroundColor: backgroundColor || '#0f0728',
      music: music || 'festive-chimes',
      senderPhoto: senderPhoto || '',
      receiverPhoto: receiverPhoto || '',
      galleryPhotos: Array.isArray(galleryPhotos) ? galleryPhotos.slice(0, 8) : [],
      expiresAt: parsedExpiresAt,
    });

    res.status(201).json({
      success: true,
      data: surprise,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get a surprise by its unique ID
 * @route   GET /api/surprises/:id
 * @access  Public
 */
export const getSurpriseById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const surprise = await Surprise.findOne({ uniqueId: id });

    if (!surprise) {
      res.status(404);
      throw new Error('Surprise not found or has expired.');
    }

    if (surprise.expiresAt && new Date(surprise.expiresAt) < new Date()) {
      res.status(410);
      throw new Error('This New Year surprise link has expired.');
    }

    surprise.views += 1;
    await surprise.save();

    res.status(200).json({
      success: true,
      data: surprise,
    });
  } catch (error) {
    next(error);
  }
};


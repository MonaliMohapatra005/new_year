import mongoose from 'mongoose';

const surpriseSchema = new mongoose.Schema(
  {
    uniqueId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    senderName: {
      type: String,
      required: [true, 'Sender name is required'],
      trim: true,
      maxlength: [60, 'Sender name cannot exceed 60 characters'],
    },
    receiverName: {
      type: String,
      required: [true, 'Receiver name is required'],
      trim: true,
      maxlength: [60, 'Receiver name cannot exceed 60 characters'],
    },
    message: {
      type: String,
      required: [true, 'New Year message is required'],
      trim: true,
      maxlength: [1200, 'Message cannot exceed 1200 characters'],
    },
    signature: {
      type: String,
      trim: true,
      maxlength: [80, 'Signature cannot exceed 80 characters'],
      default: '',
    },
    theme: {
      type: String,
      enum: [
        'golden-luxury',
        'romantic-pink',
        'purple-galaxy',
        'midnight-fireworks',
        'cute-hearts',
        'elegant-floral',
      ],
      default: 'golden-luxury',
    },
    backgroundColor: {
      type: String,
      default: '#0f0728',
    },
    music: {
      type: String,
      default: 'festive-chimes',
    },
    senderPhoto: {
      type: String,
      default: '',
    },
    receiverPhoto: {
      type: String,
      default: '',
    },
    galleryPhotos: {
      type: [String],
      default: [],
      validate: {
        validator: (arr) => arr.length <= 8,
        message: 'You can upload up to 8 gallery photos',
      },
    },
    expiresAt: {
      type: Date,
      default: null,
    },
    views: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Automatically expire documents if expiresAt is set
surpriseSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

const Surprise = mongoose.model('Surprise', surpriseSchema);

export default Surprise;


const mongoose = require('mongoose');

const mediaSchema = new mongoose.Schema(
  {
    url: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      enum: ['image', 'video'],
      default: 'image',
    },
    source: {
      type: String,
      enum: ['user-upload', 'ai-generated'],
      default: 'user-upload',
    },
  },
  { _id: false }
);

const adSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    category: {
      type: String,
      required: true,
      trim: true,
    },
    subCategory: {
      type: String,
      required: true,
      trim: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    description: {
      type: String,
      required: true,
      maxlength: 2000,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    media: [mediaSchema],
    generatedDescription: {
      type: String,
    },
    hashtags: [
      {
        type: String,
        trim: true,
      },
    ],
    generatedImageUrl: {
      type: String,
    },
    socialDispatch: {
      whatsapp: {
        status: {
          type: String,
          enum: ['pending', 'sent', 'failed'],
          default: 'pending',
        },
        error: String,
      },
      meta: {
        status: {
          type: String,
          enum: ['pending', 'sent', 'failed'],
          default: 'pending',
        },
        error: String,
      },
    },
  },
  {
    timestamps: true,
  }
);

const Ad = mongoose.model('Ad', adSchema);

module.exports = { Ad };


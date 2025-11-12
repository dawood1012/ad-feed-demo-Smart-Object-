const path = require('path');
const fs = require('fs');
const express = require('express');
const multer = require('multer');
const { v4: uuidv4 } = require('uuid');
const { Ad } = require('../models/Ad');
const { asyncHandler } = require('../utils/asyncHandler');
const { authGuard } = require('../middleware/auth');
const { generateAdCopy, generatePromotionalImage } = require('../services/aiService');
const { distributeAd } = require('../services/socialService');
const { logger } = require('../utils/logger');
const { ensureUploadsDir, toPublicUrl } = require('../services/storageService');

const router = express.Router();

const uploadsDir = ensureUploadsDir();

const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, uploadsDir);
  },
  filename(req, file, cb) {
    const ext = path.extname(file.originalname);
    cb(null, `${Date.now()}-${uuidv4()}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: {
    fileSize: 15 * 1024 * 1024, // 15 MB
  },
  fileFilter(req, file, cb) {
    const allowed = ['image/jpeg', 'image/png', 'image/webp', 'video/mp4'];
    if (!allowed.includes(file.mimetype)) {
      return cb(new Error('Unsupported file type.'));
    }
    return cb(null, true);
  },
});

function uploadMiddleware(req, res, next) {
  const handler = upload.array('media', 5);
  handler(req, res, (error) => {
    if (error) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }
    return next();
  });
}

router.get(
  '/',
  asyncHandler(async (req, res) => {
    const ads = await Ad.find({})
      .populate('user', 'name email')
      .sort({ createdAt: -1 });

    return res.json({
      success: true,
      data: ads,
    });
  })
);

router.post(
  '/',
  authGuard,
  uploadMiddleware,
  asyncHandler(async (req, res) => {
    const { category, subCategory, title, description, price } = req.body;

    if (!category || !subCategory || !title || !price) {
      return res.status(400).json({
        success: false,
        message:
          'Category, sub-category, title, and price are required to create an ad.',
      });
    }

    const numericPrice = parseFloat(price);
    if (Number.isNaN(numericPrice) || numericPrice < 0) {
      return res.status(400).json({
        success: false,
        message: 'Price must be a positive number.',
      });
    }

    const mediaFiles =
      req.files?.map((file) => ({
        url: toPublicUrl(path.basename(file.path)),
        type: file.mimetype.startsWith('video') ? 'video' : 'image',
        source: 'user-upload',
      })) || [];

    const baseDescription = description || 'An exciting offer awaits you!';

    const aiCopy = await generateAdCopy({
      title,
      description: baseDescription,
      category,
      price: numericPrice,
    });

    const aiImage = await generatePromotionalImage({
      title,
      category,
      description: aiCopy.description || baseDescription,
    });

    if (aiImage) {
      mediaFiles.push({
        url: aiImage.publicUrl,
        type: 'image',
        source: 'ai-generated',
      });
    }

    const ad = await Ad.create({
      user: req.user._id,
      category,
      subCategory,
      title,
      description: baseDescription,
      price: numericPrice,
      media: mediaFiles,
      generatedDescription: aiCopy.description,
      hashtags: aiCopy.hashtags,
      generatedImageUrl: aiImage?.publicUrl ?? null,
    });

    const populatedAd = await ad.populate('user', 'name email');

    distributeAd(populatedAd)
      .then((result) => {
        populatedAd.socialDispatch = {
          whatsapp: result.whatsapp,
          meta: result.meta,
        };
        return populatedAd.save();
      })
      .catch((error) => {
        logger.error('Failed to distribute ad to social platforms', error);
        populatedAd.socialDispatch = {
          whatsapp: { status: 'failed', error: error.message },
          meta: { status: 'failed', error: error.message },
        };
        populatedAd.save().catch((err) =>
          logger.error('Failed to persist social dispatch failure', err)
        );
      });

    return res.status(201).json({
      success: true,
      data: populatedAd,
    });
  })
);

router.delete(
  '/:id',
  authGuard,
  asyncHandler(async (req, res) => {
    const { id } = req.params;

    const ad = await Ad.findById(id);
    if (!ad) {
      return res.status(404).json({
        success: false,
        message: 'Ad not found.',
      });
    }

    if (ad.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to delete this ad.',
      });
    }

    await ad.deleteOne();

    ad.media
      .filter((item) => item.source === 'user-upload')
      .forEach((item) => {
        const filePath = path.resolve(process.cwd(), item.url.replace('/uploads', 'uploads'));
        fs.unlink(filePath, () => {});
      });

    return res.json({
      success: true,
      message: 'Ad deleted successfully.',
    });
  })
);

module.exports = router;


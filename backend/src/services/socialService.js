const axios = require('axios');
const { env } = require('../config/env');
const { logger } = require('../utils/logger');

async function postToWebhook(url, payload, platform) {
  if (!url) {
    logger.warn(`${platform} webhook URL not configured. Skipping dispatch.`);
    return { status: 'skipped' };
  }

  try {
    await axios.post(url, payload, {
      timeout: 5000,
    });
    logger.info(`Ad dispatched to ${platform}`);
    return { status: 'sent' };
  } catch (error) {
    logger.error(`Failed to dispatch ad to ${platform}`, error?.message || '');
    return { status: 'failed', error: error.message };
  }
}

function serializeAdForSocial(ad) {
  return {
    id: ad._id,
    title: ad.title,
    description: ad.description,
    generatedDescription: ad.generatedDescription,
    hashtags: ad.hashtags,
    price: ad.price,
    category: ad.category,
    subCategory: ad.subCategory,
    media: ad.media,
    generatedImageUrl: ad.generatedImageUrl,
    postedAt: ad.createdAt,
    user: {
      id: ad.user?._id,
      name: ad.user?.name,
    },
  };
}

async function distributeAd(ad) {
  const payload = serializeAdForSocial(ad);

  const [whatsapp, meta] = await Promise.all([
    postToWebhook(env.WHATSAPP_WEBHOOK_URL, payload, 'WhatsApp'),
    postToWebhook(env.META_GRAPH_WEBHOOK_URL, payload, 'Meta'),
  ]);

  return { whatsapp, meta };
}

module.exports = { distributeAd };


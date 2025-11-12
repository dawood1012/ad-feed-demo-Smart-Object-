const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const OpenAI = require('openai');
const { env } = require('../config/env');
const { logger } = require('../utils/logger');

let openaiClient;
if (env.OPENAI_API_KEY) {
  openaiClient = new OpenAI({ apiKey: env.OPENAI_API_KEY });
} else {
  logger.warn('OPENAI_API_KEY not provided. Falling back to mock AI outputs.');
}

async function generateAdCopy({ title, description, category, price }) {
  if (!openaiClient) {
    const fallbackDescription = `${description} — Discover the best deal in ${category}! Limited time price at $${price}.`;
    return {
      description: fallbackDescription,
      hashtags: ['#AdFeedDemo', '#GreatDeal', '#ShopNow'],
    };
  }

  const prompt = [
    'You are an advertising copywriter.',
    'Craft an engaging advertisement description and three short hashtags.',
    'Respond in JSON with keys "description" and "hashtags".',
    `Title: ${title}`,
    `Category: ${category}`,
    `Price: ${price}`,
    `Existing Description: ${description}`,
  ].join('\n');

  try {
    const completion = await openaiClient.responses.create({
      model: 'gpt-4.1-mini',
      input: prompt,
      response_format: { type: 'json_object' },
    });

    const content =
      completion?.output?.[0]?.content?.[0]?.text || completion?.output_text;
    if (!content) {
      throw new Error('Empty AI response for ad copy.');
    }

    const parsed = JSON.parse(content);
    return {
      description: parsed.description,
      hashtags: parsed.hashtags || [],
    };
  } catch (error) {
    logger.error('Failed to generate ad copy with OpenAI', error);
    const fallbackDescription = `${description} — Explore more from ${category}. Special price at $${price}.`;
    return {
      description: fallbackDescription,
      hashtags: ['#AdFeedDemo', '#AIEnhanced', '#Promo'],
    };
  }
}

async function generatePromotionalImage({ title, category, description }) {
  if (!openaiClient) {
    return null;
  }

  const prompt = `Create a vibrant promotional banner for an advertisement titled "${title}" in the "${category}" category. Include thematic imagery and composition that highlights: ${description}.`;

  try {
    const result = await openaiClient.images.generate({
      model: 'gpt-image-1',
      prompt,
      size: '1024x1024',
      response_format: 'b64_json',
    });

    const base64 = result?.data?.[0]?.b64_json;
    if (!base64) {
      throw new Error('OpenAI did not return image data.');
    }

    const buffer = Buffer.from(base64, 'base64');
    const filename = `ai-banner-${uuidv4()}.png`;
    const uploadDir = path.resolve(process.cwd(), 'uploads');

    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    const filePath = path.join(uploadDir, filename);
    fs.writeFileSync(filePath, buffer);

    return {
      filePath,
      filename,
      publicUrl: `/uploads/${filename}`,
      prompt,
    };
  } catch (error) {
    logger.error('Failed to generate promotional image', error);
    return null;
  }
}

module.exports = {
  generateAdCopy,
  generatePromotionalImage,
};


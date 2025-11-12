const nodemailer = require('nodemailer');
const { env } = require('../config/env');
const { logger } = require('../utils/logger');

let transporter;

function getTransporter() {
  if (transporter) {
    return transporter;
  }

  if (env.SMTP_HOST && env.SMTP_USER && env.SMTP_PASS) {
    transporter = nodemailer.createTransport({
      host: env.SMTP_HOST,
      port: env.SMTP_PORT,
      secure: env.SMTP_PORT === 465,
      auth: {
        user: env.SMTP_USER,
        pass: env.SMTP_PASS,
      },
    });
  } else {
    transporter = nodemailer.createTransport({
      jsonTransport: true,
    });
    logger.warn(
      'SMTP credentials missing. Falling back to JSON transport for emails.'
    );
  }

  return transporter;
}

async function sendVerificationEmail({ to, name, token }) {
  const verificationUrl = `${env.EMAIL_VERIFICATION_URL}?token=${token}`;

  const html = `
    <p>Hi ${name || 'there'},</p>
    <p>Thanks for signing up for AdFeed Demo. Please verify your email by clicking the button below:</p>
    <p><a href="${verificationUrl}" target="_blank" style="background:#2563eb;color:#fff;padding:10px 16px;text-decoration:none;border-radius:6px;">Verify Email</a></p>
    <p>If the button doesn't work, copy and paste this URL into your browser:</p>
    <p><code>${verificationUrl}</code></p>
    <p>The link will expire in 24 hours.</p>
  `;

  const mailOptions = {
    from: env.EMAIL_FROM,
    to,
    subject: 'Verify your email for AdFeed Demo',
    html,
  };

  const info = await getTransporter().sendMail(mailOptions);
  logger.info('Verification email dispatched', info);
  return info;
}

module.exports = { sendVerificationEmail };


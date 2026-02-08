const { registerPhpEndpoint } = require('./_helpers');
const twilio = require('twilio');

function getEnvOrBody(req, key, bodyKey) {
  return (req.body && (req.body[bodyKey || key] || req.body[bodyKey || key] === ''))
    ? req.body[bodyKey || key]
    : process.env[key];
}

module.exports = function register(app) {
  registerPhpEndpoint(app, 'chrom_ext_token.php', (req, res) => {
    const accountSid = process.env.TWILIO_ACCOUNT_SID;
    const apiKey = process.env.TWILIO_API_KEY;
    const apiSecret = process.env.TWILIO_API_SECRET;
    const appSid = getEnvOrBody(req, 'TWILIO_TWIML_APP_SID', 'as');
    const identity = getEnvOrBody(req, 'TWILIO_IDENTITY', 'identity') || 'client';

    const missing = [];
    if (!accountSid) missing.push('TWILIO_ACCOUNT_SID');
    if (!apiKey) missing.push('TWILIO_API_KEY');
    if (!apiSecret) missing.push('TWILIO_API_SECRET');
    if (!appSid) missing.push('TWILIO_TWIML_APP_SID');

    if (missing.length > 0) {
      return res.json({
        status: false,
        message: `Missing Twilio config: ${missing.join(', ')}.`,
      });
    }

    const AccessToken = twilio.jwt.AccessToken;
    const VoiceGrant = AccessToken.VoiceGrant;
    const voiceGrant = new VoiceGrant({
      outgoingApplicationSid: appSid,
      incomingAllow: true,
    });

    const token = new AccessToken(accountSid, apiKey, apiSecret, {
      identity,
      ttl: 3600,
    });
    token.addGrant(voiceGrant);

    return res.json({
      status: true,
      token: token.toJwt(),
      identity,
    });
  });
};

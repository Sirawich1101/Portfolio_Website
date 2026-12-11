/**
 * Exact intrinsic [width, height] dimensions for every static asset in public/assets/.
 * Keeps Cumulative Layout Shift (CLS) at zero across all viewports.
 */
export const ASSET_DIMENSIONS = {
  // Logos
  '/assets/logos/scb.svg': [240, 75],
  '/assets/logos/icdi-cmu.webp': [420, 99],
  '/assets/logos/cmu-step.webp': [276, 168],
  '/assets/logos/singha-sbc16.webp': [320, 113],
  '/assets/logos/psu-wittayanusorn.webp': [121, 160],

  // Profile Portrait
  '/assets/profile/sirawich-portrait.webp': [453, 680],

  // QR Codes (pure vector SVG)
  '/assets/scanalyze/qr-ios.svg': [256, 256],
  '/assets/scanalyze/qr-web.svg': [256, 256],

  // Site Covers (16:10 WebP)
  '/assets/sites/food-tracker.webp': [1280, 800],
  '/assets/sites/go-to-japan.webp': [1280, 800],
  '/assets/sites/law-stats.webp': [1280, 800],
  '/assets/sites/pm-workspace.webp': [1280, 800],
  '/assets/sites/realtime-wealth.webp': [1280, 800],
  '/assets/sites/scanalyze-app.webp': [1280, 800],
  '/assets/sites/scanalyze-proto.webp': [1280, 800],
  '/assets/sites/scanalyze-webapp.webp': [1280, 800],
  '/assets/sites/second-home.webp': [1280, 800],
  '/assets/sites/smartmeter.webp': [1280, 800],
  '/assets/sites/step-liff.webp': [1280, 800],
  '/assets/sites/travella.webp': [1280, 800],
  '/assets/sites/wordle.webp': [1280, 800],

  // Certificates
  '/assets/certificates/cert-academic-excellence.webp': [1200, 848],
  '/assets/certificates/cert-first-step-2026.webp': [1200, 849],
  '/assets/certificates/cert1.webp': [1200, 848],
  '/assets/certificates/cert2.webp': [1200, 981],
  '/assets/certificates/cert3.webp': [1200, 928],
  '/assets/certificates/cert4.webp': [1200, 927],
  '/assets/certificates/cert5.webp': [1200, 849],
  '/assets/certificates/cert6.webp': [1200, 902],

  // STeP Document Request
  '/assets/docrequest/line-admin.webp': [450, 801],
  '/assets/docrequest/line-engineer.webp': [450, 801],
  '/assets/docrequest/line-official.webp': [450, 801],

  // AI Food Tracker
  '/assets/foodtracker/line-chat.webp': [453, 900],
  '/assets/foodtracker/n8n-gemini.webp': [1200, 461],

  // Music Club
  '/assets/musicclub/photo1.webp': [1080, 1080],
  '/assets/musicclub/photo2.webp': [1080, 1080],
  '/assets/musicclub/photo3.webp': [1080, 1079],
  '/assets/musicclub/photo4.webp': [1080, 1080],

  // Pitching Day
  '/assets/pitching/photo1.webp': [800, 1200],
  '/assets/pitching/photo2.webp': [1200, 800],
  '/assets/pitching/photo5.webp': [1200, 800],

  // LinkedIn Posts
  '/assets/posts/ai-marketing-training-1.webp': [800, 533],
  '/assets/posts/ai-marketing-training-2.webp': [800, 533],
  '/assets/posts/ai-marketing-training-3.webp': [800, 533],
  '/assets/posts/cmu-executive-seminar-1.webp': [800, 533],
  '/assets/posts/cmu-executive-seminar-2.webp': [800, 533],
  '/assets/posts/cmu-executive-seminar-3.webp': [800, 533],
  '/assets/posts/cmu-executive-seminar-4.webp': [800, 533],
  '/assets/posts/cmu-executive-seminar-5.webp': [800, 533],
  '/assets/posts/cmu-executive-seminar-6.webp': [800, 533],

  // Singha Biz Course 16
  '/assets/sbc16/photo1.webp': [1200, 675],
  '/assets/sbc16/photo2.webp': [1200, 900],
  '/assets/sbc16/photo3.webp': [1200, 900],
  '/assets/sbc16/photo4.webp': [1200, 900],

  // SmartMeter
  '/assets/smartmeter/csv-export.webp': [1200, 919],
  '/assets/smartmeter/dashboard.webp': [551, 900],
  '/assets/smartmeter/result.webp': [553, 900],
  '/assets/smartmeter/scanning.webp': [552, 900],

  // CMU STeP
  '/assets/step/campus-map.webp': [504, 467],
  '/assets/step/chiller-inspection.webp': [1200, 900],
  '/assets/step/n8n-workflow-overview.webp': [1200, 644],
  '/assets/step/solar-rooftop.webp': [1200, 900],
}

export function getAssetDims(src, fallbackW = 1280, fallbackH = 800) {
  const entry = ASSET_DIMENSIONS[src]
  return entry ? { width: entry[0], height: entry[1] } : { width: fallbackW, height: fallbackH }
}

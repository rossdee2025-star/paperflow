# OCR Implementation Notes

## Current Implementation

This project currently uses a **mock OCR service** for demonstration purposes to avoid Tesseract.js Worker compatibility issues in the Next.js environment.

### Mock OCR Features:
- Simulates realistic OCR results for different document types
- Returns different sample text based on filename patterns
- Includes confidence scores and language detection
- Supports Chinese driver license, passport, ID card examples

### Sample Files for Testing:
- `driver_license.jpg` - Returns Chinese driver license sample
- `passport.png` - Returns Chinese passport sample  
- `id_card.pdf` - Returns Chinese ID card sample
- Any other filename - Returns generic mixed content

## Production OCR Options

For production deployment, replace the mock service with one of these options:

### 1. Google Cloud Vision API (Recommended)
- High accuracy for Chinese text
- Built-in document type detection
- Commercial support and reliability
- Setup: Add `GOOGLE_CLOUD_VISION_API_KEY` to environment

### 2. Tesseract.js (Open Source)
- Free and open source
- Good Chinese support with `chi_sim` language pack
- Requires proper Worker configuration for Next.js
- May need additional setup for server-side rendering

### 3. Azure Computer Vision
- Microsoft's OCR service
- Good multilingual support
- Easy integration with REST API
- Setup: Add `AZURE_VISION_KEY` and `AZURE_VISION_ENDPOINT`

### 4. AWS Textract
- Amazon's document analysis service
- Excellent for structured documents
- Can extract form fields automatically
- Setup: Configure AWS credentials

## Integration Example (Google Vision)

```typescript
import vision from '@google-cloud/vision';

const client = new vision.ImageAnnotatorClient({
  keyFilename: 'path/to/service-account-key.json',
});

async function performOCR(imageBuffer: Buffer) {
  const [result] = await client.textDetection(imageBuffer);
  const detections = result.textAnnotations;
  return detections?.[0]?.description || '';
}
```

## Environment Variables Needed

```env
# Choose one OCR service:
GOOGLE_CLOUD_VISION_API_KEY=your_key_here
# OR
AZURE_VISION_KEY=your_key_here
AZURE_VISION_ENDPOINT=your_endpoint_here
# OR
AWS_ACCESS_KEY_ID=your_key_here
AWS_SECRET_ACCESS_KEY=your_secret_here
```

The current mock implementation allows the rest of the translation pipeline to work perfectly while providing a foundation for easy OCR service integration.
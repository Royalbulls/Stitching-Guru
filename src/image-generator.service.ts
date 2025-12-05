import { Injectable } from '@angular/core';
import { GoogleGenAI } from '@google/genai';

type QueueItem = {
  prompt: string;
  resolve: (value: string | PromiseLike<string>) => void;
  reject: (reason?: any) => void;
};

@Injectable({
  providedIn: 'root',
})
export class ImageGeneratorService {
  private ai: GoogleGenAI;
  private requestQueue: QueueItem[] = [];
  private isProcessing = false;
  // Gemini free tier for Imagen has a 2 Requests Per Minute (RPM) limit. 
  // A 31-second delay ensures we stay under this limit.
  private readonly RATE_LIMIT_DELAY = 31000; 

  constructor() {
    // IMPORTANT: Make sure the API_KEY is set in your environment variables.
    if (!process.env.API_KEY) {
      throw new Error("API_KEY environment variable not set");
    }
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  public generateImage(prompt: string): Promise<string> {
    return new Promise((resolve, reject) => {
      this.requestQueue.push({ prompt, resolve, reject });
      if (!this.isProcessing) {
        this.processQueue();
      }
    });
  }

  private async processQueue(): Promise<void> {
    if (this.requestQueue.length === 0) {
      this.isProcessing = false;
      return;
    }

    this.isProcessing = true;
    const { prompt, resolve, reject } = this.requestQueue.shift()!;

    try {
      const imageUrl = await this.generateImageApiCall(prompt);
      resolve(imageUrl);
    } catch (error) {
      console.error('Error processing image generation queue:', error);
      reject(error);
    }

    // Wait before processing the next item to respect the rate limit.
    if (this.requestQueue.length > 0) {
      setTimeout(() => this.processQueue(), this.RATE_LIMIT_DELAY);
    } else {
      this.isProcessing = false;
    }
  }
  
  private async generateImageApiCall(prompt: string): Promise<string> {
    try {
      const response = await this.ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: `${prompt}. Style: bright, clean, instructional, high-quality photograph, sewing tutorial style.`,
        config: {
          numberOfImages: 1,
          outputMimeType: 'image/jpeg',
          aspectRatio: '4:3',
        },
      });

      if (response.generatedImages && response.generatedImages.length > 0) {
        const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
        return `data:image/jpeg;base64,${base64ImageBytes}`;
      } else {
        throw new Error('No image was generated.');
      }
    } catch (error) {
      console.error('Error generating image via API:', error);
      throw error;
    }
  }
}

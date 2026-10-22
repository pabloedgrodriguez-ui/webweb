export interface DemoFormData {
  name: string;
  company: string;
  whatsapp: string;
  email: string;
  interest: 'Primer Mes 50% OFF' | 'Pago Mensual' | 'Pago Anual' | 'ARISTASTUDIO ALUM (Premium)';
}

export interface ImageGenerationResponse {
  imageUrl?: string;
  error?: string;
}

export interface GenerateImageRequest {
  prompt: string;
}
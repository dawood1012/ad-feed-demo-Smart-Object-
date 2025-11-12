export interface User {
  id: string;
  name: string;
  email: string;
  isVerified: boolean;
}

export interface AdMedia {
  url: string;
  type: "image" | "video";
  source: "user-upload" | "ai-generated";
}

export interface Ad {
  _id: string;
  title: string;
  description: string;
  generatedDescription?: string;
  hashtags?: string[];
  category: string;
  subCategory: string;
  price: number;
  media: AdMedia[];
  generatedImageUrl?: string | null;
  createdAt: string;
  user: {
    id?: string;
    _id?: string;
    name?: string;
    email?: string;
  };
}

export interface AuthResponse {
  success: boolean;
  token: string;
  user: User;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}


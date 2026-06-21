export interface Tutor {
  id: string;
  name: string;
  career: string;
  semester: number;
  subjects: string[];
  modality: ("presencial" | "zoom")[];
  rating: number;
  avatarSeed: string;
  ageRange: string;
}

export interface Material {
  id: string;
  title: string;
  subject: string;
  type: "PDF" | "PPTX";
  author: string;
  sizeKB: number;
}

export interface Subject {
  id: string;
  name: string;
  area: string;
}

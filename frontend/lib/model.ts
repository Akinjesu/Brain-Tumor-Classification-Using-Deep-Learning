/** Figures from the team's evaluation of the trained model. Keep in sync with the training notebook. */
export const MODEL = {
  architecture: "EfficientNetB0",
  inputSize: "224 × 224",
  testAccuracy: "94.20%",
  validationAccuracy: "94.94%",
  precision: "94.48%",
  recall: "94.78%",
  f1: "94.57%",
};

export const DATASET = [
  { label: "Training images", value: "25,124" },
  { label: "Validation images", value: "2,529" },
  { label: "Test images", value: "2,363" },
  { label: "Input size", value: "224 × 224" },
  { label: "Channels", value: "RGB" },
  { label: "Classes", value: "4" },
];

export type ClassInfo = {
  key: string; // label returned by the API
  name: string;
  blurb: string;
  precision: number;
  recall: number;
  f1: number;
  support: number;
};

export const CLASSES: ClassInfo[] = [
  {
    key: "Glioma",
    name: "Glioma",
    blurb: "Tumors that arise from glial cells, the supporting cells of the brain and spinal cord.",
    precision: 0.94,
    recall: 0.95,
    f1: 0.94,
    support: 766,
  },
  {
    key: "Meningioma",
    name: "Meningioma",
    blurb: "Tumors that grow from the meninges, the membranes that surround the brain.",
    precision: 0.95,
    recall: 0.88,
    f1: 0.91,
    support: 682,
  },
  {
    key: "No_Tumor",
    name: "No tumor",
    blurb: "Scans in which no tumor is present.",
    precision: 0.98,
    recall: 0.98,
    f1: 0.98,
    support: 403,
  },
  {
    key: "Pituitary",
    name: "Pituitary",
    blurb: "Tumors of the pituitary gland at the base of the brain.",
    precision: 0.92,
    recall: 0.98,
    f1: 0.95,
    support: 512,
  },
];

export function className(key: string) {
  return CLASSES.find((c) => c.key === key)?.name ?? key.replaceAll("_", " ");
}

export const PIPELINE = [
  { step: "Upload", detail: "MRI image (JPG, PNG or WebP)" },
  { step: "Preprocess", detail: "Convert to RGB, resize to 224 × 224" },
  { step: "EfficientNetB0", detail: "Transfer-learned backbone with built-in input scaling" },
  { step: "Classifier head", detail: "Global average pooling, dropout, dense" },
  { step: "Softmax", detail: "Probability for each of the 4 classes" },
];

export const STACK = [
  { name: "TensorFlow / Keras", detail: "Model training and inference" },
  { name: "EfficientNetB0", detail: "Transfer-learning backbone" },
  { name: "FastAPI", detail: "Python inference API" },
  { name: "Next.js", detail: "Frontend and upload proxy" },
  { name: "TypeScript", detail: "Typed UI code" },
  { name: "Tailwind CSS", detail: "Styling" },
];

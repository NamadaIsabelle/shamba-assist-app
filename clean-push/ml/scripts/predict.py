import torch
import torchvision.transforms as transforms
from torchvision import models
import torch.nn as nn
from PIL import Image
import json
import os
import sys

# ── Paths ─────────────────────────────────────────────────────────────────────
MODEL_PATH = os.path.join(os.path.dirname(__file__), '..', 'models', 'crop_disease_model.pth')
CLASS_MAP_PATH = os.path.join(os.path.dirname(__file__), '..', 'models', 'class_mapping.json')

# ── Load class mapping ────────────────────────────────────────────────────────
with open(CLASS_MAP_PATH, 'r') as f:
    class_mapping = json.load(f)

NUM_CLASSES = len(class_mapping)

# ── Human readable labels ─────────────────────────────────────────────────────
READABLE_LABELS = {
    "Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot": {
        "name": "Grey Leaf Spot",
        "crop": "Maize",
        "severity": "warning",
        "recommendation": "Apply recommended fungicide within 48 hours. Avoid overhead irrigation and ensure proper spacing for air circulation."
    },
    "Corn_(maize)___Common_rust_": {
        "name": "Common Rust",
        "crop": "Maize",
        "severity": "warning",
        "recommendation": "Apply fungicide early. Resistant varieties should be considered for next planting season."
    },
    "Corn_(maize)___Northern_Leaf_Blight": {
        "name": "Northern Leaf Blight",
        "crop": "Maize",
        "severity": "alert",
        "recommendation": "Apply fungicide immediately. Remove severely infected leaves. Improve field drainage."
    },
    "Corn_(maize)___healthy": {
        "name": "Healthy",
        "crop": "Maize",
        "severity": "healthy",
        "recommendation": "Crop looks healthy. Continue current care routine and monitor regularly."
    },
    "Potato___Early_blight": {
        "name": "Early Blight",
        "crop": "Potato",
        "severity": "warning",
        "recommendation": "Apply copper-based fungicide. Remove infected leaves. Avoid wetting foliage when irrigating."
    },
    "Potato___Late_blight": {
        "name": "Late Blight",
        "crop": "Potato",
        "severity": "alert",
        "recommendation": "Urgent: apply systemic fungicide immediately. Late blight spreads rapidly and can destroy the entire crop within days."
    },
    "Potato___healthy": {
        "name": "Healthy",
        "crop": "Potato",
        "severity": "healthy",
        "recommendation": "Crop looks healthy. Continue current care routine and monitor regularly."
    },
    "Tomato___Bacterial_spot": {
        "name": "Bacterial Spot",
        "crop": "Tomato",
        "severity": "warning",
        "recommendation": "Apply copper-based bactericide. Avoid working in the field when plants are wet to prevent spreading."
    },
    "Tomato___Early_blight": {
        "name": "Early Blight",
        "crop": "Tomato",
        "severity": "warning",
        "recommendation": "Remove infected lower leaves. Apply fungicide. Mulch around plants to prevent soil splash."
    },
    "Tomato___Late_blight": {
        "name": "Late Blight",
        "crop": "Tomato",
        "severity": "alert",
        "recommendation": "Urgent: apply systemic fungicide immediately. Remove and destroy all infected plant material."
    },
    "Tomato___healthy": {
        "name": "Healthy",
        "crop": "Tomato",
        "severity": "healthy",
        "recommendation": "Crop looks healthy. Continue current care routine and monitor regularly."
    },
}

# ── Load model ────────────────────────────────────────────────────────────────
def load_model():
    model = models.resnet18(weights=None)
    model.fc = nn.Linear(model.fc.in_features, NUM_CLASSES)
    model.load_state_dict(torch.load(MODEL_PATH, map_location='cpu'))
    model.eval()
    return model

# ── Transforms ────────────────────────────────────────────────────────────────
transform = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
    transforms.Normalize([0.485, 0.456, 0.406],
                         [0.229, 0.224, 0.225]),
])

# ── Predict ───────────────────────────────────────────────────────────────────
def predict(image_path: str) -> dict:
    model = load_model()

    image = Image.open(image_path).convert('RGB')
    tensor = transform(image).unsqueeze(0)

    with torch.no_grad():
        outputs = model(tensor)
        probabilities = torch.softmax(outputs, dim=1)
        confidence, predicted_idx = torch.max(probabilities, 1)

    class_name = class_mapping[str(predicted_idx.item())]
    label_info = READABLE_LABELS.get(class_name, {
        "name": class_name,
        "crop": "Unknown",
        "severity": "warning",
        "recommendation": "Please consult your agronomist for advice."
    })

    return {
        "class": class_name,
        "crop": label_info["crop"],
        "disease": label_info["name"],
        "severity": label_info["severity"],
        "confidence": round(confidence.item() * 100, 2),
        "recommendation": label_info["recommendation"]
    }

# ── CLI usage ─────────────────────────────────────────────────────────────────
if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python predict.py <image_path>")
        sys.exit(1)

    image_path = sys.argv[1]
    result = predict(image_path)

    print(f"\n🌱 ShambaAssist Crop Diagnosis")
    print(f"================================")
    print(f"Crop:           {result['crop']}")
    print(f"Diagnosis:      {result['disease']}")
    print(f"Severity:       {result['severity']}")
    print(f"Confidence:     {result['confidence']}%")
    print(f"Recommendation: {result['recommendation']}")
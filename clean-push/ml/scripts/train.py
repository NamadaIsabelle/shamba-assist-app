import torch
import torch.nn as nn
import torchvision
from torchvision import datasets, transforms, models
from torch.utils.data import DataLoader, Subset
import os
import json
import numpy as np

# ── Config ──────────────────────────────────────────────────────────────────
DATA_DIR = os.path.join(os.path.dirname(__file__), '..', 'data', 'plantvillage dataset', 'color')
MODEL_DIR = os.path.join(os.path.dirname(__file__), '..', 'models')
BATCH_SIZE = 32
EPOCHS = 10
IMG_SIZE = 224
DEVICE = torch.device('cuda' if torch.cuda.is_available() else 'cpu')

# Only train on crops relevant to Kenya
ALLOWED_CLASSES = [
    'Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot',
    'Corn_(maize)___Common_rust_',
    'Corn_(maize)___Northern_Leaf_Blight',
    'Corn_(maize)___healthy',
    'Tomato___Bacterial_spot',
    'Tomato___Early_blight',
    'Tomato___Late_blight',
    'Tomato___healthy',
    'Potato___Early_blight',
    'Potato___Late_blight',
    'Potato___healthy',
]

print(f"Using device: {DEVICE}")

# ── Transforms ───────────────────────────────────────────────────────────────
train_transforms = transforms.Compose([
    transforms.Resize((IMG_SIZE, IMG_SIZE)),
    transforms.RandomHorizontalFlip(),
    transforms.RandomRotation(15),
    transforms.ColorJitter(brightness=0.2, contrast=0.2),
    transforms.ToTensor(),
    transforms.Normalize([0.485, 0.456, 0.406],
                         [0.229, 0.224, 0.225]),
])

val_transforms = transforms.Compose([
    transforms.Resize((IMG_SIZE, IMG_SIZE)),
    transforms.ToTensor(),
    transforms.Normalize([0.485, 0.456, 0.406],
                         [0.229, 0.224, 0.225]),
])

# ── Dataset ──────────────────────────────────────────────────────────────────
print("Loading dataset...")
full_dataset = datasets.ImageFolder(DATA_DIR, transform=train_transforms)

# Filter to only allowed classes
allowed_indices = [
    i for i, (_, label) in enumerate(full_dataset.samples)
    if full_dataset.classes[label] in ALLOWED_CLASSES
]

filtered_dataset = Subset(full_dataset, allowed_indices)

# Get the filtered class names and remap labels
filtered_classes = sorted(set(
    full_dataset.classes[label]
    for _, label in [full_dataset.samples[i] for i in allowed_indices]
))
class_to_idx = {cls: idx for idx, cls in enumerate(filtered_classes)}

print(f"Training on {len(filtered_classes)} classes:")
for cls in filtered_classes:
    print(f"  - {cls}")

# Remap labels in subset
class DatasetWithRemappedLabels(torch.utils.data.Dataset):
    def __init__(self, subset, original_classes, new_class_to_idx, val=False):
        self.subset = subset
        self.original_classes = original_classes
        self.new_class_to_idx = new_class_to_idx
        if val:
            self.transform = val_transforms
        else:
            self.transform = None

    def __len__(self):
        return len(self.subset)

    def __getitem__(self, idx):
        img, original_label = self.subset[idx]
        original_class = self.original_classes[original_label]
        new_label = self.new_class_to_idx[original_class]
        return img, new_label

train_size = int(0.8 * len(filtered_dataset))
val_size = len(filtered_dataset) - train_size
train_subset, val_subset = torch.utils.data.random_split(
    filtered_dataset, [train_size, val_size],
    generator=torch.Generator().manual_seed(42)
)

train_data = DatasetWithRemappedLabels(train_subset, full_dataset.classes, class_to_idx)
val_data = DatasetWithRemappedLabels(val_subset, full_dataset.classes, class_to_idx, val=True)

train_loader = DataLoader(train_data, batch_size=BATCH_SIZE, shuffle=True, num_workers=0)
val_loader = DataLoader(val_data, batch_size=BATCH_SIZE, shuffle=False, num_workers=0)

print(f"Train: {len(train_data)} images | Val: {len(val_data)} images")

# ── Model ─────────────────────────────────────────────────────────────────────
print("Loading pretrained ResNet18...")
model = models.resnet18(weights=models.ResNet18_Weights.DEFAULT)
model.fc = nn.Linear(model.fc.in_features, len(filtered_classes))
model = model.to(DEVICE)

criterion = nn.CrossEntropyLoss()
optimizer = torch.optim.Adam(model.parameters(), lr=0.001)
scheduler = torch.optim.lr_scheduler.StepLR(optimizer, step_size=5, gamma=0.1)

# ── Training ──────────────────────────────────────────────────────────────────
best_val_acc = 0.0

for epoch in range(EPOCHS):
    model.train()
    train_loss, train_correct = 0.0, 0

    for images, labels in train_loader:
        images, labels = images.to(DEVICE), labels.to(DEVICE)
        optimizer.zero_grad()
        outputs = model(images)
        loss = criterion(outputs, labels)
        loss.backward()
        optimizer.step()
        train_loss += loss.item()
        train_correct += (outputs.argmax(1) == labels).sum().item()

    # Validation
    model.eval()
    val_loss, val_correct = 0.0, 0
    with torch.no_grad():
        for images, labels in val_loader:
            images, labels = images.to(DEVICE), labels.to(DEVICE)
            outputs = model(images)
            val_loss += criterion(outputs, labels).item()
            val_correct += (outputs.argmax(1) == labels).sum().item()

    train_acc = train_correct / len(train_data)
    val_acc = val_correct / len(val_data)

    print(f"Epoch {epoch+1}/{EPOCHS} | "
          f"Train Loss: {train_loss/len(train_loader):.4f} | "
          f"Train Acc: {train_acc:.4f} | "
          f"Val Loss: {val_loss/len(val_loader):.4f} | "
          f"Val Acc: {val_acc:.4f}")

    scheduler.step()

    if val_acc > best_val_acc:
        best_val_acc = val_acc
        torch.save(model.state_dict(), os.path.join(MODEL_DIR, 'crop_disease_model.pth'))
        print(f"  ✓ Model saved (best val acc: {best_val_acc:.4f})")

# ── Save class mapping ─────────────────────────────────────────────────────────
with open(os.path.join(MODEL_DIR, 'class_mapping.json'), 'w') as f:
    json.dump({str(v): k for k, v in class_to_idx.items()}, f, indent=2)

print(f"\nTraining complete! Best validation accuracy: {best_val_acc:.4f}")
print(f"Model saved to models/crop_disease_model.pth")
print(f"Class mapping saved to models/class_mapping.json")
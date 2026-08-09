
#     }
import tensorflow as tf
import numpy as np
from PIL import Image
from pathlib import Path
import rembg

MODEL_PATH = Path(__file__).resolve().parent.parent / "models" / "xception_skintone.keras"
CLASS_NAMES = ["black", "dark", "fair", "medium"]

model = tf.keras.models.load_model(str(MODEL_PATH))

def remove_background(image: Image.Image) -> Image.Image:
    """Remove background and return RGBA image."""
    img_bytes = image.tobytes()
    # rembg works on raw bytes or file-like objects
    import io
    buffer = io.BytesIO()
    image.save(buffer, format="PNG")
    buffer.seek(0)
    output_bytes = rembg.remove(buffer.read())
    return Image.open(io.BytesIO(output_bytes)).convert("RGBA")

def flatten_on_white(rgba_image: Image.Image) -> Image.Image:
    """
    Composite the RGBA image onto a white background.
    This ensures transparent (non-skin) pixels become white,
    which is neutral for Xception preprocessing.
    """
    background = Image.new("RGB", rgba_image.size, (255, 255, 255))
    background.paste(rgba_image, mask=rgba_image.split()[3])  # alpha channel as mask
    return background

def predict_skin_tone(image_file):
    # 1. Open original image
    img = Image.open(image_file).convert("RGB")

    # 2. Remove background → RGBA with transparent BG
    img_no_bg = remove_background(img)

    # 3. Flatten transparent pixels onto white background → RGB
    img_flat = flatten_on_white(img_no_bg)

    # 4. Resize to Xception input size
    img_resized = img_flat.resize((299, 299))

    # 5. Apply Xception preprocessing (scales pixels to [-1, 1])
    arr = tf.keras.applications.xception.preprocess_input(
        np.expand_dims(np.array(img_resized), axis=0).astype(np.float32)
    )

    # 6. Predict
    probs = model.predict(arr)[0]

    return {
        "predicted_class": CLASS_NAMES[probs.argmax()],
        "confidence": round(float(probs.max()) * 100, 2),
        "all_scores": {cls: round(float(p) * 100, 2) for cls, p in zip(CLASS_NAMES, probs)}
    }
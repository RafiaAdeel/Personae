import tensorflow as tf
import keras
import numpy as np
from PIL import Image
from pathlib import Path

MODEL_PATH = Path(__file__).resolve().parent.parent / "models" / "efficientnet_best.keras"
CLASS_NAMES = ["heart", "oblong", "oval", "round", "square"]

@keras.saving.register_keras_serializable()
class EfficientNetPreprocess(keras.layers.Layer):
    def call(self, x):
        return tf.keras.applications.efficientnet.preprocess_input(x)

model = tf.keras.models.load_model(
    str(MODEL_PATH),
    custom_objects={"EfficientNetPreprocess": EfficientNetPreprocess}
)

def predict_face_shape(image_file):
    img = Image.open(image_file).convert("RGB").resize((224, 224))
    arr = np.expand_dims(np.array(img), axis=0).astype("float32")
    probs = model.predict(arr)[0]
    return {
        "predicted_class": CLASS_NAMES[probs.argmax()],
        "confidence": round(float(probs.max()) * 100, 2),
        "all_scores": {cls: round(float(p) * 100, 2) for cls, p in zip(CLASS_NAMES, probs)}
    }
# import tensorflow as tf
# import keras
# import numpy as np
# from PIL import Image
# from pathlib import Path
# import cv2
# import mediapipe as mp
# from mediapipe.tasks import python
# from mediapipe.tasks.python import vision
# import urllib.request

# MODEL_PATH = Path(__file__).resolve().parent.parent / "models" / "efficientnet_best.keras"
# DETECTOR_PATH = Path(__file__).resolve().parent.parent / "models" / "blaze_face_short_range.tflite"
# CLASS_NAMES = ["heart", "oblong", "oval", "round", "square"]

# # --- Download face detector model if not present ---
# if not DETECTOR_PATH.exists():
#     print("Downloading face detector model...")
#     urllib.request.urlretrieve(
#         "https://storage.googleapis.com/mediapipe-models/face_detector/blaze_face_short_range/float16/1/blaze_face_short_range.tflite",
#         str(DETECTOR_PATH)
#     )
#     print("Downloaded.")

# # --- Load MediaPipe Face Detector (new Tasks API) ---
# _face_detector = vision.FaceDetector.create_from_options(
#     vision.FaceDetectorOptions(
#         base_options=python.BaseOptions(model_asset_path=str(DETECTOR_PATH)),
#         min_detection_confidence=0.5,
#     )
# )

# # --- Load EfficientNet model ---
# @keras.saving.register_keras_serializable()
# class EfficientNetPreprocess(keras.layers.Layer):
#     def call(self, x):
#         return tf.keras.applications.efficientnet.preprocess_input(x)

# model = tf.keras.models.load_model(
#     str(MODEL_PATH),
#     custom_objects={"EfficientNetPreprocess": EfficientNetPreprocess}
# )


# def _crop_face(image_file):
#     """
#     Uses MediaPipe FaceDetector (Tasks API) to crop the face region.
#     Returns cropped PIL image, or None if no face found.
#     """
#     pil = Image.open(image_file).convert("RGB")
#     img_rgb = np.array(pil)
#     h, w = img_rgb.shape[:2]

#     mp_image = mp.Image(image_format=mp.ImageFormat.SRGB, data=img_rgb)
#     result = _face_detector.detect(mp_image)

#     if not result.detections:
#         return None

#     bbox = result.detections[0].bounding_box
#     x1 = bbox.origin_x
#     y1 = bbox.origin_y
#     x2 = x1 + bbox.width
#     y2 = y1 + bbox.height

#     # Add 15% padding
#     pad_x = int((x2 - x1) * 0.15)
#     pad_y = int((y2 - y1) * 0.15)
#     x1 = max(0, x1 - pad_x)
#     y1 = max(0, y1 - pad_y)
#     x2 = min(w, x2 + pad_x)
#     y2 = min(h, y2 + pad_y)

#     return Image.fromarray(img_rgb[y1:y2, x1:x2])


# def predict_face_shape(image_file):
#     cropped = _crop_face(image_file)

#     if cropped is None:
#         print("[Warning] No face detected — using full image as fallback.")
#         cropped = Image.open(image_file).convert("RGB")

#     img = cropped.resize((224, 224))
#     arr = np.expand_dims(np.array(img), axis=0).astype("float32")
#     probs = model.predict(arr)[0]

#     return {
#         "predicted_class": CLASS_NAMES[probs.argmax()],
#         "confidence": round(float(probs.max()) * 100, 2),
#         "all_scores": {cls: round(float(p) * 100, 2) for cls, p in zip(CLASS_NAMES, probs)},
#         "face_detected": cropped is not None,
#     }
# Personae

Personae is an AI-powered fashion and styling platform that helps users discover what actually suits them — using computer vision to analyze body shape, face shape, skin tone, and undertone, then generating personalized style and color recommendations.

## Features

- **Body Shape Classification** — Combines MediaPipe body keypoint extraction with custom-trained models (XGBoost + Random Forest) on a self-collected 7,500-sample dataset to classify body shape.
- **Face Shape Detection** — Fuses EfficientNet with MediaPipe face mesh landmarks for face shape classification.
- **Skin Tone Analysis** — Uses an Xception CNN to detect skin tone.
- **Undertone Detection** — Uses EfficientNetB0 to classify undertone into warm, neutral, or cool, achieving 86.31% accuracy during evaluation.
- **12-Season Color Analysis** — Maps detected skin characteristics to a 12-season color palette system for personalized color recommendations.
- **Fuzzy Logic Recommendation Engine** — Generates personalized style suggestions based on combined body, face, and color analysis outputs.
- **AI Stylist Chatbot** — A Gemini-powered conversational assistant for personalized styling advice.

## Tech Stack

### Backend

- Django REST Framework
- PostgreSQL
- DRF Token Authentication

### Frontend

- React + Vite
- Tailwind CSS
- Framer Motion

### Machine Learning / Computer Vision

- MediaPipe
- XGBoost
- Random Forest
- EfficientNet
- EfficientNetB0
- Xception CNN

### Generative AI

- Google Gemini API

## Project Structure

```text
Personae/
├── backend/
│   ├── config/
│   ├── ml/
│   ├── predictions/
│   ├── users/
│   └── manage.py
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── check_features.py
├── .gitignore
└── README.md

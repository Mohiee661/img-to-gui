# Project Context

This project is an AI SaaS application that converts UI screenshots into GUI code.

Stack:
- Next.js frontend
- Supabase backend (Auth + Postgres + Storage)
- TensorFlow model (.keras) for inference
- Python API for prediction
- Vercel deployment

Model Input:
224x224 RGB image

Model Output:
Sequence of GUI tokens representing layout structure.

# Goals

1. Allow authenticated users to upload UI screenshots.
2. Run AI inference using the trained model.
3. Generate GUI layout tokens.
4. Store result per user in Supabase database.
5. Display generated GUI code in frontend editor.

# Coding Standards

- Use clean modular architecture.
- API endpoints must be stateless.
- Avoid blocking operations.
- Optimize image preprocessing.
- Ensure Supabase row-level security is respected.

# Development Tasks

When generating code:

1. Prioritize clarity over complexity.
2. Use async operations for Supabase.
3. Separate AI inference logic from API routes.
4. Use serverless-compatible Python endpoints.

# AI Model Usage

Model file:
image_to_code_model.keras

Tokenizer:
tokenizer.json

Prediction pipeline:

image → preprocess → model.predict → token ids → tokenizer decode → GUI code

# UI Design Requirements

Minimalistic
Dark theme
Sleek animations
Glassmorphism elements
Smooth transitions
Centered layout

# Security

- Only authenticated users may generate code
- Users access only their own generated GUI
- Supabase RLS policies enforced

you must eradicate generic ai patterns, including typical structured layout. every site you build will include vast different structural layout,typographic scaling, interactive paradigm and unique design patterns. 
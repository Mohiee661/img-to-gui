import json
import logging
import os
import io

try:
    import tensorflow as tf
    from PIL import Image
    import numpy as np
except ImportError:
    tf = None
    Image = None
    np = None
    logging.warning("TensorFlow, Pillow or NumPy is not installed. Running in mock mode.")

MODEL_PATH = "image_to_code_model.keras"
TOKENIZER_PATH = "tokenizer.json"

class ModelService:
    def __init__(self):
        self.model = None
        self.tokenizer = None
        self.is_mock = True
        self._load_resources()

    def _load_resources(self):
        if tf is None:
            return

        try:
            if os.path.exists(MODEL_PATH) and os.path.exists(TOKENIZER_PATH):
                self.model = tf.keras.models.load_model(MODEL_PATH)
                with open(TOKENIZER_PATH, 'r') as f:
                    self.tokenizer = json.load(f)
                self.is_mock = False
                logging.info("Model and tokenizer loaded successfully.")
            else:
                logging.warning(f"Model or tokenizer not found at {MODEL_PATH}, {TOKENIZER_PATH}. Using mock output.")
        except Exception as e:
            logging.error(f"Error loading model resources: {e}")
            self.is_mock = True

    def preprocess_image(self, file_bytes: bytes):
        if self.is_mock or Image is None:
            return None

        try:
            img = Image.open(io.BytesIO(file_bytes))
            img = img.convert('RGB')
            img = img.resize((224, 224))
            img_array = np.array(img) / 255.0
            return np.expand_dims(img_array, axis=0) # Add batch dimension
        except Exception as e:
            logging.error(f"Error preprocessing image: {e}")
            raise ValueError("Invalid image format or preprocessing failed.")

    def predict(self, file_bytes: bytes) -> str:
        if self.is_mock:
            # Return a generic beautiful GUI pattern if model isn't available
            return """[GUI_START]
<Container layout="vertical" padding="large" theme="dark">
  <Header align="space-between">
    <Logo size="medium" />
    <Navigation>
      <NavItem label="Dashboard" active="true" />
      <NavItem label="Projects" />
      <NavItem label="Settings" />
    </Navigation>
    <Avatar />
  </Header>
  <MainContent layout="grid" columns="2" gap="medium">
    <Card variant="glass">
      <Title text="Overview" size="large" />
      <Text content="Your workspace is ready." color="muted" />
      <Button text="Start New Project" variant="primary" />
    </Card>
    <Card variant="glass">
      <Image src="placeholder" rounded="true" />
    </Card>
  </MainContent>
</Container>
[GUI_END]"""

        try:
            # Note: The actual prediction logic strongly depends on the specific
            # Sequence-to-Sequence architecture of `image_to_code_model.keras`.
            # This is a generalized inference step placeholder assuming a simple `predict`.
            processed_img = self.preprocess_image(file_bytes)
            predictions = self.model.predict(processed_img)

            # Requires decoding predictions using the tokenizer.
            # E.g. finding argmax, converting discrete tokens, etc.
            # For exact implementation, more details on model output shape are needed.
            return "[GUI_START]\n<!-- Predicted Code Output -->\n[GUI_END]"
        except Exception as e:
            logging.error(f"Error during prediction: {e}")
            raise RuntimeError("Model inference failed.")

model_service = ModelService()

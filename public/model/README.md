# TensorFlow.js / Teachable Machine Model Files

Place your exported model files in this directory:
1. `model.json`
2. `metadata.json`
3. `weights.bin`

## How to Export from Google Teachable Machine:
1. Train a model at [Teachable Machine](https://teachablemachine.withgoogle.com/train/image) with two classes:
   - `With Mask`
   - `Without Mask`
2. Click **Export Model** -> **TensorFlow.js** -> **Download model**.
3. Unzip the downloaded files directly into this directory (`/public/model/`).
4. The web application will automatically detect and load these files directly.
5. If absent, the application gracefully provides a client-side simulated demonstration mode and sample image evaluation so visitors can always test the interface.

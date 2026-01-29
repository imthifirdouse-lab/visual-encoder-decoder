# Visual Tool (Encoder & Decoder)

A secure, serverless web utility for **generating and scanning** QR Codes and Barcodes.

## 🚀 Features
1.  **Generator:** * Create QR Codes (URLs, Text).
    * Create Barcodes (Code 128).
    * Download outputs as images.
2.  **Scanner (New):**
    * **Camera Feed:** Scans codes directly from your webcam/phone camera.
    * **File Upload:** upload an image file to decode it.
    * **Multi-Format:** Supports QR, Code 128, UPC, EAN, and more.

## 🛠️ Technical Stack
* **Encoder Libs:** `qrcode.js`, `JsBarcode`
* **Decoder Lib:** `html5-qrcode` (Built on ZXing)
const input = document.getElementById('userInput');
const typeSelect = document.getElementById('codeType');
const generateBtn = document.getElementById('generateBtn');
const downloadBtn = document.getElementById('downloadBtn');
const qrContainer = document.getElementById('qrcode');
const barcodeContainer = document.getElementById('barcode');
const placeholder = document.getElementById('placeholder-text');

let scanner = null;

// --- Generator Logic ---
generateBtn.addEventListener('click', generateCode);

input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') generateCode();
});

function generateCode() {
    const text = input.value.trim();
    if (!text) return alert("Please enter text or a URL.");

    const type = typeSelect.value;
    
    // Reset UI
    qrContainer.innerHTML = '';
    barcodeContainer.style.display = 'none';
    qrContainer.style.display = 'none';
    placeholder.style.display = 'none';

    if (type === 'qr') {
        qrContainer.style.display = 'block';
        new QRCode(qrContainer, {
            text: text,
            width: 200,
            height: 200
        });
        setTimeout(() => updateDownloadLink('qr'), 100);
    } else {
        barcodeContainer.style.display = 'block';
        JsBarcode("#barcode", text, {
            format: "CODE128",
            lineColor: "#000",
            width: 2,
            height: 100,
            displayValue: true
        });
        updateDownloadLink('barcode');
    }
    
    downloadBtn.style.display = 'block';
}

function updateDownloadLink(type) {
    downloadBtn.onclick = () => {
        let url;
        if (type === 'qr') {
            const img = qrContainer.querySelector('img');
            if(img) url = img.src;
        } else {
            const svgData = new XMLSerializer().serializeToString(barcodeContainer);
            const blob = new Blob([svgData], {type: "image/svg+xml;charset=utf-8"});
            url = URL.createObjectURL(blob);
        }
        if(url) {
            const link = document.createElement('a');
            link.download = `generated-${type}.png`; 
            link.href = url;
            link.click();
        }
    };
}

// --- Scanner Logic ---
function onScanSuccess(decodedText, decodedResult) {
    // Play a beep or visual feedback here if desired
    document.getElementById('resultText').innerText = decodedText;
    document.getElementById('resultText').style.color = "green";
    
    // Optional: Auto-copy to clipboard
    // navigator.clipboard.writeText(decodedText);
}

function onScanFailure(error) {
    // Use this to debug scanning errors, usually ignored to avoid console spam
    // console.warn(`Code scan error = ${error}`);
}

// --- Tab Switching & Scanner Lifecycle ---
window.switchTab = function(mode) {
    const genSection = document.getElementById('generate-section');
    const scanSection = document.getElementById('scan-section');
    const tabs = document.querySelectorAll('.tab-btn');

    // Update Tab Styles
    tabs.forEach(t => t.classList.remove('active'));
    event.target.classList.add('active');

    if (mode === 'generate') {
        genSection.classList.remove('hidden');
        scanSection.classList.add('hidden');
        
        // Kill scanner to save battery
        if (scanner) {
            scanner.clear().catch(error => console.error("Failed to clear scanner", error));
            scanner = null;
        }
    } else {
        genSection.classList.add('hidden');
        scanSection.classList.remove('hidden');

        // Initialize Scanner
        if (!scanner) {
            scanner = new Html5QrcodeScanner(
                "reader", 
                { fps: 10, qrbox: {width: 250, height: 250} },
                /* verbose= */ false
            );
            scanner.render(onScanSuccess, onScanFailure);
        }
    }
};
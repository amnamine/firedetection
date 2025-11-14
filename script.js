// Get DOM elements
const imageSelect = document.getElementById('imageSelect');
const predictBtn = document.getElementById('predictBtn');
const resetBtn = document.getElementById('resetBtn');
const inputImage = document.getElementById('inputImage');
const outputImage = document.getElementById('outputImage');
const inputImageWrapper = document.getElementById('inputImageWrapper');
const outputImageWrapper = document.getElementById('outputImageWrapper');

// Available images from image_input folder
const availableImages = [
    'image (1).jpg',
    'image (2).jpg',
    'image (3).jpg',
    'image (4).jpg',
    'image (5).jpg',
    'image (6).jpg',
    'image (7).jpg',
    'image (8).jpg',
    'image (9).jpg',
    'image (10).jpg',
    'image (11).jpg',
    'image (12).jpg',
    'image (13).jpg',
    'image (14).jpg',
    'image (15).jpg'
];

// Initialize the dropdown with available images
function initializeImageSelect() {
    availableImages.forEach(imageName => {
        const option = document.createElement('option');
        option.value = imageName;
        option.textContent = imageName;
        imageSelect.appendChild(option);
    });
}

// Load input image
function loadInputImage(imageName) {
    if (!imageName) {
        return;
    }

    const imagePath = `image_input/${imageName}`;
    inputImage.src = imagePath;
    inputImage.style.display = 'block';

    // Hide placeholder
    const placeholder = inputImageWrapper.querySelector('.placeholder');
    if (placeholder) {
        placeholder.style.display = 'none';
    }

    // Enable predict button
    predictBtn.disabled = false;
    resetBtn.disabled = false;

    // Add loading animation
    inputImage.onload = () => {
        inputImage.style.animation = 'fadeIn 0.5s ease-in';
    };
}

// Show prediction result
function showPrediction(imageName) {
    if (!imageName) {
        return;
    }

    const imagePath = `image_output/${imageName}`;

    // Add loading state
    const placeholder = outputImageWrapper.querySelector('.placeholder');
    if (placeholder) {
        placeholder.innerHTML = '<div class="placeholder-icon">⏳</div><p>Processing...</p>';
    }

    // Simulate processing delay for better UX
    setTimeout(() => {
        outputImage.src = imagePath;
        outputImage.style.display = 'block';

        // Hide placeholder
        if (placeholder) {
            placeholder.style.display = 'none';
        }

        // Add animation
        outputImage.onload = () => {
            outputImage.style.animation = 'fadeIn 0.5s ease-in';

            // Add success effect
            outputImageWrapper.style.border = '2px solid var(--success-color)';
            setTimeout(() => {
                outputImageWrapper.style.border = 'none';
            }, 1000);
        };

        // Handle image load error
        outputImage.onerror = () => {
            if (placeholder) {
                placeholder.innerHTML = '<div class="placeholder-icon">❌</div><p>Result image not found</p>';
                placeholder.style.display = 'block';
            }
            outputImage.style.display = 'none';
        };
    }, 500);
}

// Reset everything
function reset() {
    // Clear images
    inputImage.src = '';
    inputImage.style.display = 'none';
    outputImage.src = '';
    outputImage.style.display = 'none';

    // Show placeholders
    const inputPlaceholder = inputImageWrapper.querySelector('.placeholder');
    const outputPlaceholder = outputImageWrapper.querySelector('.placeholder');

    if (inputPlaceholder) {
        inputPlaceholder.innerHTML = '<div class="placeholder-icon">📷</div><p>No image selected</p>';
        inputPlaceholder.style.display = 'block';
    }

    if (outputPlaceholder) {
        outputPlaceholder.innerHTML = '<div class="placeholder-icon">🎯</div><p>Click Predict to see results</p>';
        outputPlaceholder.style.display = 'block';
    }

    // Reset select
    imageSelect.value = '';

    // Disable buttons
    predictBtn.disabled = true;
    resetBtn.disabled = true;
}

// Event listeners
imageSelect.addEventListener('change', (e) => {
    const selectedImage = e.target.value;
    if (selectedImage) {
        loadInputImage(selectedImage);
        // Clear output when new input is selected
        outputImage.src = '';
        outputImage.style.display = 'none';
        const outputPlaceholder = outputImageWrapper.querySelector('.placeholder');
        if (outputPlaceholder) {
            outputPlaceholder.innerHTML = '<div class="placeholder-icon">🎯</div><p>Click Predict to see results</p>';
            outputPlaceholder.style.display = 'block';
        }
    } else {
        reset();
    }
});

predictBtn.addEventListener('click', () => {
    const selectedImage = imageSelect.value;
    if (selectedImage) {
        // Add button loading state
        const originalText = predictBtn.querySelector('.btn-text').textContent;
        predictBtn.querySelector('.btn-text').textContent = 'Processing...';
        predictBtn.disabled = true;

        showPrediction(selectedImage);

        // Restore button after animation
        setTimeout(() => {
            predictBtn.querySelector('.btn-text').textContent = originalText;
            predictBtn.disabled = false;
        }, 1000);
    }
});

resetBtn.addEventListener('click', () => {
    reset();
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    initializeImageSelect();
});


// ==================== Mobile Navigation ==================== 
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when link is clicked
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ==================== Upload Functionality ==================== 
const uploadBox = document.getElementById('uploadBox');
const fileInput = document.getElementById('fileInput');
const resultSection = document.getElementById('resultSection');
const uploadSection = document.querySelector('.upload-section');
const verifyBtn = document.getElementById('verifyBtn');

// Click to upload
uploadBox.addEventListener('click', () => {
    fileInput.click();
});

// Upload link click
document.querySelector('.upload-link').addEventListener('click', (e) => {
    e.stopPropagation();
    fileInput.click();
});

// Drag and drop
uploadBox.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadBox.style.borderColor = '#003399';
    uploadBox.style.background = '#e6f0ff';
});

uploadBox.addEventListener('dragleave', (e) => {
    e.preventDefault();
    uploadBox.style.borderColor = '#0066ff';
    uploadBox.style.background = '#ffffff';
});

uploadBox.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadBox.style.borderColor = '#0066ff';
    uploadBox.style.background = '#ffffff';
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        handleFileUpload(files[0]);
    }
});

// File input change
fileInput.addEventListener('change', (e) => {
    if (e.target.files.length > 0) {
        handleFileUpload(e.target.files[0]);
    }
});

// Verify Now button click
verifyBtn.addEventListener('click', () => {
    fileInput.click();
});

// Handle file upload
function handleFileUpload(file) {
    // Validate file type
    const validTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'];
    
    if (!validTypes.includes(file.type)) {
        alert('Please upload a PDF or image file (JPG, PNG)');
        return;
    }

    // Simulate verification process
    uploadBox.style.opacity = '0.5';
    uploadBox.style.pointerEvents = 'none';

    // Show loading message
    uploadBox.innerHTML = '<i class="fas fa-spinner fa-spin"></i><h3>Analyzing Certificate...</h3>';

    // Simulate API call with random results
    setTimeout(() => {
        const results = [
            {
                status: 'VERIFIED',
                statusClass: 'verified',
                score: 98,
                details: 'Certificate authenticity confirmed. All security features validated.',
                icon: 'fa-check-circle',
                color: '#10b981'
            },
            {
                status: 'SUSPICIOUS',
                statusClass: 'suspicious',
                score: 45,
                details: 'Certificate shows signs of tampering. Manual review recommended.',
                icon: 'fa-exclamation-circle',
                color: '#f59e0b'
            },
            {
                status: 'FAKE',
                statusClass: 'fake',
                score: 12,
                details: 'This certificate is fraudulent. It does not match any official records.',
                icon: 'fa-times-circle',
                color: '#ef4444'
            }
        ];

        // Get random result
        const randomResult = results[Math.floor(Math.random() * results.length)];

        // Update result section
        document.getElementById('resultStatus').textContent = randomResult.status;
        document.getElementById('confidenceScore').textContent = randomResult.score + '%';
        document.getElementById('certDetails').textContent = randomResult.details;
        
        const today = new Date();
        document.getElementById('verificationDate').textContent = today.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        // Update confidence bar
        const confidenceFill = document.getElementById('confidenceFill');
        confidenceFill.style.width = randomResult.score + '%';

        // Update result card class
        resultSection.className = `result-section result-card ${randomResult.statusClass}`;
        resultSection.style.display = 'block';

        // Reset upload box
        resetUploadBox();
    }, 2500);
}

// Reset upload box
function resetUploadBox() {
    uploadBox.style.opacity = '1';
    uploadBox.style.pointerEvents = 'auto';
    uploadBox.innerHTML = `
        <i class="fas fa-cloud-upload-alt"></i>
        <h3>Drop your certificate here</h3>
        <p>or <span class="upload-link">browse files</span></p>
        <input type="file" id="fileInput" hidden accept=".pdf,.jpg,.jpeg,.png">
    `;
    
    // Re-attach event listener to new upload-link
    document.querySelector('.upload-link').addEventListener('click', (e) => {
        e.stopPropagation();
        fileInput.click();
    });
}

// ==================== Smooth Scroll ==================== 
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ==================== Scroll Animations ==================== 
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all animated elements
document.querySelectorAll('.feature-card, .step-card, .benefit-item, .testimonial-card, .pricing-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ==================== Button Ripple Effect ==================== 
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');

        this.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    });
});

// ==================== Form Submit Handlers ==================== 
document.querySelectorAll('.btn-primary, .btn-secondary').forEach(btn => {
    btn.addEventListener('click', function() {
        console.log('Button clicked:', this.textContent);
        // Add your custom handling here
    });
});

// ==================== Navbar Background on Scroll ==================== 
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 10) {
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 1px 2px 0 rgba(0, 0, 0, 0.05)';
    }
});

// ==================== Add Ripple CSS ==================== 
const style = document.createElement('style');
style.textContent = `
    .btn {
        position: relative;
        overflow: hidden;
    }

    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }

    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

console.log('DocCheck Pro Website Loaded Successfully! 🚀');
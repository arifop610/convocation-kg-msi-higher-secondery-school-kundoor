const imageInput = document.getElementById('image-input');
const userImage = document.getElementById('user-image-preview');
const nameInput = document.getElementById('name-input');
const displayName = document.getElementById('display-name');
const downloadBtn = document.getElementById('download-btn');

// Image upload preview
imageInput.addEventListener('change', function(e) {
    const reader = new FileReader();
    reader.onload = function(event) {
        userImage.src = event.target.result;
    }
    reader.readAsDataURL(e.target.files[0]);
});

// Text input update
nameInput.addEventListener('input', function() {
    displayName.textContent = nameInput.value;
});

// Download Process using Canvas
downloadBtn.addEventListener('click', function() {
    const canvas = document.getElementById('main-canvas');
    const ctx = canvas.getContext('2d');
    
    // Original Quality Size
    canvas.width = 1080;
    canvas.height = 1350;

    const frameImg = new Image();
    const userImg = new Image();
    
    frameImg.src = 'frame.png'; // Ningalude frame file name
    userImg.src = userImage.src;

    userImg.onload = function() {
        // 1. First draw user photo
        ctx.drawImage(userImg, 200, -50, 260, 260); // Position adjust cheyyuka
        
        // 2. Draw frame on top
        frameImg.onload = function() {
            ctx.drawImage(frameImg, 0, 0, 1080, 1350);
            
            // 3. Add Text
            ctx.font = "bold 60px Arial";
            ctx.fillStyle = "#333";
            ctx.textAlign = "center";
            ctx.fillText(nameInput.value, 540, 1200);

            // 4. Download link
            const link = document.createElement('a');
            link.download = 'my-photo-frame.png';
            link.href = canvas.toDataURL();
            link.click();
        };
    };
});
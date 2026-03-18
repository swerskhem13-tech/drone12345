// Handle form submission
document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('form');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const videoTitle = document.getElementById('videoTitle').value;
        const videoFile = document.getElementById('videoFile').files[0];
        
        // Validate inputs
        if (!videoTitle.trim()) {
            alert('Please enter a video title');
            return;
        }
        
        if (!videoFile) {
            alert('Please select a video file');
            return;
        }
        
        // Check file size (max 500MB)
        const maxSize = 500 * 1024 * 1024;
        if (videoFile.size > maxSize) {
            alert('File size exceeds 500MB limit');
            return;
        }
        
        // Display upload info
        const fileSizeMB = (videoFile.size / (1024 * 1024)).toFixed(2);
        console.log(`Uploading: ${videoTitle}`);
        console.log(`File: ${videoFile.name}`);
        console.log(`Size: ${fileSizeMB} MB`);
        
        // Create FormData object
        const formData = new FormData(form);
        
        // Here you would send the data to your backend
        // Example:
        // fetch('/upload', {
        //     method: 'POST',
        //     body: formData
        // })
        // .then(response => response.json())
        // .then(data => console.log('Success:', data))
        // .catch(error => console.error('Error:', error));
        
        alert(`Video "${videoTitle}" ready to upload!\nFile: ${videoFile.name}\nSize: ${fileSizeMB} MB`);
    });
});
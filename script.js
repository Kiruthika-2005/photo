const video = document.getElementById("video");
const canvas = document.getElementById("canvas");
const gallery = document.getElementById("gallery");
const ctx = canvas.getContext("2d");

/* Start Camera */
function startCamera() {
    navigator.mediaDevices.getUserMedia({ video: true })
        .then(stream => video.srcObject = stream)
        .catch(() => alert("Camera access denied"));
}

/* Capture Photo */
function capturePhoto() {
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    ctx.drawImage(video, 0, 0);

    const imageData = canvas.toDataURL("image/png");
    saveImage(imageData);
}

/* Upload Image */
function uploadImage(event) {
    const file = event.target.files[0];
    const reader = new FileReader();

    reader.onload = () => saveImage(reader.result);
    reader.readAsDataURL(file);
}

/* Save Image (localStorage) */
function saveImage(imageData) {
    let images = JSON.parse(localStorage.getItem("images")) || [];
    images.push(imageData);
    localStorage.setItem("images", JSON.stringify(images));
    alert("Image saved successfully!");
}

/* Retrieve Images */
function loadImages() {
    gallery.innerHTML = "";
    const images = JSON.parse(localStorage.getItem("images")) || [];

    if (images.length === 0) {
        gallery.innerHTML = "<p>No images available</p>";
        return;
    }

    images.forEach((img, index) => {
        const card = document.createElement("div");
        card.className = "image-card";

        const image = document.createElement("img");
        image.src = img;

        const download = document.createElement("button");
        download.className = "download";
        download.innerText = "⬇ Download";
        download.onclick = () => downloadImage(img, index);

        card.appendChild(image);
        card.appendChild(download);
        gallery.appendChild(card);
    });
}

/* Download Image */
function downloadImage(data, index) {
    const link = document.createElement("a");
    link.href = data;
    link.download = `photo_${index + 1}.png`;
    link.click();
}

function upDate(previewPic) {

    console.log("Hover hoặc Focus hoạt động");
    console.log("Alt:", previewPic.alt);
    console.log("Src:", previewPic.src);

    let imageDiv = document.getElementById("image");

    imageDiv.innerHTML = previewPic.alt;

    imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";
    imageDiv.style.backgroundSize = "contain";
    imageDiv.style.backgroundRepeat = "no-repeat";
    imageDiv.style.backgroundPosition = "center";
}

function undo() {

    console.log("Mouseleave hoặc Blur hoạt động");

    let imageDiv = document.getElementById("image");

    imageDiv.style.backgroundImage = "url('')";

    imageDiv.innerHTML = "Hover over an image below to display here.";
}

function addTabFocus() {

    console.log("Trang đã tải xong");

    let images = document.querySelectorAll(".sanpham img");

    for (let i = 0; i < images.length; i++) {

        images[i].setAttribute("tabindex", "0");

        console.log("Đã thêm tabindex cho ảnh " + (i + 1));
    }
}
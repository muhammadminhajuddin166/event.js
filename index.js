// Assignment 1: Validate name and email
function validateForm() {
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();

  if (name === "") {
    alert("Please enter your name!");
    return false;
  }
  if (email === "") {
    alert("Please enter your email!");
    return false;
  }
  alert("Form submitted successfully!");
  return true;
}

// Assignment 2: Show more / show less
let fullText = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent at lorem vitae odio tincidunt dignissim. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.";
let shortText = fullText.slice(0, 60) + "...";
let isExpanded = true;

function togglePara() {
  let para = document.getElementById("para");
  let btn = document.getElementById("toggleBtn");

  if (isExpanded) {
    para.innerText = shortText;
    btn.innerText = "Show More";
    isExpanded = false;
  } else {
    para.innerText = fullText;
    btn.innerText = "Show Less";
    isExpanded = true;
  }
}

// Assignment 3: Insert modern styled image
function insertImage() {
  let imgBox = document.getElementById("imgBox");
  imgBox.style.display = "block";
  imgBox.innerHTML = `<img src="https://c4.wallpaperflare.com/wallpaper/273/504/865/farari-wallpaper-preview.jpg" alt="cute kitten">`;
}

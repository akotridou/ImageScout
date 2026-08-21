const accessKey = 'YOUR_ACCESS_KEY'

const textInput = document.querySelector("#txtInput");
const srcbutton = document.querySelector("#srcbtn");
const displayCard = document.querySelector(".display-card");
const showmorebtn = document.querySelector(".show-more-btn");
const searchForm = document.querySelector(".search-card");

let keyword = "";
let page = 1;


async function searchImages() {

    keyword = textInput.value.trim();

    // Άδεια αναζήτηση - empty search
    if (keyword === "") {
        displayCard.innerHTML = "<p>Please enter a search term.</p>";
        showmorebtn.style.display = "none";
        return;
    }

    // Καθαρίζω τα προηγούμενα αποτελέσματα - clean previous results
    if (page === 1) {
        displayCard.innerHTML = "";
        showmorebtn.style.display = "none";
    }

    const url = `https://api.unsplash.com/search/photos?page=${page}&query=${keyword}&client_id=${accessKey}&per_page=12`;

    const response = await fetch(url);
    const data = await response.json();

    const results = data.results;

    // Αν δεν βρέθηκαν εικόνες
    if (results.length === 0) {
        displayCard.innerHTML = "<p>No images found.</p>";
        showmorebtn.style.display = "none";
        return;
    }

    results.map((result, index) => {

        const image = document.createElement("img");

        image.src = result.urls.small;

        image.classList.add("image-animation");

        image.style.animationDelay = `${index * 0.1}s`;

        displayCard.append(image);
    });

    showmorebtn.style.display = "block";
}


searchForm.addEventListener("submit", (event) => {

    event.preventDefault();

    page = 1;

    searchImages();
});


showmorebtn.addEventListener("click", () => {

    page++;

    searchImages();
});
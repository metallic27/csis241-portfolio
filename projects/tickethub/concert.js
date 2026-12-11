const searchInput = document.getElementById("searchInput");
const concerts = document.querySelectorAll(".concert-item");
const searchBtn = document.getElementById("searchBtn");

function searchConcerts() {

    let searchText = searchInput.value.toLowerCase();

    concerts.forEach(function(concert) {

        let concertInfo = concert.textContent.toLowerCase();


        if (concertInfo.includes(searchText)) {
            concert.style.display = "flex";
        } else {
            concert.style.display= "none";
        }

    });

}

// Run search when button is clicked
searchBtn.addEventListener("click", searchConcerts);

// Run search while the user types
searchInput.addEventListener("input", searchConcerts);


document.addEventListener("DOMContentLoaded", function() {
    
    document.querySelector("#addBtn").addEventListener("click", addSong);
});

async function addSong() {
    /
    const song = {
        title: document.querySelector("#title").value,
        artist: document.querySelector("#artist").value,
        releaseDate: document.querySelector("#released").value,
        popularity: document.querySelector("#popularity").value,
        genre: document.querySelector("#genre").value ? document.querySelector("#genre").value.split(",") : []
    };

    const response = await fetch("https://module6-backend-0y6d.onrender.com/api/songs", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(song)
    });

    if (response.ok) {
        const results = await response.json();
        alert("Added song with ID of " + results._id);
        
        
        const form = document.querySelector("form");
        if (form) form.reset();
    } else {
        
        const errorDiv = document.querySelector("#error");
        if (errorDiv) errorDiv.innerHTML = "Cannot add song";
    } 
}
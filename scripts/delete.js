addEventListener("DOMContentLoaded",async function(){
    this.document.querySelector("#deleteBtn").addEventListener("click",deleteSong)
    getAllSongs()
})

async function getAllSongs(){
    const response = await fetch("https://backend-module7.onrender.com/api/songs")
    if(response.ok){
        const songs = await response.json()
        let html=""
        for(let song of songs){
            html += `<option value="${song._id}">${song.title}</option>`;
        }
        document.querySelector("#songDropDown").innerHTML=html
    }
    
}
async function deleteSong() {
    
    const songID = document.querySelector("#songDropDown").value;
    
    
    const response = await fetch("https://backend-module7.onrender.com/api/songs" + songID, {
        method: "DELETE"
    });

    
    if (response.ok) {
        
        getAllSongs(); 
        alert("Song Deleted Successfully");
    } else {
        
        document.querySelector("#error").innerHTML = "Cannot delete song";
    }
}

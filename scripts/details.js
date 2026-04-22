addEventListener("DOMContentLoaded",async function(){
    const urlparam = new URLSearchParams(window.location.search)
    const songID = urlparam.get('id')
    console.log(songID)

    const response = await fetch ("https://module6-backend-0y6d.onrender.com/api/songs"+ songID)
    const song= await response.json()
    console.log(song)

    let heading = ""
    heading += `Welcome ${song.title} page`
    document.querySelector("div").innerHTML = `
        <h3>Artist - ${song.artist}</h3>
        <p>Popularity - ${song.popularity}</p>
        <p>Release Date - ${song.releaseDate}</p>
    `;

})
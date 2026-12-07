addEventListener('DOMContentLoaded', async function() {
    const urlParams = new URLSearchParams(window.location.search)
    const songID = urlParams.get('id')
    console.log(songID)

    const response = await fetch("https://backend-sdev255.onrender.com/api/songs/" + songID)
    const song = await response.json()
    console.log(song)

    let heading = ""
    heading += `${song.title}`
    document.querySelector("h1").innerHTML = heading

    let html = ""
    html += `
        <h3>Artist - ${song.artist}</h3>
        <p>Popularity - ${song.popularity}</p>
        <p>Release Date - ${song.releaseDate}</p>
        <p>Genre - ${song.genre}</p>
        
        
    `
    document.querySelector("div").innerHTML = html
})
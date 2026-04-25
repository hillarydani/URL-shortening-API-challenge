'use strict'

const shortenForm = document.querySelector("#shortenForm");
const inputField = shortenForm.querySelector("input")

shortenForm.addEventListener("submit", async (e) => {
    e.preventDefault()

    const urlToShorten = inputField.value;

    if (!urlToShorten) alert("invalid")
    console.log("The input api", urlToShorten)

    const newStr = `${urlToShorten}`

    // const response = await fetch('https://cleanuri.com/api/v1/shorten?url=${urlToShorten}')
    // const data = await response.json()

    try {
        const response = await fetch(`https://api.shrtco.de/v2/shorten?url=${urlToShorten}`);
        if (!response.ok) throw new Error('Failed to shorten');
        
        const shortUrl = await response.text();
        console.log("Shortened URL:", shortUrl);
    } catch (err) {
        console.error(err);
    }
})

    // console.log(shortenForm)


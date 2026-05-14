async function main_data() {
    
    const input = document.getElementById("input")
    const username = input.value
    const card = document.getElementById("card")
    if(username === ""){
        card.innerHTML = ` <h3> Enter Username  <h3/>`
        return
    }
    card.innerHTML = "Loading..."

    try {
        const user = await fetch(`https://api.github.com/users/${username}`)
        const data = await user.json()
        
        if (data.message !== "Not Found") {
            card.innerHTML =
                `
         <div class="data">
        <img src="${data.avatar_url}">
        <h3>Name: ${data.name}</h3>
        <p>Followers: ${data.followers}</p>
        <p>Following: ${data.following}</p>
        <a href="${data.url}">Visit Profile</a>
        </div>
         `
        }
        
        else{
            card.innerHTML = 
       `
       <h3>User Not Found<h3/>
       `
        }
    } catch (error) {
       card.innerHTML = 
       `
       <h3> Failed to Loaded. Connection Error <h3/>
       `
    }
    username = ""
}

const button = document.getElementById("bttn")

button.addEventListener("click", main_data)

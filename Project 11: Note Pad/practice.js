const addNode = document.getElementById("nodebtn")
const NodePad = document.querySelector(".node")


addNode.addEventListener("click", AddNode)

function AddNode() {
    const newNode = document.createElement("div")

    newNode.innerHTML =
        `
        <div class="added">
        <div class="top">
            <div class="icons">
                <button class="delete">Delete</button>
                <button class="storage">Save to Local Storage</button>
            </div>
            <div>
                <textarea name="" class="toptext" placeholder="Enter Title"></textarea>
            </div>
        </div>
        <div class="write">
            <textarea name="" class="middleText" placeholder="Enter what's is in Your Mind?"></textarea>
        </div>
        </div>
      
       `
       NodePad.appendChild(newNode)
       const dele = newNode.querySelector(".delete")
       dele.addEventListener("click", function (){
         newNode.remove()        
       })

    //    const saveBtn = newNode.querySelector(".storage")

// saveBtn.addEventListener("click", function () {
//     addToLocalStorage(newNode)
// })
}

// function addToLocalStorage(node) {
//     const title = node.querySelector(".toptext").value
//     const detail = node.querySelector(".middleText").value

//     const note = {
//         title: title,
//         detail: detail
//     }

//     // get existing notes
//     let notes = JSON.parse(localStorage.getItem("notes")) || []

//     // add new note
//     notes.push(note)

//     // save back
//     localStorage.setItem("notes", JSON.stringify(notes))
// }
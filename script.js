let array = [
  { movie: "Baahubali: The Beginning", villain: "Bhallaladeva", actor: "Rana Daggubati" },
  { movie: "Gabbar Singh", villain: "Siddhappa Naidu", actor: "Abhimanyu Singh" },
  { movie: "Magadheera", villain: "Rudra", actor: "Srihari" },
  { movie: "Eega", villain: "Sudeep", actor: "Sudeep" },
  { movie: "Ongole Githa", villain: "Durgesh", actor: "Prakash Raj" },
  { movie: "Shivam", villain: "Abhi", actor: "Abhimanyu Singh" },
  { movie: "The Warriorr", villain: "Guru", actor: "Aadhi Pinisetty" },
  { movie: "Arundhati", villain: "Pasupathi", actor: "Sonu Sood" },
  { movie: "Temper", villain: "Waltair Vasu", actor: "Prakash Raj" },
  { movie: "RRR", villain: "Scott Buxton", actor: "Ray Stevenson" }
];

function display(){
    let trs="";
    for(let ind in array){
        trs+=`
        <tr>
            <td>${array[ind].movie}</td>
            <td>${array[ind].villain}</td>
            <td>${array[ind].actor}</td>
            <td><button onclick="deleteItem(${ind});">Delete</button></td>
            <td>
                <button onclick="editItem(${ind});" type="button" data-bs-toggle="modal" data-bs-target="#exampleModal">
                Edit
                </button>
            </td>
        </tr>
        `;
    }
     document.getElementById("ref").innerHTML = `
    <table class="table table-bordered">
        <tr>
          <th>Movie</th><th>Villain</th><th>Actor</th><th>Delete</th><th>Edit</th>
        </tr>
      </thead>
      <tbody>
        ${trs}
      </tbody>
    </table>
  `;
}
display();

// deleting an item
function deleteItem(index){
    let res = confirm("Are you sure to delete this item?");
    if(res == true){
        array.splice(index,1);
        display();
    }
}

// adding an item
function addItem(e){
    e.preventDefault();

    let form = document.forms.addForm;
    let movieBox = form.movieBox;
    let villainBox = form.villainBox;
    let actorBox = form.actorBox;

    let errorElem = document.getElementById("errorAdd");
    // validation
    if(movieBox.value == ""){
        errorElem.innerText = "Movie cannot be empty";
        movieBox.style.border = "2px solid red";
        return;
    }
    if(villainBox.value == ""){
        errorElem.innerText = "Villain cannot be empty";
        villainBox.style.border = "2px solid red";
        return;
    }
    if(actorBox.value == ""){
        errorElem.innerText = "Actor cannot be empty";
        actorBox.style.border = "2px solid red";
        return;
    }

    let obj = {
        movie: movieBox.value,
        villain: villainBox.value,
        actor: actorBox.value
    };

    array.push(obj);
    display();

    movieBox.value = "";
    villainBox.value = "";
    actorBox.value = "";
}

// editing an item
let editMovie = document.getElementById("editMovie");
let editVillain = document.getElementById("editVillain");
let editActor = document.getElementById("editActor");
let editIndex = 0;

function editItem(i){
    editIndex = i;
    editMovie.value = array[i].movie;
    editVillain.value = array[i].villain;
    editActor.value = array[i].actor;
}

// saving an edited item
// validation
function saveEdit(){
    let errorElem = document.getElementById("errorEdit");

    if(editMovie.value == ""){
        errorElem.innerText = "Movie cannot be empty";
        editMovie.style.border = "2px solid red";
        return;
    }
    if(editVillain.value == ""){
        errorElem.innerText = "Villain cannot be empty";
        editVillain.style.border = "2px solid red";
        return;
    }
    if(editActor.value == ""){
        errorElem.innerText = "Actor cannot be empty";
        editActor.style.border = "2px solid red";
        return;
    }

    array[editIndex] = {
        movie: editMovie.value,
        villain: editVillain.value,
        actor: editActor.value
    };

    display();
}

function removeError(e){
    e.target.style.border = "2px solid black";
    document.getElementById("errorAdd").innerText = "";
    document.getElementById("errorEdit").innerText = "";
}

//when Validation Fails to stop modal from closing
document.addEventListener("DOMContentLoaded", function(){

    const modal = document.getElementById("exampleModal");

    modal.addEventListener("hide.bs.modal", function(e){

        if(editMovie.value.trim() === ""){
            document.getElementById("errorEdit").innerText = "Movie cannot be empty";
            editMovie.style.border = "2px solid red";
            e.preventDefault();
            return;
        }

        if(editVillain.value.trim() === ""){
            document.getElementById("errorEdit").innerText = "Villain cannot be empty";
            editVillain.style.border = "2px solid red";
            e.preventDefault();
            return;
        }

        if(editActor.value.trim() === ""){
            document.getElementById("errorEdit").innerText = "Actor cannot be empty";
            editActor.style.border = "2px solid red";
            e.preventDefault();
            return;
        }
    });

});

const characters = ["Garfield", "Odie", "Nermal", "Pooky", "Jon"];

const selectBox = document.getElementById("characterSelect");
const image = document.getElementById("characterImage");

characters.forEach(character => {
    let option = document.createElement("option");
    option.value = character;
    option.text = character;
    selectBox.appendChild(option);
});

selectBox.addEventListener("change", function() {
    image.src = "images/" + selectBox.value + ".jpg";
});

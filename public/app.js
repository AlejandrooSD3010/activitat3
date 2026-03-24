const btnToXML = document.getElementById("btnToXML");
btnToXML.addEventListener("click", async () => {
    const text = document.getElementById("inputJSON").value;

    const res = await fetch("/convertToXML_js", {
        method: "POST",
        headers: { "Content-Type": "application/json"},
        body: JSON.stringify({ data: text })
    });

    const json = await res.json();
    document.getElementById("outputXML").value = json.result;
});

const btnToJSON = document.getElementById("btnToJSON");
btnToJSON.addEventListener("click", async () => {
    const text = document.getElementById("inputXML").value;

    const res = await fetch("/convertToJSON_js", {
        method: "POST",
        headers: { "Content-Type": "application/json"},
        body: JSON.stringify({ data: text })
    });

    const json = await res.json();
    document.getElementById("outputJSON").value = json.result;
});

const btnMayus = document.getElementById("btnMayus");
btnMayus.addEventListener("click", async () => {
    const text = document.getElementById("inputMayus").value;

    const res = await fetch("/convertToMayus", {
        method: "POST",
        headers: { "Content-Type": "application/json"},
        body: JSON.stringify({ data: text })
    });

    const json = await res.json();
    document.getElementById("outputMayus").value = json.result;
});

document.getElementById("btnPokeXML").addEventListener("click", async() => {
    const name = document.getElementById("inputPoke").value;

    const res = await fetch("/pokemonXML", {
        method: "POST",
        headers: { "Content-Type": "application/json"},
        body: JSON.stringify({ data: name })    
    });

    const json = await res.json();
    document.getElementById("outputPoke").value = json.result;
});

document.getElementById("btnPokeInfo").addEventListener("click", async() => {
    const name = document.getElementById("inputPoke").value;

    const res = await fetch("/pokemonJSON", {
        method: "POST",
        headers: { "Content-Type": "application/json"},
        body: JSON.stringify({ data: name })    
    });

    const json = await res.json();

    console.log(json.result);

    let img = document.createElement("img");
    img.src = json.result.sprites.front_default;
    document.body.appendChild(img);

    let abilities = json.result.abilities;
    let text = "";
    
    for (let i = 0; i < abilities.length; i++) {
        text += abilities[i].ability.name + "\n";
    }

    document.getElementById("outputAbilites").value = text;
});
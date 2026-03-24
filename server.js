const express = require("express");
const convert = require("xml-js");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

app.post("/convertToJSON", (req, res) => {
        const { data } = req.body;
   
    let textRebut =  data;
    textRebut =  textRebut.replace("{","");
    textRebut =  textRebut.replace("}","");
    textRebut =  textRebut.replaceAll("\"", "");

    let resultat = "";
    resultat += "<arrel>\n";

    let keyValues = [];
    keyValues =  textRebut.split(",");

    for (let i = 0; i < keyValues.length; i++) {
        let kv = keyValues[i].split(":");

        if(keyValues[i].trim() === "") continue;
        
        let key = kv[0].trim();
        let value = kv[1] ? kv[1].trim() : "";

        resultat += "<" + key +">";
        resultat += value;
        resultat += "</" + key + ">\n";
        }

        resultat += "</arrel>";

        const result = resultat;
        res.json({ result });
});

app.post("/convertToXML", (req, res) => {
    const { data } = req.body;

    let text = data;
        text = text.replace('<?xml version="1.0" encoding="UTF-8"?>', "");
        text = text.replace("<alumne>", "");
        text = text.replace("</alumne>", "");
        let resultado = "{";

        let keyValu = [];
        keyValu = text.split("<");

        for(let i = 0; i< keyValu.length; i++){
          if(keyValu[i] == "" || keyValu[i].startsWith("/")){
          continue;
        }
        let kv = keyValu[i].split(">");
        if(kv.length < 2 || kv[1] == undefined || kv[1].trim() === ""){
            continue;
        }
        resultado += '"' + kv[0].trim() + '":"' + kv[1].trim() + '",';
      }
      resultado = resultado.slice(0, -1);
      resultado += "}";
    
    const result = resultado;
    res.json({ result });
});

app.post("/convertToXML_js", (req, res) => {
    const{ data } = req.body;

    const jsonObj = JSON.parse(data);

    const result = convert.json2xml(
        { arrel: jsonObj },
        { compact: true, spaces: 4 }
    );

    res.json({ result });
});

app.post("/convertToJSON_js", (req, res) => {
    const { data } = req.body;

    const result = convert.xml2json( data, {
        compact: true,
        spaces: 4
    });

    res.json({ result });
});

app.post("/convertToMayus", (req, res) =>  {
    const { data } = req.body;
    const result = data.toUpperCase();
    res.json({ result });
});

app.listen(PORT, () =>{
  console.log(`Servidor en http://localhost:${PORT}`);
}); 

app.post("/pokemonXML", async (req, res) => {
    const { data } = req.body;

    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${data}`);
    const pokemonJson = await response.json();

    const result = convert.json2xml (
        { pokemon: pokemonJson },
        { compact: true, spaces: 4 }
    );
    res.json({ result });
});

app.post("/pokemonJSON", async (req, res) => {
    const { data } = req.body;

    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${data}`);
    const result = await response.json();
    
    res.json({ result });
});

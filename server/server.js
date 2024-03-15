const express = require("express")
const axios = require('axios');
const app = express();
const cors = require("cors");
// const { default: I } = require("./models/i");

const port = 2000;

app.use(express.static('public'))
app.use(cors())


app.get('/uinfo', async (req, res) =>{
   // const me = new I();
   // me.addExperience()
    await axios.get('http://localhost:2000/data.json')
    .then((result)=>{
       console.log(result.data)
       res.send(result.data)
    })
    .catch((err) =>{
        console.log("NO way" + err)
    })
})

app.listen(port, ()=>{
    console.log(`APP Listening on port: ${port}`)
})

function LoadData(){
    
}

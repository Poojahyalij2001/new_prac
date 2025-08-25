const express = require("express");
const app = express();
const PORT = process.env.PORT || 8080;

app.get("/", (req, res)=>{
    res.send("Heloo Pooja");
});
 
app.listen(PORT, "0.0.0.0", ()=>{
    console.log("server is running on http:0.0.0.0:{PORT}");
});
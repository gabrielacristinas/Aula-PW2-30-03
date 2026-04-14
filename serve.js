const express = require("express")

const app = express()

function callbackDaRaiz( request, response ) {
   response.send("👩🏼‍❤️‍👨🏻12 de dezembro ❤️")
}

app.get ("/", callbackDaRaiz)
app.listen(3000, () => {
    console.log("API rodando http://localhost:3000")
})


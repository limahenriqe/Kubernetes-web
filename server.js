const express = require("express")

const app = express()


app.get("/",(req,res)=>{
    res.send("Minha aplicacao Kubernetes Funcionando")
})


app.get("/cpu", (req, res)=>{

    let total = 0

    for(let i = 0; i < 500000000; i++){
        total += i
    }

    res.json({
        mensagem: "CPU utilizada",
        total
    })

})


PORT = 3331

app.listen(PORT,()=>{
    console.log(`Servidor rodando na porta ${PORT}`)
})
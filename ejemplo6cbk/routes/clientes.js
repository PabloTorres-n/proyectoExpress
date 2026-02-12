var express = require('express');
var router = express.Router();
const mongoose = require("mongoose");

const Cliente = mongoose.model("Cliente");


router.get("/",async function(req,res){
    let clientes = await Cliente.find({});
    res.send(clientes);
});

router.get("/email/:email", async (req,res)=>{

    let clientes = await Cliente.findOne({email:req.params.email})
    //el if es para saber si se encontro al cliente 
    if(!clientes){
        return res.status(400).send("cliente no encontrado");
    }

    res.send(clientes);
});

router.post("/", async (req,res)=>{
    let cliente_guardar = new Cliente(
        {
        nombre:req.body.nombre,
        ap_paterno:req.body.ap_paterno,
        ap_materno:req.body.ap_materno,
        RFC:req.body.RFC,
        email:req.body.email,
        telefono:req.body.telefono
        }
    );
    await cliente_guardar.save();
    
    res.status(201).send(cliente_guardar);
    
});

router.put("/",async (req,res)=>{
    let clientes = await Cliente.findOne({email:req.body.email});

    if(!clientes){
        return res.status(400).send("cliente no encontrado");
    }

    let cliente_modificar= await Cliente.findOneAndUpdate(
        //campo de referencia
        {email:req.body.email},
        //campo que si se van a actualizar
        {
        nombre:req.body.nombre,
        ap_paterno:req.body.ap_paterno,
        ap_materno:req.body.ap_materno,
        RFC:req.body.RFC,
        telefono:req.body.telefono
        },
        //devolder el documento nuevo (true) o devolver el documento viejo(false)
        {new:true}
    );

    res.send(cliente_modificar);
});


router.delete("/borrar/:email", async (req,res)=>{
     let clientes = await Cliente.findOne({email:req.body.email});

    if(!clientes){
        return res.status(400).send("cliente no encontrado");
    }

    let cliente_eliminar =  await Cliente.findOneAndDelete({email:req.params.email});
    res.send(cliente_eliminar);

});




module.exports = router;
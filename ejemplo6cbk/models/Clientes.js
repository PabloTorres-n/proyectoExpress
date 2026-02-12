const mongoose =require("mongoose");
const clienteSchema= new mongoose.Schema(
    {
        nombre:String,
        ap_paterno:String,
        ap_materno:String,
        RFC:String,
        email:String,
        telefono:String

    });



mongoose.model("Cliente",clienteSchema);
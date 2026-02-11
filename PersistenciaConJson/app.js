const express = require('express');
const fs = require('fs');
const app = express();
const PORT = 3000; 

app.use(express.json());

function obtenerProductos(){
    const data = fs.readFileSync('productos.json','utf-8');
    return JSON.parse(data);
}

function guardarProducto(productos){
    fs.writeFileSync('productos.json',JSON.stringify(productos,null,2));
}

// Crear una función para generar el ID incremental
function generarId(productos){
    if(productos.length === 0){
        return 1;
    }
    return productos[productos.length - 1].id + 1;
}

app.get('/productos',(req, res)=>{
    
    const productos = obtenerProductos();
    return res.status(200).json({status:200, message:'Success', data:productos});
    
});

app.post('/productos',(req,res)=>{
    const producto = req.body;
    let productos = obtenerProductos();
    
    //agregar validaciones: que no pueda ingresar un producto con el mismo id 
    const existe = productos.find(p => p.id === producto.id);
    if(existe){
        return res.status(400).json({status:400, message:'El id ya existe'});
    }

    //hacer uso de la función que genera ID autoincremental
    producto.id = generarId(productos);

    productos.push(producto);
    guardarProducto(productos);

    return res.status(201).json({status:201,message:'Registro exitoso', data: producto});
});

app.put('/productos',(req, res)=>{
    const producto = req.body;
    let productos = obtenerProductos();
    
    //agregar validaciones, el id que se desea modificar debe existir
       const index = productos.findIndex(p => p.id === producto.id);
    if(index === -1){
        return res.status(404).json({status:404, message:'Producto no encontrado'});
    }

    //Completar el PUT
      productos[index] = producto;
    guardarProducto(productos);

    res.status(200).json({status:200,message:'Producto actualizado',data:producto});
});

//Completar el DELETE
//Agregar validaciones
app.delete('/productos/:id',(req,res)=>{
    let productos = obtenerProductos();
    const id = parseInt(req.params.id);

    const index = productos.findIndex(p => p.id === id);
    if(index === -1){
        return res.status(404).json({status:404,message:'Producto no encontrado'});
    }

    productos.splice(index,1);
    guardarProducto(productos);

    res.status(200).json({status:200,message:'Producto eliminado'});
});

app.listen(PORT, ()=>{
    console.log(`El servidor escucha en http://localhost:${PORT}`);
});
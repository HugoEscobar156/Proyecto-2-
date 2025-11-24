import{productos} from "./dataProductos.js";

//DECLARAMOS NUESTRAS VARIABLES
let carrito= [];
let dolar= '$';
const DOMitems= document.querySelector('#items');
const DOMcarrito= document.querySelector('#carrito');
const DOMtotal= document.querySelector('#total');
const DOMbotonVaciar= document.querySelector('#boton-vaciar');
const mylocalStorage= window.localStorage;

//FUNCION PARA RENDERIZAR PRODUCTOS

function renderizarProductos() {
  productos.forEach((producto) => {
   //ESTRUCTURA
  const miNodo= document.createElement ('div');
  miNodo.classList.add ('card' , 'cold-sm-4');
  //BODY
  const miNodoCardBody= document.createElement('div');
  miNodo.classList.add ('card-body');
  //TITULO
   const miNodoTitle= document.createElement('h5');
   miNodoTitle.classList.add('card-title');
   miNodoTitle.textContent= producto.name;
  //IMAGEN
   const miNodoImagen= document.createElement('img');
   miNodoImagen.classList.add('img-fluid');
   miNodoImagen.setAttribute('src', producto.cardimg);
   //PRECIO
   const miNodoPrecio= document.createElement('p');
   miNodoPrecio.classList.add('card-text');
   miNodoPrecio.textContent= `${producto.price} ${dolar}`;
   //BOTON
   const miNodoBoton= document.createElement('button');
   miNodoBoton.classList.add('btn', 'btn-primary');
   miNodoBoton.textContent= 'Agregar';
   miNodoBoton.setAttribute('Marcador', producto.id);
   miNodoBoton.addEventListener('click', addProductoAlCarrito);
   //INSERTAR
   miNodoCardBody.appendChild(miNodoImagen);
   miNodoCardBody.appendChild(miNodoTitle);
   miNodoCardBody.appendChild(miNodoPrecio);
   miNodoCardBody.appendChild(miNodoBoton);
   miNodo.appendChild(miNodoCardBody);
   DOMitems.appendChild(miNodo); 
})
  

};

//CREAMOS LA FUNCION PARA AGREGAR LOS PRODUCTOS AL CARRITO
function addProductoAlCarrito(evento){
    carrito.push(evento.target.getAttribute('marcador'));
    //RENDERIZAMOS NUESTRO CARRITO
    renderizarCarrito();
    //ACTUALIZAR LOCALSTORAGE
    guardarCarritoEnLocalStorage();

};

function guardarCarritoEnLocalStorage(){
    mylocalStorage.setItem('carrito', JSON.stringify(carrito));
};

function cargarCarritoEnLocalStorage(){
    // EXISTE UN CARRITO PREVIO EN LOCALSTORAGE?
    if(mylocalStorage.getItem('carrito') !== null){
        carrito= JSON.parse (mylocalStorage.getItem('carrito'));
    };
}

//DIVUJAR LOS PRODUCTOS EN EL CARRITO
function renderizarCarrito(){
    //VACIAMOS EL HTML?
    DOMcarrito.textContent= '';
    //QUITAR LOS DUPLICADOS
    const carritoSinDuplicados=[ ...new Set(carrito)];
    //GENERAMOS LOS NODOS A PARTIR DEL CARRITO
    carritoSinDuplicados.forEach ((item) => {
        //OBTENEMOS EL ITEM DE LA BASE DE DATOS
        const myItem= productos.filter((itemBaseDeDatos) => {
            //COINCIDE LOS ID? SOLO PUEDE EXISTIR UNO
            return itemBaseDeDatos.id === parseInt (item);
        });
        //CUENTA EL NUMERO DE VESES QUE SE REPITE EL PRODUCTO
        const numeroUnidadesItem= carrito.reduce ((total, elItemId) => {
            //COINCIDEN LOS ID?, INCREMENTAMOS EL CONTADOR, EN CASO CONTRARIO LO MANTENGO
            return elItemId === item ? total += 1 : total;

        }, 0);
        //CREAR EL NODO DEL CARRITO
        const miNodo= document.createElement ('li');
        miNodo.classList.add('list-group-item', 'text-right', 'mx-2');
        miNodo.textContent = `${numeroUnidadesItem} x ${myItem[0].name} - ${myItem[0].price} ${dolar} `;
        //BOTON DE BORRAR
        const miBoton= document.createElement('button');
        miBoton.classList.add('btn', 'btn-danger', 'mx-5');
        miBoton.textContent= 'borrar';
        miBoton.style.marginLeft= '1rem';
        miBoton.dataset.item= item;
        miBoton.addEventListener('click', borrarItemCarrito);
        //MEZCLAR NODOS
        miNodo.appendChild(miBoton);
        DOMcarrito.appendChild(miNodo); 
    });
    //RENDERIZAMOS EL PRECIO TOTAL EN EL HTML
    DOMtotal.textContent= calcularTotal();
};

//BORRAR CARRITO
function borrarItemCarrito(evento){
    //OBTENEMOS EL PRODUCTO POR SU ID
    const id= evento.target.dataset.item;
    //BORRAMOS TODOS LOS PRODUCTOS
    carrito= carrito.filter((carritoId) => {
        return carritoId !== id;
    });
    renderizarCarrito();
    //ACTUALIZAMOS NUESTRO LOCALSTORAGE
    guardarCarritoEnLocalStorage();

};

//CALCULAR TOTAL
function calcularTotal(){
    //RECORREMOS NUESTRO ARRAY DEL CARRITO
    return carrito.reduce ((total, item) => {
        //DE CADA ELEMTO OBTENEMOS SU PRECIO
        const myItem= productos.filter((itemBaseDeDatos0) => {
            return itemBaseDeDatos0.id === parseInt(item); 
        });
        return total + myItem[0].price;
    },0 ).toFixed(2);
};

//VACIAR CARRITO
function vaciarCarrito (){
    //LIMPIAR NUESTROS PRODUCTOS GUARDADOS 
    carrito= [];
    //RENDERIZAMOS LOS CAMBIOS
    renderizarCarrito();
    //BORRAMOS EL LOCAL STORAGE
    localStorage.clear();
};

//ULTIMO EVENTO
DOMbotonVaciar.addEventListener('click', vaciarCarrito);



//PUERTA DE ENTRADA A TU APP

const init= () => {
renderizarProductos();
renderizarCarrito();
cargarCarritoEnLocalStorage();
}

init()
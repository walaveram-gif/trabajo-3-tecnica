
// CARGAR LOS PRODUCTOS EN EL COMBO
cargarProductos();
function cargarProductos() {
    // Recorrer el vector de productos
    for (let i = 0; i < productos.length; i++) {
        let opcion = document.createElement("option");
        opcion.value = i;
        opcion.text = productos[i][2];
        selectProducto.appendChild(opcion);
    }
}
// EVENTOS
// Cuando cambia el producto
selectProducto.addEventListener("change", mostrarPrecio);
// Cuando cambia la cantidad
txtCantidad.addEventListener("input", calcularTotal);
// Botón Agregar
btnAgregar.addEventListener("click", agregarProducto);
// MOSTRAR PRECIO DEL PRODUCTO
function mostrarPrecio() {
    if (selectProducto.value == "") {

        txtPrecio.value = "$0.00";
        txtTotal.value = "$0.00";
        return;
    }
    let posicion = selectProducto.value;
    let precio = productos[posicion][1];
    txtPrecio.value = "$" + precio.toFixed(2);
    calcularTotal();
}
// CALCULAR EL TOTAL
function calcularTotal() {
    if (selectProducto.value == "") {
        txtTotal.value = "$0.00";
        return;
    }
    let posicion = selectProducto.value;
    let precio = productos[posicion][1];
    let cantidad = Number(txtCantidad.value);
    let total = precio * cantidad;
    txtTotal.value = "$" + total.toFixed(2);
}
// AGREGAR PRODUCTO A LA FACTURA
function agregarProducto() {
    if (selectProducto.value == "") {
        alert("Seleccione un producto.");
        return;
    }
    let posicion = selectProducto.value;
    let codigo = productos[posicion][0];
    let descripcion = productos[posicion][2];
    let precio = productos[posicion][1];
    let cantidad = Number(txtCantidad.value);
    let total = precio * cantidad;
    facturaDetalles.push([
        codigo,
        descripcion,
        precio,
        cantidad,
        total
    ]);
    mostrarFactura();
    calcularResumen();
}
// MOSTRAR LA FACTURA
function mostrarFactura() {
    tablaDetalle.innerHTML = "";
    for (let i = 0; i < facturaDetalles.length; i++) {
        tablaDetalle.innerHTML += `
        <tr>
            <td>${facturaDetalles[i][0]}</td>
            <td>${facturaDetalles[i][1]}</td>
            <td>$${facturaDetalles[i][2].toFixed(2)}</td>
            <td>${facturaDetalles[i][3]}</td>
            <td>$${facturaDetalles[i][4].toFixed(2)}</td>
            <td>
                <button class="btn-remove"
                onclick="eliminarProducto(${i})">
                X
                </button>
            </td>
        </tr>
        `;
    }
}
// ELIMINAR PRODUCTO
function eliminarProducto(posicion) {
    facturaDetalles.splice(posicion,1);
    if(facturaDetalles.length==0){
        tablaDetalle.innerHTML=`
        <tr>
            <td colspan="6" style="text-align:center;">
            No hay productos en la factura
            </td>
        </tr>
        `;
    }else{
        mostrarFactura();
    }
    calcularResumen();
}
// CALCULAR LOS TOTALES
function calcularResumen(){
    let subtotal = 0;
    // Sumar todos los productos
    for (let i = 0; i < facturaDetalles.length; i++) {
        subtotal += facturaDetalles[i][4];
    }
    let iva = subtotal * 0.15;
    let descuento = 0;
    // Si compra más de $5000 recibe descuento
    if (subtotal >= 5000) {
        descuento = subtotal * 0.10;
    }
    let total = subtotal + iva - descuento;
    txtSubtotal.textContent = "$" + subtotal.toFixed(2);
    txtIva.textContent = "$" + iva.toFixed(2);
    txtDescuento.textContent = "$" + descuento.toFixed(2);
    txtTotalPagar.textContent = "$" + total.toFixed(2);
}
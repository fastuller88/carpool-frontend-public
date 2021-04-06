<template>
  <div class="page">
    <section class="header">
      <v-layout row wrap class="space-top-info">
        <v-flex xs12 justify-center text-xs-center>
          	<span class="display-3 spa textpres2--text font-weight-bold">PREGUNTAS FRECUENTES</span><br/>
        </v-flex>
        <v-flex xs12 text-xs-center mt-5>
        	<v-icon x-large color="textpres3" class="px-3">fas fa-bus</v-icon>
        	<v-icon x-large color="textpres3" class="px-3">fas fa-plane</v-icon>
        	<v-icon x-large color="textpres3" class="px-3">fas fa-train</v-icon>
        	<v-icon x-large color="textpres3" class="px-3">fas fa-ship</v-icon>
        </v-flex>
<!--         <v-flex xs12 sm12 md5 lg6 xl6 mt-5 order-xs1 order-md2 hidden-sm-and-down>
          <img height="100%" width="100%" src="static/img/ilustraciones/undraw_agreement_aajr.svg"></img>
        </v-flex>
        <v-flex xs12 order-md2 hidden-md-and-up mt-5 text-xs-center style="max-height:260px">
          <img height="100%" width="100%" src="static/img/ilustraciones/undraw_agreement_aajr.svg"></img>
        </v-flex> -->
      </v-layout>
    </section>
    <section>
      <v-layout row wrap full-width justify-center class="">
      <div class="container-lg"> 
        <v-flex xs12 md6 mt-2 text-xs-left>
          <span class="headline font-weight-black textpres2--text">¿Cómo cambiar el nombre de mi empresa?</span>
        </v-flex>
        <v-flex xs12 text-xs-left>
          <p class="subheading textpres3--text">
            Tienes que ir en la pantalla de configuración. En la parte general puedes cambiar el nombre que se enseña a tus clientes y en la pantalla empresa puedes cambiar el nombre legal de su empresa.           
          </p>
        </v-flex>
        <v-flex xs12 mt-5 pt-3 text-xs-left>
          <span class="headline font-weight-bold textpres2--text">¿Cómo hacer para que mis clientes vean mi información en Buscarfly?</span>
        </v-flex>
        <v-flex xs12 text-xs-left>
          <p class="subheading textpres3--text">
            En la pantalla de configuración, en la parte general, el botón Visibilidad le permite de habilitar la visibilidad de su información en Buscarfly.
          </p>
        </v-flex>
        <v-flex xs12 mt-5 pt-3 text-xs-left>
          <span class="headline font-weight-bold textpres2--text"> ¿Cómo hacer para habilitar la venta en internet?</span>
        </v-flex>
        <v-flex xs12 text-xs-left>
          <p class="subheading textpres3--text">
            Primero tiene que llenar toda la información de la configuración, llenar las informaciones para proceder al pago y mandarnos los documentos que pedimos para verificar la veracidad de su empresa. Finalmente tiene que llenar la información de sus rutas que quiere habilitar a la venta en internet.
          </p>
        </v-flex>
        <v-flex xs12 mt-5 pt-3 text-xs-left>
          <span class="headline font-weight-bold textpres2--text">Una de mis direcciones de parada cambió, ¿cómo la puedo modificar?</span>
        </v-flex>
        <v-flex xs12 text-xs-left>
          <p class="subheading textpres3--text">
            En la parte administración, en mis lugares, se puede editar la ruta. Ahí puede cambiar su dirección eligiendo un nuevo punto en el mapa. Tendrá que llenar de nuevo la información relativa a este lugar.
          </p>
        </v-flex>
        <v-flex xs12 mt-5 pt-3 text-xs-left>
          <span class="headline font-weight-bold textpres2--text">No sé todavía que unidad va a salir, ¿cómo tengo que hacer para empezar a vender boletos en este trayecto?</span>
        </v-flex>
        <v-flex xs12 text-xs-left>
          <p class="subheading textpres3--text">
            Tiene que crear una unidad facticia que se llama TEMPORAL. Esta unidad tendrá un número de asientos mínimo, no tendrá dueño ni servicios. Se asignará esta unidad para cualquier trayecto que todavía no tiene unidad designada.
          </p>
        </v-flex>
        <v-flex xs12 mt-5 pt-3 text-xs-left>
          <span class="headline font-weight-bold textpres2--text">Se puede vender boletos en tiendas, ¿cómo se hace?</span>
        </v-flex>
        <v-flex xs12 text-xs-left>
          <p class="subheading textpres3--text">
            Tiene que hablar con el gerente de la tienda que usted desea para negociar el precio de la comisión. Una vez acordado de la comisión usted tendrá que crear una cuenta de usuario a su vendedor, y en las listas de precios de sus rutas crear una nueva línea de precios específicos para ventas en tiendas que comprende la comisión del vendedor.
          </p>
        </v-flex>
        <v-flex xs12 mt-5 pt-3 text-xs-left>
          <span class="headline font-weight-bold textpres2--text">Una unidad no va a salir, ¿qué tengo que hacer?</span>
        </v-flex>
        <v-flex xs12 text-xs-left>
          <p class="subheading textpres3--text">
            Si ya existen ventas para este trayecto, tiene que asignar otra unidad. Un correo electrónico será mandado a sus clientes para avisarles del cambio. 
          </p>
        </v-flex>  
        <v-flex xs12 mt-5 pt-3 text-xs-left>
          <span class="headline font-weight-bold textpres2--text">¿Cómo dejar un boleto abierto?</span>
        </v-flex>
        <v-flex xs12 text-xs-left>
          <p class="subheading textpres3--text">
            Para dejar un boleto abierto, tienes que ir en boletos en la pantalla principal del tablero y ir para cancelar un boleto. Tienes que dar un vale de la misma suma de dinero que el precedente. Con este vale el cliente podrá restar esa suma a su próxima compra. 
          </p>
        </v-flex>
      </div>                                    
      </v-layout>
    </section>
    <app_footer></app_footer>
  </div>
</template>
<script>
require('../../static/css/style.css')
require('../../static/css/style_doc.css')
import {APP_NAME } from "../app.config"
import app_footer from './Footer'

export default {
  components: {app_footer },
  data() {
    return {
      isVisibleDetalles: false,
      APP_NAME: APP_NAME,

    }
  },
  created() {
    // Scrolls to top when view is displayed
    window.scrollTo(0, 0);
  }
};

</script>
<style scoped>
.start{
	background-image:url(/static/img/ilustraciones/bg_shape.png);
  width: 100%;
  background-size: cover;
  background-repeat: no-repeat;
  background-position: left top;
}

.options {
/*  background-image:url(/static/img/ilustraciones/hero-e8c015ff.svg);*/
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
}

.seguridades {
/*  background-image:url(/static/img/ilustraciones/hero-e5374f0e.svg);*/
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
}
.steps {
  background-image:url(/static/img/ilustraciones/hero-4dce6e5e.svg);
}
.page {
background-image: linear-gradient(to top, #e9eeff, #fff);
}

.header {
  color: #484848 !important;

  background-repeat: no-repeat;
  min-height: 750px;
  background-size: cover;
  background-position: center;
  margin-top: -75px;
  font-weight: bold;
  line-height: 42px !important;
  letter-spacing: -0.8px !important;
  background-image:url(/static/img/ilustraciones/swoosh-background.svg);
}

/*color: #484848 !important;*/
.-box {
  max-width: 75%;
  text-align: left;
  margin: auto;
}

.text-why {
  font-size: 18px;
  line-height: 24px;
  color: #484848;
  font-weight: 300 !important;
  font-family: Circular, -apple-system, BlinkMacSystemFont, Roboto, Helvetica Neue, sans-serif !important;
  text-align: left;
}

.text-idea{
  font-size: 17px;
  line-height: 24px;
  color: #484848;
  font-weight: 300 !important;
  font-family: Circular, -apple-system, BlinkMacSystemFont, Roboto, Helvetica Neue, sans-serif !important;
  text-align: left;
}

.title-why {
  line-height: 24px;
  color: #484848;
  font-weight: 700 !important;
  font-family: Circular, -apple-system, BlinkMacSystemFont, Roboto, Helvetica Neue, sans-serif !important;
  text-align: left;
}

.title-head display-2 {
  line-height: 24px;
  color: #484848;
  font-weight: 600 !important;
  font-family: Circular, -apple-system, BlinkMacSystemFont, Roboto, Helvetica Neue, sans-serif !important;
  text-align: left;
}

.title-why-h2 {
  line-height: 24px;
  color: #484848;
  font-weight: 600 !important;
  font-family: Circular, -apple-system, BlinkMacSystemFont, Roboto, Helvetica Neue, sans-serif !important;
  text-align: left;
}

a {
  text-decoration-line: none;
}

.color-caja-infocom {
  background-color: #5151c9 !important;
}

.container-info {
  max-width: 1200px;
  margin: auto;
}

.container {
  max-width: 1012px !important;
}
.btn-pri{
	background:linear-gradient(#aeb7ff, #5468ff);
	box-shadow:0 7px 13px -3px rgba(45,35,66,0.3), 0 2px 4px 0 rgba(45,35,66,0.4), inset 0 -2px 0 0 #4b58ba;
	text-shadow:0 1px 0 #4b5ef0;
/*	border-radius:9999px;*/
}
.titulo{
    display: block;
    font-size: 2em;
    margin-block-start: 0.67em;
    margin-block-end: 0.67em;
    margin-inline-start: 0px;
    margin-inline-end: 0px;
    font-weight: bold;
}
.spa{
	letter-spacing:-0.04em !important;
	line-height: 32px !important;
	font-family:  'Poppins', sans-serif !important;
  letter-spacing: -0.1px !important;

}
.radius{
	border-radius: 5px;
}

.display-4{
  font-size: calc(14px + 4vw) ! important;
}
.display-3{
  font-size: calc(14px + 3vw) ! important;
}
.display-2{
  font-size: calc(14px + 2vw) ! important;
}
.display-1{
  font-size: calc(14px + 1vw) ! important;
}
</style>

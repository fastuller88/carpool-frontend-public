<template>
  <div id="footer">
    <div class="container-xxl">
      <v-container grid-list-lg fluid fill-height class="footer">
        <v-layout row wrap mx-auto class="container-footer justify-center">
          <v-flex md1></v-flex>
          <v-flex xs12 sm12 md2 mb-5 pr-3>
            <router-link to="/" class="link-blue">
              <!-- <Logo size="18px" :fillColor="mainColor"></Logo> -->
              <img
                src="../../static/img/logos/kombicarvertical.svg"
                height="104"
              />
              <br />
            </router-link>
            © 2017 <br />
            <!-- <div class="subheading highlighted color-texto">Hecho con <v-icon color='buscar'>favorite</v-icon> en Cuenca</div> -->
          </v-flex>
          <v-flex md2 sm4 pr-3 pb-5>
            <span class="subheading highlighted textpres--text">{{
              APP_NAME
            }}</span>
            <ul class="mt-4">
              <li>
                <router-link to="/we/about-us"
                  >Acerca de {{ APP_NAME }}</router-link
                >
              </li>
              <li>
                <router-link to="/we/terms">Términos del servicio</router-link>
              </li>
              <!-- <li><router-link to="/infocom">Empresas Asociadas</router-link></li>    -->
              <li><a href="/we/privacy">Políticas y privacidad</a></li>
            </ul>
          </v-flex>
          <!--         <v-flex md2 sm4 pr-3 pb-5>
          <span class="subheading highlighted textpres--text ">Saber más</span>
          <ul class="mt-4">
              <li><router-link to="/features">Características</router-link></li>
              <li><router-link to="/doc/">Documentación</router-link></li>
          </ul>
        </v-flex> -->
          <v-flex md2 sm4 pr-3 pb-5>
            <span class="subheading highlighted textpres--text ">Usuarios</span>
            <ul class="mt-4">
              <li>
                <router-link to="/we/more"
                  >¿Cómo funciona Kombicar?</router-link
                >
              </li>
              <!-- <li><router-link to="/infocom">Preguntas frecuentes</router-link></li>     -->
            </ul>
          </v-flex>
          <v-flex md2 sm4 pr-3 pb-5>
            <span class="subheading highlighted textpres--text ">Contacto</span>
            <ul class="mt-4">
              <li>
                <a href="https://wa.me/593967646557">
                  <span class="primary--text highlighted"
                    >+593967646557</span
                  > </a
                ><br />
                <!-- <span>+593983802060</span><br /> -->
                <!-- <span>Gualaquiza, Ecuador</span> -->
              </li>
              <li>
                <a href="mailto:example@example.invalid" class="link-blue">
                  <span class="primary--text highlighted"
                    >example@example.invalid</span
                  >
                </a>
              </li>
              <!--
              <li>
                <a href="https://www.facebook.com/kombicar">
                  <v-icon color="primary">fab fa-facebook</v-icon>
                </a>
              </li>
              -->
            </ul>
          </v-flex>
          <!--           <el-dropdown class="ml-3 mr-3" @command="cambiarIdioma" v-if="$route.path != '/admin'
                && $route.path != '/admin/routes/new'
                && $route.path != '/admin/schedule/search'
              ">
            <span class="el-dropdown-link subheading font-weight-bold textpres--text">{{idiomaSeleccionado}}
            </span>
            <el-dropdown-menu slot="dropdown" class="my-4">
              <el-dropdown-item :command="idioma[0].nombre">{{idioma[0].nombre}}</el-dropdown-item>
              <el-dropdown-item :command="idioma[1].nombre">{{idioma[1].nombre}}</el-dropdown-item>
              <el-dropdown-item :command="idioma[2].nombre">{{idioma[2].nombre}}</el-dropdown-item>
            </el-dropdown-menu>
          </el-dropdown> -->
          <v-flex md1></v-flex>
        </v-layout>
      </v-container>
    </div>
  </div>
</template>
<style scoped>
.footer {
  /*    box-shadow: 0 -85px 50px rgba(0,0,0,0.025);*/
  padding-top: 80px;
  padding-bottom: 40px;
  margin: auto;
  max-height: 100%;
}

.logonegativo {
  font-family: "Montserrat", sans-serif;
  font-size: 25px;
  letter-spacing: -0.07em;
  font-weight: bold;
  font-style: italic;
  color: #5468ff;
}

a:hover {
  color: #00aff5 !important;
  text-decoration: none;
}

a {
  color: #586069 !important;
  text-decoration: none;
}

ul,
ol {
  padding-left: 0;
  margin-top: 0px;
  margin-bottom: 7px;
}

li {
  display: list-item;
  text-align: -webkit-match-parent;
  padding-left: 0;
  margin-bottom: 4px;
  margin-top: 10px;
  list-style: none;
}

.highlighted {
  font-weight: bold;
  font-size: 100;
}

.container-footer {
  max-width: 1215px;
}
</style>
<script>
import { APP_NAME } from "../app.config";
import facebookIco from "vue-material-design-icons/facebook-box.vue";
import instagramIco from "vue-material-design-icons/instagram.vue";
import twitterIco from "vue-material-design-icons/twitter.vue";
import Logo from "../../static/img/icons/tururuta.vue";
require("../../static/css/style.css");
export default {
  components: {
    facebookIco,
    instagramIco,
    twitterIco,
    Logo,
  },
  data() {
    return {
      APP_NAME: APP_NAME,
      mainColor: this.$vuetify.theme.logovy,
    };
  },
};
</script>

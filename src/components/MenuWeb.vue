<template>
  <div id="menu">
    <div class="head" :key="keyMenu">
      <v-toolbar
        color="white"
        :permanent="true"
        :style="move ? styleShowLine : styleNormal"
        fixed
        class="elevation-0"
      >
        <v-toolbar-title>
          <router-link :to="pathHome" @click.native="gotoHome">
            <!-- <Logo size="36px" :fillColor="mainColor"></Logo> -->
            <img
              alt="kombicarLogoWeb"
              src="../../static/img/logos/kombicarweb.svg"
              height="36"
            /><br />
          </router-link>
        </v-toolbar-title>
        <v-spacer></v-spacer>
        <div class="px-3" v-if="$store.state.isDriver">
          <router-link to="/" @click.native="gotoHome">
            <v-layout>
              <span class="subheading primary--text ml-2">Mi actividad</span>
            </v-layout>
          </router-link>
        </div>

        <div class="px-3" v-if="$store.state.isDriver">
          <router-link to="/none/admin/request/tours">
            <v-layout>
              <svg
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
                class="kirk-icon sc-bZQynM jLitmr mr-m"
                width="24"
                height="24"
                aria-hidden="true"
              >
                <g
                  fill="none"
                  stroke="#00AFF5"
                  stroke-width="1"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-miterlimit="10"
                >
                  <line x1="22" y1="22" x2="16.4" y2="16.4"></line>
                  <circle cx="10" cy="10" r="9"></circle>
                </g>
              </svg>
              <span class="subheading primary--text ml-2"
                >Encuentra viajeros</span
              >
            </v-layout>
          </router-link>
        </div>

        <div
          class="px-3"
          v-if="!$store.state.isDriver || !$store.state.isAuthenticated"
        >
          <router-link to="/search/options">
            <v-layout>
              <svg
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
                class="kirk-icon sc-bZQynM jLitmr mr-m"
                width="24"
                height="24"
                aria-hidden="true"
              >
                <g
                  fill="none"
                  stroke="#00AFF5"
                  stroke-width="1"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-miterlimit="10"
                >
                  <line x1="22" y1="22" x2="16.4" y2="16.4"></line>
                  <circle cx="10" cy="10" r="9"></circle>
                </g>
              </svg>
              <span class="subheading primary--text ml-2"
                >Busca un viaje</span
              >
            </v-layout>
          </router-link>
        </div>
        <div class="px-3" v-if="$store.state.isDriver">
          <router-link :to="linkPublishTrip">
            <v-layout row wrap align-center>
              <!-- <v-icon color="primary" @click="gotoPublishTrip">fas fa-plus-circle</v-icon> -->
              <!-- <v-icon size="30" color="primary" @click="gotoPublishTrip">add_circle_outline</v-icon> -->
              <svg
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
                class="kirk-icon sc-bZQynM jLitmr mr-m"
                width="24"
                height="24"
                aria-hidden="true"
              >
                <g
                  fill="none"
                  stroke="#00AFF5"
                  stroke-width="1"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-miterlimit="10"
                >
                  <circle cx="12" cy="12" r="11"></circle>
                  <path d="M12 7v10M17 12H7"></path>
                </g>
              </svg>
              <!-- <v-icon color="primary" @click="gotoPublishTrip">fas fa-car</v-icon> -->
              <span class="subheading primary--text ml-2"
                >Publica tu viaje</span
              >
            </v-layout>
          </router-link>
        </div>
        <div v-if="!session" class="px-3">
          <router-link to="/account/signup?step=0">
            <span class="subheading primary--text">
              Regístrate
            </span>
          </router-link>
        </div>
        <div v-if="!session" class="px-3">
          <!-- <router-link to="/account/login"> -->
          <router-link to="/account/login?modal=email">
            <span class="subheading primary--text">
              Inicia sesión
            </span>
          </router-link>
        </div>
        <div class="pl-3 alig-center" v-if="session">
          <div class="text-xs-center">
            <v-menu
              :nudge-width="300"
              v-model="menu"
              transition="scale-transition"
              offset-y
            >
              <template v-slot:activator="{ on }">
                <div v-on="on">
                  <span class="textpres--text subheading pr-3">{{ user }}</span>
                  <v-badge
                    overlap
                    color="textredintense"
                    v-model="$store.state.showNofifications"
                  >
                    <template v-slot:badge>
                      <v-icon dark small>
                        notifications
                      </v-icon>
                    </template>
                    <img
                      alt="kombicarLogoWeb2"
                      id="v-step-0"
                      v-show="isLogo"
                      height="45px"
                      width="45px"
                      :src="logo"
                      class="avatar-logo"
                    />
                  </v-badge>
                  <v-icon color="texpres3" class="ml-2">{{
                    menu ? "fas fa-angle-up" : "fas fa-angle-down"
                  }}</v-icon>
                </div>
              </template>
              <v-card flat>
                <ListMenuButtons
                  :items="itemsListButtons"
                  @clickButton="clickButton($event)"
                ></ListMenuButtons>
                <v-flex xs12 text-xs-center pb-4>
                  <ModalUserChange />
                </v-flex>
              </v-card>
            </v-menu>
          </div>
          <!--           <el-dropdown class="ma-0 pa-0">
            <v-layout row wrap align-center>
              <span class="textpres3--text font-weight-black pr-3">{{user}}</span>
              <v-badge overlap color="redintense" v-model='isNotifications'>
                <template v-slot:badge>
                  <v-icon dark small>
                    notifications
                  </v-icon>
                </template>
                <img id="v-step-0" v-show="isLogo" height="45px" :src="logo" class="avatar-logo"></img>
              </v-badge>
              <v-icon color="primary">expand_more</v-icon>
            </v-layout>
            <el-dropdown-menu slot="dropdown" class="my-2" style="width:300px">
              <ListMenuButtons :items="itemsListButtons" @clickButton="clickButton($event)"></ListMenuButtons> -->
          <!-- 
              <div @click="$router.push(COMPANY_DOMAIN+'/dashboard')">
                <el-dropdown-item>
                  <el-button size="medium" @click="$router.push(COMPANY_DOMAIN+'/dashboard')" type="text">Panel de usuario</el-button>
                </el-dropdown-item>
              </div>
              <div @click="$router.push(COMPANY_DOMAIN+'/admin/tours/list-tours')">
                <el-dropdown-item>
                  <el-button size="medium" @click="$router.push(COMPANY_DOMAIN+'/admin/tours/list-tours')" type="text">Mis viajes</el-button>
                </el-dropdown-item>
              </div>
              <div @click="$router.push(COMPANY_DOMAIN+'/admin/messages/list')">
                <el-dropdown-item>
              
                  <el-button size="medium" @click="$router.push(COMPANY_DOMAIN+'/admin/messages/list')" type="text">
                    Mensajes  <el-badge value="nuevo" is-dot v-show="isNotifications" class="item-badge"> </el-badge>
                  </el-button>
                </el-dropdown-item>
              </div>
              <div @click="$router.push(COMPANY_DOMAIN+'/admin/settings/profile')">
                <el-dropdown-item>
                  <el-button size="medium" @click="$router.push(COMPANY_DOMAIN+'/admin/settings/profile')" type="text">Mi perfil</el-button>
                </el-dropdown-item>
              </div>
              <div @click="goToPreferences">
                <el-dropdown-item>
                  <el-button size="medium" @click="goToPreferences" type="text">Preferencias</el-button>
                </el-dropdown-item>
              </div>
              <div @click="goToCertifications">
                <el-dropdown-item>
                  <el-button size="medium" @click="goToCertifications" type="text">Certificaciones</el-button>
                </el-dropdown-item>
              </div>              
              <li class="item dropdown-divider"></li>
              <div @click="logout">
                <el-dropdown-item>
                  <el-button size="medium" @click="logout" type="text">Cerrar sesión</el-button>
                </el-dropdown-item>
              </div> -->
          <!--             </el-dropdown-menu>
          </el-dropdown> -->
        </div>
      </v-toolbar>
    </div>
  </div>
</template>
<script>
require("../../static/css/style.css");
import Logo from "../../static/img/icons/tururuta.vue";
import { URLWEB, APP_NAME } from "../app.config";
import ListMenuButtons from "./myComponents/ListMenuButtons";
import ModalUserChange from "./ModalUserChange";
import store from "../store";
import _ from "underscore";

export default {
  props: {
    // isOcupado: {default: false, type: Boolean},
    move: { default: false, type: Boolean },
    color: { default: "#000", type: String },
    logoPartner: { default: "none", type: String },
  },
  components: {
    Logo,
    ModalUserChange,
    ListMenuButtons,
  },
  data() {
    return {
      styleNormal: {
        margin: "auto",
        "background-color": "white ! important",
        "border-bottom": "none",
      },
      styleShowLine: {
        "border-bottom": "1px solid #DDD !important",
        margin: "auto",
        "background-color": "white",
      },
      pathHome: "/",
      menu: false,
      // mainColor: this.$vuetify.theme.primary,
      itemsListButtons: [
        {
          text: "Panel de usuario",
          link: "/dashboard",
          divider: true,
          notification: false,
          icon: "home",
        },
        {
          text: "Mis viajes",
          link: "/admin/tours/list-tours",
          divider: false,
          notification: false,
          icon: "fas fa-car",
        },
        {
          text: "Mensajes",
          link: "/admin/messages/list",
          divider: true,
          notification: false,
          icon: "fas fa-comments",
        },
        {
          text: "Mi perfil",
          link: "/admin/settings/profile",
          divider: false,
          notification: false,
          icon: "account_circle",
        },
        {
          text: "Preferencias",
          link: "/admin/settings/preferences",
          divider: false,
          notification: false,
          icon: "fas fa-sliders-h",
        },
        {
          text: "Certificaciones",
          link: "/admin/settings/certifications",
          divider: true,
          notification: false,
          icon: "fas fa-certificate",
        },
        {
          text: "Opiniones recibidas",
          link: "/admin/settings/in-comments",
          divider: false,
          notification: false,
          icon: "fas fa-comment-alt",
        },
        {
          text: "Opiniones dejadas",
          link: "/admin/settings/out-comments",
          divider: true,
          notification: false,
          icon: "far fa-comment-alt",
        },
        {
          text: "Cerrar sesión",
          link: "logout",
          divider: false,
          notification: false,
          icon: "fas fa-sign-out-alt",
        },
      ],
      isNotifications: false,
      mainColor: this.$vuetify.theme.logovy,
      keyMenu: 901,
      linkPublishTrip: undefined,
      user: "",
      idMenu: 1,
      wid: "",
      url: URLWEB,
      APP_NAME: APP_NAME,
      drawer: false,
      idiomaSeleccionado: "Español",
      styleNaigation: {
        width: "300px",
        transform: "translateX(300px)",
      },
      session: false,
      idioma: [
        { nombre: "Español", valor: "es" },
        { nombre: "English", valor: "en" },
        { nombre: "Français", valor: "fr" },
      ],
      office: "",
      COMPANY_DOMAIN: "",
      logo: "",
      isLogo: true,
      userEmail: localStorage.getItem("userEmail"),
    };
  },
  watch: {
    pathHome(val) {
      console.log(val);
    },
    $route(val) {
      console.log("refres menu again");
      this.setDataMenu();
      this.menu = false;
    },
    "$store.state.showNofifications": function(val) {
      console.log("showNofifications", val);
      this.itemsListButtons[2].notification = this.$store.state.showNofifications;
    },
    "$store.getters.isAuthenticated"(val) {
      this.session = localStorage.getItem("token") != null;
      if (this.session) {
        let logo = localStorage.getItem("logo")
          ? localStorage.getItem("logo")
          : "company_default.svg";
        this.logo = URLWEB + "upload/" + logo;
      }
    },
  },
  methods: {
    clickButton(link) {
      if (link == "logout") {
        // this.$ref.FB.logout();
        this.logout();
        this.$router.replace("/");
      }
      this.menu = false;
    },
    changeView(wid = "0px") {
      this.drawer = !this.drawer;
      if (this.drawer) this.styleNaigation["transform"] = "translateX(0px)";
      else this.styleNaigation["transform"] = `translateX(${this.wid})`;
    },
    cambiarIdioma(command) {
      // console.log(command)
      this.idiomaSeleccionado = command;
      const locale = _.filter(this.idioma, (idioma) => {
        return idioma.nombre == command;
      });

      this.$i18n.locale = locale[0].valor;
      localStorage.setItem("locale", this.$i18n.locale);
      console.log(this.$i18n.locale);
    },
    cambiarIdiomaDecrip(command) {
      this.idiomaSeleccionado = command;
      const locale = _.filter(this.idioma, (idioma) => {
        return idioma.valor == command;
      });
      this.idiomaSeleccionado = locale[0].nombre;
    },
    logout() {
      this.session = this.$store.getters.isAuthenticated;
      this.$store.dispatch("logout");

      // console.log("Salir")
    },
    gotoPublicPage() {
      let priv = localStorage.getItem("private");
      //window.location.href = "https:/buscarfly.com/"+this.getDomain();
      this.$router.push(this.COMPANY_DOMAIN + "/admin/settings/profile");
    },
    getDomain() {
      return localStorage.getItem("domain");
    },
    getIcon() {
      let priv = localStorage.getItem("private");
      return priv != "true" ? "visibility" : "visibility_off";
    },
    getColor() {
      let priv = localStorage.getItem("private");
      return priv != "true" ? "greengit" : "gris3";
    },
    goToDashboard() {
      this.$router.push(this.COMPANY_DOMAIN + "/dashboard");
    },
    goToPreferences() {
      this.$router.push(this.COMPANY_DOMAIN + "/admin/settings/preferences");
    },
    goToCertifications() {
      this.$router.push(this.COMPANY_DOMAIN + "/admin/settings/certifications");
    },
    gotoPublishTrip() {
      this.$router.push(this.linkPublishTrip);
    },
    gotoHome() {
      if (this.$route.path == "/") {
        this.$root.$emit("refreshNextTours");
      }
    },
    setDataMenu() {
      if (localStorage.getItem("notifications") == "true") {
        this.isNotifications = true;
      } else {
        this.isNotifications = false;
      }
      this.itemsListButtons[2].notification = this.$store.state.showNofifications;
      this.user = localStorage.getItem("name");
      this.COMPANY_DOMAIN = "/" + localStorage.getItem("domain");
      let logo = localStorage.getItem("logo")
        ? localStorage.getItem("logo")
        : "company_default.svg";
      this.logo = URLWEB + "upload/" + logo;
      this.keyMenu++;
    },
  },
  created() {
    // console.log(this.$store.getters.isAuthenticated)
    this.session = localStorage.getItem("token") != null;
    this.$i18n.locale = localStorage.getItem("locale") || "es";
    this.cambiarIdiomaDecrip(this.$i18n.locale);
  },
  mounted() {
    this.wid = window.innerWidth + "px";
    this.styleNaigation["width"] = this.wid;
    this.styleNaigation["transform"] = `translateX(${this.wid})`;
    let logo = localStorage.getItem("logo")
      ? localStorage.getItem("logo")
      : "company_default.svg";
    this.logo = URLWEB + "upload/" + logo;

    this.$root.$on("refreshMenu", (text) => {
      console.log(
        "refreshMenu",
        localStorage.getItem("notifications") == "true"
      );
      this.setDataMenu();
      this.keyMenu++;
    });

    this.user = localStorage.getItem("name");
    this.COMPANY_DOMAIN = "/" + localStorage.getItem("domain");
    const isDriver = this.$store.state.company
      ? this.$store.state.company.is_driver
      : false;
    if (isDriver) {
      this.linkPublishTrip =
        this.COMPANY_DOMAIN + "/admin/routes/new/departure";
    } else {
      this.linkPublishTrip =
        this.COMPANY_DOMAIN + "/admin/routes/new/modal-tour-user";
      /*this.$router.push("/search/options");*/
    }
    this.keyMenu++;
    // this.session = this.$store.getters.isAuthenticated
    // console.log(this.styleNaigation)
  },
};
</script>
<style scoped>
.color-fondo {
  background: linear-gradient(302deg, #060f2c, #3e3a6b) !important;
}

a {
  text-decoration-line: none;
  color: #606266;
}

.highlighted {
  font-weight: bold;
  font-size: 100;
}

.menu {
  border-radius: 8px 8px 8px 8px !important;
  margin: 0 auto !important;
  line-height: 1 !important;
  font-weight: 500 !important;
  text-align: right !important;
  font-size: 14px !important;
  background-color: #fff !important;
  height: 50px;
  padding-top: 16px;
  padding-bottom: 16px;
}

.el-dropdown-link {
  cursor: pointer;
  color: #24292e;
  font-size: 14.3px;
}

.el-button--text {
  color: #054752;
}

.el-icon-arrow-down {
  font-size: 14px;
}

.el-dropdown-menu .el-dropdown-menu__item {
  font-family: Poppins, sans-serif !important;
  color: rgb(5, 71, 82) !important;
}

.caja-logo-navigation {
  height: 100px;
}

.logonegativo {
  font-family: "Dosis", sans-serif;
  font-size: 45px !important;
  /*letter-spacing: -.07em ! important;*/
  font-weight: 300;
  /*font-style: italic;*/
  color: #fff;
  padding: 5px;
}

.navigation-drawer {
  width: 100% !;
}

.el-dropdown-link {
  cursor: pointer;
  color: white;
}

.el-icon-arrow-down {
  font-size: 14px;
}

.el-dropdown-menu__item {
  font-family: Helvetica Neue, Helvetica, PingFang SC, Hiragino Sans GB,
    Microsoft YaHei, SimSun, sans-serif;
  list-style-type: none;
}

.avatar-logo {
  object-fit: cover;
  border-radius: 50%;
  vertical-align: middle;
  display: inline-block;
  overflow: hidden;
  line-height: 1;
  max-height: 40 !important;
}

.item {
  font-family: Helvetica Neue, Helvetica, PingFang SC, Hiragino Sans GB,
    Microsoft YaHei, SimSun, sans-serif;
  list-style-type: none;
}

.dropdown-divider {
  height: 1px;
  margin: 8px 1px;
  background-color: #e1e4e8;
}

li {
}

.item-badge {
  margin-top: 5px !important;
  margin-right: 40px !important;
}

.el-dropdown-menu {
  color: #000 !important;
}

.u-separator-bottom {
  border-bottom: 1px solid #ddd !important;
}

.u-separator-bottom-fade {
  border-bottom: none;
  transition: border-bottom 3s;
  -webkit-transition: border-bottom 3s;
}
</style>

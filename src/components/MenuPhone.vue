<template>
  <div id="menu">
    <v-navigation-drawer
      :ref="idMenu"
      right
      fixed
      v-model="drawer"
      app
      class="color-fondo"
      :style="[styleNaigation]"
    >
      <v-toolbar style="background-color:transparent;" class="elevation-0">
        <v-toolbar-title>
          <v-layout row wrap align-center>
            <img
              alt="kombicarLogoPhone"
              @click="gotoHome"
              src="../../static/img/logos/kombicarphone.svg"
              height="34"
            /><br />
          </v-layout>
        </v-toolbar-title>
        <v-spacer></v-spacer>
        <!--         <div class="px-3">

          <svg @click="gotoSearchShipment" fill="#00AFF5" id="icon-mail" viewBox="0 0 24 24" width="24" height="34">
            <path d="M23.986,3.43c-0.006-0.037-0.009-0.074-0.022-0.109c-0.014-0.034-0.035-0.063-0.056-0.093
  c-0.014-0.021-0.021-0.044-0.038-0.063c-0.003-0.003-0.007-0.004-0.01-0.007c-0.025-0.027-0.058-0.045-0.089-0.065
  c-0.023-0.016-0.044-0.036-0.069-0.047c-0.026-0.011-0.056-0.013-0.083-0.02c-0.035-0.009-0.069-0.021-0.106-0.021
  C23.509,3.002,23.505,3,23.5,3h-22C1.496,3,1.492,3.002,1.487,3.002c-0.034,0.001-0.066,0.012-0.099,0.02
  C1.357,3.03,1.326,3.032,1.297,3.044c-0.021,0.01-0.039,0.027-0.059,0.04C1.204,3.106,1.168,3.127,1.14,3.157
  C1.137,3.16,1.133,3.161,1.13,3.164C1.113,3.183,1.106,3.206,1.092,3.227C1.072,3.257,1.05,3.286,1.036,3.321
  C1.023,3.355,1.02,3.391,1.015,3.427C1.011,3.452,1,3.474,1,3.5v18C1,21.776,1.224,22,1.5,22h22c0.276,0,0.5-0.224,0.5-0.5v-18
  C24,3.475,23.989,3.454,23.986,3.43z M22.207,4L12.5,12.824L2.793,4H22.207z M2,21V4.63l10.164,9.24
  C12.259,13.957,12.379,14,12.5,14c0.12,0,0.241-0.043,0.336-0.13L23,4.63V21H2z"></path>
          </svg>
        </div> -->
        <div class="px-3" v-if="!$store.state.isDriver">
          <!-- <v-icon @click="gotoSearchOptions" large color="primary">search</v-icon> -->
          <svg
            viewBox="0 0 24 24"
              @click="gotoHome"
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
        </div>
        <div class="px-3" v-if="!$vuetify.breakpoint.xsOnly">
          <svg
            viewBox="0 0 24 24"
            @click="gotoAddTrip"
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
        </div>
        <v-btn flat icon large>
          <v-icon large color="textpres3" @click="changeView">close</v-icon>
        </v-btn>
      </v-toolbar>
      <v-layout wrap justify-left align-center>
        <v-flex xs12 text-xs-left mt-2 px-4>
          <ListMenuButtons
            :items="itemsListButtons"
            @clickButton="clickButton($event)"
          ></ListMenuButtons>

          <v-flex xs12 text-xs-center>
            <ModalUserChange />
          </v-flex>
        </v-flex>
      </v-layout>
    </v-navigation-drawer>
    <v-toolbar
      color="white"
      :style="move ? styleShowLine : styleNormal"
      fixed
      class="elevation-0"
    >
      <v-toolbar-title>
        <v-layout @click="gotoHome" row wrap align-center>
          <!-- <Logo size="32px" :fillColor="mainColor"></Logo> -->
          <img
            alt="kombicarLogoPhoneMenu"
            src="../../static/img/logos/kombicarphone.svg"
            height="34"
          /><br />
        </v-layout>
      </v-toolbar-title>
      <v-spacer></v-spacer>
      <!--       <div class="px-3">
        <svg @click="gotoSearchShipment" fill="#00AFF5" id="icon-mail" viewBox="0 0 24 24" width="24" height="34">
          <path d="M23.986,3.43c-0.006-0.037-0.009-0.074-0.022-0.109c-0.014-0.034-0.035-0.063-0.056-0.093
  c-0.014-0.021-0.021-0.044-0.038-0.063c-0.003-0.003-0.007-0.004-0.01-0.007c-0.025-0.027-0.058-0.045-0.089-0.065
  c-0.023-0.016-0.044-0.036-0.069-0.047c-0.026-0.011-0.056-0.013-0.083-0.02c-0.035-0.009-0.069-0.021-0.106-0.021
  C23.509,3.002,23.505,3,23.5,3h-22C1.496,3,1.492,3.002,1.487,3.002c-0.034,0.001-0.066,0.012-0.099,0.02
  C1.357,3.03,1.326,3.032,1.297,3.044c-0.021,0.01-0.039,0.027-0.059,0.04C1.204,3.106,1.168,3.127,1.14,3.157
  C1.137,3.16,1.133,3.161,1.13,3.164C1.113,3.183,1.106,3.206,1.092,3.227C1.072,3.257,1.05,3.286,1.036,3.321
  C1.023,3.355,1.02,3.391,1.015,3.427C1.011,3.452,1,3.474,1,3.5v18C1,21.776,1.224,22,1.5,22h22c0.276,0,0.5-0.224,0.5-0.5v-18
  C24,3.475,23.989,3.454,23.986,3.43z M22.207,4L12.5,12.824L2.793,4H22.207z M2,21V4.63l10.164,9.24
  C12.259,13.957,12.379,14,12.5,14c0.12,0,0.241-0.043,0.336-0.13L23,4.63V21H2z"></path>
        </svg>
      </div> -->
      <div class="px-3" v-if="!$store.state.isDriver">
        <!-- <v-icon @click="gotoSearchOptions" large color="primary">search</v-icon> -->
        <svg
          @click="gotoHome"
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
      </div>
      <div class="px-3" v-if="!$vuetify.breakpoint.xsOnly">
        <!-- <v-icon @click="gotoAddTrip" large color="primary">add_circle_outline</v-icon> -->
        <svg
          @click="gotoAddTrip"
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
      </div>
      <v-btn flat icon large @click.stop="changeView" id="userButtonAction">
        <v-badge
          overlap
          color="textredintense"
          v-model="$store.state.showNofifications"
        >
          <template v-slot:badge>
            <v-icon dark small> notifications </v-icon>
          </template>
          <!-- <v-icon large @click.stop="changeView" color="textpres3">account_circle</v-icon> -->
          <svg
            @click.stop="changeView"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
            class="kirk-icon sc-bZQynM jLitmr"
            width="24"
            height="24"
            aria-hidden="true"
          >
            <g fill="none" stroke="#00AFF5" stroke-width="1">
              <circle cx="12" cy="12" r="10"></circle>
              <path d="M6.67 20.5A5 5 0 0 1 11 18h2a5 5 0 0 1 4.34 2.52"></path>
              <rect width="7" height="9" x="8.5" y="6.5" rx="3.5"></rect>
            </g>
          </svg>
        </v-badge>
      </v-btn>
    </v-toolbar>
  </div>
</template>
<script>
require("../../static/css/style.css");
import Logo from "../../static/img/icons/tururuta.vue";
import { URLWEB, APP_NAME, HTTP } from "../app.config";
import ListMenuButtons from "./myComponents/ListMenuButtons";
import ModalUserChange from "./ModalUserChange";
import store from "../store";
import _ from "underscore";
const actionScope = `loader`;

export default {
  props: {
    // isOcupado: {default: false, type: Boolean},
    move: { default: false, type: Boolean },
    color: { default: "#00aff5", type: String },
    logoPartner: { default: "none", type: String },
    open: { default: false, type: Boolean },
  },
  components: {
    Logo,
    ListMenuButtons,
    ModalUserChange,
  },
  data() {
    return {
      data: {},
      modeUserText: null,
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
      mainColor: this.$vuetify.theme.logovy,
      // mainColor: '#fff',
      linkPublishTrip:
        "/" + localStorage.getItem("domain") + "/admin/routes/new/type-tour",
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
      COMPANY_DOMAIN: "/" + localStorage.getItem("domain"),
      logo: "",
      isLogo: true,
      userEmail: localStorage.getItem("userEmail"),
      isNotifications: false,
    };
  },
  watch: {
    open: function(val) {
      /*this.changeView();*/
      /*this.$root.$emit("menuPhoneClosed", !val);*/
    },
    "$store.state.showNofifications": function(val) {
      this.itemsListButtons[2].notification = this.$store.state.showNofifications;
    },
    "$store.state.company": function(val) {},
    $route(to, from) {
      let isOpen = to.query.dialogMenu;
      if (isOpen !== "true") {
        this.close();
      }
    },
  },
  methods: {
    gotoHome() {
      if (this.$route.path == "/") {
        this.$root.$emit("refreshNextTours");
      } else {
        this.$router.push("/");
      }
      this.close();
    },
    gotoSearchOptions() {
      /*this.$router.push("/search/options");*/
      this.$router.push("/");
      this.close();
    },
    gotoSearchShipment() {
      this.$router.push("/search/car/package");
      this.close();
    },
    gotoAddTrip() {
      /*this.$router.push(this.COMPANY_DOMAIN + "/admin/routes/new/type-tour");*/
      const isDriver = this.$store.state.company
        ? this.$store.state.company.is_driver
        : false;
      if (isDriver) {
        this.$router.push(this.COMPANY_DOMAIN + "/admin/routes/new/departure");
      } else {
        this.$router.push(
          this.COMPANY_DOMAIN + "/admin/routes/new/modal-tour-user"
        );
        /*this.$router.push("/search/options");*/
      }
      this.close();
    },
    clickButton(link) {
      if (link == "logout") {
        // FB.logout();
        this.logout();
      } else {
        this.close();
      }
    },

    close() {
      this.drawer = false;
      this.session = localStorage.getItem("token") != null;
      this.styleNaigation["transform"] = `translateX(${this.wid})`;
    },
    changeView(wid = "0px") {
      this.session = localStorage.getItem("token") != null;
      if (this.session) {
        this.drawer = !this.drawer;
        if (this.drawer) {
          this.$router.push("?dialogMenu=true");
          this.styleNaigation["transform"] = "translateX(0px)";
        } else {
          this.styleNaigation["transform"] = `translateX(${this.wid})`;
        }
      } else {
        // this.$router.push('/account/login')
        this.$router.push("/account/login?modal=email");
      }
    },
    cambiarIdioma(command) {
      this.idiomaSeleccionado = command;
      const locale = _.filter(this.idioma, (idioma) => {
        return idioma.nombre == command;
      });

      this.$i18n.locale = locale[0].valor;
      localStorage.setItem("locale", this.$i18n.locale);
    },
    cambiarIdiomaDecrip(command) {
      this.idiomaSeleccionado = command;
      const locale = _.filter(this.idioma, (idioma) => {
        return idioma.valor == command;
      });
      this.idiomaSeleccionado = locale[0].nombre;
    },
    logout(wid = "0px") {
      this.drawer = !this.drawer;
      this.styleNaigation["transform"] = `translateX(${this.wid})`;
      this.isNotifications = false;
      this.session = false;
      this.keyMenu++;
      this.$store.dispatch("logout");

      this.session = localStorage.getItem("token") != null;
    },
    goToDashboard() {
      this.$router.push(this.COMPANY_DOMAIN + "/dashboard");
      this.changeView();
    },
    goToMyTrips() {
      this.$router.push(this.COMPANY_DOMAIN + "/admin/tours/list-tours");
      this.changeView();
    },
    gotoPublicPage() {
      let priv = localStorage.getItem("private");
      //window.location.href = "https:/buscarfly.com/"+this.getDomain();
      this.$router.push(this.COMPANY_DOMAIN + "/admin/settings/profile");
      this.changeView();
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
    goToProfile() {
      this.$router.push(this.COMPANY_DOMAIN + "/admin/settings/profile");
      this.changeView();
    },
    gotoPublishTrip() {
      this.$router.push(this.linkPublishTrip);
      this.changeView();
    },
    goToMessaages() {
      this.$router.push(this.COMPANY_DOMAIN + "/admin/messages/list");
      this.changeView();
    },
    goToPreferences() {
      this.$router.push(this.COMPANY_DOMAIN + "/admin/settings/preferences");
      this.changeView();
    },
    goToCertifications() {
      this.$router.push(this.COMPANY_DOMAIN + "/admin/settings/certifications");
      this.changeView();
    },
    setDataMenu() {
      if (localStorage.getItem("notifications") == "true") {
        // console.log("show notifications")
        this.isNotifications = true;
      } else {
        this.isNotifications = false;
      }
      // this.user = localStorage.getItem('name');
      this.itemsListButtons[2].notification = this.$store.state.showNofifications;

      this.COMPANY_DOMAIN = "/" + localStorage.getItem("domain");
      // let logo = localStorage.getItem('logo') ? localStorage.getItem('logo') : 'company_default.svg';
      // this.logo = URLWEB + "upload/" + logo;
      this.keyMenu++;
    },
  },

  created() {
    // console.log(this.$store.getters.isAuthenticated)
    /*this.configPage(this.$store.state.company);*/
    this.session = localStorage.getItem("token") != null;
    this.$i18n.locale = localStorage.getItem("locale") || "es";
    this.cambiarIdiomaDecrip(this.$i18n.locale);
    this.logo = localStorage.getItem("logo")
      ? localStorage.getItem("logo")
      : "company_default.svg";

    this.$root.$on("menuPhoneStatus", (val) => {
      this.changeView();
    });
  },
  mounted() {
    this.wid = window.innerWidth + "px";
    this.styleNaigation["width"] = this.wid;
    this.styleNaigation["transform"] = `translateX(${this.wid})`;
    this.$root.$on("refreshMenu", (text) => {
      // here you need to use the arrow function
      // console.log(localStorage.getItem("notifications"))
      // console.log("refreshMenu", localStorage.getItem("notifications") == 'true')
      this.setDataMenu();
      this.keyMenu++;
    });
    this.logo = URLWEB + "upload/" + this.logo;
    // console.log(this.styleNaigation)
  },
};
</script>
<style scoped>
.color-fondo {
  /*background: linear-gradient(302deg, #060f2c, #3e3a6b) ! important;`*/
  /*background: #151B54 ! important;*/
  background: #fff !important;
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

.el-icon-arrow-down {
  font-size: 14px;
}

.el-dropdown-menu__item {
  font-family: Helvetica Neue, Helvetica, PingFang SC, Hiragino Sans GB,
    Microsoft YaHei, SimSun, sans-serif;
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
  border-radius: 25px;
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

.u-separator-bottom {
  border-bottom: 1px solid #ddd;
}
</style>

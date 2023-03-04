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
        <div
          class="px-3"
          v-if="
            (!$store.state.isDriver || !$store.state.isAuthenticated) &&
              $route.path !== '/search/options'
          "
        >
          <svg
            @click="gotoSearchOptions"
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
        <!--
        <div class="px-3" v-if="$store.state.isDriver && $route.path !== '/'">
          <router-link to="/" @click.native="refreshMyActivity">
            <v-layout>
              <span class="subheading primary--text ml-2">Mi actividad</span>
            </v-layout>
          </router-link>
        </div>
        -->

        <div
          class="px-3"
          v-if="!$vuetify.breakpoint.xsOnly && $store.state.isDriver"
        >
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
              <span class="subheading primary--text ml-2">Oportunidades</span>
            </v-layout>
          </router-link>
        </div>

        <div
          class="px-3"
          v-if="!$vuetify.breakpoint.xsOnly && $store.state.isDriver"
        >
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

          <v-flex xs12 text-xs-center flexbox mt-2>
            <v-btn
              @click="$router.push('/we/donate')"
              flat
              class="btn-third-round"
              color="third"
            >
              Pa las colas
            </v-btn>
            <v-btn
              @click="$router.push('/we/more')"
              flat
              class="btn-third-round"
              color="primary"
              >Explícame más</v-btn
            >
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
        <v-layout row wrap align-center>
          <v-btn flat icon class="ma-0" v-if="showBackBtn">
            <v-icon large color="gris" @click="goBack">arrow_back_ios</v-icon>
          </v-btn>

          <transition name="fade">
            <img
              @click="gotoHome"
              v-if="!showBackBtn"
              alt="kombicarLogoPhoneMenu"
              src="../../static/img/logos/kombicarphone.svg"
              height="34"
            />
          </transition>
        </v-layout>
      </v-toolbar-title>
      <!--
      <div class="topBar-center" v-if="!$store.state.isDriver">
      -->
      <div class="topBar-center">
        <router-link to="/" v-if="showBackBtn">
          <transition name="fade">
            <img
              alt="kombicarLogoPhoneMenu"
              src="../../static/img/logos/kombicarphone.svg"
              height="34"
            />
          </transition>
        </router-link>
      </div>
      <v-spacer></v-spacer>
      <v-btn flat icon large v-if="$store.state.isDriver && $route.path == '/'">
        <v-icon class="pb-1" medium color="primary" @click="refreshMyActivity"
          >sync</v-icon
        >
      </v-btn>
      <!--
        <router-link to="/" @click.native="refreshMyActivity">
          <v-layout>
            <span class="subheading primary--text ml-2">
              {{ $route.path == "/" ? "Refrescar" : "Mi actividad" }}
            </span>
          </v-layout>
        </router-link>
          -->

      <div
        class="px-3"
        v-if="!$vuetify.breakpoint.xsOnly && $store.state.isDriver"
      >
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
            <span class="subheading primary--text ml-2">Oportunidades</span>
          </v-layout>
        </router-link>
      </div>

      <div
        class="px-3"
        v-if="
          (!$store.state.isDriver || !$store.state.isAuthenticated) &&
            $route.path !== '/search/options'
        "
      >
        <svg
          @click="gotoSearchOptions"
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

      <div
        class="px-3"
        v-if="!$vuetify.breakpoint.xsOnly && $store.state.isDriver"
      >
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
import { URLWEB, APP_NAME } from "../app.config";
import ListMenuButtons from "./myComponents/ListMenuButtons";
import ModalUserChange from "./ModalUserChange";
import _ from "underscore";

let routeBeforeEnter = "";

export default {
  props: {
    // isOcupado: {default: false, type: Boolean},
    move: { default: false, type: Boolean },
    color: { default: "#00aff5", type: String },
    logoPartner: { default: "none", type: String },
    open: { default: false, type: Boolean },
  },
  components: {
    ListMenuButtons,
    ModalUserChange,
  },
  data() {
    return {
      data: {},
      showBackBtn: false,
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
          text: undefined,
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
        /*{*/
        /*text: "Mi perfil",*/
        /*link: "/admin/settings/profile",*/
        /*divider: false,*/
        /*notification: false,*/
        /*icon: "account_circle",*/
        /*},*/
        /*{*/
        /*text: "Preferencias",*/
        /*link: "/admin/settings/preferences",*/
        /*divider: false,*/
        /*notification: false,*/
        /*icon: "fas fa-sliders-h",*/
        /*},*/
        /*{*/
        /*text: "Certificaciones",*/
        /*link: "/admin/settings/certifications",*/
        /*divider: true,*/
        /*notification: false,*/
        /*icon: "fas fa-certificate",*/
        /*},*/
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
          divider: false,
          notification: false,
          icon: "far fa-comment-alt",
        },
        {
          text: "Configuración",
          link: "/admin/settings/account",
          divider: false,
          notification: false,
          icon: "settings",
        },
        /*{*/
        /*text: "Cerrar sesión",*/
        /*link: "logout",*/
        /*divider: false,*/
        /*notification: false,*/
        /*icon: "fas fa-sign-out-alt",*/
        /*},*/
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
    "$store.state.isDriver": function(val) {
      let textTypeTrip = val ? "Mis viajes" : "Mis solicitudes";
      this.itemsListButtons[1].text = textTypeTrip;
    },
    $route(to, from) {
      /*console.log(to)*/
      this.showBackBtn = to.name !== "home" && to.name !== "thankyou" ||
        (to.name == "home" && to.query.id);
      routeBeforeEnter = from.name;
      let isOpen = to.query.dialogMenu;
      if (isOpen !== "true") {
        this.close();
      }
    },
  },
  methods: {
    refreshMyActivity() {
      if (this.$route.path == "/") {
        this.$root.$emit("refreshMyActivity");
      } else {
        this.$router.push("/");
      }
      this.close();
    },
    goBack() {
      if (this.$route.name === "donate" && routeBeforeEnter !== "more-app") {
        this.$router.replace("/");
      } else {
        if(this.$store.state.isInitialNavigation) {
          this.$router.push("/");
        }else {
          history.back();
        }
      }
    },
    gotoHome() {
      if (this.$route.path == "/") {
        if (this.$store.state.isDriver) {
          this.refreshMyActivity();
        } else {
          this.$root.$emit("refreshNextTours");
        }
      } else {
        this.$router.push("/");
      }
      this.close();
    },
    gotoSearchOptions() {
      this.$router.push("/search/options");
      /*if (this.$route.path == "/") {*/
      /*this.$root.$emit("refreshNextTours");*/
      /*} else {*/
      /*this.$router.push("/");*/
      /*}*/

      /*this.$vuetify.goTo(0, {*/
      /*duration: 500,*/
      /*offset: 0,*/
      /*easing: "easeInOutCubic",*/
      /*});*/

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
        /*this.$router.push(this.COMPANY_DOMAIN + "/admin/routes/new/departure");*/
        localStorage.setItem("route", {});
        this.$router.push(
          this.COMPANY_DOMAIN + "/admin/routes/new/modal-meeting"
        );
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


    this.itemsListButtons[2].notification = this.$store.state.showNofifications;
    this.itemsListButtons[1].text = this.$store.state.isDriver
      ? "Mis viajes"
      : "Mis solicitudes";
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

.u-separator-bottom {
  border-bottom: 1px solid #ddd;
}

.topBar-center {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
}
</style>

<template>
  <div>
    <div id="login" class="mt-3" style="max-width: 600px; margin: auto; mb-5">
      <v-layout row wrap>
        <v-flex xs12 class="pa-1 mt-2" v-if="modalLogin">
          <v-layout row wrap>
            <v-flex xs12 text-xs-center>
              <v-flex xs12>
                <h1 class="textpres2--text font-weight-bold">
                  ¿Cómo quieres iniciar sesión?
                </h1>
              </v-flex>
              <v-flex xs12 mt-4 mb-0 pb-0>
                <v-facebook-login
                  :key="keyLoginButton"
                  ref="refLoginButton"
                  @sdk-init="handleSdkInit"
                  @click="clickFb"
                  :login-options="optionsFB"
                  v-model="dataFb"
                  @login="handlerLogin"
                  @logout="handlerLogout"
                  class="textpres2--text text-xs-left"
                  :version="'v8.0'"
                  :app-id="ID_FB_DEV"
                >
                  <template slot="login">
                    <v-list-tile-content class="text-xs-left">
                      <v-list-tile-title
                        class="textpres2--text text-xs-left pr-5"
                      >
                        <div class="pr-5">
                          <h4>Próximamente con Facebook</h4>
                        </div>
                      </v-list-tile-title>
                    </v-list-tile-content>
                    <!-- <h4>Continuar con Facebook</h4> -->
                  </template>
                  <template slot="logout">
                    <h4>Cerrar sesión con Facebook</h4>
                  </template>
                  <template slot="working">
                    <span>Por favor espera...</span>
                  </template>
                  <template slot="after" class="px-3">
                    <!-- <v-icon color="textpres3">fas fa-angle-right</v-icon> -->
                  </template>
                  <template slot="logo">
                    <v-list-tile-action>
                      <v-avatar size="25px">
                        <img src="/static/img/icons/fb.png" />
                      </v-avatar>
                    </v-list-tile-action>
                    <!-- </v-list-tile-avatar> -->
                  </template>
                </v-facebook-login>
              </v-flex>
            </v-flex>
            <v-flex xs12>
              <v-list two-line>
                <template>
                  <v-flex xs12 class="px-3">
                    <v-divider></v-divider>
                  </v-flex>
                  <v-list-tile @click="$router.push('?modal=email')">
                    <v-list-tile-action>
                      <v-icon color="textpres3">email</v-icon>
                    </v-list-tile-action>
                    <v-list-tile-content class="text-xs-left">
                      <v-list-tile-title class="textpres2--text text-xs-left">
                        <h4>Usar mi email</h4>
                      </v-list-tile-title>
                    </v-list-tile-content>
                    <v-list-tile-action>
                      <v-icon color="textpres3">fas fa-angle-right</v-icon>
                    </v-list-tile-action>
                  </v-list-tile>
                </template>
              </v-list>
            </v-flex>
            <v-flex xs12>
              <v-alert
                outline
                class="ma-3 text-xs-center"
                color="error"
                icon="warning"
                value="true"
                v-if="showErrorNoUserFb"
                transition="scale-transition"
              >
                Aún no te has registrado con tu cuenta Facebook
              </v-alert>
            </v-flex>
            <v-flex xs12>
              <v-card flat class="mt-0">
                <v-layout justify-left row wrap>
                  <v-flex class="pa-3 text-xs-left" xs12 sm7 d-flex>
                    <h4 class="textpres--text">
                      ¿Eres nuevo en {{ APP_NAME }}?
                    </h4>
                    <router-link
                      to="/account/signup?step=0"
                      active-class="active"
                    >
                      <h3 class="bluelight--text">
                        Crea tu cuenta
                      </h3>
                    </router-link>
                  </v-flex>
                </v-layout>
              </v-card>
            </v-flex>
          </v-layout>
        </v-flex>
        <v-flex xs12 v-if="typeLogin == 'email' && !modalLogin">
          <div class="text-xs-center mb-2 px-2">
            <h2
              class="textpres2--text font-weight-bold"
              v-html="titleLogin"
            ></h2>
            <h3 class="grey--text">Bienvenido de vuelta</h3>
          </div>
          <v-form>
            <v-card flat class="white pa-1 mt-2 px-3">
              <!-- <v-progress-linear v-show="isVisibleProgress" :indeterminate="true"></v-progress-linear> -->
              <!-- <v-container class="pb-0 pt-0" style="max-width: 800px;" fluid grid-list-md> -->
              <v-layout justify-center row wrap ma-3>
                <v-flex xs12 sm12>
                  <v-text-field
                    autofocus
                    type="email"
                    outline
                    single-line
                    id="username"
                    label="Email"
                    v-model="loginDetails.email"
                  ></v-text-field>
                </v-flex>
                <v-flex xs12 sm12>
                  <v-text-field
                    outline
                    single-line
                    id="current-password"
                    label="Contraseña"
                    :append-icon="e1 ? 'visibility' : 'visibility_off'"
                    :append-icon-cb="() => (e1 = !e1)"
                    :type="e1 ? 'password' : 'text'"
                    v-model="loginDetails.password"
                    v-on:keyup="keymonitor"
                  ></v-text-field>
                  <div class="text-xs-right">
                    <router-link
                      to="/account/reset-password"
                      active-class="active"
                    >
                      <h4 class="bluelight--text">
                        ¿Olvidaste la contraseña?
                      </h4>
                    </router-link>
                  </div>
                </v-flex>
                <v-flex xs12>
                  <v-alert
                    outline
                    class="ma-3 text-xs-center"
                    color="error"
                    icon="warning"
                    value="true"
                    v-if="error"
                    transition="scale-transition"
                  >
                    Usuario o contraseña incorrecto
                  </v-alert>
                </v-flex>
                <v-flex class="text-xs-center" xs12 sm12 mt-3>
                  <v-btn
                    round
                    class="btn-pri-round white--text"
                    @click="onLoginButtonClick"
                    >Iniciar sesión</v-btn
                  >
                </v-flex>
              </v-layout>
              <!-- </v-container> -->
            </v-card>
            <v-card flat class="mx-2 mt-0">
              <v-container
                class="pb-0 pt-0"
                style="max-width: 800px;"
                fluid
                grid-list-md
              >
                <v-layout justify-center row wrap ml-3 mr-3>
                  <v-flex class="pa-3 text-xs-center" xs12 sm12>
                    <span class="textpres--text"
                      >¿Eres nuevo en {{ APP_NAME }}?</span
                    >
                    <router-link to="/account/signup" active-class="active">
                      <h3 class="bluelight--text">
                        Crea tu cuenta
                      </h3>
                    </router-link>
                  </v-flex>
                </v-layout>
              </v-container>
            </v-card>
          </v-form>
        </v-flex>
      </v-layout>
    </div>
  </div>
</template>
<script>
import moment from "moment";
moment.locale("es");
require("../../../static/css/style.css");
import Logo from "../../../static/img/icons/tururutaUnbox.vue";
import axios from "axios";
import { HTTP, APP_NAME, ID_FB_DEV } from "../../app.config";
import VFacebookLogin from "vue-facebook-login-component";
var config = {
  headers: { "X-My-Custom-Header": "Header-Value" },
};

export default {
  components: {
    Logo,
    VFacebookLogin,
  },
  data() {
    return {
      // optionsFB: {scope: 'email, user_likes, user_friends'},
      ID_FB_DEV: ID_FB_DEV,
      showErrorNoUserFb: false,
      keyLoginButton: 1,
      // optionsFB: { scope: 'email, pages_show_list, user_birthday, user_friends, user_gender' },
      optionsFB: { scope: "email, pages_show_list" },
      FB: {},
      loading: false,
      scope: {},
      dataFb: {},
      modalLogin: true,
      typeLogin: "fb",
      titleLogin: "",
      APP_NAME: APP_NAME,
      isVisibleProgress: false,
      whereToGo: "none",
      mode: true,
      e1: true,
      loginDetails: {
        email: "",
        password: "",
      },
      error: false,
      ecuador: {
        country: "Ecuador",
        timezones: ["UTC-06:00", "UTC-05:00"],
        currencies: [
          { code: "USD", name: "United States dollar", symbol: "$" },
        ],
        languages: [
          {
            iso639_1: "es",
            iso639_2: "spa",
            name: "Spanish",
            nativeName: "Español",
          },
        ],
        altSpellings: ["EC", "Republic of Ecuador", "República del Ecuador"],
      },
    };
  },
  beforeRouteEnter(to, from, next) {
    let nextPage = to.query.page;
    if (to.query.modal !== "email")
      next(to.path + "?modal=email&page=" + nextPage);
    else next();
  },
  watch: {
    "$route.query"(val) {
      this.error = false;
      this.showErrorNoUserFb = false;
      this.modalLogin = val.modal ? false : true;
      this.typeLogin = val.modal;
    },
  },
  mounted() {
    try {
      this.scope.logout();
    } catch (err) {
      console.log(err);
    }
  },
  created() {
    this.modalLogin = false;
    this.typeLogin = "email";
    // console.log(this.$route)
    this.keyLoginButton++;
    if (this.$route.query.page) {
      this.whereToGo = this.$route.query.page;
    }
    if (this.whereToGo == "none") {
      this.titleLogin = "Iniciar sesión<br/> ¿Cuál es tu email y Contraseña?";
    } else {
      this.titleLogin = "Inicia sesión antes de continuar";
    }
  },
  methods: {
    clickFb() {
      this.loading = true;
    },
    handleSdkInit({ FB, scope }) {
      this.FB = FB;
      this.scope = scope;
    },
    handlerLogin(val) {
      this.loading = false;
      if (val.authResponse) {
        // console.log(val);
        this.getData(val);
      }
    },
    async getData(access) {
      // console.log("obteniendo datos FB")
      try {
        let profile = await this.getDataFB();
        // console.log(profile);
        profile.token = access.authResponse.accessToken;
        profile.expiresIn = access.authResponse.expiresIn;
        this.loading = false;
        let resultLoginApp = await this.tryLoginFB(profile);
        let login = this.autoLogin(resultLoginApp);
        this.showErrorNoUserFb = false;
      } catch (err) {
        console.log("error login fb", err);
        this.loading = false;
        this.scope.logout();
        this.showErrorNoUserFb = true;
        console.log(err);
      }
    },
    tryLoginFB(profile) {
      let country = this.ecuador;
      // let name = profile.split
      return new Promise(function(resolve, reject) {
        const formData = {
          idetification_document: "",
          birthday: moment(profile.birthday, "DD/MM/YYYY").format("DD-MM-YYYY"),
          gender: profile.gender,
          domain: profile.name.split(" ")[0] + profile.id,
          email: profile.email,
          password: "",
          name: profile.name.split(" ")[0],
          last_name: profile.name.split(" ")[1],
          telefono: "",
          user: profile.email,
          country: country.country,
          timezone: country.timezones,
          currencies: country.currencies,
          languages: country.languages,
          altSpellings: country.altSpellings,
          token: profile.token,
          expiresIn: profile.expiresIn,
          logo: profile.picture,
        };
        // console.log(formData);
        HTTP.post("loginfb", formData)
          .then((res) => {
            console.log(res);
            resolve(res);
          })
          .catch((e) => {
            console.log(e);
            reject("error");
          });
      });
    },
    getDataFB() {
      return new Promise(function(resolve, reject) {
        // let data = { fields: ['id', 'name', 'email', 'gender', 'birthday', 'friends', 'picture.type(large)'] };
        let data = { fields: ["id", "name", "email"] };
        FB.api("/me", data, function(response) {
          // console.log(response)
          // console.log('Good to see you, ' + response.name + '.');
          resolve(response);
        });
      });
    },
    autoLogin(res) {
      // console.log("push token and redirect")
      this.loading = false;
      if (res.data.idToken) {
        // console.log("datos response")
        const expirationDate = new Date(res.data.expiresIn * 1000);
        localStorage.setItem("token", res.data.idToken);
        localStorage.setItem("expirationDate", res.data.expirationDate);
        localStorage.setItem("domain", res.data.domain);
        localStorage.setItem("name", res.data.name);
        localStorage.setItem("logo", res.data.logo);
        localStorage.setItem("companyId", res.data.company);
        this.$root.$emit("refreshMenu", "reload");
        this.$router.replace(`/${res.data.domain}/dashboard`);
      }
    },
    handlerLogout() {
      this.loading = false;
      // console.log(this.dataFb)
    },
    withFb() {
      this.$router.push("?modal=fb");
    },
    onLoginButtonClick() {
      this.isVisibleProgress = true;
      const formData = {
        email: this.loginDetails.email.trim(),
        password: this.loginDetails.password.trim(),
      };
      if (this.loginDetails.email === "" || this.loginDetails.password === "") {
        this.error = true;
        this.isVisibleProgress = false;
      } else {
        this.$store
          .dispatch("login", {
            email: formData.email,
            password: formData.password,
            page: this.whereToGo,
          })
          .then((result) => {
            //console.log(this.$store.getters.isAuthenticated);
            this.error = !this.$store.getters.isAuthenticated;
            this.isVisibleProgress = false;
            this.$root.$emit("refreshMenu", "reload");
            //this.$router.go('/' + localStorage.getItem("domain") + '/dashboard')
          })
          .catch((err) => {
            this.error = true;
            this.isVisibleProgress = false;
            this.error = true;
          });
        //this.error = !this.$store.getters.isAuthenticated;
      }
    },
    keymonitor: function(event) {
      if (event.key == "Enter") this.onLoginButtonClick();
    },
  },
};
</script>
<style scoped>
a {
  text-decoration-line: none;
}

.btn-buscar {
  color: #fff !important;
  background-color: #28a745 !important;
  background-image: linear-gradient(
    -180deg,
    #ff595e 0%,
    #e64a4e 90%
  ) !important;
}

.v-facebook-login[data-v-c9fa963e] {
  background-color: transparent !important;
  width: 100% !important;
  border-color: transparent !important;
  display: flex;
  font-size: 16px;
  font-weight: 400;
  height: 72px;
  margin: 0;
  padding: 0 16px;
  position: relative;
  text-decoration: none;
  justify-content: left !important;
}

.v-facebook-login:hover {
  background-color: rgba(0, 0, 0, 0.04) !important;
}

.theme--light.v-list {
  padding-top: 0px !important;
}
</style>

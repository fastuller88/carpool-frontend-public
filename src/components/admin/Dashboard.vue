<template>
  <div>
    <div class="container-xl">
      <v-container grid-list-md fill-height>
        <v-layout wrap justify-center row fill-height>
          <!--           <v-flex xs12>
            <v-divider></v-divider>
          </v-flex> -->
          <!-- <div :class="getClass()"> -->
          <div style="width:950px">
            <v-layout
              row
              wrap
              align-content-center
              align-content-space-between
              justify-center
            >
              <v-flex xs12 pb-3>
                <h2 class="textpres3--text">Panel de usuario</h2>
              </v-flex>
              <v-flex
                md4
                :class="
                  $vuetify.breakpoint.xsOnly ? 'left-panel-phone' : 'left-panel'
                "
              >
                <v-card flat class="white">
                  <v-layout row wrap fluid fill-height>
                    <v-flex>
                      <v-flex xs12>
                        <v-layout row wrap>
                          <v-flex xs4 text-xs-left>
                            <v-layout row wrap>
                              <v-flex xs12 text-xs-center>
                                <span class="add-photo" v-if="!isAvatar">
                                  <router-link to="admin/settings/profile">
                                    <span>Añadir foto</span>
                                  </router-link>
                                </span>
                                <img v-else :src="avatar" class="avatar-logo" />
                              </v-flex>
                            </v-layout>
                          </v-flex>
                          <v-flex xs8 text-xs-left pl-2>
                            <v-flex>
                              <span class="subheading font-weight-bold"
                                >Hola, {{ user }}</span
                              >
                            </v-flex>
                            <v-flex>
                              <LevelUser
                                v-model="ratingDonate"
                                :key="keyLevelUser"
                                :link="true"
                              ></LevelUser>
                            </v-flex>
                            <v-flex>
                              <router-link to="admin/settings/profile">
                                <span class="bluelight--text"
                                  >Editar perfil</span
                                >
                              </router-link>
                            </v-flex>
                            <v-flex>
                              <router-link :to="'/user/profile/' + idUser">
                                <span class="bluelight--text"
                                  >Ver perfil público</span
                                >
                              </router-link>
                            </v-flex>
                          </v-flex>
                          <v-flex xs12 mt-2>
                            <v-divider></v-divider>
                          </v-flex>
                          <v-flex xs12 text-xs-left mt-2>
                            <span class="subheading font-weight-bold"
                              >Preferencias</span
                            >
                          </v-flex>
                          <v-flex xs12 text-xs-left>
                            <v-layout row wrap>
                              <v-flex xs12 px-2>
                                <v-tooltip
                                  bottom
                                  max-width="200"
                                  :color="smoke.color"
                                >
                                  <span
                                    slot="activator"
                                    class="px-1 highlighted"
                                  >
                                    <v-icon size="24" :color="smoke.color">{{
                                      smoke.icon
                                    }}</v-icon>
                                  </span>
                                  <span>{{ smoke.text }}</span>
                                </v-tooltip>
                                <v-tooltip
                                  bottom
                                  max-width="200"
                                  :color="petFriendly.color"
                                >
                                  <span
                                    slot="activator"
                                    class="px-1 highlighted"
                                  >
                                    <v-icon
                                      size="24"
                                      :color="petFriendly.color"
                                      >{{ petFriendly.icon }}</v-icon
                                    >
                                  </span>
                                  <span>{{ petFriendly.text }}</span>
                                </v-tooltip>
                                <v-tooltip
                                  bottom
                                  max-width="200"
                                  :color="music.color"
                                >
                                  <span
                                    slot="activator"
                                    class="px-1 highlighted"
                                  >
                                    <v-icon size="24" :color="music.color">{{
                                      music.icon
                                    }}</v-icon>
                                  </span>
                                  <span>{{ music.text }}</span>
                                </v-tooltip>
                                <v-tooltip
                                  bottom
                                  max-width="200"
                                  :color="talk.color"
                                >
                                  <span
                                    slot="activator"
                                    class="px-1 highlighted"
                                  >
                                    <v-icon size="24" :color="talk.color">{{
                                      talk.icon
                                    }}</v-icon>
                                  </span>
                                  <span>{{ talk.text }}</span>
                                </v-tooltip>
                              </v-flex>
                              <v-flex xs12 px-2>
                                <router-link to="admin/settings/preferences">
                                  <span class="bluelight--text"
                                    >Editar preferencias</span
                                  >
                                </router-link>
                              </v-flex>
                              <v-flex xs6 px-2> </v-flex>
                            </v-layout>
                          </v-flex>
                        </v-layout>
                      </v-flex>
                      <v-flex xs12 mt-2>
                        <v-divider></v-divider>
                      </v-flex>
                      <v-flex xs12 mt-2>
                        <span class="subheading font-weight-bold"
                          >Certificaciones</span
                        >
                      </v-flex>
                      <v-flex xs12 text-xs-left v-if="data.email">
                        <v-layout row wrap>
                          <v-flex xs12 px-2>
                            <v-icon
                              small
                              class="pr-2"
                              :color="getColorCertifcation(data.email.valid)"
                              >{{
                                data.email.valid == "valid"
                                  ? "fas fa-check-circle"
                                  : "fas fa-exclamation-circle"
                              }}</v-icon
                            >
                            <span
                              :class="
                                getColorCertifcation(data.email.valid) +
                                  '--text'
                              "
                              >{{
                                getDescriptions("email", data.email.valid)
                              }}</span
                            ><br />
                            <v-icon
                              small
                              class="pr-2"
                              :color="getColorCertifcation(data.phone.valid)"
                              >{{
                                data.phone.valid == "valid"
                                  ? "fas fa-check-circle"
                                  : "fas fa-exclamation-circle"
                              }}</v-icon
                            >
                            <span
                              :class="
                                getColorCertifcation(data.phone.valid) +
                                  '--text'
                              "
                              >{{
                                getDescriptions("phone", data.phone.valid)
                              }}</span
                            ><br />
                            <v-icon
                              small
                              class="pr-2"
                              :color="
                                getColorCertifcation(
                                  data.idetification_document.valid
                                )
                              "
                              >{{
                                data.idetification_document.valid == "valid"
                                  ? "fas fa-check-circle"
                                  : "fas fa-exclamation-circle"
                              }}</v-icon
                            >
                            <span
                              :class="
                                getColorCertifcation(
                                  data.idetification_document.valid
                                ) + '--text'
                              "
                              >{{
                                getDescriptions(
                                  "idetification_document",
                                  data.idetification_document.valid
                                )
                              }}</span
                            ><br />
                            <v-icon
                              small
                              class="pr-2"
                              :color="
                                getColorCertifcation(data.driving_license.valid)
                              "
                              >{{
                                data.driving_license.valid == "valid"
                                  ? "fas fa-check-circle"
                                  : "fas fa-exclamation-circle"
                              }}</v-icon
                            >
                            <span
                              :class="
                                getColorCertifcation(
                                  data.driving_license.valid
                                ) + '--text'
                              "
                              >{{
                                getDescriptions(
                                  "driving_license",
                                  data.driving_license.valid
                                )
                              }}</span
                            ><br />
                          </v-flex>
                          <v-flex xs12 px-2>
                            <router-link to="admin/settings/certifications">
                              <span class="bluelight--text"
                                >Completar certificaciones</span
                              >
                            </router-link>
                          </v-flex>
                        </v-layout>
                      </v-flex>
                      <v-flex xs12 mt-2>
                        <v-divider></v-divider>
                      </v-flex>
                    </v-flex>
                  </v-layout>
                </v-card>
              </v-flex>
              <v-flex md8 class="text-xs-left" px-2 order-xs2 order-md1>
                <v-layout row wrap>
                  <v-flex xs12 text-xs-left>
                    <h2 class="textpres--text font-weight-bold">
                      Nuevos mensajes ({{ messages.length }})
                    </h2>
                  </v-flex>
                  <!--                   <v-flex xs12>
                    <v-divider></v-divider>
                  </v-flex> -->
                  <v-flex xs12 v-if="fillingData" text-xs-center>
                    <!-- <v-progress-circular :size="42" color="greenintense" indeterminate></v-progress-circular> -->
                  </v-flex>
                  <v-flex xs12 v-if="messages.length > 0">
                    <ListMessagesUnReadButtons
                      :items="messages"
                    ></ListMessagesUnReadButtons>
                  </v-flex>
                  <v-flex xs12 mt-3 v-else>
                    <h2 class="textpres3--text">No tienes nuevos mensajes</h2>
                  </v-flex>
                </v-layout>
              </v-flex>
            </v-layout>
          </div>
        </v-layout>
      </v-container>
    </div>
    <v-dialog
      v-model="showValidPhone"
      transition="dialog-bottom-transition"
      :fullscreen="true"
    >
      <v-card
        flat
        class="pa-4 text-xs-center justify-center"
        color="white"
        v-if="data"
      >
        <v-layout row wrap align-center justify-center class="py-5 px-2">
          <v-flex xs12 text-xs-center py-2 mt-5>
            <h1 class="textpres2--text">Certifica tu número de teléfono</h1>
          </v-flex>
          <v-flex xs12 md5 lg4>
            <v-layout row wrap align-center justify-center>
              <v-flex xs12 text-xs-center mt-3 d-flex>
                <v-select
                  style="width:100px"
                  outline
                  disabled
                  hide-details
                  v-model="dialcode"
                  item-text="country"
                  single-line
                  :items="dialcodes"
                  return-object
                ></v-select>
                <v-text-field
                  disabled
                  autofocus
                  validate-on-blur
                  outline
                  single-line
                  mask="##########"
                  placeholder="0983809918"
                  label="Celular"
                  v-model="data.phone.number"
                ></v-text-field>
              </v-flex>
              <v-flex xs12 class="text-xs-center">
                <v-list>
                  <template>
                    <v-list-tile @click="closeDialogPhone">
                      <v-list-tile-content class="text-xs-left">
                        <v-list-tile-title
                          class="textpres3--text font-weight-bold"
                          >Lo haré luego</v-list-tile-title
                        >
                      </v-list-tile-content>
                    </v-list-tile>
                  </template>
                </v-list>
              </v-flex>
              <v-flex xs12 mt-5 text-xs-center>
                <v-btn
                  large
                  style="height:56px;"
                  dark
                  @click="sendPhoneValidate(data.phone.valid)"
                  color="btn-pri-round"
                  >Continuar</v-btn
                >
              </v-flex>
            </v-layout>
          </v-flex>
        </v-layout>
      </v-card>
    </v-dialog>
  </div>
</template>
<script>
require("../../../static/css/style.css");
import * as _ from "underscore";

// import PanelRoutes from './panelDashboard/PanelRoutes';
// import PanelTimeTables from './panelDashboard/PanelTimeTables';
// import PanelStatistics from './panelDashboard/PanelStatistics';
// import PanelSteps from './panelDashboard/PanelSteps';
import ListMessagesUnReadButtons from "../myComponents/ListMessagesUnReadButtons";
import LevelUser from "../LevelUser.vue";

import store from "../../store";
import { APIENDPOINT, URLWEB, HTTP } from "../../app.config";
import Menu from "./MainMenu";
import moment from "moment";
export default {
  name: "dashboard",
  components: {
    Menu,
    ListMessagesUnReadButtons,
    LevelUser,
  },
  data() {
    return {
      ratingDonate: 0,
      keyLevelUser: 0,
      dialcode: "",
      dialcodes: [{ value: "593", country: "Ecuador", countrycode: "ec" }],
      COMPANY_DOMAIN: "/" + localStorage.getItem("domain"),
      showValidPhone: false,
      idUser: "",
      isAvatar: false,
      avatar: "",
      user: localStorage.getItem("name"),
      smoke: { icon: "", color: "", text: "" },
      petFriendly: { icon: "", color: "", text: "" },
      music: { icon: "", color: "", text: "" },
      talk: { icon: "", color: "", text: "" },
      isLogo: true,
      isUpdateCompany: false,
      logoDefault: "company_default.svg",
      nameFile: "",
      companyId: "",
      urlEndPoint: APIENDPOINT + "upload",
      urlLogos: "./upload/",
      showUpload: false,
      imageUrl: "",
      isCompleteLoad: false,
      date: null,
      fillingData: false,
      data: {
        idetification_document: { valid: false },
        driving_license: { valid: false },
        phone: {
          number: "",
        },
      },
      messages: [],
    };
  },
  watch: {
    "$store.state.company": function() {
      console.log("cambio el estasdo");
      let infoCompany = this.$store.state.company;
      this.configPage(infoCompany);
    },
  },
  methods: {
    configPage(infoCompany) {
      /*console.log("conf daas", infoCompany);*/
      if (infoCompany) {
        this.data = infoCompany;
        this.user = infoCompany.name;
        this.idUser = this.data._id;
        this.ratingDonate = this.data.ranking_donate.ranking;
        this.keyLevelUser++;
        this.setPrefereces();
      }
    },
    sendPhoneValidate(status) {
      let data = {
        client: localStorage.getItem("companyId"),
      };
      if (status == "pending") {
        data.requestId = this.data.phone.requestid;
      }
      if (localStorage.getItem("companyId")) {
        HTTP.post("phonevalidation", data)
          .then((response) => {
            console.log(response);
            if (response.data.data.status == "19") {
              this.$notify({
                title: "Aviso",
                message:
                  "No se puede reenviar el código en estos momentos. Inténtalo en 5 minutos",
                type: "warning",
              });
            } else {
              let reqId = response.data.data.request_id;
              this.$router.push(
                this.COMPANY_DOMAIN +
                  "/admin/settings/certifications/phone?id=" +
                  reqId
              );
            }
          })
          .catch((e) => {
            console.log(e);
            this.$notify({
              title: "Aviso",
              message:
                "No se puede reenviar el código en estos momentos. Inténtalo en 5 minutos.",
              type: "warning",
              // duration: 4000
            });
          });
      }
    },
    getColorCertifcation(val) {
      let color = "";
      switch (val) {
        case "valid":
          color = "textgreen";
          break;
        case "pending":
          color = "textpres3";
          break;
        case "initial":
          color = "textpres3";
          break;
        case "false":
          color = "textpres3";
          break;
        case "rejected":
          color = "textorange";
          break;
      }
      return color;
    },
    getDescriptions(field, status) {
      let descriptions = {
        email: {
          valid: "Email verificado",
          pending: "Revisa tu correo electrónico",
          initial: "Email no verificado",
        },
        phone: {
          valid: "Teléfono verificado",
          pending: "Revisa tu teléfono",
          initial: "Teléfono no verificado",
        },
        idetification_document: {
          valid: "Doc. identidad verificado",
          pending: "Estamos verificando tu doc. de ident.",
          initial: "Doc. identidad no verificado",
          false: "Doc. identidad no verificado",
          rejected: "Doc. identidad no aceptado",
        },
        driving_license: {
          valid: "Lic. conducir verificada",
          pending: "Estamos verificando tu lic. de conducir",
          initial: "Lic. de conducir no verificada",
          rejected: "Lic. de conducir no aceptada",
        },
      };

      return descriptions[field][status];
    },
    parseMessages(mess) {
      return _.map(mess, (message) => {
        // console.log(message)
        return {
          id: message._id,
          // title: message.type == 'chat' ? (message.sender._id == localStorage.getItem('companyId') ? message.receiver.name : message.sender.name) : (message.content[0].body),
          title:
            message.type == "chat"
              ? message.sender._id == localStorage.getItem("companyId")
                ? message.receiver.name
                : message.sender.name
              : message.content[0].body,
          body: message.tour.track.origin + " - " + message.tour.track.arrival,
          date: message.content[message.content.length - 1].date,
          avatar:
            message.sender._id == localStorage.getItem("companyId")
              ? message.receiver.logo
              : message.sender.logo,
          type: message.type,
          subtype: message.subtype,
          booking: message.booking,
          sender: message.sender,
          read:
            message.content[message.content.length - 1].receiver ==
              localStorage.getItem("companyId") && message.status == "unread"
              ? false
              : true,
        };
      });
    },
    getMessages() {
      this.fillingData = true;
      let companyId = localStorage.getItem("companyId");
      let now = moment();

      let data = {
        receiver: companyId,
        amount: "unread",
      };
      HTTP.post("usermessages", data)
        .then((response) => {
          this.message = _.filter(response.data.data, (mess) => {
            return (
              mess.status == "unread" &&
              mess.content[mess.content.length - 1].receiver ==
                localStorage.getItem("companyId")
            );
          });
          this.messages = this.parseMessages(this.message);
          this.messages = this.messages.reverse();
          // console.log(this.messages)
          this.fillingData = false;
        })
        .catch((e) => {
          console.log(e);
          this.fillingData = false;
        });
    },
    closeDialogPhone() {
      this.showValidPhone = false;
      this.$router.replace(this.COMPANY_DOMAIN + "/dashboard");
    },
    changeDate() {
      //console.log(this.date)
      this.$router.push("?date=" + this.date);
    },
    getClass() {
      return this.data.status == "initial" ? "white" : "greygit";
    },
    goToSettigns() {
      this.$router.push("/admin/settings/profile");
    },
    logout() {
      this.$store.dispatch("logout");
      this.session = this.$store.getters.isAuthenticated;
    },
    setPrefereces() {
      this.smoke.icon =
        this.data.preferences.smoke == "no"
          ? "fas fa-smoking-ban"
          : "fas fa-smoking";
      this.smoke.color =
        this.data.preferences.smoke == "no"
          ? "textpres3"
          : this.data.preferences.smoke == "sometimes"
          ? "textyellow"
          : "textgreen";
      this.smoke.text =
        this.data.preferences.smoke == "no"
          ? "Por favor, no fumar en el auto"
          : this.data.preferences.smoke == "sometimes"
          ? "Puedo hacer paradas para fumar"
          : "No hay problema con fumar";

      this.petFriendly.icon =
        this.data.preferences.pet_friendly == "no"
          ? "fas fa-paw"
          : "fas fa-paw";
      this.petFriendly.color =
        this.data.preferences.pet_friendly == "no"
          ? "textpres3"
          : this.data.preferences.pet_friendly == "sometimes"
          ? "textyellow"
          : "textgreen";
      this.petFriendly.text =
        this.data.preferences.pet_friendly == "no"
          ? "Lo siento, prefiero no viajar con mascotas"
          : this.data.preferences.pet_friendly == "sometimes"
          ? "Depende de la mascota"
          : "Amo las mascotas";

      this.music.icon =
        this.data.preferences.music == "no" ? "fas fa-music" : "fas fa-music";
      this.music.color =
        this.data.preferences.music == "no"
          ? "textpres3"
          : this.data.preferences.music == "sometimes"
          ? "textyellow"
          : "textgreen";
      this.music.text =
        this.data.preferences.music == "no"
          ? "Prefiero el silencio"
          : this.data.preferences.music == "sometimes"
          ? "Escucho música dependiendo del día"
          : "Con música a todas partes";

      this.talk.icon =
        this.data.preferences.talk == "no"
          ? "fas fa-comments"
          : "fas fa-comments";
      this.talk.color =
        this.data.preferences.talk == "no"
          ? "textpres3"
          : this.data.preferences.talk == "sometimes"
          ? "textyellow"
          : "textgreen";
      this.talk.text =
        this.data.preferences.talk == "no"
          ? "No soy de los que hablan mucho"
          : this.data.preferences.talk == "sometimes"
          ? "Hablo cuando me interesa el tema"
          : "Me encanta hablar de cualquier tema";
    },
  },
  mounted() {
    //console.log(this.$ability)
    this.logo = URLWEB + "/upload/" + localStorage.getItem("logo");
    this.companyId = localStorage.getItem("companyId");

    let dateQuery = this.$route.query.date;
    if (dateQuery) this.date = dateQuery;
    else this.date = moment().format("YYYY-MM-DD");

    this.avatar = localStorage.getItem("logo")
      ? localStorage.getItem("logo")
      : "company_default.svg";
    this.avatar = URLWEB + "upload/" + this.avatar;

    this.isAvatar =
      localStorage.getItem("logo") &&
      localStorage.getItem("logo") !== "company_default.svg"
        ? true
        : false;

    // console.log(this.isAvatar)
    this.getMessages();

    this.configPage(this.$store.state.company);

    /*HTTP.get('admin/company/' + this.companyId)*/
    /*.then(response => {*/
    /*let infoCompany = this.$store.state.company;*/
    /*console.log("------>", infoCompany);*/
    // this.dialcode = { name: this.data.phone.country, value: this.data.phone.value, country: this.data.phone.country, countrycode: this.data.phone.countrycode }
    this.dialcode = this.dialcodes[0];

    /*}).catch(e => {*/
    /*console.log(e)*/
    /*this.$Progress.fail();*/
    /*});*/
  },
  created() {
    this.showValidPhone = this.$route.query.phone;
    // alert('go')
  },
};
</script>
<style scoped>
.v-sheet--offset {
  top: -24px;
  position: relative;
}

.bg-st {
  background-image: linear-gradient(180deg, #fff, #f5f5fa);
}

.card-st {
  border-radius: 4px;
  box-shadow: 0 4px 11px 0 rgba(37, 44, 97, 0.15),
    0 1px 3px 0 rgba(93, 100, 148, 0.2) !important;
}

.avatar-logo {
  object-fit: cover;
  border-radius: 50%;
  height: 70px !important;
  width: 70px !important;
}

a {
  text-decoration: none !important;
}

.add-photo {
  background: #fff;
  border: 1px dashed #fa6600;
  border-radius: 50%;
  float: left;
  font-weight: bold;
  margin: 0 10px 10px 0;
  text-align: center;
  width: 70px;
  height: 70px;
}

.add-photo a {
  color: #fa6600 !important;
  display: table-cell !important;
  font-size: 13px !important;
  line-height: 13px !important;
  vertical-align: middle !important;
  text-align: center !important;
  width: 70px !important;
  height: 70px !important;
}

.left-panel {
  border: 1px solid #ddd !important;
  background: #fff !important;
  padding: 17px 17px 17px 17px !important;
}

.left-panel-phone {
  border: 0px solid #fff !important;
  background: #fff !important;
}
</style>

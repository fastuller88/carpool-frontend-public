<template>
  <div>
    <div id="serachSchedule" class="gris5">
      <div class="container-xl mx-auto mt-3">
        <v-container grid-list-md class="mt-0 pt-0 mb-5 pb-5">
          <v-layout row wrap>
            <v-flex xs12 py-1>
              <v-card max-width="620" flat class="mx-auto">
                <v-layout row wrap>
                  <v-flex xs12>
                    <v-card max-width="520" flat class="mx-auto">
                      <v-layout column>
                        <v-flex xs12 v-if="!$store.state.isAuthenticated">
                          <HeaderHome />
                        </v-flex>
                        <v-flex v-if="!$store.state.isDriver">
                          <div>
                            <v-layout justify-center row wrap>
                              <v-flex>
                                <SearchGeneral
                                  :isFlat="true"
                                  key="searchPhone"
                                ></SearchGeneral>
                              </v-flex>
                            </v-layout>
                          </div>
                        </v-flex>

                        <v-flex
                          xs12
                          class="text-xs-left"
                          mb-3
                          v-if="isDriverModal"
                        >
                          <v-layout row wrap>
                            <v-flex xs12 text-xs-left>
                              <h2 class="textpres--text font-weight-bold">
                                Nuevos mensajes ({{ messages.length }})
                              </h2>
                            </v-flex>
                            <v-flex xs12 v-if="messages.length > 0">
                              <ListMessagesUnReadButtons
                                :items="messages"
                              ></ListMessagesUnReadButtons>
                            </v-flex>
                            <v-flex xs12 v-else>
                              <h2 class="textpres3--text">
                                No tienes nuevos mensajes
                              </h2>
                            </v-flex>
                          </v-layout>
                        </v-flex>
                        <v-divider />
                        <v-flex xs12 v-if="isDriverModal" mt-3>
                          <MyNextPlanTour></MyNextPlanTour>
                        </v-flex>
                        <v-divider />

                        <!-- Te gustaria publicar un viaje
                          <v-flex xs12 px-0 mb-3 mt-2>
                          <div
                          role="presentation"
                          class="sc-kgoBCf eRzrPS bg-white requestRecap-container u-transitionTop"
                          style="z-index:1 ! important"
                          >
                          <div>
                          <router-link
                          :to="linkPublishTrip"
                          class="request-recap-link"
                          >
                          <div class="kirk-searchRecap sc-kgAjT bLrKgt">
                          <div
                          class="kirk-uneditableTextField sc-TOsTZ jONpwv"
                          >
                          <div
                          class="kirk-uneditableTextField-label kirk-uneditableTextField-label--ellipsis"
                          >
                          <p
                          class="kirk-text kirk-text-body sc-ifAKCX cxprdv kirk-requestRecap-route"
                          style="color: rgb(5, 71, 82);"
                          >
                          <span class="sc-kjoXOD hpTAeq">
                          <span
                          class="textpres3--text
                          subheading"
                          >¿Te gustaría publicar un
                          viaje?</span
                          >
                          </span>
                          </p>
                          </div>
                          </div>
                          </div>
                          </router-link>
                          </div>
                          </div>
                          </v-flex>
                        -->
                        <v-flex xs12 v-if="!isDriverModal">
                          <v-flex xs12 v-if="isLoadingNextTours" text-xs-center>
                            <v-progress-circular
                              :size="50"
                              color="textgreen"
                              indeterminate
                            ></v-progress-circular>
                          </v-flex>
                        </v-flex>

                        <v-flex
                          xs12
                          text-xs-left
                          v-if="tours.length > 0 && !isDriverModal"
                          mb-3
                          :class="isDriverModal ? 'mt-0' : 'mt-4'"
                        >
                          <span
                            class="title secondary--text font-weight-regular"
                            >{{
                              isDriverModal
                                ? "Solicitud de viajes"
                                : "Próximas salidas"
                            }}</span
                          >
                        </v-flex>

                        <!--
                                <v-flex xs12 text-xs-right v-if="tours.length > 0" mb-4>
                                <v-tabs grow color="transparent" v-model="activated">
                                <v-tab>
                                <span class="textpres2--text"
                                >Viajes disponibles</span
                                >
                                </v-tab>
                                <v-tab>
                                <span class="textpres2--text">
                                Viajes solicitados</span
                                >
                                </v-tab>
                                </v-tabs>
                                </v-flex>
                              -->

                        <!--
                                <v-flex
                                xs12
                                text-xs-left
                                v-if="tours.length > 0 && showDriver === true"
                                my-3
                                >
                                <router-link
                                to="/search/options"
                                class="request-recap-link"
                                >
                                <h3>Filtrar</h3>
                                </router-link>
                                </v-flex>
                              -->
                        <v-flex
                          xs12
                          mt-0
                          pt-0
                          v-if="tours.length && !isDriverModal"
                        >
                          <v-layout>
                            <v-flex
                              v-for="tour in tours"
                              xs12
                              mt-0
                              pt-0
                              :key="tour._id"
                            >
                              <transition name="fade-down" mode="out-in" appear>
                                <TripCard
                                  adultos="1"
                                  :tour="tour"
                                  @showCounters="showCounters"
                                ></TripCard>
                              </transition>
                            </v-flex>
                          </v-layout>
                        </v-flex>

                        <!--
                                <v-flex
                                xs12
                                v-if="!isLoadingNextTours && !isDriverModal"
                                >
                                <v-card hover class="white radius-15">
                                <v-container fill-height fluid>
                                <v-layout fill-height>
                                <v-flex xs12 align-end flexbox>
                                <v-layout justify-center row wrap>
                                <v-flex xs12 px-2>
                                <h2
                                class="textpres3--text text-xs-left
                                font-weight-regular general-font"
                                >
                                ¿No encuentras el viaje que buscas?
                                </h2>
                                <br />
                                <h3
                                class="textpres3--text text-xs-left
                                font-weight-regular general-font"
                                >
                                Solicita a la comunidad<br />un aventón
                                </h3>
                                </v-flex>
                                <v-flex xs12 px2 text-xs-right>
                                <v-btn
                                @click="gotoOptionsReq"
                                dark
                                color="btn-pri-round"
                                >Solicitar viaje</v-btn
                                >
                                </v-flex>
                                </v-layout>
                                </v-flex>
                                </v-layout>
                                </v-container>
                                </v-card>
                                </v-flex>
                              -->
                      </v-layout>
                    </v-card>
                  </v-flex>
                </v-layout>
              </v-card>
            </v-flex>
          </v-layout>
        </v-container>

        <div
          xs12
          class="sticky-bottom-home u-separator-top-home
                   text-xs-center"
          v-if="$vuetify.breakpoint.xsOnly && !isLoadingNextTours"
        >
          <v-btn
            flat
            color="secondary"
            @click="
              $store.state.isDriver
                ? $router.push('/none/admin/routes/new/departure')
                : $router.push('/none/admin/routes/new/modal-tour-user')
            "
          >
            <v-icon left>add_circle</v-icon>
            <span class="text-lowercase">
              {{
                this.$store.state.isDriver ? "Nuevo viaje" : "Solictar viaje"
              }}
            </span>
          </v-btn>

          <v-btn
            flat
            color="secondary"
            @click="
              $store.state.isDriver
                ? $router.push('/none/admin/request/tours')
                : $router.push('/none/admin/tours/list-tours')
            "
          >
            <v-icon left>reorder</v-icon>
            <span class="text-lowercase">
              {{ this.$store.state.isDriver ? "Econtrar" : "Mis solicitudes" }}
            </span>
          </v-btn>
        </div>
      </div>
    </div>
    <Counter
      :auto="autoOpenCounterSeats && showDialog"
      :seats="availableSeats"
      style="max-width:360px"
      :key="keyPassangers"
      v-model="totalPassangers"
      :path="path"
      @click="click"
    ></Counter>
    <CounterPackages
      :auto="!autoOpenCounterSeats && showDialog"
      style="max-width:360px"
      :key="keyCounterPackages"
      v-model="packages"
      :tour="tour"
      @click="click"
    ></CounterPackages>
  </div>
</template>
<script>
import * as _ from "underscore";
require("../../static/css/style.css");
// import { APP_NAME } from "../app.config"
import moment from "moment";
moment.locale("es");
import { HTTPFREE, HTTP, APP_NAME } from "../app.config";
import ListMessagesUnReadButtons from "./myComponents/ListMessagesUnReadButtons";
/*import TripCard from "./TripCard";*/
/*import CounterPackages from "./myComponents/CounterPackagesCompress";*/
/*import Counter from "./myComponents/CounterSeatsCompress";*/
/*import { isMobile, isAndroid, isIOS, isChromium } from "mobile-device-detect";*/
/*const isWebview = require('is-ua-webview');*/

/*const SearchGeneral = () => import("./search/SearchGeneral");*/

import SearchGeneral from "./search/SearchGeneral";
/*import TripCard from "./TripCard";*/
/*import CounterPackages from "./myComponents/CounterPackagesCompress";*/
/*import Counter from "./myComponents/CounterSeatsCompress";*/

const TripCard = () => import("./TripCard");

const CounterPackages = () => import("./myComponents/CounterPackagesCompress");

const Counter = () => import("./myComponents/CounterSeatsCompress");

const HeaderHome = () => import("./HeaderHome");

const MyNextPlanTour = () => import(".//admin/route/myTours/MyNextPlanTour");

export default {
  components: {
    HeaderHome,
    ListMessagesUnReadButtons,
    SearchGeneral,
    TripCard,
    Counter,
    CounterPackages,
    MyNextPlanTour,
  },
  data() {
    return {
      fillingData: false,
      messages: [],
      bottomNav: 1,
      isDriverModal: false,
      availableSeats: 1,
      autoOpenCounterSeats: true,
      activated: null,
      firstLoad: undefined,
      contadorMin: 0,
      isLoadingNextTours: false,
      tours: [],
      linkPublishTrip:
        "/" + localStorage.getItem("domain") + "/admin/routes/new/type-tour",
      linkModalTourUser: "",
      packages: { box: 0, folder: 0 },
      keyCounterPackages: 81,
      keyPassangers: 98,
      totalPassangers: 1,
      showDialog: false,
      tour: { modal_tour: "" },
      path: "/",
      keyTours: 1,
      showDriver: true,
      show: false,
      data: {},
      visibleIcon: false,
    };
  },
  watch: {
    activated(val) {
      if (val === 0) this.showDriver = true;
      else this.showDriver = false;
    },
    totalPassangers(val) {
      this.path = `/search/trip/info/${this.tour.idTour}/track/${this.tour.id}/${this.totalPassangers}`;
    },
    "$route.query"(val) {
      if (val.dialog) {
        this.showDialog = !this.showDialog;
      } else {
        this.showDialog = false;
      }
    },
    "$store.state.company": function(val) {
      this.configPage(this.$store.state.company);
    },
    /*"$route"(to, from) {*/
    /*console.log("=====")*/
    /*this.firstLoad = from.name == null ? true : false*/
    /*console.log("first load", this.firstLoad)*/
    /*}, */
  },
  beforeRouteLeave(to, from, next) {
    clearInterval(this.$options.interval);
    next();
  },
  methods: {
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
    configPage(dataFromState) {
      if (!dataFromState) return;
      this.data = { ...dataFromState };
      this.isDriverModal = this.data.is_driver;
      if (this.isDriverModal) {
        this.getMessages();
      }
    },
    changeMode(isDriver) {
      this.showDriver = isDriver;
    },
    log() {
      this.contadorMin += 1;
      let tiempoMinutos = 15;
      if (this.contadorMin == tiempoMinutos) {
        clearInterval(this.$options.interval);
        this.tours = [];
        this.getNextTours();
        // this.$router.go()
      }
    },
    gotoOptionsReq() {
      this.linkModalTourUser =
        "/" +
        localStorage.getItem("domain") +
        "/admin/routes/new/modal-tour-user";
      this.$router.push(this.linkModalTourUser);
    },
    click() {
      if (!this.$vuetify.breakpoint.xsOnly) {
        // console.log("cerrando dialogo principal")
        this.showDialog = false;
      }
    },
    gotoInfoTrip() {
      if (this.tour.modal_tour == "packages") {
        this.path = `/search/trip/info/${this.tour.idTour}/track/${this.tour.id}/${this.packages.box}/${this.packages.folder}`;
      } else {
        this.path = `/search/trip/info/${this.tour.idTour}/track/${this.tour.id}/${this.totalPassangers}`;
      }
      if (this.$vuetify.breakpoint.xsOnly) {
        this.$router.replace(this.path);
      } else {
        this.$router.push(this.path);
      }
    },
    closeDialog() {
      if (this.$vuetify.breakpoint.xsOnly) this.$router.go(-1);
      else this.showDialog = false;
    },
    showCounters(val, autoOpenCounterSeats, amountFree) {
      this.tour = val;
      this.availableSeats = amountFree;
      this.autoOpenCounterSeats = autoOpenCounterSeats;
      this.path = `/search/trip/info/${this.tour.idTour}/track/${this.tour.id}/${this.totalPassangers}`;
      if (this.tour.modal_tour == "packages") {
        this.packages.box = 1;
        this.packages.folder = 0;
      }
      if (this.tour.modal_tour == "passangers") {
        this.totalPassangers = 1;
        this.packages.box = 0;
        this.packages.folder = 0;
      }
      if (this.tour.modal_tour == "passangers-packages") {
        this.totalPassangers = 1;
        this.packages.box = 0;
        this.packages.folder = 0;
      }
      if (!autoOpenCounterSeats) {
        this.packages.box = 1;
      }

      this.keyCounterPackages++;
      this.keyPassangers++;

      if (this.$vuetify.breakpoint.xsOnly) {
        this.$router.push("?dialog=true");
      } else {
        this.showDialog = true;
      }
    },
    async getNextTours(goToPosition = true) {
      this.contadorMin = 0;
      clearInterval(this.$options.interval);
      /*this.$options.interval = setInterval(this.log, 60000);*/
      this.isLoadingNextTours = true;
      let data = {
        global: true,
        departure: moment().format("DD-MM-YYYY"),
        dateEnd: moment()
          .add("30", "days")
          .format("DD-MM-YYYY"),
      };
      HTTPFREE.post("global/all/tracks", data, this.config)
        .then((res) => {
          this.isLoadingNextTours = false;

          this.tours = res.data;

          this.tours = this.tours
            .map((tour) => {
              tour.isDriver = !tour.modal_tour.includes("-user");
              return tour;
            })
            .filter((el) => {
              return el.isDriver;
            });

          /*this.toursDrivers = this.tours.*/
          if (goToPosition) {
            this.$root.$emit("scrollAfterLoadData");
          } else {
            this.$vuetify.goTo(0, {
              duration: 300,
              offset: 0,
              easing: "easeInOutCubic",
            });
          }
        })
        .catch((err) => {
          console.log(err);
          this.isLoadingNextTours = false;
          this.tours = [];
        });
    },
    listenRefreshTours() {
      this.$root.$on("refreshNextTours", (text) => {
        this.$vuetify.goTo(0, {
          duration: 300,
          offset: 0,
          easing: "easeInOutCubic",
        });
        this.tours = [];
        this.getNextTours(false);
      });
    },
  },
  created() {
    /*const isClientWebview = this.$route.query.webview ? true : false;*/
    /*if (isMobile && isAndroid && !isClientWebview) {*/
    /*window.location.href =*/
    /*"intent:#Intent;action=com.kombicar;category=android.intent.category.DEFAULT;category=android.intent.category.BROWSABLE;S.msg_from_browser=Launched%20from%20Browser;end";*/
    /*}*/
    /*var registrationToken = this.$route.query.registrationToken;*/
    /*if (registrationToken !== undefined) {*/
    /*localStorage.setItem("registrationToken", registrationToken);*/
    /*}*/

    /*clearInterval(this.$options.interval);*/
    /*this.$options.interval = setInterval(this.log, 60000);*/
    this.configPage(this.$store.state.company);

    this.getNextTours();
    this.listenRefreshTours();
  },
};
</script>
<style>
.v-expansion-panel__header {
  padding: 0px 0px !important;
}

.radius-15 {
  border-radius: 15px !important;
  margin-top: 3px !important;
}

.messaging-thread-header {
  position: sticky !important;
  position: -webkit-sticky !important;
  background-color: #fff !important;
  z-index: 2 !important;
  top: 57px !important;
}

.bLrKgt .kirk-uneditableTextField {
  width: 100%;
  padding: 8px 16px;
}

.jONpwv {
  display: flex;
  -webkit-box-align: center;
  align-items: center;
  min-height: 54px;
  background-color: rgb(237, 237, 237);
  color: rgb(5, 71, 82);
  font-size: 16px;
  line-height: 54px;
  padding: 0px 16px;
  border-radius: 16px;
  text-decoration: none;
}

.request-recap-link {
  text-decoration: none !important;
}

.bLrKgt .kirk-uneditableTextField .kirk-icon {
  flex-shrink: 0;
}

.fUhqYW {
  fill: rgb(112, 140, 145);
}

.jONpwv .kirk-uneditableTextField-label:not(:first-child) {
  margin-left: 16px;
}

.bLrKgt .kirk-uneditableTextField-label {
  width: calc(100% - 48px);
  display: flex;
  flex-direction: column;
}

.jONpwv .kirk-uneditableTextField-label--ellipsis {
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
}

.cxprdv.kirk-text-body,
.cxprdv.kirk-text-bodyStrong {
  color: rgb(112, 140, 145);
  font-size: 16px;
  line-height: 20px;
}

.cxprdv {
  font-weight: 400;
  margin: 0px;
}

.bLrKgt .kirk-uneditableTextField .kirk-icon {
  flex-shrink: 0;
}

.hkFaxe {
  display: inline-block;
  height: 0.9em;
  width: 0.9em;
  flex-shrink: 0;
  -webkit-box-flex: 0;
  flex-grow: 0;
  padding: 0.1em 0px 0px;
  margin: 0px 8px;
}

.eRzrPS .section-content {
  padding-left: 24px;
  padding-right: 24px;
}

@keyframes fadeInDown {
  from {
    opacity: 0.05;
    transform: translate3d(0, -60px, 0);
  }

  to {
    opacity: 1;
    transform: none;
  }
}

@keyframes fadeOutUp {
  from {
    opacity: 1;
    transform: none;
  }

  to {
    opacity: 0.05;
    transform: translate3d(0, -60px, 0);
  }
}

.fade-down-enter-active {
  animation-name: fadeInDown;
  animation-duration: 0.5s;
}

.fade-down-leave-active {
  animation-name: fadeOutUp;
  animation-duration: 0.3s;
}

.sticky-bottom-home {
  position: fixed;
  flex: 1 100%;
  width: 100%;
  bottom: 0;
  background-color: #fff !important;
  z-index: 2;
}

.u-separator-top-home {
  border-top: 1px solid #ddd;
}

.justify-center {
  justify-content: center !important;
}

.v-card__text {
  padding: 0px !important;
}
.page {
  min-height: 100%;
}
</style>

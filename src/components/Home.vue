<template>
  <div class="page">
    <div id="serachSchedule" class="gris5">
      <div class="container-xl mx-auto mt-3">
        <v-container grid-list-md class="mt-0 pt-0">
          <v-layout row wrap>
            <v-flex xs12 py-1>
              <v-card max-width="620" flat class="mx-auto">
                <v-layout row wrap>
                  <v-flex xs12>
                    <v-card max-width="520" flat class="mx-auto">
                      <v-layout column>
                        <v-flex xs12>
                          <v-card flat white>
                            <v-img
                              src="static/img/background/bgkombicar9-min.png"
                            >
                              <span
                                style="font-size:19px !important;
                                           line-height:29px"
                                class="textpres--text
                                        text-xs-left general-font
                                        font-weight-regular"
                              >
                                conectando
                                <strong>VIAJES</strong
                                >,<br />creando<br /><strong
                                  >EXPERIENCIAS</strong
                                >
                              </span>
                            </v-img>

                            <v-card-actions class="px-0">
                              <v-spacer></v-spacer>
                              <v-btn class="primary--text" icon @click="show = !show">
                                <v-icon color="primary" large>{{
                                  show
                                    ? "keyboard_arrow_up"
                                    : "keyboard_arrow_down"
                                }}</v-icon>
                              </v-btn>
                            </v-card-actions>

                            <v-slide-y-transition>
                              <v-card-text v-show="show">
                                <v-flex
                                  xs12
                                  style="margin-top:-10px; z-index:1"
                                >
                                  <v-container fill-height fluid class="px-0">
                                    <v-layout fill-height>
                                      <v-flex
                                        xs12
                                        align-end
                                        flexbox
                                        class="px-0"
                                      >
                                        <v-layout justify-center row wrap>
                                          <v-flex xs12 px-2>
                                            <span
                                              class="textpres3--text subheading 
                                              font-weight-regular text-xs-left"
                                              >Conectamos personas que viajan en
                                              su auto y tienen asientos libres,
                                              con aquellas que viajan al mismo
                                              lugar y necesitan esos asientos.
                                            </span>
                                          </v-flex>

                                          <v-flex xs12 text-xs-right flexbox>
                                            <v-btn
                                              @click="
                                                $router.push('/we/donate')
                                              "
                                              small
                                              flat
                                              class="btn-third-round"
                                              color="third"
                                            >
                                              Pa las colas
                                            </v-btn>
                                            <v-btn
                                              @click="$router.push('/we/more')"
                                              dark
                                              color="btn-pri-round"
                                              >Explícame más</v-btn
                                            >
                                          </v-flex>
                                        </v-layout>
                                      </v-flex>
                                    </v-layout>
                                  </v-container>
                                </v-flex>
                              </v-card-text>
                            </v-slide-y-transition>
                          </v-card>
                        </v-flex>
                        <v-flex mt-1>
                          <div class="gris5">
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

                        <!--                   <v-flex xs12 class="messaging-thread-header" px-0 mb-3 mt-3>
                          <div role="presentation" class="sc-kgoBCf eRzrPS bg-white requestRecap-container u-transitionTop" style="z-index:1 ! important">
                            <div>
                              <router-link to="/search/options" class="request-recap-link">
                                <div class="kirk-searchRecap sc-kgAjT bLrKgt">
                                  <div class="kirk-uneditableTextField sc-TOsTZ jONpwv"><svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="kirk-icon sc-bZQynM fUhqYW" width="24" height="24" aria-hidden="true">
                                      <g fill="none" stroke="#708C91" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10">
                                        <line x1="22" y1="22" x2="16.4" y2="16.4"></line>
                                        <circle cx="10" cy="10" r="9"></circle>
                                      </g>
                                    </svg>
                                    <div class="kirk-uneditableTextField-label
                                    kirk-uneditableTextField-label--ellipsis">f
                                      <p class="kirk-text kirk-text-body sc-ifAKCX cxprdv kirk-requestRecap-route" style="color: rgb(5, 71, 82);"><span class="sc-kjoXOD hpTAeq"><span>Todo origen</span><svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="kirk-icon sc-bZQynM fUhqYW sc-cHGsZl hkFaxe" width="24" height="24" aria-hidden="true">
                                            <g fill="none" stroke="#708C91" stroke-width="2" stroke-miterlimit="10" stroke-linejoin="round" stroke-linecap="round" transform="rotate(180 12 12)">
                                              <path d="M9 19l-7-7 7-7"></path>
                                              <path d="M22 12H2"></path>
                                            </g>
                                          </svg><span>Todo destino</span></span></p><span class="kirk-text kirk-text-body sc-ifAKCX cxprdv kirk-requestRecap-info">Cualquier fecha, 1 Pasajero</span>
                                    </div>
                                  </div>
                                </div>
                              </router-link>
                            </div>
                          </div>
                        </v-flex> -->
                        <!-- <v-flex xs12 class="messaging-thread-header" px-0 mb-3 mt-3> -->

                        <!--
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
                        <v-flex xs12>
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
                          v-if="tours.length > 0"
                          mb-3
                          mt-4
                        >
                          <span
                            class="title secondary--text font-weight-regular"
                            >Próximos viajes</span
                          >
                        </v-flex>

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
                          v-for="(tour, index) in tours"
                          xs12
                          mt-0
                          pt-0
                          :key="`tour${index}`"
                          v-if="
                            tours.length > 0 && tour.isDriver === showDriver
                          "
                        >
                          <transition name="fade-down" mode="out-in" appear>
                            <TripCard
                              adultos="1"
                              :tour="tour"
                              @showCounters="showCounters"
                            ></TripCard>
                          </transition>
                        </v-flex>
                        <v-flex xs12 v-if="!isLoadingNextTours">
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
                      </v-layout>
                    </v-card>
                  </v-flex>
                </v-layout>
              </v-card>
            </v-flex>
          </v-layout>
        </v-container>
      </div>
    </div>
    <!--
    <div class="flex justify-center sticky-bottom py-l u-separator-top">
      <v-flex xs12 text-xs-center>
        <v-btn round @click="updateInfoCompany" small class="button-completion"
          >Actualizar información</v-btn
        >
      </v-flex>
    </div>
    -->
    <!--
    <v-dialog
      v-model="showDialog"
      width="500"
      :fullscreen="$vuetify.breakpoint.xsOnly"
      hide-overlay
      transition="slide-x-reverse-transition"
    >
      <v-card flat class="pa-4" color="white">
        <v-layout row wrap align-center justify-center class="py-5">
          <v-flex xs12 text-xs-center pb-5 pt-3 px-1>
            <h1 class="textpres--text">Ver disponibilidad para</h1>
          </v-flex>
          <div
            v-if="
              tour.modal_tour.includes('passangers') &&
                tour.amount_seats_unity - tour.amount_seats_booking > 0
            "
          >
            <Counter
              style="max-width:360px"
              :key="keyPassangers"
              v-model="totalPassangers"
              :path="path"
              @click="click"
            ></Counter>
          </div>
          <div class="mt-3 px-5" v-if="tour.modal_tour.includes('packages')">
            <CounterPackages
              style="max-width:360px"
              :key="keyCounterPackages"
              v-model="packages"
              :tour="tour"
              @click="click"
            ></CounterPackages>
          </div>
          <v-flex xs12 class="text-xs-center" px-3 mt-5 py-4>
            <v-btn
              @click="closeDialog"
              color="white"
              style="height:48px; width:48px;"
              fab
              dark
            >
              <v-icon color="primary">close</v-icon>
            </v-btn>
            <v-btn
              large
              style="height:56px;"
              dark
              @click="gotoInfoTrip"
              color="btn-pri-round"
              >Continuar</v-btn
            >
          </v-flex>
        </v-layout>
      </v-card>
    </v-dialog>
-->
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
require("../../static/css/style.css");
// import { APP_NAME } from "../app.config"
import moment from "moment";
moment.locale("es");
import { HTTPFREE, APP_NAME } from "../app.config";
/*import TripCard from "./TripCard";*/
/*import CounterPackages from "./myComponents/CounterPackagesCompress";*/
/*import Counter from "./myComponents/CounterSeatsCompress";*/
/*import { isMobile, isAndroid, isIOS, isChromium } from "mobile-device-detect";*/
/*const isWebview = require('is-ua-webview');*/

const SearchGeneral = () => import("./search/SearchGeneral");

/*import TripCard from "./TripCard";*/
/*import CounterPackages from "./myComponents/CounterPackagesCompress";*/
/*import Counter from "./myComponents/CounterSeatsCompress";*/

const TripCard = () => import("./TripCard");

const CounterPackages = () => import("./myComponents/CounterPackagesCompress");

const Counter = () => import("./myComponents/CounterSeatsCompress");

export default {
  components: {
    SearchGeneral,
    TripCard,
    Counter,
    CounterPackages,
  },
  data() {
    return {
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
      this.$options.interval = setInterval(this.log, 60000);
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

          this.tours = this.tours.map((tour) => {
            tour.isDriver = !tour.modal_tour.includes("-user");
            return tour;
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
    clearInterval(this.$options.interval);
    this.$options.interval = setInterval(this.log, 60000);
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

.sticky-bottom {
  position: -webkit-sticky;
  position: sticky;
  flex: 1 100%;
  bottom: 0;
  background: #fff;
  z-index: 1000;
}

.u-separator-top {
  border-top: 1px solid #ddd;
}

.justify-center {
  justify-content: center !important;
}

.v-card__text{
  padding: 0px !important;
}
</style>

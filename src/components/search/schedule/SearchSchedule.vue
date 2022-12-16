<template>
  <div id="serachSchedule" class="gris5">
    <div class="container-xl mx-auto mt-3">
      <v-container grid-list-md class="mt-0 pt-0">
        <v-layout row wrap>
          <v-flex xs12 py-1>
            <v-card max-width="620" flat class="mx-auto">
              <v-layout row wrap>
                <v-flex xs12 text-xs-left v-if="!isEcomiendas">
                  <div
                    role="presentation"
                    class="sc-kgoBCf eRzrPS bg-white requestRecap-container u-transitionTop"
                  >
                    <div>
                      <router-link
                        :to="
                          `/search/car/passenger?departure=${dateSalida}&seats=${numeroPasajeros}`
                        "
                        class="request-recap-link"
                      >
                        <div class="kirk-searchRecap sc-kgAjT bLrKgt">
                          <div class="kirk-uneditableTextField sc-TOsTZ jONpwv">
                            <svg
                              viewBox="0 0 24 24"
                              xmlns="http://www.w3.org/2000/svg"
                              class="kirk-icon sc-bZQynM fUhqYW"
                              width="24"
                              height="24"
                              aria-hidden="true"
                            >
                              <g
                                fill="none"
                                stroke="#708C91"
                                stroke-width="1"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-miterlimit="10"
                              >
                                <line
                                  x1="22"
                                  y1="22"
                                  x2="16.4"
                                  y2="16.4"
                                ></line>
                                <circle cx="10" cy="10" r="9"></circle>
                              </g>
                            </svg>
                            <div
                              class="kirk-uneditableTextField-label kirk-uneditableTextField-label--ellipsis"
                            >
                              <p
                                class="kirk-text kirk-text-body sc-ifAKCX cxprdv kirk-requestRecap-route"
                                style="color: rgb(5, 71, 82);"
                              >
                                <span class="sc-kjoXOD hpTAeq"
                                  ><span
                                    >{{ streetFrom }}
                                    {{ seleccionado_lugar_desde.city }}</span
                                  ><svg
                                    viewBox="0 0 24 24"
                                    xmlns="http://www.w3.org/2000/svg"
                                    class="kirk-icon sc-bZQynM fUhqYW sc-cHGsZl hkFaxe"
                                    width="24"
                                    height="24"
                                    aria-hidden="true"
                                  >
                                    <g
                                      fill="none"
                                      stroke="#708C91"
                                      stroke-width="2"
                                      stroke-miterlimit="10"
                                      stroke-linejoin="round"
                                      stroke-linecap="round"
                                      transform="rotate(180 12 12)"
                                    >
                                      <path d="M9 19l-7-7 7-7"></path>
                                      <path d="M22 12H2"></path>
                                    </g></svg
                                  ><span
                                    >{{ streetTo }}
                                    {{ seleccionado_lugar_hasta.city }}</span
                                  ></span
                                >
                              </p>
                              <span
                                class="kirk-text kirk-text-body sc-ifAKCX cxprdv kirk-requestRecap-info"
                                >{{ computedDateFormattedMomentjs }},
                                {{ numeroPasajeros }}
                                {{ decriptionPassanger }}</span
                              >
                            </div>
                          </div>
                        </div>
                      </router-link>
                    </div>
                  </div>
                </v-flex>
                <v-flex xs12 text-xs-left v-else>
                  <div
                    role="presentation"
                    class="sc-kgoBCf eRzrPS bg-white requestRecap-container u-transitionTop"
                  >
                    <div>
                      <router-link
                        :to="
                          `/search/car/package?departure=${dateSalida}&boxes=${$route.query.boxes}&folders=${$route.query.folders}`
                        "
                        class="request-recap-link"
                      >
                        <div class="kirk-searchRecap sc-kgAjT bLrKgt">
                          <div class="kirk-uneditableTextField sc-TOsTZ jONpwv">
                            <svg
                              viewBox="0 0 24 24"
                              xmlns="http://www.w3.org/2000/svg"
                              class="kirk-icon sc-bZQynM fUhqYW"
                              width="24"
                              height="24"
                              aria-hidden="true"
                            >
                              <g
                                fill="none"
                                stroke="#708C91"
                                stroke-width="1"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-miterlimit="10"
                              >
                                <line
                                  x1="22"
                                  y1="22"
                                  x2="16.4"
                                  y2="16.4"
                                ></line>
                                <circle cx="10" cy="10" r="9"></circle>
                              </g>
                            </svg>
                            <div
                              class="kirk-uneditableTextField-label kirk-uneditableTextField-label--ellipsis"
                            >
                              <p
                                class="kirk-text kirk-text-body sc-ifAKCX cxprdv kirk-requestRecap-route"
                                style="color: rgb(5, 71, 82);"
                              >
                                <span class="sc-kjoXOD hpTAeq"
                                  ><span
                                    >{{ streetFrom }}
                                    {{ seleccionado_lugar_desde.city }}</span
                                  ><svg
                                    viewBox="0 0 24 24"
                                    xmlns="http://www.w3.org/2000/svg"
                                    class="kirk-icon sc-bZQynM fUhqYW sc-cHGsZl hkFaxe"
                                    width="24"
                                    height="24"
                                    aria-hidden="true"
                                  >
                                    <g
                                      fill="none"
                                      stroke="#708C91"
                                      stroke-width="2"
                                      stroke-miterlimit="10"
                                      stroke-linejoin="round"
                                      stroke-linecap="round"
                                      transform="rotate(180 12 12)"
                                    >
                                      <path d="M9 19l-7-7 7-7"></path>
                                      <path d="M22 12H2"></path>
                                    </g></svg
                                  ><span
                                    >{{ streetTo }}
                                    {{ seleccionado_lugar_hasta.city }}</span
                                  ></span
                                >
                              </p>
                              <span
                                class="kirk-text kirk-text-body sc-ifAKCX cxprdv kirk-requestRecap-info"
                                >{{ computedDateFormattedMomentjs }},
                                {{ decriptionPackages() }}</span
                              >
                            </div>
                          </div>
                        </div>
                      </router-link>
                    </div>
                  </div>
                </v-flex>
              </v-layout>
            </v-card>
          </v-flex>
          <v-flex xs12 mt-3 text-xs-center v-if="horarios.length > 0">
            <h1 class="textpres--text">
              {{
                horarios.length +
                  (horarios.length == 1
                    ? " viaje disponible"
                    : " viajes disponibles")
              }}
            </h1>
          </v-flex>
          <v-flex xs12 mt-3>
            <v-card max-width="520" flat class="mx-auto">
              <!--             <MenuTabs @change="handlerChangeValue" :data="summary" class="my-1" :active="0"></MenuTabs> -->
              <ScheduleGroup
                :company="companyData"
                :adultos="numeroPasajeros"
                :horarios="horarios"
                :fechaSalida="$route.params.fecha_salida"
                :isOneCompany="isSearchForCompany"
              />
              <!-- <v-layout v-if="horarios.length==0 && isBuscar && !isLoading" my-3 justify-center align-center row wrap class="box-no-result"> -->
              <v-layout
                v-if="horarios.length == 0 && isBuscar && !isLoading"
                my-3
                justify-center
                align-center
                row
                wrap
              >
                <v-flex xs12 text-xs-center mt-4>
                  <img
                    src="../../../../static/img/ilustrations/undraw_towing_re_wesa.svg"
                    height="120px"
                  />
                  <!-- <v-icon size='40' color="textpres3"> sentiment_very_dissatisfied</v-icon> -->
                </v-flex>
                <v-flex xs12 text-xs-center mt-4 style="max-width:300px">
                  <!-- <h3 class="textpres3--text">Lo sentimos, no hay quien te pueda llevar para estos datos de viaje.</h3> -->
                  <h2 class="textpres--text">
                    Parece que nadie viaja el
                    {{ computedDateFormattedMomentjs }} en tu ruta
                  </h2>
                  <br />
                  <div
                    class="kirk-uneditableTextField-label kirk-uneditableTextField-label--ellipsis"
                  >
                    <p
                      class="kirk-text kirk-text-body sc-ifAKCX cxprdv kirk-requestRecap-route"
                      style="color: rgb(5, 71, 82);"
                    >
                      <span class="sc-kjoXOD hpTAeq"
                        ><span class="textpres3--text"
                          >{{ streetFrom }}
                          {{ seleccionado_lugar_desde.city }}</span
                        ><svg
                          viewBox="0 0 24 24"
                          xmlns="http://www.w3.org/2000/svg"
                          class="kirk-icon sc-bZQynM fUhqYW sc-cHGsZl hkFaxe"
                          width="24"
                          height="24"
                          aria-hidden="true"
                        >
                          <g
                            fill="none"
                            stroke="#708C91"
                            stroke-width="2"
                            stroke-miterlimit="10"
                            stroke-linejoin="round"
                            stroke-linecap="round"
                            transform="rotate(180 12 12)"
                          >
                            <path d="M9 19l-7-7 7-7"></path>
                            <path d="M22 12H2"></path>
                          </g></svg
                        ><span class="textpres3--text"
                          >{{ streetTo }}
                          {{ seleccionado_lugar_hasta.city }}</span
                        >
                      </span>
                    </p>
                  </div>
                </v-flex>
                <v-flex xs12 text-xs-center mt-3>
                  <v-btn @click="searchNextDay" dark class="btn-pri-round"
                    >Ve el día siguiente</v-btn
                  >
                </v-flex>
                <v-flex xs12 px-2 text-xs-center mt-4>
                  <h2 class="textpres3--text font-weight-black general-font">
                    ¿No encuentras el viaje que buscas?
                  </h2>
                  <br />
                  <h3
                    class="textpres3--text  font-weight-bold
                    general-font"
                  >
                    Solicita a la comunidad<br />tu viaje, así animas a que
                    alguien comparta su vehículo.
                  </h3>
                </v-flex>
                <v-flex xs12 px2 text-xs-center>
                  <v-btn @click="gotoOptionsReq" dark color="btn-pri-round"
                    >Solicitar viaje</v-btn
                  >
                </v-flex>
              </v-layout>
              <!-- <v-layout v-if="isLoading" justify-center align-center row wrap> -->
              <!--               <v-flex xs12 text-xs-center> -->
              <!-- <img src="../../../../static/img/ilustraciones/undraw_outer_space_3v6n.svg" height="150px"></img> -->
              <!--                 <v-progress-circular indeterminate color="grey"></v-progress-circular>
              </v-flex>
              <v-flex xs6 text-xs-center>
                <span class="title gris--text">Cargando...</span>
              </v-flex> -->
              <!-- <v-flex xs12 v-for="(item, index) in 4" px-2> -->
              <!-- <LoadingCard class="mx-auto"></LoadingCard> -->
              <!-- </v-flex> -->
              <!-- </v-layout> -->
            </v-card>
          </v-flex>
        </v-layout>
        <v-layout row justify-center> </v-layout>
        <v-layout row justify-center>
          <v-dialog v-model="dialogFechas" persistent max-width="600">
            <v-card flat class="pa-2">
              <v-layout row wrap align-center justify-center>
                <v-flex xs12 sm3 d-flex align-content-center>
                  <v-icon color="gray" size="140px">access_time</v-icon>
                </v-flex>
                <v-flex xs12 sm9 class="text-xs-center px-5 mt-2">
                  <span class="title-dialog">{{
                    $t("results-expire-title")
                  }}</span
                  ><br /><br />
                  <span class="subheading negrita grey--text">{{
                    $t("results-expire-descrption")
                  }}</span>
                </v-flex>
                <v-flex hidden-xs-only xs12 sm3 class="text-xs-center">
                </v-flex>
                <v-flex xs12 sm5 text-xs-center px-5>
                  <v-btn
                    block
                    @click="$router.replace('/')"
                    color="buscar white--text mt-3"
                    >{{ $t("goto-home") }}</v-btn
                  >
                </v-flex>
              </v-layout>
            </v-card>
          </v-dialog>
        </v-layout>
      </v-container>
    </div>
    <v-dialog
      v-model="showSearch"
      scrollable
      fullscreen
      persistent
      :overlay="false"
      transition="slide-y-transition"
    >
      <v-layout row wrap v-show="showSearch">
        <v-flex xs12>
          <v-card class="elevation-0 white">
            <v-toolbar
              flat
              height="55px"
              class="textpres--text py-2"
              color="white"
            >
              <v-flex style="margin:auto" pr-3>
                <router-link to="/">
                  <v-layout row wrap>
                    <!-- <Logo size="30px" fillColor="#132968"></Logo> -->
                    <!--                   <span :class="'logonegativo font-weight-black ' +color">{{APP_NAME}}</span> -->
                  </v-layout>
                </router-link>
              </v-flex>
              <v-spacer></v-spacer>
              <v-flex xs12 text-xs-right>
                <v-btn flat icon large>
                  <v-icon
                    large
                    color="grey lighten-1"
                    @click="showSearch = !showSearch"
                    >close</v-icon
                  >
                </v-btn>
              </v-flex>
            </v-toolbar>
            <div class="container-xl mx-auto mt-3">
              <v-container grid-list-md class="mb-0 pb-1 mt-0 pt-0">
                <v-layout row wrap class="mb-2">
                  <v-flex xs12>
                    <v-card flat class="pa-1 elevation-0">
                      <v-layout row wrap>
                        <v-flex xs12>
                          <v-card flat class="section-gray-dark ">
                            <v-container>
                              <v-layout row wrap>
                                <v-flex>
                                  <v-divider class="mt-2 mb-2"></v-divider>
                                </v-flex>
                                <v-flex xs12>
                                  <span class="texto-titulos-filtros body-2">{{
                                    $t("stations-filter")
                                  }}</span>
                                </v-flex>
                                <v-flex xs12>
                                  <span
                                    class="texto-titulos-filtros body-2 text-capitalize"
                                    >{{
                                      placeOriginSelected != null
                                        ? placeOriginSelected.county
                                        : ""
                                    }}</span
                                  >
                                </v-flex>
                                <v-flex xs12 mb-1 py-0>
                                  <div
                                    v-for="(item, index) in salidas"
                                    style="max-width: 300px;"
                                    class="pr-2"
                                    :key="`fil${index}`"
                                  >
                                    <el-checkbox
                                      v-model="
                                        salidas.length == 1
                                          ? true
                                          : item.checked
                                      "
                                      @change="filtrarTodo"
                                      :disabled="
                                        salidas.length == 1 ? true : false
                                      "
                                    ></el-checkbox
                                    ><span
                                      class="caption gris--text text-capitalize"
                                    >
                                      {{ item.lugar_origen.name }}</span
                                    >
                                  </div>
                                </v-flex>
                                <v-flex xs12>
                                  <span
                                    class="texto-titulos-filtros body-2 text-capitalize"
                                    >{{
                                      placeFinishSelected != null
                                        ? placeFinishSelected.county
                                        : ""
                                    }}</span
                                  >
                                </v-flex>
                                <v-flex xs12 mb-1 py-0>
                                  <div
                                    v-for="(item, index) in llegadas"
                                    style="max-width: 300px;"
                                    class="pr-2"
                                    :key="`fil2${index}`"
                                  >
                                    <el-checkbox
                                      v-model="
                                        llegadas.length == 1
                                          ? true
                                          : item.checked
                                      "
                                      @change="filtrarTodo"
                                      :disabled="
                                        llegadas.length == 1 ? true : false
                                      "
                                    ></el-checkbox
                                    ><span
                                      class="caption gris--text text-capitalize"
                                    >
                                      {{ item.lugar_destino.name }}</span
                                    >
                                  </div>
                                </v-flex>
                                <v-flex>
                                  <v-divider class="mt-2 mb-2"></v-divider>
                                </v-flex>
                                <v-flex xs12>
                                  <span class="texto-titulos-filtros body-2">{{
                                    $t("timers-filter")
                                  }}</span>
                                </v-flex>
                                <v-flex xs12>
                                  <span class="texto-titulos-filtros body-2">{{
                                    $t("time-departure-filter")
                                  }}</span>
                                </v-flex>
                                <v-flex xs6 my-0 py-0>
                                  <span class="caption">{{
                                    tiempoInicioSalida
                                  }}</span>
                                </v-flex>
                                <v-flex xs6 my-0 py-0 text-xs-right>
                                  <span class="caption">{{
                                    tiempoFinSalida == "24:00"
                                      ? "23:59"
                                      : tiempoFinSalida
                                  }}</span>
                                </v-flex>
                                <v-flex xs12 my-0 py-0>
                                  <el-slider
                                    v-model="timeDeparture"
                                    range
                                    @change="changeTimeDeparture"
                                    :show-tooltip="true"
                                    :max="24"
                                    :format-tooltip="formatTooltipTime"
                                  >
                                  </el-slider>
                                </v-flex>
                                <v-flex>
                                  <v-divider class="mt-2 mb-2"></v-divider>
                                </v-flex>
                              </v-layout>
                            </v-container>
                          </v-card>
                        </v-flex>
                      </v-layout>
                    </v-card>
                  </v-flex>
                </v-layout>
              </v-container>
            </div>
          </v-card>
        </v-flex>
      </v-layout>
    </v-dialog>
  </div>
</template>
<script>
require("../../../../static/css/style.css");
// import Logo from "../../../../static/img/icons/buscarfly.vue"
// import LoadingCard from '../../cards/Loading'
import store from "../../../store";
// import HTTP from 'HTTP';
// import SelectForPhones from '../../myComponents/SelectForPhones'
// import CalendarForPhones from '../../myComponents/CalendarForPhones'
import {
  HTTP,
  MBOX_ACC_TOKEN,
  SERVICE_TOURS,
  TOKEN_BCF,
} from "../../../app.config";
// import MenuTabs from "./MenuTabs";

const ScheduleGroup = () =>
  import(
    /* webpackChunkName: "schedule_group" */
    "./ScheduleGroup"
  );

import moment from "moment";
// import VueTimers from 'vue-timers/mixin'
moment.locale("es");
var _ = require("underscore");

export default {
  components: {
    ScheduleGroup,
    // mixins: [VueTimers],
    // LoadingCard,
    // SelectForPhones,
    // CalendarForPhones,
    // Logo,
    // MenuTabs
  },
  props: ["lugar_salida", "lugar_llegada"],
  data() {
    return {
      isEcomiendas: false,
      streetFrom: "",
      streetTo: "",
      decriptionPassanger: "viajero",
      keyAll: 0,
      keyTours: 0,
      summary: [],
      showSearch: false,
      isLoadingPlaces: false,
      listServiceTours: [],
      COMPANY_DOMAIN: "/" + localStorage.getItem("domain"),
      isSearchForCompany: false,
      copiaHoraiosFiltrados: null,
      salidas: [],
      llegadas: [],
      placesOriginForFilter: null,
      tiempoInicioSalida: "00:00",
      tiempoFinSalida: "23:59",
      placeOriginSelected: null,
      placeFinishSelected: null,
      horarioOriginal: [],
      timeDeparture: [0, 24],
      isBuscar: false,
      valorWidth: "80%",
      contadorMin: 0,
      dialog: false,
      dialogFechas: false,
      horarios: [],
      domain: "",
      horariosMicroBus: [],
      horariosBus: [],
      resultado_lugares: [],
      latlon_lug_destino: null,
      latlon_lug_salida: null,
      tabPosition: "hora",
      value8: null,
      origen: null,
      destino: null,
      dateSalida: null,
      minDate: "2018-02-20",
      menuDateSalida: false,
      dateVueltaFormatted: null,
      dateSalidaFormatted: null,
      dateVuelta: null,
      styleIcon: {
        color: "#007D83",
        height: "40px",
        width: "40px",
      },
      styleSelectMomentoActivo: {
        color: "#6666",
        height: "24px",
        width: "24px",
      },
      styleSelectMomentoInactivo: {
        color: "#fff",
        height: "24px",
        width: "24px",
      },
      isManana: true,
      isTarde: true,
      isNoche: true,
      isLoading: false,
      diasRangoInicial: 7,
      seleccionado_lugar_desde: "",
      seleccionado_lugar_hasta: "",
      seleccionado_lugar_desde_enviar: null,
      seleccionado_pais_desde_enviar: null,
      seleccionado_lugar_hasta_enviar: null,
      seleccionado_pais_hasta_enviar: null,
      lugares_desde: [],
      lugares_hasta: [],
      toursBuseta: [],
      toursBus: [],
      numeroPasajeros: 1,
      serviceTour: "",
      companyData: {},
      config: "",
      idexType: "bus",
      styleContainerSearch: { "max-width": "1012px" },
      pickerOptionsSalida: {
        disabledDate(time) {
          return time.getTime() < Date.now() - 3600 * 1000 * 24;
        },
      },
      pickerOptionsVuelta: {
        disabledDate(time) {
          return time.getTime() < Date.now() - 3600 * 1000 * 24;
        },
      },
      rules: {
        salida: [{ required: true, message: "Requerido", trigger: "blur" }],
      },
    };
  },
  computed: {
    computedDateFormattedMomentjs() {
      return this.dateSalida ? moment(this.dateSalida).format("ddd D MMM") : "";
    },
  },
  watch: {
    $route(to, from) {
      if (to.query.departure && from.fullPath != "/search?dialog=true")
        this.buscar();
      else this.clear();
    },
    valorWidth(val) {
      //console.log("val")
      this.styleContainerSearch = { "max-width": val };
    },
  },
  methods: {
    gotoOptionsReq() {
      /*let linkModalTourUser =*/
      /*"/" +*/
      /*localStorage.getItem("domain") +*/
      /*"/admin/routes/new/modal-tour-user";*/
      /*this.$router.push(linkModalTourUser);*/
      this.fillTemplateReq();
    },
    fillTemplateReq() {
      const isEcomiendas = this.$route.query.boxes
        ? true
        : false && this.$route.query.folders
        ? true
        : false;
      let boxes = this.$route.query.boxes;
      let folders = this.$route.query.folders;
      let amountPassengers = this.$route.query.adult;
      let timeDeparture = "08:00";
      let modal = isEcomiendas ? "packages-user" : "passangers-user";

      let placeDeparture = JSON.parse(localStorage.getItem("from"));

      let placeArrival = JSON.parse(localStorage.getItem("to"));

      let dateDeparture = moment(
        this.$route.query.departure_date,
        "DD-MM-YYYY"
      ).format("YYYY-MM-DD");

      let templateRoute = {
        /*backto: this.$route.path,*/
        departure: {
          search: {
            name: placeDeparture,
          },
          meeting: {
            place: placeDeparture,
          },
        },
        arrival: {
          search: placeArrival,
          meeting: {
            place: placeArrival,
          },
        },
        stopover: [],
        tour: [],
        stops: [],
        departureDate: dateDeparture,
        departureTime: timeDeparture,
        seats: amountPassengers,
        automaticBooking: false,
        money: false,
        modalPayment: {
          money: 0,
          oil: 0,
          snacks: 0,
          culture: 0,
          conversation: 0,
        },
        comment: "",
        modalTour: modal,
        moneyForPackages: false,
        packages: {
          box: { total: boxes, price: 0 },
          folder: { total: folders, price: 0 },
        },
      };
      console.log(templateRoute);
      templateRoute = JSON.stringify(templateRoute);
      localStorage.setItem("route", templateRoute);
      this.$router.push(this.COMPANY_DOMAIN + "/admin/routes/new/departure-time");
    },
    decriptionPackages() {
      let result = "";
      let totalFolder = Number(this.$route.query.folders);
      let totalBox = Number(this.$route.query.boxes);
      let descFolder =
        totalFolder == 1 ? totalFolder + " sobre " : totalFolder + " sobres ";
      let descBox =
        totalBox == 1 ? totalBox + " paquete " : totalBox + " paquetes ";
      result = totalFolder > 0 ? descFolder : "";
      result += totalBox > 0 ? descBox : "";
      return result;
    },
    goToSearch() {
      this.$route.push("/search/car/passanger");
    },
    filterTypes() {
      // console.log(this.horarios)
      this.toursBus = _.filter(this.horarios, (tour) => {
        return tour.company.type == "bus";
      });
      this.toursBuseta = _.filter(this.horarios, (tour) => {
        return tour.company.type == "buseta";
      });
      let pricesBus = _.map(this.toursBus, (tour) => {
        return tour.prices.types[0].types.adult.value;
      });
      let pricesBuseta = _.map(this.toursBuseta, (tour) => {
        return tour.prices.types[0].types.adult.value;
      });
      let minPriceBus = pricesBus.length > 0 ? _.min(pricesBus) : 0.0;
      let minPriceBuseta = pricesBuseta > 0 ? _.min(pricesBuseta) : 0.0;
      let currency = this.horarios[0].prices.currency.symbol;
      this.summary = [
        { amount: this.toursBus.length, price: currency + " " + minPriceBus },
        {
          amount: this.toursBuseta.length,
          price: currency + " " + minPriceBuseta,
        },
      ];
      this.handlerChangeValue(this.idexType);
    },
    handlerChangeValue(index) {
      this.idexType = index;
      if (index == "bus") {
        this.horarios = this.toursBus;
      } else {
        this.horarios = this.toursBuseta;
      }

      this.keyTours++;
    },
    handlerAppendEvent() {
      this.invertPlaces();
    },
    invertPlaces() {
      let aux = this.placeOriginSelected;
      this.placeOriginSelected = this.placeFinishSelected;
      this.placeFinishSelected = aux;
      this.seleccionado_lugar_desde = this.placeOriginSelected;
      this.seleccionado_lugar_hasta = this.placeFinishSelected;
    },
    clear() {
      this.horarios = [];
      this.isBuscar = false;
    },
    filtrarTodo() {
      this.horarios = [];
      //console.log(this.horarioOriginal)
      this.filtrarOrigen();
      //this.filtrarDestino()
      //console.log(this.horarios)
    },
    filtrarOrigen() {
      let filtroSalidas = _.filter(this.salidas, function(o) {
        return o.checked;
      });
      if (filtroSalidas.length == 0)
        filtroSalidas = _.filter(this.salidas, function(o) {
          return !o.checked;
        });

      let filtroLlegadas = _.filter(this.llegadas, function(o) {
        return o.checked;
      });
      if (filtroLlegadas.length == 0)
        filtroLlegadas = _.filter(this.llegadas, function(o) {
          return !o.checked;
        });

      let horario;
      let vm = this;
      _.each(filtroSalidas, function(s) {
        _.each(filtroLlegadas, function(l) {
          horario = _.filter(vm.horarioOriginal, function(h) {
            //console.log(s.lugar_origen)
            return (
              s.lugar_origen.name == h.lugar_origen.name &&
              l.lugar_destino.name == h.lugar_destino.name
            );
          });
          _.each(horario, function(horario) {
            vm.horarios.push(horario);
          });
        });
      });
    },
    //   filtrarDestino() {
    //    let filtroLlegadas = _.filter(this.llegadas, function(o) { return o.checked; });
    //    if (filtroLlegadas.length == 0)
    //      filtroLlegadas = _.filter(this.llegadas, function(o) { return !o.checked; });

    // let horario;
    // let vm = this
    // _.each(filtroLlegadas, function(l){
    //  horario = _.filter(vm.copiaHoraiosFiltrados, function(h)
    //    {

    //      return l.lugar_destino == h.lugar_destino
    //    })
    //  vm.horarios.push(horario[0])

    // });
    //   },
    searchNextDay() {
      let currentQuery = this.$route.query;
      currentQuery.departure_date = moment(
        currentQuery.departure_date,
        "DD-MM-YYYY"
      )
        .add(1, "days")
        .format("DD-MM-YYYY");
      currentQuery.return_date = moment(
        currentQuery.departure_date,
        "DD-MM-YYYY"
      )
        .add(1, "days")
        .format("DD-MM-YYYY");
      if (this.isEcomiendas) {
        let newPath = `/search?departure=${currentQuery.departure}&dcountry=${currentQuery.dcountry}&arrival=${currentQuery.arrival}&acountry=${currentQuery.acountry}&departure_date=${currentQuery.departure_date}&boxes=${currentQuery.boxes}&folders=${currentQuery.folders}&type_departure=${currentQuery.type_departure}&type_arrival=${currentQuery.type_arrival}&city_departure=${currentQuery.city_departure}&city_arrival=${currentQuery.city_arrival}&street_departure=${currentQuery.street_departure}&street_arrival=${currentQuery.street_arrival}`;
        newPath = `${newPath}&+${currentQuery.departure_date}=true`;
        this.$router.push(newPath);
      } else {
        let newPath = `/search?departure=${currentQuery.departure}&dcountry=${currentQuery.dcountry}&arrival=${currentQuery.arrival}&acountry=${currentQuery.acountry}&departure_date=${currentQuery.departure_date}&isreturn=${currentQuery.isreturn}&return_date=${currentQuery.return_date}&adult=${currentQuery.adult}&type_departure=${currentQuery.type_departure}&type_arrival=${currentQuery.type_arrival}&city_departure=${currentQuery.city_departure}&city_arrival=${currentQuery.city_arrival}&street_departure=${currentQuery.street_departure}&street_arrival=${currentQuery.street_arrival}`;
        newPath = `${newPath}&+${currentQuery.departure_date}=true`;
        this.$router.push(newPath);
      }
      this.buscar();
    },
    getPlacesForFilter() {
      //console.log(this.horarioOriginal)
      let placesOriginForFilter = _.uniq(this.horarioOriginal, function(h) {
        return h.lugar_origen.name;
      });
      placesOriginForFilter = _.map(placesOriginForFilter, function(o) {
        return { lugar_origen: o.lugar_origen, checked: false };
      });

      this.salidas = placesOriginForFilter;

      let placesFinishForFilter = _.uniq(this.horarioOriginal, function(h) {
        return h.lugar_destino.name;
      });

      placesFinishForFilter = _.map(placesFinishForFilter, function(o) {
        return { lugar_destino: o.lugar_destino, checked: false };
      });

      this.llegadas = placesFinishForFilter;
    },
    changeTimeDeparture(val) {
      //console.log(this.horariosBus)
      let format = "HH:mm";
      let inicio = (this.tiempoInicioSalida = moment(val[0], "HH").format(
        format
      ));
      let fin = (this.tiempoFinSalida =
        val[1] == "24"
          ? moment("23:59", "HH:mm").format(format)
          : moment(val[1] + ":59", "HH:mm").format(format));
      this.horarios = _.filter(this.horarioOriginal, function(h) {
        return h.departure >= inicio && h.departure <= fin;
      });
      this.filterTypes();
    },
    formatTooltipTime(val) {
      return val == "24" ? "23:59" : val + ":00";
    },
    onResize() {
      var widthWindows = window.innerWidth;
      if (widthWindows > 1196) this.valorWidth = "1012px";
      else if (widthWindows <= 1196 && widthWindows > 780)
        this.valorWidth = "95%";
      else if (widthWindows <= 780 && widthWindows > 400)
        this.valorWidth = "98%";
      else if (widthWindows <= 400) this.valorWidth = "100%";
    },
    buscarAll() {
      this.seleccionado_lugar_hasta = {
        type: this.$route.query.type_arrival == "city" ? "city" : "street",
        name: this.$route.query.arrival,
        country: this.$route.query.dcountry,
        city: this.$route.query.city_arrival,
        county: this.$route.query.city_arrival,
        street: this.$route.query.street_arrival,
      };

      this.seleccionado_lugar_desde = {
        type: this.$route.query.type_departure == "city" ? "city" : "street",
        name: this.$route.query.departure,
        country: this.$route.query.dcountry,
        city: this.$route.query.city_departure,
        county: this.$route.query.city_departure,
        street: this.$route.query.street_departure,
      };

      /*clearInterval(this.$options.interval);*/
      /*this.$options.interval = setInterval(this.log, 60000);*/
      this.isLoading = true;
      this.timeDeparture = [0, 24];

      this.placeOriginSelected = this.seleccionado_lugar_desde;
      this.placeFinishSelected = this.seleccionado_lugar_hasta;

      // console.log("buscar", this.seleccionado_lugar_desde)

      this.streetFrom =
        this.seleccionado_lugar_desde.type == "city"
          ? ""
          : this.seleccionado_lugar_desde.street + ", ";
      this.streetTo =
        this.seleccionado_lugar_hasta.type == "city"
          ? ""
          : this.seleccionado_lugar_hasta.street + ", ";

      localStorage.setItem(
        "seleccionado_lugar_desde",
        JSON.stringify(this.placeOriginSelected)
      );
      localStorage.setItem(
        "seleccionado_lugar_hasta",
        JSON.stringify(this.placeFinishSelected)
      );

      try {
        this.dateSalida = moment(
          this.$route.query.departure_date,
          "DD-MM-YYYY"
        ).format("YYYY-MM-DD");
        let companyId = localStorage.getItem("companyId");
        let fechaEnviar = moment(
          this.$route.query.departure_date,
          "DD-MM-YYYY"
        ).format("DD-MM-YYYY");

        let data = {
          salida: this.placeOriginSelected,
          destino: this.placeFinishSelected,
          date_salida: fechaEnviar,
          global: true,
          numberSeatsRequest: this.numeroPasajeros,
          shipment: {
            is: this.isEcomiendas,
            box: this.$route.query.boxes,
            folder: this.$route.query.folders,
          },
        };
        let endpoint = this.isEcomiendas
          ? "schedule/packages/find"
          : "schedule/find/";
        HTTP.post(endpoint, data, this.config)
          .then((response) => {
            let tours = response.data;
            this.horarios = tours;
            this.filterTypes();
            this.horarioOriginal = tours;
            this.getPlacesForFilter();
            this.isLoading = false;
          })
          .catch((e) => {
            console.log(e);
            this.isLoading = false;
          });
      } catch (err) {
        this.horarios = [];
      }
      this.isBuscar = true;
    },
    buscar() {
      this.buscarAll();
    },
    mapInitialized(map) {},

    log() {
      this.contadorMin += 1;
      let tiempoMinutos = 5;
      if (this.contadorMin == tiempoMinutos) {
        this.$router.go();
      }
    },
    loadDataAllComapies() {
      if (this.$route.query.departure && this.$route.query.arrival) {
        this.buscar();
      }
    },
    loadSearches() {
      this.isLoadingPlaces = true;
      this.isEcomiendas = this.$route.query.boxes
        ? true
        : false && this.$route.query.folders
        ? true
        : false;
      this.loadDataAllComapies();
    },
  },
  metaInfo() {
    let company = "";
    if (this.companyData && this.companyData.name !== undefined) {
      company = this.companyData.name;
    } else {
      company = "Viajes";
    }
    return {
      title: `${company}`,
      meta: [
        {
          name: `Horarios y precios de bus de la empresas ${company}`,
        },
      ],
    };
  },
  mounted() {},
  created() {
    // this.getServiceTours();
    //TODO: cambiar para que con un token de admin se puedan consultar
    this.loadSearches();
    this.summary = [
      { amount: 0, low: 0 },
      { amount: 0, low: 0 },
    ];
    /*this.$options.interval = setInterval(this.log, 60000);*/
    window.scrollTo(0, 0);
    this.domain = this.$route.params.domain;
    let departure_date = this.$route.query.departure_date;
    this.isSearchForCompany = this.domain == "search" ? false : true;
    this.numeroPasajeros = this.$route.query.adult;
    this.decriptionPassanger =
      this.numeroPasajeros == 1 ? "viajero" : "viajeros";
    this.dateSalida = moment(departure_date, "DD-MM-YYYY").format("YYYY-MM-DD");
    this.minDate = moment().format("YYYY-MM-DD");

    const ahora = moment().format("YYYY-MM-DD");
    // console.log(this.$route.query)
  },
  beforeRouteLeave(to, from, next) {
    clearInterval(this.$options.interval);
    next();
  },
  beforeDestroy() {
    // clearInterval(this.$options.interval)
  },
};
</script>
<style>
.theme--light.v-icon {
  color: rgba(0, 0, 0, 0.34);
}

.v-menu__content {
  z-index: 99999 !important;
}

/*.btn-pri {
  background: linear-gradient(#aeb7ff, #5468ff);
  box-shadow: 0 7px 13px -3px rgba(45, 35, 66, 0.3), 0 2px 4px 0 rgba(45, 35, 66, 0.4), inset 0 -2px 0 0 #4b58ba;
  text-shadow: 0 1px 0 #4b5ef0;
  text-transform: capitalize !important;
  font-size: 15px ! important;

}


*/

.radius {
  border-radius: 5px;
}

.section-gray-dark {
  background-color: #f8f8f8;
  background-image: linear-gradient(#fff, #f7f7f7);
  border: 1px solid #d3d3d3;
  box-shadow: 0 -85px 50px rgba(0, 0, 0, 0.025);
}

.section-gray-dark-schedule {
  background-color: transparent;
  /*    background-image : linear-gradient(#fff, #f7f7f7);*/
}

.texto-subtitulos-filtros {
  display: block;
  color: #596981;
  line-height: 1.4;
  text-align: left;
  margin-top: 10px;
}

.texto-titulos-filtros {
  color: #333;
  margin-top: 10px;
}

.texto-opciones-filtros {
  color: #9b9fa2;
  margin-top: 10px;
}

#map_search {
  width: 100%;
  height: 260px;
}

.icono-transporte {
  height: 40px;
  width: 40px;
}

.mat-icon svg {
  height: 30px !important;
  width: 30px;
}

.subhead {
  padding-bottom: 16px;
  /*border-bottom: 1px #e1e4e8 solid;*/
}

.texto-opaco {
  color: rgba(0, 0, 0, 0.6) !important;
}

.card-resultado {
  border-style: solid;
  border-width: 1px;
  border-color: rgba(0, 0, 0, 0.2) !important;
  border-radius: 5px;
}

.slider__thumb--label {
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

@media (min-width: 800px) .requestRecap-container {
  top: 72px;
  height: 76px;
  padding-top: 0;
  padding-bottom: 0;
  justify-content: flex-start;
}

@media (min-width: 800px) <style>.eRzrPS .section-content {
  margin-left: auto;
  margin-right: auto;
  max-width: 662px;
}

.eRzrPS .section-content {
  padding-left: 24px;
  padding-right: 24px;
}

.request-recap-link {
  text-decoration: none !important;
}

/*.messaging-thread-header {
  position: sticky ! important;
  position: -webkit-sticky ! important;
  background-color: #FFF ! important;
  z-index: 1 ! important;
  top: 0px ! important;
}*/
</style>

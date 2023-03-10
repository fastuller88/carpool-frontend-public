<template>
  <div>
    <!-- <v-card :class="isFlat ? 'elevation-0' : 'elevation-1'" style="background-color:#151B54; margin:auto" class="pa-1 radius"> -->
    <v-card
      :class="isFlat ? 'elevation-0' : 'elevation-1'"
      style="background-color:white; margin:auto"
      class="pa-1 radius"
    >
      <v-tabs
        grow
        color="primary"
        slider-color="third"
        v-model="activated"
        class="mb-3"
      >
        <v-tab key="seatsTab">
          <span class="white--text title">Asientos</span>
        </v-tab>
        <v-tab key="packagesTab">
          <span class="white--text title">Encomiendas</span>
        </v-tab>
      </v-tabs>
      <v-form v-model="valid" ref="form" lazy-validation>
        <v-container fluid grid-list-xs class="pa-0">
          <v-layout row wrap justify-space-between>
            <v-flex xs12 sm12 md12 lg12 class="mt-2">
              <SelectForPhones
                :data="resultado_lugares"
                @appendEvent="handlerAppendEvent($event)"
                :loading="isLoadingPlaces"
                v-model="seleccionado_lugar_desde"
                prepend="far fa-circle"
                append="swap_vert"
                placeholder="Origen"
              ></SelectForPhones>
            </v-flex>
            <v-flex xs12 sm12 md12 lg12 class="mt-2">
              <SelectForPhones
                :data="resultado_lugares"
                :loading="isLoadingPlaces"
                v-model="seleccionado_lugar_hasta"
                prepend="far fa-circle"
                placeholder="Destino"
                append=""
              ></SelectForPhones>
            </v-flex>
            <v-flex xs6 sm6 md6 lg6 mt-2 pr-1 v-if="!modalPackage">
              <CalendarForPhones
                v-if="!modalPackage"
                :key="keyDateSalida"
                prepend="fas fa-calendar-alt"
                placeholder="Fecha salida"
                v-model="dateSalida"
              ></CalendarForPhones>
            </v-flex>
            <v-flex xs5 sm4 md4 lg4 mt-2 pr-1 v-else>
              <CalendarForPhones
                :key="keyDateSalida"
                prepend="fas fa-calendar-alt"
                placeholder="Fecha salida"
                v-model="dateSalida"
              ></CalendarForPhones>
            </v-flex>
            <v-flex xs6 sm6 md6 lg6 mt-2 pl-1 v-if="!modalPackage">
              <Counter
                v-if="!modalPackage"
                :key="keyPassangers"
                v-model="totalPassangers"
              ></Counter>
            </v-flex>
            <v-flex xs7 sm8 md8 lg8 mt-2 pl-1 v-else>
              <CounterPackages
                :key="keyCounterPackages"
                v-model="packages"
              ></CounterPackages>
            </v-flex>
            <v-flex xs12 mt-3 text-xs-center>
              <v-btn
                @click="buscarViajes"
                dark
                style="height:35px;"
                round
                class="btn-pri-round"
                >{{ isRequest ? "Buscar viajes" : "Buscar viajes" }}</v-btn
              >
            </v-flex>
            <!--
            <v-flex xs12 mt-3 text-xs-center v-if="$vuetify.breakpoint.xsOnly">
              <v-btn
                @click="buscarViajes"
                dark
                style="height:35px;"
                round
                class="btn-pri-round"
                >Buscar</v-btn
              >
            </v-flex>
            <v-flex xs12 mt-3 text-xs-center v-else>
              <v-btn
                block
                @click="buscarViajes"
                dark
                style="height:35px;"
                round
                class="btn-pri"
                >Buscar</v-btn
              >
            </v-flex>
            -->
          </v-layout>
        </v-container>
      </v-form>
    </v-card>
  </div>
</template>
<script>
require("../../../static/css/style.css");
import {
  HTTPFREE,
  APIENDPOINT,
  SERVER_TURURUTA,
  SERVICE_TOURS,
  TOKEN_BCF,
} from "../../app.config";

const CounterPackages = () =>
  import(
    /* webpackChunkName: "counter-packages" */
    "../myComponents/CounterPackages"
  );

import SelectForPhones from "../myComponents/SelectForPhones";
import CalendarForPhones from "../myComponents/CalendarForPhones";
import Counter from "../myComponents/Counter";
// import CounterPackages from '../myComponents/CounterPackages'
import moment from "moment";
import * as _ from "underscore";

export default {
  components: {
    SelectForPhones,
    CalendarForPhones,
    Counter,
    CounterPackages,
  },
  props: ["origen", "destino", "fechaSalida", "isFlat", "isRequest"],
  data() {
    return {
      modalPackage: false,
      activated: 0,
      keyPassangers: 1,
      keyDateSalida: 1,
      keyCounterPackages: 1,
      packages: { box: 1, folder: 0 },
      totalPassangers: 1,
      dialogDeparture: false,
      isLoadingPlaces: false,
      listServiceTours: [],
      valid: false,
      seleccionado_lugar_desde: null,
      seleccionado_lugar_hasta: null,
      lugares_desde: [],
      lugares_hasta: [],
      timestamp: Date.now(),
      dateSalida: null,
      dateVuelta: null,
      menuDateVuelta: false,
      menuDateSalida: false,
      dateVueltaFormatted: null,
      dateSalidaFormatted: null,
      search_desde: null,
      search_hasta: null,
      resultado_lugares: [],
      isVuelta: false,
      minDate: "2018-02-20",
      minDateVuelta: "",
      lenguaje: this.$i18n.locale,
      diasRangoInicial: 7,
      numeroPasajeros: 1,
      isManana: true,
      isTarde: true,
      isNoche: true,
      numeroMomentoDia: 3,
      serviceTour: "",
      config: "",
      siteMap: "",
      rules: {
        required: (value) => !!value || "Requerido",
      },
      styleUnSelect: {
        color: "grey",
        "background-color": "transparent",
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
    };
  },

  watch: {
    activated(val) {
      if (val === 1) {
        this.modalPackage = true;
      } else {
        this.modalPackage = false;
      }
    },
    totalPassangers(val) {
      // this.keyTotalPassangers++
      // this.totalPassangers =  val;
    },
    seleccionado_lugar_desde(val) {
      "cambia en el padre";
      // console.log(val)
    },
    origen(val) {
      //this.seleccionado_lugar_desde = val;
    },
    destino(val) {
      //this.seleccionado_lugar_hasta = val;
    },
    fechaSalida(val) {
      this.dateSalida = this.minDate = moment(val, "DD-MM-YYYY").format(
        "YYYY-MM-DD"
      );
      this.dateVuelta = moment(val, "DD-MM-YYYY")
        .add(this.diasRangoInicial, "days")
        .format("YYYY-MM-DD");
      this.minDateVuelta = moment(val, "DD-MM-YYYY").format("YYYY-MM-DD");
      this.dateSalidaFormatted = moment(val, "DD-MM-YYYY").format("ddd D MMM");
      this.dateVueltaFormatted = moment(val, "DD-MM-YYYY")
        .add(this.diasRangoInicial, "days")
        .format("ddd D MMM");
    },
  },
  methods: {
    handlerAppendEvent(val) {
      this.invertPlaces();
    },
    invertPlaces() {
      let aux = this.seleccionado_lugar_desde;
      this.seleccionado_lugar_desde = this.seleccionado_lugar_hasta;
      this.seleccionado_lugar_hasta = aux;
      // console.log(aux)
      // console.log(this.seleccionado_lugar_desde)
      // console.log(this.seleccionado_lugar_hasta)
    },
    querySelectionsDesde(v) {
      // console.log(v)
      // this.lugares_desde = this.resultado_lugares.filter(e => {
      //   return (e || '').toLowerCase().indexOf((v.county || '').toLowerCase()) > -1;
      // });
    },
    querySelectionsHasta(v) {
      // this.lugares_hasta = this.resultado_lugares.filter(e => {
      //   return (e || '').toLowerCase().indexOf((v.county || '').toLowerCase()) > -1;
      // });
    },
    formatDate(date) {
      if (!date) {
        return null;
      }
      //para cambiar la fecha minima del regreso cuando cambia la del salida
      if (this.dateSalida > this.dateVuelta) {
        this.dateVuelta = moment(date)
          .add(this.diasRangoInicial, "days")
          .format("YYYY-MM-DD");
        this.dateVueltaFormatted = moment(date)
          .add(this.diasRangoInicial, "days")
          .format("ddd D MMM");
      }

      this.minDateVuelta = moment(this.dateSalida).format("YYYY-MM-DD");
      return moment(date).format("ddd D MMM");
    },
    buscarViajes() {
      localStorage.setItem(
        "from",
        JSON.stringify(this.seleccionado_lugar_desde)
      );
      localStorage.setItem("to", JSON.stringify(this.seleccionado_lugar_hasta));

      if (!this.seleccionado_lugar_desde || !this.seleccionado_lugar_hasta) {
        return;
      }
      // console.log(this.seleccionado_lugar_desde)
      // console.log(this.seleccionado_lugar_desde)
      this.numeroPasajeros = this.totalPassangers;
      if (this.$refs.form.validate()) {
        localStorage.setItem(
          "seleccionado_lugar_desde",
          this.seleccionado_lugar_desde
        );
        localStorage.setItem(
          "seleccionado_lugar_hasta",
          this.seleccionado_lugar_hasta
        );

        let departureDate = moment(this.dateSalida).format("YYYY-MM-DD");

        // alert(this.dateSalida)

        // alert(moment(this.dateSalida).format("DD-MM-YYYY"))

        if (this.modalPackage) {
          // alert('')
          this.$router.push(
            `?departure=${departureDate}&boxes=${this.packages.box}&folders=${this.packages.folder}`
          );
          this.$router.push(
            `/search?departure=${this.seleccionado_lugar_desde.name}&dcountry=${
              this.seleccionado_lugar_desde.country
            }&arrival=${this.seleccionado_lugar_hasta.name}&acountry=${
              this.seleccionado_lugar_hasta.country
            }&departure_date=${moment(this.dateSalida).format(
              "DD-MM-YYYY"
            )}&boxes=${this.packages.box}&folders=${
              this.packages.folder
            }&type_departure=${
              this.seleccionado_lugar_desde.type
            }&type_arrival=${
              this.seleccionado_lugar_hasta.type
            }&city_departure=${
              this.seleccionado_lugar_desde.city
            }&city_arrival=${
              this.seleccionado_lugar_hasta.city
            }&street_departure=${
              this.seleccionado_lugar_desde.street
            }&street_arrival=${this.seleccionado_lugar_hasta.street}`
          );
        } else {
          this.$router.push(
            `?departure=${departureDate}&seats=${this.totalPassangers}`
          );
          this.$router.push(
            `/search?departure=${this.seleccionado_lugar_desde.name}&dcountry=${
              this.seleccionado_lugar_desde.country
            }&arrival=${this.seleccionado_lugar_hasta.name}&acountry=${
              this.seleccionado_lugar_hasta.country
            }&departure_date=${moment(this.dateSalida).format(
              "DD-MM-YYYY"
            )}&isreturn=${this.isVuelta}&return_date=${moment(
              this.dateVuelta
            ).format("DD-MM-YYYY")}&adult=${
              this.numeroPasajeros
            }&type_departure=${
              this.seleccionado_lugar_desde.type
            }&type_arrival=${
              this.seleccionado_lugar_hasta.type
            }&city_departure=${
              this.seleccionado_lugar_desde.city
            }&city_arrival=${
              this.seleccionado_lugar_hasta.city
            }&street_departure=${
              this.seleccionado_lugar_desde.street
            }&street_arrival=${this.seleccionado_lugar_hasta.street}`
          );
        }
      }
    },
    functionEvents(date) {
      return date > this.dateSalida && date < this.dateVuelta;
    },
    builtSitemap() {
      // console.log("*************** Creando SITEMAP ************************")
      HTTPFREE.get("buscarfly/createsitemapxmlbcf", {
        headers: {
          Authorization: "Bearer " + TOKEN_BCF,
        },
      })
        .then((res) => {})
        .catch((e) => {
          console.log(e);
        });
    },
    async loadPlaces() {
      this.isLoadingPlaces = true;
      HTTPFREE.get("places", this.config)
        .then((response) => {
          this.isLoadingPlaces = false;
          // console.log(response.data)

          this.resultado_lugares = response.data;

          /*if (localStorage.getItem("seleccionado_lugar_desde")) {*/
          /*this.seleccionado_lugar_desde = JSON.parse(*/
          /*localStorage.getItem("seleccionado_lugar_desde")*/
          /*);*/
          /*}*/
          /*if (localStorage.getItem("seleccionado_lugar_hasta")) {*/
          /*this.seleccionado_lugar_hasta = JSON.parse(*/
          /*localStorage.getItem("seleccionado_lugar_hasta")*/
          /*);*/
          /*}*/
        })
        .catch((e) => {
          console.log(e);
        });
    },
  },
  created: function() {
    this.loadPlaces();
  },
  mounted: function() {
    moment.locale(this.$i18n.locale);

    this.dateSalida = this.$route.query.departure
      ? this.$route.query.departure
      : moment().format("YYYY-MM-DD");
    this.totalPassangers = this.$route.query.seats
      ? this.$route.query.seats
      : 1;
    this.packages =
      this.$route.query.boxes && this.$route.query.folders
        ? { box: this.$route.query.boxes, folder: this.$route.query.folders }
        : { box: 1, folder: 0 };
    this.keyPassangers++;
    this.keyDateSalida++;
    this.keyCounterPackages++;
    this.minDate = this.dateSalida;
    this.dateVuelta = moment()
      .add(this.diasRangoInicial, "days")
      .format("YYYY-MM-DD");
    this.minDateVuelta = moment().format("YYYY-MM-DD");
    this.dateSalidaFormatted = moment().format("ddd D MMM");
    this.dateVueltaFormatted = moment()
      .add(this.diasRangoInicial, "days")
      .format("ddd D MMM");

  },
};
</script>
<style>
/*.theme--light.v-icon {
  color: rgba(0, 0, 0, .34) ! important;
}
*/
.v-menu__content {
  z-index: 99999 !important;
}

.v-list--dense .v-list__tile:not(.v-list__tile--avatar) {
  height: 50px !important;
}

.radius {
  border-radius: 16px !important;
}

.v-icon {
  -webkit-transition: none !important;
}
.v-tabs__item {
  text-transform: none !important;
}
/*.v-tabs__div {
  border-bottom: 1px solid #e1e4e8 ! important;
}*/
.theme--light.v-text-field--outline > .v-input__control > .v-input__slot {
  border: 0px solid rgba(0, 0, 0, 0.54) !important;
}

.theme--light.v-text-field--outline > .v-input__control > .v-input__slot:not {
  border: 0px solid rgba(0, 0, 0, 0.54) !important;
}

.v-tabs__slider {
  height: 3px !important;
}
</style>

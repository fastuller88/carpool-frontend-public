<template>
  <div id="serachSchedule">
    <div>
      <div class="container-xxl">
        <v-btn
          @click="submit()"
          color="redintense"
          :loading="gettingTimes"
          dark
          absolute
          bottom
          right
          fab
          v-if="$vuetify.breakpoint.smAndDown"
        >
          <v-icon>arrow_forward</v-icon>
        </v-btn>
        <v-container grid-list-md fill-height>
          <v-layout wrap justify-center row fill-height>
            <v-flex xs12>
              <v-slide-y-transition>
                <v-layout wrap justify-center row fill-height>
                  <v-card max-width="580" full-width class="transparent" flat>
                    <v-flex xs12>
                      <div class="text-xs-center subhead">
                        <h1 class="textpres2--text font-weight-bold">
                          Aporte por viajero
                        </h1>
                      </div>
                    </v-flex>
                    <v-flex
                      xs12
                      text-xs-center
                      v-if="!routesList[stopsList.length - 2]"
                    >
                      <v-progress-circular
                        :size="50"
                        color="greenintense"
                        indeterminate
                      ></v-progress-circular>
                    </v-flex>
                    <v-flex
                      xs12
                      v-if="routesList[stopsList.length - 2]"
                      :key="keyPrices"
                    >
                      <v-layout row wrap class="align-center">
                        <v-flex xs6>
                          <VerticalTimeLine
                            :departure="
                              routesList[stopsList.length - 2].lugar_origen.city
                            "
                            :arrival="
                              routesList[stopsList.length - 2].lugar_destino
                                .city
                            "
                          ></VerticalTimeLine>
                        </v-flex>
                        <v-flex xs6>
                          <PriceComponent
                            max="200"
                            min="0"
                            v-model="routesList[stopsList.length - 2].price"
                            currency="$"
                            @change="handleChange()"
                            :more="more"
                          ></PriceComponent>
                        </v-flex>
                        <v-flex xs12>
                          <v-divider></v-divider>
                        </v-flex>
                        <v-flex
                          xs12
                          :key="index"
                          v-if="!item.master_path && item.tramo_secuencial"
                          v-for="(item, index) in routesList"
                        >
                          <v-layout row wrap align-center>
                            <v-flex xs6>
                              <VerticalTimeLine
                                :departure="item.lugar_origen.city"
                                :arrival="item.lugar_destino.city"
                              ></VerticalTimeLine>
                            </v-flex>
                            <v-flex xs6 mt-2>
                              <PriceComponent
                                max="200"
                                min="0"
                                v-model="item.price"
                                currency="$"
                                @change="handleChange()"
                                :more="more"
                              ></PriceComponent>
                            </v-flex>
                          </v-layout>
                        </v-flex>

                        <!--
                        <v-flex xs12 v-if="promotions.length == 0">
                          <span class="textpres3--text">* ${{more}} incluido impuestos, por el uso de la plataforma. Si alguien reserva tu viaje, este valor lo deberás transferir a {{APP_NAME}}.</span>
                        </v-flex>

                        <v-flex xs12>
                          <v-layout row wrap>
                            <v-flex xs12 v-for="promotion in promotions">
                              <span class="textpres3--text">* {{promotion.description}}. Luego de esta fecha, la aportación por el uso de la plataforma se reestablecerá a ${{FEED_BCF}} incluido impuestos.
                              </span>
                            </v-flex>
                          </v-layout>
                        </v-flex>
                        -->
                        <v-flex xs12 text-xs-center hidden-sm-and-down>
                          <v-btn
                            dark
                            :loading="gettingTimes"
                            color="btn-pri"
                            @click="submit()"
                            >Continuar</v-btn
                          >
                        </v-flex>
                      </v-layout>
                    </v-flex>
                  </v-card>
                </v-layout>
              </v-slide-y-transition>
            </v-flex>
          </v-layout>
        </v-container>
      </div>
    </div>
  </div>
</template>
<script>
import VerticalTimeLine from "../../../myComponents/VerticalTimeLine";
import PriceComponent from "../../../myComponents/PriceComponent";
import axios from "axios";
require("../../../../../static/css/style.css");
import * as _ from "underscore";
import {
  HTTP,
  PLACES_ALGOLIA_TOKEN,
  PLACES_ALGOLIA_API_ID,
  MBOX_ACC_TOKEN,
  OPTIONS_PLACES,
  APP_NAME,
} from "../../../../app.config";
import store from "../../../../store";

var G = require("generatorics");
// const math = require('mathjs')
const jsnx = require("jsnetworkx");

export default {
  name: "prices-trip",
  components: {
    VerticalTimeLine,
    PriceComponent,
  },
  data() {
    return {
      gettingTimes: false,
      promotions: [],
      APP_NAME: APP_NAME,
      more: 0,
      less: 0,
      FEED_BCF: 0,
      IVA: 0,
      keyPrices: 700,
      price: 1,
      routeOrder: {},
      optionsPlaces: OPTIONS_PLACES,
      COMPANY_DOMAIN: "/" + localStorage.getItem("domain"),
      route: {
        stopover: [
          {
            search: {},
            meeting: {},
          },
        ],
      },
      keyPlace: 500,
      keyListPlaces: 600,
      isVisibleAddStopOvers: false,
      schedules: [],
      isTour: false,
      stopsList: [],
      backgroundChip: "#eee",
      routesList: [],
      journeyNameStr: "",
    };
  },
  filters: {},
  computed: {},
  beforeRouteEnter(to, from, next) {
    if (
      from.name !== "modal-payment" &&
      from.name !== "modal-booking" &&
      from.name !== "packages" &&
      from.name !== "seats"
    ) {
      localStorage.setItem("route", {});
      next(
        "/" + localStorage.getItem("domain") + "/admin/routes/new/departure"
      );
    } else {
      next();
    }
  },
  watch: {},
  created() {},
  mounted() {
    this.route = JSON.parse(localStorage.getItem("route"));
    this.keyListPlaces++;
    this.stopsList = this.route.stops;
    let coords = this.getCoordFromPlaces(this.stopsList);
    this.gettingTimes = true;
    this.generateRoutes();
    this.getFee();
    this.getTimesFromMapbox(this.stopsList, coords);
  },
  methods: {
    calculateTimeDeparture() {
      let paradas = this.stopsList;
      let rutas = this.routesList;
      let tiempo_acumulado_salida = 0;
      this.routesList.forEach(function(route) {
        let origenRuta = route.lugar_origen.value;
        let destinoRuta = route.lugar_destino.value;
        if (origenRuta !== paradas[0].value) {
          let tramoActual = _.find(rutas, function(ruta) {
            return (
              ruta.lugar_origen.value == paradas[0].value &&
              ruta.lugar_destino.value == origenRuta
            );
          });
          tiempo_acumulado_salida =
            Number(tramoActual.duracion_horas) * 60 +
            Number(tramoActual.duracion_minutos) +
            Number(tramoActual.tiempo_espera);
          let horas = (tiempo_acumulado_salida / 60).toFixed();
          let minutos = Math.round((tiempo_acumulado_salida / 60 - horas) * 60);
          route.tiempo_acumulado_salida = horas + ":" + minutos;
        } else {
          route.tiempo_acumulado_salida = "00:00";
        }
      });
    },
    calculatePricesOutFromSecuencialTrack(tours) {
      var G = new jsnx.Graph();
      let secuencialTours = _.filter(tours, (tour) => {
        return tour.tramo_secuencial;
      });
      let edgesPrices = _.map(secuencialTours, (tour) => {
        return [
          tour.lugar_origen.name,
          tour.lugar_destino.name,
          { weight: tour.price },
        ];
      });
      let nodesStops = _.map(this.stopsList, (stop) => {
        return stop.name;
      });
      G.addNodesFrom(nodesStops);
      G.addEdgesFrom(edgesPrices);
      tours = _.map(tours, (tour) => {
        if (!tour.master_path && !tour.tramo_secuencial) {
          let departure = tour.lugar_origen.name;
          let arrival = tour.lugar_destino.name;
          // console.log(departure, arrival)
          var path = jsnx.shortestPath(G, {
            source: departure,
            target: arrival,
            weight: "weight",
          });
          let tracks = [];
          _.each(path, (place, index) => {
            if (index < path.length - 1) {
              let track = place + " - " + path[index + 1];
              tracks.push(track);
            }
          });
          var sum = _.reduce(
            tracks,
            function(memo, item, idx) {
              let matchTrack = _.filter(secuencialTours, (tour) => {
                return tour.tramo_extendido == item;
              });
              return matchTrack[0].price + memo;
            },
            0
          );
          tour.price = sum;
        }
        return tour;
      });
      return tours;
    },
    fillPricesDefault() {
      this.routesList = _.map(this.routesList, (tour) => {
        tour.price = 0;
        return tour;
      });
    },
    handleChange() {},
    formattedTime(seconds) {
      let minutes = seconds / 60;
      let horas = (minutes / 60).toFixed();
      let durationHours = ("0" + horas).slice(-2);
      let parte_decimal = Math.round((minutes / 60 - durationHours) * 60);
      parte_decimal = parte_decimal < 0 ? 0 : parte_decimal;
      // console.log("parte_decimal", parte_decimal)

      let durationMinutes = ("0" + parte_decimal).slice(-2);
      return [
        durationHours,
        durationMinutes,
        durationHours + ":" + durationMinutes,
      ];
    },
    mergeToursWithTime(times) {
      let sequence = 0;
      let end = times.length - 2;
      // console.log(end)
      for (let i = 0; i <= end; i++) {
        for (let j = i + 1; j <= times.length - 1; j++) {
          let durationSeconds = times[i][j];
          let timeFormatted = this.formattedTime(durationSeconds);
          // console.log(timeFormatted)
          this.routesList[sequence].duracion_horas = timeFormatted[0];
          this.routesList[sequence].duracion_minutos = timeFormatted[1];
          this.routesList[sequence].duracion = timeFormatted[2];
          sequence++;
        }
      }
      // console.log(this.routesList)
    },
    parseCoords(place, addComma = true) {
      // console.log(addComma)
      let latlng = place.latlng;
      return latlng.lng + "," + latlng.lat + (addComma ? ";" : "");
    },
    getCoordFromPlaces(places) {
      let coordsText = "";
      _.each(places, (place, index) => {
        let addComma = index == places.length - 1 ? false : true;
        coordsText += this.parseCoords(place, addComma);
      });
      return coordsText;
    },
    getTimesFromMapbox(places, coords) {
      // console.log("getting times from mapbox")
      let linkMatrix =
        "https://api.mapbox.com/directions-matrix/v1/mapbox/driving/" +
        coords +
        "?access_token=" +
        MBOX_ACC_TOKEN;
      let vm = this;
      axios
        .get(linkMatrix)
        .then(function(res) {
          // console.log(res)
          let timesFromMapbox = res.data.durations;
          // console.log(timesFromMapbox);
          vm.mergeToursWithTime(timesFromMapbox);
          vm.fillPricesDefault();
          vm.calculateTimeDeparture();
          vm.route.tour = vm.routesList;
          vm.routesList = vm.route.tour;
          vm.keyPrices++;
          vm.gettingTimes = false;
        })
        .catch(function(error) {
          console.log(error);
        });
    },
    getFee() {
      HTTP.get("admin/settings")
        .then((res) => {
          let settings = res.data;
          let ivaEcuador = _.filter(settings, (setting) => {
            return setting.name == "iva_ecuador";
          });
          this.IVA = ivaEcuador[0].value;
          let feeBCF = _.filter(settings, (setting) => {
            return setting.name == "fee_bcf";
          });
          this.FEED_BCF = Number(feeBCF[0].value);
          this.more = this.FEED_BCF + this.FEED_BCF * this.IVA;
          // console.log('settings loaded')

          this.FEED_BCF = this.more;

          let promotions = _.filter(settings, (setting) => {
            return setting.name == "promotions";
          });
          this.promotions = promotions[0];

          this.promotions = _.map(this.promotions.array_values, (promotion) => {
            promotion.value = (promotion.value / 100) * this.more;
            return promotion;
          });

          this.promotions = _.filter(this.promotions, (promotion) => {
            return promotion.status == "active";
          });

          let totalValuePromotions = _.reduce(
            this.promotions,
            (memo, promotion) => {
              return memo + promotion.value;
            },
            0
          );

          this.more = this.more - totalValuePromotions;
          this.less = totalValuePromotions;

          // console.log(this.promotions)
        })
        .catch((e) => {
          console.log(e);
        });
    },
    getRandom() {
      // this.backgroundChip = this.color[this.getRandomInt(0, this.color.length)]
      this.backgroundChip = "#fff";
    },
    generateRoutes() {
      this.getRandom();
      this.journeyNameStr = _.reduce(
        this.stopsList,
        (memo, item, idx) => {
          return (
            memo + (idx > 0 ? "-" : "") + item.city.substr(0, 4).toUpperCase()
          );
        },
        ""
      );

      let codeStops = "";
      _.each(this.stopsList, (stop) => {
        let splitWord = stop.name.split(" ");
        let codeOneStope = "";
        _.each(splitWord, (word) => {
          codeOneStope = codeOneStope + word.substring(0, 1);
        });
        codeStops = codeStops + codeOneStope;
      });

      if (this.stopsList.length != 0) {
        const indexes = _.map(this.stopsList, (place, i) => {
          return i;
        });

        this.routesList = [];

        const cmb = G.combination(indexes, 2);
        let i = 0;
        let j = 0;
        let valdestino = null;
        let valorigen = null;
        let tramo_secuencial = false;
        let master_path = false;

        for (let pair of cmb) {
          const origin = this.stopsList[pair[0]];
          const dest = this.stopsList[pair[1]];

          let indexStart = _.indexOf(this.stopsList, origin);
          let indexEnd = _.indexOf(this.stopsList, dest);

          let tramo = "";
          let stopsTrack = [];
          for (let i = indexStart; i <= indexEnd; i++) {
            stopsTrack.push(this.stopsList[i]);
            tramo =
              tramo + this.stopsList[i].name + (i < indexEnd ? " - " : "");
          }

          tramo_secuencial = true;

          if (this.routesList.length > 0) {
            valdestino = this.routesList[j].lugar_destino.name;
            valorigen = origin.name;
            if (valdestino == valorigen) {
              tramo_secuencial = true;
              j = j + 1;
            } else {
              tramo_secuencial = false;
            }
          }

          if (
            origin.name == this.stopsList[0].name &&
            dest.name == this.stopsList[this.stopsList.length - 1].name
          )
            master_path = true;
          else master_path = false;

          let route = {
            id: i++,
            lugar_origen: origin,
            lugar_destino: dest,
            tramo: origin.city + " - " + dest.city,
            tramo_corto: origin.name + " - " + dest.name,
            tramo_extendido: tramo,
            duracion_horas: null,
            duracion_minutos: null,
            duracion: null,
            //isreservable: true,
            tiempo_espera: "00",
            tramo_secuencial: tramo_secuencial,
            master_path: master_path,
            stops: stopsTrack,
          };
          this.routesList.push(route);
        }
        // console.log(this.routesList)
      }
    },
    submit(val) {
      this.route.tour = this.routesList;
      let toursWithPrices = this.calculatePricesOutFromSecuencialTrack(
        this.route.tour
      );
      this.route.tour = toursWithPrices;
      localStorage.setItem("route", JSON.stringify(this.route));
      if (this.route.modalTour == "passangers") {
        this.$router.push(
          this.COMPANY_DOMAIN + "/admin/routes/new/modal-booking"
        );
      } else {
        this.$router.push(this.COMPANY_DOMAIN + "/admin/routes/new/packages");
      }
    },
  },
};
</script>
<style>
/*.theme--light.v-icon {
  color: #a1a9c3 ! important;
}
*/
.v-menu__content {
  z-index: 99999 !important;
}

.v-input__prepend-inner {
  margin-top: 12px !important;
}

.ap-input:hover {
  border: 1px solid #fff !important;
}

.ap-input {
  border: 1px solid #fff !important;
  border-radius: 8px !important;
  background-color: #f1f2f6 !important;
  height: 64px !important;
}
</style>

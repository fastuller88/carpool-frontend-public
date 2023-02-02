<template>
  <div id="serachSchedule">
    <div>
      <div class="container-xxl">
        <!--         <v-btn @click="publish()" color="btn-pri" dark absolute bottom right v-if="$vuetify.breakpoint.smAndDown">
         Publicar
        </v-btn> -->
        <v-container grid-list-md fill-height>
          <v-layout wrap justify-center row fill-height>
            <v-flex xs12>
              <v-slide-y-transition>
                <v-layout wrap justify-center row fill-height>
                  <v-card max-width="580" full-width class="transparent" flat>
                    <v-flex xs12 mb-3>
                      <div class="text-xs-center subhead">
                        <h1
                          class="textpres2--text font-weight-bold"
                          v-if="
                            route.modalTour == 'packages-user' ||
                              route.modalTour == 'passangers-user'
                          "
                        >
                          ¿Te gustaría decir algo más sobre tu solicitud?
                        </h1>
                        <h1 class="textpres2--text font-weight-bold" v-else>
                          ¿Te gustaría añadir algún comentario sobre tu viaje?
                        </h1>
                      </div>
                    </v-flex>
                    <v-flex xs12>
                      <v-textarea
                        height="200"
                        no-resize
                        outline
                        single-line
                        hide-details
                        v-model="route.comment"
                        :placeholder="getPlaceHolderComment"
                      ></v-textarea>
                    </v-flex>
                    <v-flex xs12 mb-3 text-xs-center mt-3>
                      <v-btn
                        v-if="!isSaved"
                        :loading="loading"
                        dark
                        color="btn-pri"
                        @click="publish()"
                        >Publicar</v-btn
                      >
                      <!-- <v-btn color="greenintense" dark fab  v-if="isSaved"> -->
                      <v-icon v-if="isSaved" size="50" color="greenintense"
                        >fas fa-check-circle</v-icon
                      >
                      <!-- </v-btn> -->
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
require("../../../../../static/css/style.css");
import * as _ from "underscore";
import { HTTP, MBOX_ACC_TOKEN, DEFAULT_LEAD } from "../../../../app.config";
import store from "../../../../store";
import axios from "axios";
var G = require("generatorics");
// const jsnx = require('jsnetworkx');
const moment = require("moment");
moment.locale("es");

export default {
  name: "create-route-comment",
  components: {},
  data() {
    return {
      COMPANY_DOMAIN: "/" + localStorage.getItem("domain"),
      isSaved: false,
      timetable: [],
      loading: false,
      route: {
        stopover: [
          {
            search: {},
            meeting: {},
          },
        ],
      },
      companyId: "",
      listTours: [],
      listUnitys: [],
      stopsList: [],
      routesList: [],
    };
  },
  filters: {},
  computed: {
    getPlaceHolderComment() {
      let textDriver =
        "Ejemplo: Te pido ser puntual con el horario para que todos lleguemos según lo planeado. Te sugerimos NO escribir números telefónicos.";
      let textUserPassanger =
        "Ejemplo: Me gustaría un viaje que salga antes del mediodía. También llevo picaditas. Te sugerimos NO escribir números telefónicos.";
      let textUserPackages =
        "¿Me das llevando? Envío algunos comestibles a mi familia. La caja no es muy grande, mide mas o menos 50x40x20cm. Estoy dispuesto a colaborar por la ayuda. La fecha y la hora pueden ser flexibles.";
      let result = "";
      switch (this.route.modalTour) {
        case "passangers-user":
          result = textUserPassanger;
          break;
        case "packages-user":
          result = textUserPackages;
          break;
        default:
          result = textDriver;
          break;
      }
      return result;
    },
  },
  beforeRouteEnter(to, from, next) {
    if (
      from.name !== "modal-booking" &&
      from.name !== "seats" &&
      from.name !== "departure-time" &&
      from.name !== "packages"
    ) {
      localStorage.setItem("route", {});
      next(
        "/" + localStorage.getItem("domain") + "/admin/routes/new/departure"
      );
    } else {
      next();
    }
  },
  watch: {
    "route.comment"(val) {
      this.route.comment = val;
      localStorage.setItem("route", JSON.stringify(this.route));
    },
  },

  created() {
    this.companyId = localStorage.getItem("companyId");
    this.cargarData();
    this.loadDataCompany();
  },
  mounted() {
    this.route = JSON.parse(localStorage.getItem("route"));
    if (!this.route.money) {
      this.loading = true;
      this.fillToursWhenNotMoney();
    }
  },
  methods: {
    checkForPhone(text) {
      let Regex = /\b[\+]?[(]?[0-9]{2,6}[)]?[-\s\.]?[-\s\/\.0-9]{3,15}\b/m;
      let tenDigits = (text.match(/\d/g) || []).length >= 10;
      return Regex.test(text) || tenDigits;
    },
    calculateTimeDeparture() {
      let paradas = this.stopsList;
      let rutas = this.routesList;
      let tiempo_acumulado_salida = 0;
      this.routesList.forEach(function(route) {
        let origenRuta = route.lugar_origen.value;
        let destinoRuta = route.lugar_destino.value;
        //calcular solo si no es la para inicial
        if (origenRuta !== paradas[0].value) {
          let tramoActual = _.find(rutas, function(ruta) {
            //econtrar solo el que tiene el origen de toda la ruta y el destino del origen que estamos buscando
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
    fillPricesDefault() {
      this.routesList = _.map(this.routesList, (tour) => {
        tour.price = 0;
        return tour;
      });
    },
    formattedTime(seconds) {
      let minutes = seconds / 60;
      let horas = (minutes / 60).toFixed();
      let durationHours = ("0" + horas).slice(-2);
      let parte_decimal = Math.round((minutes / 60 - durationHours) * 60);
      parte_decimal = parte_decimal < 0 ? 0 : parte_decimal;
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
    getRandom() {
      // this.backgroundChip = this.color[this.getRandomInt(0, this.color.length)]
      this.backgroundChip = "#fff";
    },
    getTimesFromMapbox(places, coords) {
      console.log(places, coords);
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
          let timesFromMapbox = res.data.durations;
          // console.log(timesFromMapbox);
          vm.mergeToursWithTime(timesFromMapbox);
          vm.fillPricesDefault();
          vm.route.tour = vm.routesList;
          vm.routesList = vm.route.tour;
          vm.route.tour = vm.routesList;
          localStorage.setItem("route", JSON.stringify(vm.route));
          vm.calculateTimeDeparture();
          vm.loading = false;
        })
        .catch(function(error) {
          console.log(error);
        });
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
    fillToursWhenNotMoney() {
      if (this.route.stops.length === 0) {
        this.route.stops.push(
          this.route.departure.meeting.place,
          this.route.arrival.meeting.place
        );
      }

      this.stopsList = this.route.stops;

      let coords = this.getCoordFromPlaces(this.stopsList);
      this.generateRoutes();
      this.getTimesFromMapbox(this.stopsList, coords);
    },
    parsePrice(price) {
      price = String(price);
      let modelPrices = {
        adult: { value: price, accounting: { code: "" } },
        child: { value: price, accounting: { code: "" } },
        senior: { value: price, accounting: { code: "" } },
        special: { value: price, accounting: { code: "" } },
        student: { value: price, accounting: { code: "" } },
      };

      let types = [
        {
          name: "default",
          active: true,
          description: "Ventanilla",
          types: modelPrices,
        },
        {
          name: "internet",
          active: true,
          description: "Internet",
          types: modelPrices,
        },
        {
          name: "point",
          active: false,
          description: "Puntos de venta",
          types: modelPrices,
        },
      ];

      return types;
    },
    parseTrack(tracks) {
      let newTrack = _.map(tracks, (track) => {
        track.prices = {
          _id: "edit",
          name: "default",
          isbooking: true,
          currency: this.company.currencies[0],
          types: this.parsePrice(track.price),
        };
        return track;
      });

      return newTrack;
    },
    setRoute(route) {
      const journeyCitiesStr = _.reduce(
        route.stops,
        (memo, item, idx) => {
          return memo + (idx > 0 ? " - " : "") + item.city;
        },
        ""
      );
      const journeyStr = _.reduce(
        route.stops,
        (memo, item, idx) => {
          return memo + (idx > 0 ? " - " : "") + item.value;
        },
        ""
      );
      const journeyShortStr = _.reduce(
        route.stops,
        (memo, item, idx) => {
          return memo + (idx > 0 ? " - " : "") + item.name;
        },
        ""
      );
      let journeyNameStr = _.reduce(
        route.stops,
        (memo, item, idx) => {
          return (
            memo + (idx > 0 ? "-" : "") + item.city.substr(0, 4).toUpperCase()
          );
        },
        ""
      );

      let newRoute = {
        trayecto: journeyCitiesStr,
        trayecto_extendido: journeyStr,
        trayecto_corto: journeyShortStr,
        name: journeyNameStr,
        tracks: this.parseTrack(route.tour),
        stops: route.stops,
        color: "#485665",
      };

      return newRoute;
    },
    setNewTour(route) {
      let start = moment(this.route.departureDate, "YYYY-MM-DD");
      let day = moment(start).add(0, "days");
      let horas = this.route.departureTime.split(":")[0];
      let minutos = this.route.departureTime.split(":")[1];
      let dateTi = day.add(horas, "h").add(minutos, "m");
      let unity = {
        _id: 0,
        number: "default",
        company: this.company.name,
        owner: this.company.name,
        seats: [{ floor: 1, number: this.route.seats }],
      };
      let prices = { _id: 0, name: "default" };
      let newTour = {
        date: dateTi.format(),
        shortdate: dateTi.format("YYYY-MM-DD"),
        departure: this.route.departureTime,
        lead: DEFAULT_LEAD,
        unity: unity,
        driver: this.company.name,
        overbooking: false,
        prices: prices, //este es el precio del tour y no de la ruta
        route: route,
        _id: 0,
      };
      return newTour;
    },
    save() {
      let route = this.setRoute(this.route);
      let tour = this.setNewTour(route);
      let listTour = [];
      listTour.push(tour);
      let data = {
        companyId: this.companyId,
        timetableId: this.company.timetables[0]._id,
        date: moment(this.route.departureDate, "YYYY-MM-DD").format(
          "DD-MM-YYYY"
        ),
        data: listTour,
        dataO: listTour,
        stops: this.route.stops,
        automaticBooking: this.route.automaticBooking,
        comment: this.route.comment,
        modalTour: this.route.modalTour,
        modalMeeting: this.route.modalMeeting,
        money: this.route.money,
        moneyForPackages: this.route.moneyForPackages,
        packages: this.route.packages,
      };

      // console.log(data)

      HTTP.post("admin/timetable/tour/one/insert", data)
        .then((res) => {
          if (res.status == 200) {
            let tourSaved = res.data.data[0];
            this.loading = false;
            this.isSaved = true;
            localStorage.removeItem("route");
            if (this.route.backto) {
              this.$router.replace(
                `/${localStorage.getItem(
                  "domain"
                )}/admin/successful/createtripoffer?req=${this.route.backto}`
              );
            } else {
              if (this.route.modalTour.includes("-user")) {
                this.$router.push(
                  this.COMPANY_DOMAIN +
                    "/admin/routes/new/successful?driver=false"
                );
              } else {
                this.$router.push(
                  this.COMPANY_DOMAIN + "/admin/routes/new/successful"
                );
              }
            }
            // console.log(tourSaved)
          }
        })
        .catch((err) => {
          console.log(err);
          this.$store.dispatch("emitError", err);
        });
    },

    loadDataCompany() {
      HTTP.get("admin/company/" + this.companyId)
        .then((response) => {
          let infoCompany = response.data.company;
          this.company = infoCompany;
          // this.listUnitys = company.transports;
          // console.log(this.company)
        })
        .catch((e) => {
          console.log(e);
          this.$Progress.fail();
        });
    },
    cargarData() {
      this.$Progress.start();
      HTTP.get(`/admin/timetable/find/${this.companyId}`)
        .then((response) => {
          this.timetable = response.data.data[0];
          // console.log(this.timetable)
          this.$Progress.finish();
        })
        .catch((e) => {
          console.log(e);
          this.$Progress.fail();
          this.isCompleted = true;
        });
    },
    publish() {
      let numberPhoneInText = this.checkForPhone(this.route.comment);
      if (numberPhoneInText) {
        this.$notify({
          title: "Problemas con tu comentario",
          message: "No se pueden escribir números de teléfonos",
          type: "error",
        });
      } else {
        this.loading = true;
        this.save();
      }
      // this.$router.push(this.COMPANY_DOMAIN + '/admin/routes/new/plan')
    },
  },
};
</script>
<style></style>

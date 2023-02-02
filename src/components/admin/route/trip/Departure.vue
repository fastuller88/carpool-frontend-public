<template>
  <div id="serachSchedule">
    <div>
      <div class="container-xxl">
        <v-btn
          @click="next()"
          :key="keyBtnFab"
          color="redintense"
          dark
          absolute
          bottom
          right
          fab
          v-if="$vuetify.breakpoint.smAndDown && showNext"
        >
          <v-icon>arrow_forward</v-icon>
        </v-btn>
        <v-container grid-list-md fill-height>
          <v-layout wrap justify-center row fill-height>
            <v-flex xs12>
              <v-slide-y-transition>
                <v-layout wrap justify-center row fill-height align-center>
                  <v-card width="580" class="transparent" flat>
                    <v-flex xs12>
                      <div class="text-xs-center subhead">
                        <h1
                          class="textpres2--text font-weight-bold"
                          v-if="route.modalTour == 'packages-user'"
                        >
                          ¿De qué ciudad envías?
                        </h1>
                        <h1 class="textpres2--text font-weight-bold" v-else>
                          ¿De qué ciudad sales?
                        </h1>
                      </div>
                    </v-flex>
                    <v-flex xs12>
                      <SearchPlace
                        v-model="route.departure.search.name"
                        ref="lugares"
                        @change="handleChangePlace"
                      ></SearchPlace>
                    </v-flex>
                    <v-flex
                      xs12
                      text-xs-center
                      hidden-sm-and-down
                      v-if="showNext"
                      mt-5
                    >
                      <v-btn dark color="btn-pri" @click="next()"
                        >Continuar</v-btn
                      >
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
import { MEETING_PLACE, OPTIONS_PLACES } from "../../../../app.config";
import SearchPlace from "../../../searchPlace/SearchPlace";
let neededCleanRoute = false;

export default {
  name: "create-route-departure",
  components: {
    SearchPlace,
  },
  data() {
    return {
      name: "Cuenca",
      keyBtnFab: 1,
      showNext: false,
      optionsPlaces: OPTIONS_PLACES,
      COMPANY_DOMAIN: "/" + localStorage.getItem("domain"),
      route: { departure: { search: { value: "" } } },
      keyPlace: 500,
      isVisibleAddStopOvers: false,
      schedules: [],
      isTour: false,
      route: {
        stopover: [
          {
            search: {},
            meeting: {},
          },
        ],
      },
    };
  },
  filters: {},
  computed: {},
  beforeRouteEnter(to, from, next) {
    if (
      /*from.name !== "type-tour" &&*/
      from.name !== "modal-tour-user" &&
      from.name !== "arrival" &&
      from.name !== "departure-meeting" &&
      from.name !== "modal-meeting" &&
      from.name !== "offer-trip-passenger" &&
      from.name !== "offer-trip-package"
    ) {
      /*localStorage.setItem("route", {});*/

      next(
        "/" + localStorage.getItem("domain") + "/admin/routes/new/modal-meeting"
      );
    } else {
      neededCleanRoute = from.name === "modal-meeting";
      next();
    }
  },
  watch: {},
  created() {
    console.log("route cleaned");
    this.submit();
  },
  mounted() {
    /*this.$refs.lugares.$el.focus();*/
    this.keyBtnFab++;
  },
  methods: {
    setTemplateDriver() {
      let templateRoute = {
        modalMeeting: this.$route.query.modalMeeting,
        departure: {
          search: { value: "" },
          meeting: {
            place: { name: "" },
          },
        },
        arrival: {
          search: { value: "" },
          meeting: {
            place: { name: "" },
          },
        },
        stopover: [],
        tour: [],
        stops: [],
        departureDate: "",
        departureTime: "08:00",
        seats: 3,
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
        modalTour: "driver",
        moneyForPackages: false,
        packages: {
          box: { total: 0, price: 0 },
          folder: { total: 0, price: 0 },
        },
      };

      templateRoute = JSON.stringify(templateRoute);
      localStorage.setItem("route", templateRoute);
    },
    setTemplatePassenger() {
      let templateRoute = {
        modalMeeting: this.$route.query.modalMeeting,
        departure: {
          search: { value: "" },
          meeting: {
            place: { name: "" },
          },
        },
        arrival: {
          search: { value: "" },
          meeting: {
            place: { name: "" },
          },
        },
        stopover: [],
        tour: [],
        stops: [],
        departureDate: "",
        departureTime: "08:00",
        seats: 1,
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
        modalTour: "user",
        moneyForPackages: false,
        packages: {
          box: { total: 0, price: 0 },
          folder: { total: 0, price: 0 },
        },
      };

      templateRoute = JSON.stringify(templateRoute);

      localStorage.setItem("route", templateRoute);
    },
    submit() {
      const isDriver = this.$store.state.isDriver;

      const routeLocalStorage = localStorage.getItem("route");

      let isReq = false;

      try {
        this.route = JSON.parse(routeLocalStorage);
        isReq = this.route.mode ? this.route.mode === "offer" : false;
      } catch (err) {
        this.route = {};
        isReq = false;
      }

      if (isDriver && !isReq) {
        if (neededCleanRoute) {
          this.setTemplateDriver();
        }
        const routeLocalStorage = localStorage.getItem("route");
        this.route = JSON.parse(routeLocalStorage);
        localStorage.setItem("route", JSON.stringify(this.route));
        console.log("is driver");
      }

      this.route = JSON.parse(localStorage.getItem("route"));

      this.showNext = this.route.departure.search.name ? true : false;
    },
    next() {
      console.log(this.route);
      if (MEETING_PLACE && this.route.modalMeeting === "meeting") {
        this.$router.push(
          this.COMPANY_DOMAIN + "/admin/routes/new/departure/meeting"
        );
      } else {
        this.$router.push(this.COMPANY_DOMAIN + "/admin/routes/new/arrival");
      }
    },
    setMeetingPlace(latlng) {
      let place = {};
      const actionScope = `loader`;
      var places = algoliasearch.initPlaces(null, null);
      places
        .reverse({
          aroundLatLng: latlng.lat + "," + latlng.lng,
          hitsPerPage: 1,
        })
        .then((result) => {
          // console.log(result)
          let hits = result.hits[0];
          let city = hits.city
            ? hits.city.default[0]
            : hits.locale_names.default[0];
          var direccion = {
            country: hits.country.default,
            administrative: hits.administrative ? hits.administrative[0] : "",
            county: hits.county.default ? hits.county.default[0] : "",
            city: city,
            name: hits.locale_names.default[0],
            postcode: hits.postcode ? hits.postcode[0] : "",
            isCity: hits.is_city,
          };
          direccion.name =
            direccion.city == direccion.name ? "Centro" : direccion.name;
          let name =
            direccion.country +
            ", " +
            direccion.administrative +
            ", " +
            direccion.city;
          let nom = direccion.city;
          let shortName = direccion.name + ", " + nom;
          place.city = nom;
          place.administrative = direccion.administrative;
          place.country = direccion.country;
          place.county = direccion.county;
          place.postcode = direccion.postcode;
          place.street =
            direccion.city == direccion.name ? "Centro" : direccion.name;
          place.name = shortName;
          place.latlng = latlng;
          place.description = "";
          place.label =
            place.name + ", " + place.administrative + ", " + place.country;
          place.value = place.label;
          place.type = "street";
          let defaultTz = {
            abbreviation: "ECT",
            zoneName: "America/Guayaquil",
          };
          place.timezone = defaultTz;

          this.route.departure.meeting.place = place;
          localStorage.setItem("route", JSON.stringify(this.route));
          this.$store.dispatch(`${actionScope}/hide`);
          this.$router.push(this.COMPANY_DOMAIN + "/admin/routes/new/arrival");
        });
    },
    newSetMeetingPlace(place) {
      this.route.departure.meeting.place = place;
      localStorage.setItem("route", JSON.stringify(this.route));
      this.$router.push(this.COMPANY_DOMAIN + "/admin/routes/new/arrival");
    },
    handleChangePlace(val) {
      /*console.log("este es el resultado", val)*/
      this.showNext = false;
      if (val.name) {
        try {
          this.route.departure.search = val;
          this.route.departure.meeting.place = {};
          localStorage.setItem("route", JSON.stringify(this.route));
          if (this.route.departure.search.name) {
            // console.log("cambiando de ruta")
            if (MEETING_PLACE && this.route.modalMeeting === "meeting") {
              this.$router.push(
                this.COMPANY_DOMAIN + "/admin/routes/new/departure/meeting"
              );
            } else {
              //depreacted cause algolia ends
              /*this.setMeetingPlace(val.latlng)*/
              // this is the new version after algolia end
              this.newSetMeetingPlace(val);
            }
          }
        } catch (error) {
          console.log(error);
        }
      }
    },
  },
};
</script>
<style></style>

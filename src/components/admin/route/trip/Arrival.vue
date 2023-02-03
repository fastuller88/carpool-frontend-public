<template>
  <div id="serachSchedule">
    <div>
      <div class="container-xxl">
        <v-btn
          @click="next()"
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
                          ¿A qué ciudad envías?
                        </h1>
                        <h1 class="textpres2--text font-weight-bold" v-else>
                          ¿A qué ciudad vas?
                        </h1>
                      </div>
                    </v-flex>
                    <v-flex xs12>
                      <SearchPlace
                        v-model="route.arrival.search.name"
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
import {
  OPTIONS_PLACES,
  MEETING_PLACE,
  MBOX_ACC_TOKEN,
} from "../../../../app.config";
import axios from "axios";
import SearchPlace from "../../../searchPlace/SearchPlace";

export default {
  name: "create-route-arrival",
  components: {
    SearchPlace,
  },
  data() {
    return {
      optionsPlaces: OPTIONS_PLACES,
      COMPANY_DOMAIN: "/" + localStorage.getItem("domain"),
      route: { arrival: { search: { value: "" } } },
      keyPlace: 500,
      isVisibleAddStopOvers: false,
      schedules: [],
      isTour: false,
    };
  },
  filters: {},
  computed: {},
  beforeRouteEnter(to, from, next) {
    if (
      from.name !== "departure-meeting" &&
      from.name !== "arrival-meeting" &&
      from.name !== "departure" &&
      from.name !== "stopover-list"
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
  created() {
    this.route = JSON.parse(localStorage.getItem("route"));
    this.showNext = this.route.arrival.search.name ? true : false;
  },
  mounted() {
    this.$refs.lugares.$el.focus();
  },
  methods: {
    next() {
      if (MEETING_PLACE && this.route.modalMeeting === "meeting") {
        this.$router.push(
          this.COMPANY_DOMAIN + "/admin/routes/new/arrival/meeting"
        );
      } else {
        this.$router.push(this.COMPANY_DOMAIN + "/admin/routes/new/stopover");
      }
    },
    parseCoords(place, addComma = true) {
      // console.log(addComma)
      let latlng = place.latlng;
      return latlng.lng + "," + latlng.lat + (addComma ? ";" : "");
    },
    genereateDestinations(allRoute) {
      let destinationsText = "";
      _.each(allRoute, (place, index) => {
        if (index != 0) {
          let comma = index == allRoute.length - 1 ? "" : ";";
          destinationsText += index + comma;
        }
      });

      return destinationsText;
    },
    getCoordFromPlaces(places) {
      let coordsText = "";

      _.each(places, (place, index) => {
        let addComma = index == places.length - 1 ? false : true;
        coordsText += this.parseCoords(place, addComma);
      });

      return coordsText;
    },
    reorderPlacesInRoute(places, durations) {
      durations = durations[0];

      let placesTime = _.map(places, (place, index) => {
        let parsePlace = place;
        place.duration = 0.0;

        if (index > 0) {
          // console.log(index - 1)
          // console.log(durations[index - 1])
          parsePlace.duration = durations[index - 1];
        }
        return parsePlace;
      });

      let placesOrdered = _.sortBy(placesTime, "duration");

      return placesOrdered;
    },
    createRoute() {
      const actionScope = `loader`;
      this.$store.dispatch(`${actionScope}/show`);
      let stopover = _.map(this.route.stopover, (stopover) => {
        return stopover.meeting.place;
      });

      let allRoute = [];
      allRoute.push(this.route.departure.meeting.place);

      _.each(stopover, (stop) => {
        allRoute.push(stop);
      });

      allRoute.push(this.route.arrival.meeting.place);
      let destinations = this.genereateDestinations(allRoute);

      let coords = this.getCoordFromPlaces(allRoute);
      this.generateRoute(allRoute, coords, "all", destinations);
    },
    generateRoute(places, coords, sources = "0", destinations = "1;2;3") {
      this.loading = true;
      // console.log("generate route")

      // let linkMatrix = 'https://api.mapbox.com/directions-matrix/v1/mapbox/driving/' + coords + '?access_token=' + MBOX_ACC_TOKEN

      let linkMatrix =
        "https://api.mapbox.com/directions-matrix/v1/mapbox/driving/" +
        coords +
        "?sources=" +
        sources +
        "&destinations=" +
        destinations +
        "&access_token=" +
        MBOX_ACC_TOKEN;

      let vm = this;
      axios
        .get(linkMatrix)
        .then(function(res) {
          // console.log(res);
          let routeOrder = vm.reorderPlacesInRoute(places, res.data.durations);
          vm.route.stops = routeOrder;
          // console.log(vm.route.stops);
          localStorage.setItem("route", JSON.stringify(vm.route));
          // vm.next();
          const actionScope = `loader`;
          vm.$store.dispatch(`${actionScope}/hide`);
          vm.$router.push(
            vm.COMPANY_DOMAIN + "/admin/routes/new/departure-date"
          );
        })
        .catch(function(error) {
          console.log(error);
        });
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
          this.route.arrival.meeting.place = place;
          localStorage.setItem("route", JSON.stringify(this.route));

          if (this.route.modalTour == "driver") {
            this.$store.dispatch(`${actionScope}/hide`);
            this.$router.push(
              this.COMPANY_DOMAIN + "/admin/routes/new/stopover"
            );
          } else {
            this.createRoute();
          }
        });
    },
    newSetMeetingPlace(place) {
      console.log("newSetMeetingPlace");
      this.route.arrival.meeting.place = place;
      localStorage.setItem("route", JSON.stringify(this.route));
      if (this.route.modalTour == "driver") {
        this.$router.push(this.COMPANY_DOMAIN + "/admin/routes/new/stopover");
      } else {
        this.createRoute();
      }
    },
    handleChangePlace(val) {
      this.showNext = false;
      if (val.name) {
        try {
          // console.log("val")
          // console.log(val)
          this.route.arrival.search = val;
          this.route.arrival.meeting.place = {};
          localStorage.setItem("route", JSON.stringify(this.route));
          if (MEETING_PLACE && this.route.modalMeeting === "meeting") {
            console.log("go to meeting")
            this.$router.push(
              this.COMPANY_DOMAIN + "/admin/routes/new/arrival/meeting"
            );
          } else {
            //depreacted cause algolia ends
            /*this.setMeetingPlace(val.latlng)*/
            // this is the new version after algolia end
            this.newSetMeetingPlace(val);
          }
        } catch (error) {
          console.log(error);
        }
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
  border-radius: 16px !important;
  /*background-color: #f1f2f6 ! important;*/
  background-color: rgb(237, 237, 237) !important;
  height: 64px !important;
}
</style>

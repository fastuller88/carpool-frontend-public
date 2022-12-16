<template>
  <div id="serachSchedule">
    <div>
      <div class="container-xxl">
        <v-container grid-list-md fill-height>
          <v-layout wrap justify-center row fill-height>
            <v-flex xs12>
              <v-slide-y-transition>
                <v-layout wrap justify-center row fill-height>
                  <v-btn
                    @click="createRoute()"
                    color="redintense"
                    :loading="loading"
                    dark
                    absolute
                    bottom
                    right
                    fab
                    v-if="$vuetify.breakpoint.smAndDown"
                  >
                    <v-icon>arrow_forward</v-icon>
                  </v-btn>
                  <v-card max-width="580" full-width class="transparent" flat>
                    <v-flex xs12 mb-3>
                      <div class="text-xs-center subhead">
                        <h1 class="textpres2--text font-weight-bold">
                          ¿Deseas agregar paradas intermedias que tus viajeros
                          puedan reservar?
                        </h1>
                      </div>
                    </v-flex>
                    <v-flex xs12 v-if="route.stopover.length > 0">
                      <v-list :key="keyListPlaces" subheader one-line>
                        <template v-for="(item, index) in route.stopover">
                          <v-list-tile @click="" class="py-1">
                            <v-list-tile-content v-if="item.meeting.place">
                              <v-list-tile-title
                                class="textpres--text primary--text"
                              >
                                <h4>{{ item.meeting.place.name }}</h4>
                              </v-list-tile-title>
                            </v-list-tile-content>
                            <v-list-tile-action>
                              <!-- <v-checkbox color="primary" v-model="notifications"></v-checkbox> -->
                              <v-btn
                                @click="removeStopOver(index)"
                                flat
                                icon
                                color="gris4"
                              >
                                <svg
                                  viewBox="0 0 24 24"
                                  xmlns="http://www.w3.org/2000/svg"
                                  class="kirk-icon sc-bZQynM fUhqYW"
                                  width="18"
                                  height="18"
                                  aria-hidden="true"
                                >
                                  <path
                                    d="M19 5L5 19M19 19L5 5"
                                    fill="none"
                                    stroke="#708C91"
                                    stroke-width="2"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    stroke-miterlimit="10"
                                  ></path>
                                </svg>
                              </v-btn>
                            </v-list-tile-action>
                          </v-list-tile>
                          <v-divider></v-divider>
                        </template>
                      </v-list>
                    </v-flex>
                    <v-flex xs12 mb-3 text-xs-left>
                      <v-btn
                        block
                        large
                        flat
                        color="bluelight"
                        @click="gotoAddCity()"
                        ><span class="text-xs-left font-weight-bold"
                          >Agregar ciudad</span
                        ></v-btn
                      >
                    </v-flex>
                    <v-flex xs12 mb-3 text-xs-center hidden-sm-and-down>
                      <v-btn
                        :loading="loading"
                        dark
                        class="btn-pri"
                        @click="createRoute()"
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
import axios from "axios";
import { MBOX_ACC_TOKEN } from "../../../../app.config";

export default {
  name: "create-route-arrival",
  components: {},
  data() {
    return {
      loading: false,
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
    };
  },
  filters: {},
  computed: {},
  beforeRouteEnter(to, from, next) {
    if (
      from.name !== "arrival-meeting" &&
      from.name !== "stopover-add" &&
      from.name !== "stopover-meeting" &&
      from.name !== "plan-route" &&
      from.name !== "departure-date" &&
      from.name !== "arrival"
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
  },
  methods: {
    parseCoords(place, addComma = true) {
      // console.log(addComma)
      let latlng = place.latlng;
      return latlng.lng + "," + latlng.lat + (addComma ? ";" : "");
    },
    removeStopOver(index) {
      this.route.stopover.splice(index, 1);
      localStorage.setItem("route", JSON.stringify(this.route));
      this.keyListPlaces++;
    },
    gotoAddCity() {
      this.$router.push(this.COMPANY_DOMAIN + "/admin/routes/new/stopover/add");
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

      console.log(allRoute);
      let coords = this.getCoordFromPlaces(allRoute);
      console.log(coords);
      this.generateRoute(allRoute, coords, "all", destinations);
    },
    generateRoute(places, coords, sources = "0", destinations = "1;2;3") {
      console.log("generating route");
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
          vm.loading = false;
          vm.next();
        })
        .catch(function(error) {
          console.log(error);
        });
    },
    next() {
      localStorage.setItem("route", JSON.stringify(this.route));
      if (this.route.stopover.length > 0) {
        this.$router.push(this.COMPANY_DOMAIN + "/admin/routes/new/plan");
      } else {
        this.$router.push(
          this.COMPANY_DOMAIN + "/admin/routes/new/departure-date"
        );
      }
    },
  },
};
</script>
<style scoped>
.v-menu__content {
  z-index: 99999 !important;
}

.v-btn--bottom.v-btn--absolute {
  bottom: 30px !important;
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
  background-color: rgb(237, 237, 237) !important;
  height: 64px !important;
}

.theme--light.v-divider {
  /*border-color: rgba(0,0,0,0.09) !important;*/
  background-color: rgb(237, 237, 237, 0.09) !important;
}
</style>

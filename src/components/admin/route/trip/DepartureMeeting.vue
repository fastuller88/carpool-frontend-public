<template>
  <div id="serachSchedule">
    <div>
      <div class="container-xxl">
        <v-container grid-list-md fill-height class="px-0">
          <v-layout wrap justify-center row fill-height>
            <v-flex xs12>
              <v-slide-y-transition>
                <v-layout wrap justify-center row fill-height>
                  <v-card class="transparent" flat>
                    <v-layout wrap justify-center row>
                      <v-flex xs12 md6>
                        <v-layout wrap justify-center row class="pb-0 mb-0">
                          <v-flex x12 v-if="showTitle">
                            <div class="text-xs-center">
                              <h1 class="textpres2--text font-weight-bold">
                                ¿Dónde recogerás a tus viajeros?
                              </h1>
                            </div>
                          </v-flex>
                          <!--                           <v-flex x12 hidden-sm-and-down px-5 v-if="!route.departure.meeting.place.name" pb-3>
                            <v-alert outline color="bluelight" icon="info" value="true">
                              <span class="subheading">
                                <strong>Click en el mapa</strong> para ubicar el lugar de encuentro
                              </span>
                            </v-alert>
                          </v-flex> -->
                          <v-flex xs12 text-xs-center px-3>
                            <v-layout row wrap align-center justify-center>
                              <v-flex
                                xs12
                                v-if="route.departure.meeting.place.street"
                                class="text-truncate"
                              >
                                <v-list one-line dense>
                                  <template>
                                    <v-list-tile>
                                      <v-list-tile-content class="text-xs-left">
                                        <v-list-tile-title
                                          class="textpres2--text text-xs-left"
                                          style="display:block; max-width:250px; word-wrap:break-word;"
                                        >
                                          <h2 class="text-truncate">
                                            {{
                                              route.departure.meeting.place.city
                                            }}
                                          </h2>
                                        </v-list-tile-title>
                                        <v-list-tile-sub-title
                                          class="textpres3--text"
                                        >
                                          <h3 class="font-weight-regular">
                                            {{
                                              route.departure.meeting.place
                                                .street
                                            }}
                                          </h3>
                                        </v-list-tile-sub-title>
                                      </v-list-tile-content>
                                    </v-list-tile>
                                  </template>
                                </v-list>
                              </v-flex>
                              <v-flex xs12 v-else>
                                <v-list one-line dense>
                                  <template>
                                    <v-list-tile>
                                      <v-list-tile-content class="text-xs-left">
                                        <v-list-tile-title
                                          class="textpres2--text text-xs-left"
                                          style="display:block; max-width:250px; word-wrap:break-word;"
                                        >
                                          <span class="textpres3--text"
                                            >Cargando...</span
                                          >
                                        </v-list-tile-title>
                                        <v-list-tile-sub-title
                                          class="textpres3--text"
                                        >
                                        </v-list-tile-sub-title>
                                      </v-list-tile-content>
                                    </v-list-tile>
                                  </template>
                                </v-list>
                              </v-flex>
                            </v-layout>
                          </v-flex>
                          <v-flex xs12 text-xs-center hidden-sm-and-down mt-5>
                            <v-btn
                              :loading="loading"
                              class="btn-pri"
                              dark
                              v-if="route.departure.meeting.place.name"
                              @click="submit()"
                              >Continuar</v-btn
                            >
                          </v-flex>
                        </v-layout>
                      </v-flex>
                      <v-flex xs12 md6 @click="clickInMap()">
                        <Map
                          who="departure"
                          ref="mapRoute"
                          @next="submit()"
                          :coords="coords"
                          @setPlace="setPlace($event)"
                          @mapIsLoadig="mapIsLoadig($emit)"
                        ></Map>
                      </v-flex>
                    </v-layout>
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

import Map from "./Map";

export default {
  name: "create-route",
  components: {
    Map,
  },
  data() {
    return {
      loading: false,
      showTitle: true,
      mapIsLoaded: false,
      keyAddress: 9999,
      coords: null,
      COMPANY_DOMAIN: "/" + localStorage.getItem("domain"),
      route: {
        departure: {
          search: { value: "" },
          meeting: {
            place: { name: "" },
          },
        },
      },
      isVisibleAddStopOvers: false,
      schedules: [],
      isTour: false,
    };
  },
  filters: {},
  computed: {},
  beforeRouteEnter(to, from, next) {
    console.log(from.name);
    if (from.name !== "departure" && from.name !== "arrival") {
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
    // this.showTitle = this.route.departure.meeting.place.name && this.$vuetify.breakpoint.xsOnly ? false : true;
    this.coords = this.route.departure.meeting.place.city
      ? [
          this.route.departure.meeting.place.latlng.lng,
          this.route.departure.meeting.place.latlng.lat,
        ]
      : [
          this.route.departure.search.latlng.lng,
          this.route.departure.search.latlng.lat,
        ];
  },
  mounted() {},
  methods: {
    clickInMap() {
      this.loading = true;
      // dispatch('loading/show');
      // const actionScope = `loader`;
      // this.$store.dispatch(`${actionScope}/show`);
      if (this.$vuetify.breakpoint.xsOnly) {
        this.showTitle = false;
        // this.$refs.mapRoute.resize();
      } else {
        this.showTitle = true;
      }
    },
    mapIsLoadig(val) {
      this.mapIsLoaded = val;
      console.log(val);
      if (val) {
        // this.$refs.mapRoute.updateLocationToMap(false, this.route.departure.search);
        if (this.route.departure.meeting.place.city) {
          this.$refs.mapRoute.addMark(
            true,
            this.route.departure.meeting.place,
            false
          );
        }
      }
    },
    submit() {
      this.$router.push(this.COMPANY_DOMAIN + "/admin/routes/new/arrival");
    },
    setPlace(val) {
      if (val) {
        this.route.departure.meeting.place = val;
        localStorage.setItem("route", JSON.stringify(this.route));
        this.loading = false;
        this.keyAddress++;
      }
    },
  },
};
</script>
<style>

</style>

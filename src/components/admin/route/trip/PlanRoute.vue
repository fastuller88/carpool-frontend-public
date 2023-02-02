<template>
  <div id="serachSchedule">
    <div>
      <div class="container-xxl">
        <v-btn
          @click="gotoDepartureDate()"
          color="redintense"
          dark
          absolute
          bottom
          right
          fab
          v-if="$vuetify.breakpoint.smAndDown && route.stops.length > 0"
        >
          <v-icon>arrow_forward</v-icon>
        </v-btn>
        <v-container grid-list-md fill-height>
          <v-layout wrap justify-center row fill-height>
            <v-flex xs12>
              <v-slide-y-transition>
                <v-layout wrap justify-center row fill-height>
                  <v-card width="650" class="transparent" flat>
                    <v-flex xs12>
                      <div class="text-xs-center subhead">
                        <h1 class="textpres2--text font-weight-bold">
                          Estos son los lugares de tu viaje
                        </h1>
                      </div>
                    </v-flex>
                    <v-flex xs12 v-if="route.stops.length > 0">
                      <VerticalRouteEditing
                        :route="route.stops"
                      ></VerticalRouteEditing>
                    </v-flex>
                    <v-flex xs12 v-else text-xs-center>
                      <v-progress-circular
                        :size="50"
                        color="greenintense"
                        indeterminate
                      ></v-progress-circular>
                    </v-flex>
                    <v-flex
                      xs12
                      text-xs-center
                      v-if="route.stops.length > 0"
                      hidden-sm-and-down
                    >
                      <v-btn dark color="btn-pri" @click="gotoDepartureDate()"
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
import axios from "axios";
require("../../../../../static/css/style.css");
import * as _ from "underscore";
import VerticalRouteEditing from "../../../myComponents/VerticalRouteEditing";

import store from "../../../../store";

export default {
  name: "create-route-arrival",
  components: {
    VerticalRouteEditing,
  },
  data() {
    return {
      routeOrder: {},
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
      from.name !== "stopover-list" &&
      from.name !== "departure-date" &&
      from.name !== "plan-route-map"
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
    gotoDepartureDate() {
      // this.route.stops = this.routeOrder;
      localStorage.setItem("route", JSON.stringify(this.route));
      this.$router.push(
        this.COMPANY_DOMAIN + "/admin/routes/new/departure-date"
      );
    },
  },
};
</script>
<style>
.v-btn--bottom.v-btn--absolute {
  bottom: 30px !important;
}
</style>

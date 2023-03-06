<template>
  <div id="serachSchedule">
    <div>
      <div class="container-xxl">
        <v-btn
          @click="submit()"
          color="redintense"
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
                        <h1
                          class="textpres2--text font-weight-bold"
                          v-if="route.modalTour == 'passangers-user'"
                        >
                          ¿Cuántos asientos necesitas?
                        </h1>
                        <h1 class="textpres2--text font-weight-bold" v-else>
                          ¿Cuántos asientos tienes disponibles?
                        </h1>
                        <br />
                      </div>
                    </v-flex>
                    <v-flex xs12>
                      <AmountSeats
                        :key="keySeats"
                        v-model="seats"
                      ></AmountSeats>
                    </v-flex>
                    <v-flex xs12 text-xs-center mt-3 hidden-sm-and-down>
                      <v-btn dark color="btn-pri" @click="submit()"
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
import {
  HTTP,
  PLACES_ALGOLIA_TOKEN,
  PLACES_ALGOLIA_API_ID,
  MBOX_ACC_TOKEN,
  OPTIONS_PLACES,
} from "../../../../app.config";
import store from "../../../../store";
import AmountSeats from "../../../myComponents/AmountSeats";

export default {
  name: "create-route-arrival",
  components: {
    AmountSeats,
  },
  data() {
    return {
      keySeats: 500,
      seats: 3,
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
      isVisibleAddStopOvers: false,
      schedules: [],
      isTour: false,
    };
  },
  filters: {},
  computed: {},
  beforeRouteEnter(to, from, next) {
    if (
      from.name !== "modal-tour" &&
      from.name !== "modal-payment" &&
      from.name !== "prices" &&
      from.name !== "departure-time" &&
      from.name !== "comment-trip"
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
    seats(val) {
      // console.log(val)
      this.route.seats = val;
      localStorage.setItem("route", JSON.stringify(this.route));
    },
  },
  created() {},
  mounted() {
    this.route = JSON.parse(localStorage.getItem("route"));
    this.seats = this.route.seats;
    this.keySeats++;
  },
  methods: {
    submit() {
      // console.log(this.departureTime)
      // this.$router.push(this.COMPANY_DOMAIN + '/admin/routes/new/modal-payment')
      this.route.money = this.route.modalTour.includes("-user") ? null : true;
      localStorage.setItem("route", JSON.stringify(this.route));
      if (this.route.modalTour.includes("-user")) {
        this.$router.push(this.COMPANY_DOMAIN + "/admin/routes/new/comment");
      } else {
        this.$router.push(this.COMPANY_DOMAIN + "/admin/routes/new/prices");
      }
    },
  },
};
</script>
<style></style>

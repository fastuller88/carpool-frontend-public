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
                    <v-flex xs12 v-show="showText">
                      <div class="text-xs-center subhead">
                        <h1 class="textpres2--text font-weight-bold">
                          ¿Cuál es la hora de partida?
                        </h1>
                        <br />
                      </div>
                    </v-flex>
                    <v-flex xs12>
                      <TimeForPhones
                        :date="route.departureDate"
                        :key="keyTime"
                        v-model="timeDeparture"
                        @openDialog="openDialog"
                      ></TimeForPhones>
                    </v-flex>
                    <v-flex
                      xs12
                      text-xs-center
                      v-show="showText"
                      hidden-sm-and-down
                    >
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
require("../../../../../static/css/style.css");
import * as _ from "underscore";
import {
  OPTIONS_PLACES,
} from "../../../../app.config";
import TimeForPhones from "../../../myComponents/TimeForPhones";

export default {
  name: "create-route-arrival",
  components: {
    TimeForPhones,
  },
  data() {
    return {
      showText: true,
      timeDeparture: "08:00",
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
      keyTime: 500,
      isVisibleAddStopOvers: false,
      schedules: [],
      isTour: false,
    };
  },
  filters: {},
  computed: {},
  beforeRouteEnter(to, from, next) {
    if (
      from.name !== "departure-date" &&
      from.name !== "modal-tour" &&
      from.name !== "packages" &&
      from.name !== "comment-trip" &&
      from.name !== "search" &&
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
  watch: {
    timeDeparture(val) {
      this.route.departureTime = val;
      localStorage.setItem("route", JSON.stringify(this.route));
    },
  },
  created() {},
  mounted() {
    this.route = JSON.parse(localStorage.getItem("route"));
    this.timeDeparture = this.route.departureTime;
    this.keyTime++;
  },
  methods: {
    openDialog(val) {
      // console.log(val)
      this.showText = !val;
    },
    submit() {
      // console.log(this.departureTime)
      let modalTour = this.route.modalTour;
      if (modalTour == "passangers-user") {
        /*this.$router.push(this.COMPANY_DOMAIN + "/admin/routes/new/seats");*/
        this.$router.push(this.COMPANY_DOMAIN + "/admin/routes/new/comment");
      } else if (modalTour == "packages-user") {
        /*this.$router.push(this.COMPANY_DOMAIN + "/admin/routes/new/packages");*/
        this.$router.push(this.COMPANY_DOMAIN + "/admin/routes/new/comment");
      } else {
        this.$router.push(this.COMPANY_DOMAIN + "/admin/routes/new/modal-tour");
      }
    },
  },
};
</script>
<style></style>

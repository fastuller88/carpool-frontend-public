<template>
  <div id="serachSchedule">
    <div>
      <div class="container-xxl">
        <v-container grid-list-md fill-height>
          <v-layout wrap justify-center row fill-height>
            <v-flex xs12>
              <v-slide-y-transition>
                <v-layout wrap justify-center row fill-height align-center>
                  <v-flex xs12 text-center>
                    <v-layout row wrap justify-center fill-height align-center>
                      <v-card max-width="580" class="transparent" flat>
                        <v-layout row wrap>
                          <!--
                          <v-flex xs12 class="text-xs-center">
                            <span class="grey--text"
                              >¿No has encontrado el viaje que buscas?. No te
                              preocupes, publica lo que necesitas y te
                              ayudaremos con tu solicitud.</span
                            >
                          </v-flex>
                          -->
                          <v-flex xs12 class="text-xs-center subhead">
                            <h1 class="textpres2--text font-weight-bold">
                             Solicitar 
                            </h1>
                            <br />
                          </v-flex>

                          <v-flex xs12>
                            <v-list two-line>
                              <template>
                                <v-list-tile @click="submit('passangers-user')">
                                  <v-list-tile-content class="text-xs-left">
                                    <v-list-tile-title
                                      class="textpres2--text text-xs-left"
                                    >
                                      <h4>Asientos</h4>
                                    </v-list-tile-title>
                                  </v-list-tile-content>
                                  <v-list-tile-action>
                                    <v-icon color="textpres3"
                                      >fas fa-angle-right</v-icon
                                    >
                                  </v-list-tile-action>
                                </v-list-tile>
                                <v-list-tile @click="submit('packages-user')">
                                  <v-list-tile-content class="text-xs-left">
                                    <v-list-tile-title
                                      class="textpres2--text text-xs-left"
                                    >
                                      <h4>Enviar encomienda</h4>
                                    </v-list-tile-title>
                                  </v-list-tile-content>
                                  <v-list-tile-action>
                                    <v-icon color="textpres3"
                                      >fas fa-angle-right</v-icon
                                    >
                                  </v-list-tile-action>
                                </v-list-tile>
                              </template>
                            </v-list>
                          </v-flex>
                        </v-layout>
                      </v-card>
                    </v-layout>
                  </v-flex>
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
import { HTTP } from "../../../../app.config";
import store from "../../../../store";

export default {
  name: "create-route-modal-tour-user",
  components: {},
  data() {
    return {
      typeTrip: "",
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
    };
  },
  beforeRouteEnter(to, from, next) {
    /*if (*/
    /*from.name !== "type-tour" &&*/
    /*from.name !== "departure" &&*/
    /*from.name !== "home" &&*/
    /*from.name !== "search"*/
    /*) {*/
    /*localStorage.setItem("route", {});*/
    /*next(*/
    /*"/" + localStorage.getItem("domain") +*/
    /*"/admin/routes/new/modal-tour-user"*/
    /*);*/
    /*} else {*/
    /*if (from.name == "home" || from.name == "search") {*/
    let templateRoute = {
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
    /*}*/
    next();
    /*}*/
  },
  filters: {},
  computed: {},

  watch: {},
  created() {},
  mounted() {
    this.route = JSON.parse(localStorage.getItem("route"));
    this.typeTrip = this.route.typeTrip;
  },
  methods: {
    submit(val) {
      this.route.modalTour = val;
      localStorage.setItem("route", JSON.stringify(this.route));
      this.$router.push(this.COMPANY_DOMAIN + "/admin/routes/new/departure");
    },
  },
};
</script>
<style></style>

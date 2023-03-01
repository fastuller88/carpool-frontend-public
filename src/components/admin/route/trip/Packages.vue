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
                    <v-layout wrap justify-center row fill-height>
                      <v-flex xs12>
                        <div class="text-xs-center subhead">
                          <h1
                            class="textpres2--text font-weight-bold"
                            v-if="route.modalTour == 'packages-user'"
                          >
                            ¿Cuántas encomiendas envías?
                          </h1>
                          <h1 class="textpres2--text font-weight-bold" v-else>
                            ¿Cuántas encomiendas llevarás?
                          </h1>
                        </div>
                      </v-flex>
                      <v-flex xs12 text-xs-left>
                        <!-- <v-icon large color="bluelight">fas fa-box</v-icon> -->
                        <h2 class="textpres2--text px-2 font-weight-black">
                          Paquetes
                        </h2>
                      </v-flex>
                      <v-flex xs12>
                        <AmountPackages
                          :key="keySeats"
                          v-model="packages.box.total"
                        ></AmountPackages>
                      </v-flex>
                      <v-flex xs12 text-xs-left>
                        <!-- <v-icon large color="textpres2">fas fa-envelope</v-icon> -->
                        <h2 class="textpres2--text px-2 font-weight-black">
                          Sobres
                        </h2>
                      </v-flex>
                      <v-flex xs12>
                        <AmountPackages
                          :key="keySeats"
                          v-model="packages.folder.total"
                        ></AmountPackages>
                      </v-flex>
                      <v-flex xs12 text-xs-center mt-3 hidden-sm-and-down>
                        <v-btn dark color="btn-pri" @click="submit()"
                          >Continuar</v-btn
                        >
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
import AmountPackages from "../../../myComponents/AmountPackages";

export default {
  name: "tour-package",
  components: {
    AmountPackages,
  },
  data() {
    return {
      keySeats: 500,
      packages: { box: { total: 0, price: 0 }, folder: { total: 0, price: 0 } },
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
      from.name !== "modal-payment-packages" &&
      from.name !== "prices" &&
      from.name !== "package-prices" &&
      from.name !== "modal-payment" &&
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
    "packages.box.total"(val) {
      console.log(val);
      this.route.packages.box.total = val;
      localStorage.setItem("route", JSON.stringify(this.route));
    },
    "packages.folder.total"(val) {
      console.log(val);
      this.route.packages.folder.total = val;
      localStorage.setItem("route", JSON.stringify(this.route));
    },
  },
  created() {},
  mounted() {
    this.route = JSON.parse(localStorage.getItem("route"));
    this.packages = this.route.packages;
    this.keySeats++;
  },
  methods: {
    submit() {
      this.route.moneyForPackages = this.route.modalTour.includes("-user")
        ? null
        : true;
      if (this.route.modalTour.includes("-user")) {
        this.$router.push(this.COMPANY_DOMAIN + "/admin/routes/new/comment");
      } else {
        this.$router.push(
          this.COMPANY_DOMAIN + "/admin/routes/new/package-prices"
        );
      }

      // this.$router.push(this.COMPANY_DOMAIN + '/admin/routes/new/modal-payment-packages')
    },
  },
};
</script>
<style></style>

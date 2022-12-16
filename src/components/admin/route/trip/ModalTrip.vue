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
                    <v-layout
                      row
                      wrap
                      justify-center
                      row
                      fill-height
                      align-center
                    >
                      <v-card max-width="580" class="transparent" flat>
                        <v-layout row wrap>
                          <v-flex xs12 class="text-xs-center subhead" mt-3>
                            <h1 class="textpres2--text font-weight-bold">
                              ¿Qué llevas?
                            </h1>
                            <br />
                          </v-flex>
                          <v-flex xs12>
                            <v-list two-line>
                              <template>
                                <!--                                 <v-flex xs12>
                                  <v-divider></v-divider>
                                </v-flex> -->
                                <v-list-tile @click="submit('passangers')">
                                  <v-list-tile-content class="text-xs-left">
                                    <v-list-tile-title
                                      class="textpres2--text text-xs-left"
                                    >
                                      <h4>Viajeros</h4>
                                    </v-list-tile-title>
                                  </v-list-tile-content>
                                  <v-list-tile-action>
                                    <v-icon color="textpres3"
                                      >fas fa-angle-right</v-icon
                                    >
                                  </v-list-tile-action>
                                </v-list-tile>
                                <v-list-tile @click="submit('packages')">
                                  <v-list-tile-content class="text-xs-left">
                                    <v-list-tile-title
                                      class="textpres2--text text-xs-left"
                                    >
                                      <h4>Encomiendas</h4>
                                    </v-list-tile-title>
                                  </v-list-tile-content>
                                  <v-list-tile-action>
                                    <v-icon color="textpres3"
                                      >fas fa-angle-right</v-icon
                                    >
                                  </v-list-tile-action>
                                </v-list-tile>
                                <v-list-tile
                                  @click="submit('passangers-packages')"
                                >
                                  <v-list-tile-content class="text-xs-left">
                                    <v-list-tile-title
                                      class="textpres2--text text-xs-left"
                                    >
                                      <h4>Viajeros y encomiendas</h4>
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
require("../../../../../static/css/style.css");
import * as _ from "underscore";

export default {
  name: "create-route-arrival",
  components: {},
  data() {
    return {
      keySeats: 500,
      modalTour: "",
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
      isVisibleAddStopOvers: false,
      schedules: [],
      isTour: false,
    };
  },
  filters: {},
  computed: {},
  beforeRouteEnter(to, from, next) {
    if (
      from.name !== "departure-time" &&
      from.name !== "seats" &&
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
    modalTour(val) {
      // console.log(val)
    },
  },
  created() {},
  mounted() {
    this.route = JSON.parse(localStorage.getItem("route"));
    this.modalTour = this.route.modalTour;
  },
  methods: {
    submit(val) {
      if (val == "passangers") {
        this.modalTour = "passangers";
        this.$router.push(this.COMPANY_DOMAIN + "/admin/routes/new/seats");
      } else if (val == "packages") {
        this.modalTour = "packages";
        this.$router.push(this.COMPANY_DOMAIN + "/admin/routes/new/packages");
      } else {
        this.modalTour = "passangers-packages";
        this.$router.push(this.COMPANY_DOMAIN + "/admin/routes/new/seats");
      }

      this.route.modalTour = this.modalTour;
      localStorage.setItem("route", JSON.stringify(this.route));

      console.log(this.modalTour);
    },
  },
};
</script>
<style>
.button-option {
  color: #000 !important;
  text-transform: uppercase !important;
  font-size: 14px !important;
  font-weight: bold !important;
  letter-spacing: 0.4px !important;
  line-height: 1 !important;
  padding: 14px 20px 10px !important;
  display: inline-block !important;
  border: 1px solid #0ebee3 !important;
  text-align: center !important;
  border-radius: 20px !important;
  margin-right: 10px !important;
  margin-bottom: 10px !important;
  cursor: pointer !important;
  z-index: 1 !important;
  background-color: #fff !important;
  /*background-color: #0EBEE3 ! important;*/
}
</style>

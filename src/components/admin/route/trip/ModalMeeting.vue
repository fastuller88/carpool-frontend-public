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
                          <v-flex xs12 class="text-xs-center subhead" mt-3>
                            <h1 class="textpres2--text font-weight-bold">
                              ¿Dónde recogerás a tus pasajeros?
                            </h1>
                            <br />
                          </v-flex>
                          <v-flex xs12>
                            <v-list two-line>
                              <template>
                                <!--                                 <v-flex xs12>
                                  <v-divider></v-divider>
                                </v-flex> -->
                                <v-list-tile
                                  @click="submitModalMeeting('door')"
                                >
                                  <v-list-tile-content class="text-xs-left">
                                    <v-list-tile-title
                                      class="textpres2--text text-xs-left"
                                    >
                                      <h4>Puerta a puerta</h4>
                                    </v-list-tile-title>
                                  </v-list-tile-content>
                                  <v-list-tile-action>
                                    <v-icon color="textpres3"
                                      >fas fa-angle-right</v-icon
                                    >
                                  </v-list-tile-action>
                                </v-list-tile>
                                <v-list-tile
                                  @click="submitModalMeeting('meeting')"
                                >
                                  <v-list-tile-content class="text-xs-left">
                                    <v-list-tile-title
                                      class="textpres2--text text-xs-left"
                                    >
                                      <h4>Punto de encuentro</h4>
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
import store from "../../../../store";

export default {
  name: "create-route-arrival",
  components: {},
  data() {
    return {
      keySeats: 500,
      modalTour: "",
      modalMeeting: "door",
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
    if (store.state.isDriver) {
      next();
    } else {
      next(`/account/change-modal-user?page=${to.path}`);
    }
    /*localStorage.setItem("route", {});*/
    /*if (*/
    /*from.name !== "type-tour" &&*/
    /*from.name !== "modal-tour-user" &&*/
    /*from.name !== "arrival" &&*/
    /*from.name !== "offer-trip-passenger" &&*/
    /*from.name !== "offer-trip-package"*/
    /*) {*/
    /*localStorage.setItem("route", {});*/
    /*} */
  },
  watch: {},
  created() {},
  mounted() {},
  methods: {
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
        console.log("route cleaned");
        this.setTemplateDriver();
        const routeLocalStorage = localStorage.getItem("route");
        this.route = JSON.parse(routeLocalStorage);
        localStorage.setItem("route", JSON.stringify(this.route));
        console.log("is driver");
      }

      this.route = JSON.parse(localStorage.getItem("route"));

      if (isReq) {
        this.route.modalMeeting = this.modalMeeting;
        localStorage.setItem("route", JSON.stringify(this.route));
      }

      console.log(this.route);
    },
    setTemplateDriver() {
      let templateRoute = {
        modalMeeting: this.modalMeeting,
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
    submitModalMeeting(val) {
      this.modalMeeting = val;
      console.log("modal meeting", this.modalMeeting);
      this.submit();
      this.$router.push(
        this.COMPANY_DOMAIN + "/admin/routes/new/departure?modalMeeting=" + val
      );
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

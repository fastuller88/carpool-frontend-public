<template>
  <v-layout align-center row wrap class="my-3 mx-2">
    <v-flex xs12 class="pa-0 ma-0 primary2">
      <v-progress-linear
        background-color="primary2"
        :indeterminate="true"
        color="greenintense"
        height="4"
        value="15"
      ></v-progress-linear>
      <v-list class="primary2">
        <template>
          <v-list-tile @click="gotoReservation">
            <v-list-tile-content class="text-xs-left">
              <span class="secondary--text">
                Tu viaje
                {{ tour.route.stops[0].city }} -
                {{ tour.route.stops[tour.route.stops.length - 1].city }}
                <br />
                {{ convertDate(tour.date) }} a las
                {{ tour.departure }}
              </span>
            </v-list-tile-content>
            <v-spacer></v-spacer>
            <v-list-tile-action>
              <svg
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
                class="kirk-icon sc-bZQynM fUhqYW"
                width="24"
                height="24"
                aria-hidden="true"
              >
                <polyline
                  fill="none"
                  stroke="#0a3741"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-miterlimit="10"
                  points="9 18 15 12 9 6"
                ></polyline>
              </svg>
            </v-list-tile-action>
          </v-list-tile>
        </template>
      </v-list>
    </v-flex>
  </v-layout>
</template>

<script>
import { HTTP } from "../app.config";
import VerticalTimeLine from "./myComponents/VerticalTimeLine";
import moment from "moment";
moment.locale("es");
export default {
  name: "my-next-trip-confrim",
  components: {
    VerticalTimeLine,
  },
  data() {
    return {
      tour: {},
    };
  },
  watch: {},
  computed: {},
  methods: {
    convertDate(date) {
      return moment(date).format("ddd DD MMM");
    },
    gotoReservation() {},
    getNextReservation() {
      let companyId = localStorage.getItem("companyId");
      let data = {
        companyId: companyId,
        active: false,
        cancelled: true,
      };
      HTTP.post("schedule/find/tours/filter", data)
        .then((response) => {
          this.tour = response.data[0];
        })
        .catch((e) => {
          console.log(e);
          this.isCompleted = true;
        });
    },
  },
  created: function() {
    this.getNextReservation();
  },
};
</script>

<style scoped>
.radius-15 {
  border-radius: 4px !important;
  margin-top: 3px !important;
}

.v-progress-linear {
  margin: 0px !important;
}
</style>

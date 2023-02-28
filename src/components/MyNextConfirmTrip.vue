<template>
  <router-link :to="link" class="third--text text-why" v-if="tour._id">
    <v-layout row wrap>
      <v-flex xs12>
        <v-layout align-center row wrap class="primary2 secondary--text">
          <v-flex xs12 class="pa-0 ma-0">
            <v-progress-linear
              background-color="primary2"
              :indeterminate="false"
              :color="status.class"
              height="5"
              value="100"
            ></v-progress-linear>
          </v-flex>
          <v-flex xs11>
            <v-layout row wrap pa-2>
              <v-flex xs12>
                <v-layout>
                  <v-flex xs12 class="text-xs-right">
                    <v-layout row wrap aling-center>
                      <v-icon small :color="status.class" class="mr-2">{{
                        tour.cancelled ? "fas fa-ban" : "circle"
                      }}</v-icon
                      ><span :class="status.class + '--text body-2'">{{
                        status.text
                      }}</span>
                    </v-layout>
                  </v-flex>
                </v-layout>
                <span class="text-truncate">
                  {{ tour.reservationData.origin }} -
                  {{ tour.reservationData.arrival }}
                </span>
                <br />
                <span>
                  {{ convertDate(tour.reservationData.departure) }} a las
                  {{ tour.reservationData.departureTime }}
                </span>
              </v-flex>
            </v-layout>
          </v-flex>
          <v-flex xs1 v-if="showArrow">
            <v-layout align-center justify-center row fill-height>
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
            </v-layout>
          </v-flex>
        </v-layout>
      </v-flex>
    </v-layout>
  </router-link>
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
      message: {},
      classBox: "greenintense",
      showArrow: false,
      link: undefined,
      status: {
        text: "",
        class: "",
      },
    };
  },
  watch: {},
  computed: {},
  methods: {
    convertDate(date) {
      return moment(date).format("ddd DD MMM");
    },
    getNextReservation() {
      let companyId = localStorage.getItem("companyId");

      let data = {
        companyId: companyId,
      };

      HTTP.post("tour/nextbookedtour", data)
        .then((response) => {
          this.tour = response.data;
          console.log("nextbookedtour", this.tour);
          if (this.tour._id) {
            this.link =
              "/booking/find/" +
              this.tour.seats.booking_tracks.id_booking +
              "/none";
            /*this.tour.cancelled = false;*/

            const bkt = this.tour.seats.booking_tracks;

            if (!this.tour.cancelled && bkt.req_status === "sent") {
              this.status = {
                text: "Esperando aceptación del conductor",
                class: "userLevel2",
              };
            }

            if (!this.tour.cancelled && bkt.req_status === "reject") {
              this.status = {
                text: "Solicitud rechazada",
                class: "textredintense",
              };
            }

            if (!this.tour.cancelled && bkt.req_status === "ok") {
              this.status = {
                text: "Confirmado",
                class: "textgreen",
              };

              this.showArrow = true;
            }

            if (this.tour.cancelled) {
              this.link = "/";
              this.status = {
                text: "Cancelado",
                class: "textredintense",
              };
            }
          }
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

a {
  text-decoration-line: none;
}
</style>

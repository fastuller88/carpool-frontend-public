<template>
  <v-layout row wrap>
    <v-flex xs12>
      <v-flex xs12 v-if="isLoadingNextTours" text-xs-center>
        <v-progress-circular
          :size="50"
          color="textgreen"
          indeterminate
        ></v-progress-circular>
      </v-flex>
      <v-flex v-for="tour in tours" xs12 mt-0 pt-0 :key="tour._id">
        <transition name="fade-down" mode="out-in" appear>
          <TripCard
            adultos="1"
            :tour="tour"
            @showCounters="showCounters"
          ></TripCard>
        </transition>
      </v-flex>
    </v-flex>
  </v-layout>
</template>

<script>
import moment from "moment";
moment.locale("es");
import { HTTPFREE } from "../app.config";
const TripCard = () => import("./TripCard");

export default {
  components: {
    TripCard,
  },
  data() {
    return {
      tours: [],
      isLoadingNextTours: false,
    };
  },
  methods: {
    showCounters(tour, autoOpenCounterSeats, amountFree) {
      this.$emit(
        "showCounters",
        tour,
        autoOpenCounterSeats,
        amountFree
      );
    },
    async getNextTours(goToPosition = true) {
      this.isLoadingNextTours = true;

      let data = {
        global: true,
        departure: moment().format("DD-MM-YYYY"),
        dateEnd: moment()
          .add("30", "days")
          .format("DD-MM-YYYY"),
      };

      HTTPFREE.post("global/all/tracks", data, this.config)
        .then((res) => {
          this.isLoadingNextTours = false;
          this.tours = res.data;
          this.tours = this.tours
            .map((tour) => {
              tour.isDriver = !tour.modal_tour.includes("-user");
              return tour;
            })
            .filter((el) => {
              return el.isDriver;
            });

          if (goToPosition) {
            this.$root.$emit("scrollAfterLoadData");
          } else {
            this.$vuetify.goTo(0, {
              duration: 300,
              offset: 0,
              easing: "easeInOutCubic",
            });
          }
        })
        .catch((err) => {
          console.log(err);
          this.isLoadingNextTours = false;
          this.tours = [];
        });
    },
    listenRefreshTours() {
      this.$root.$on("refreshNextTours", (text) => {
        this.$vuetify.goTo(0, {
          duration: 300,
          offset: 0,
          easing: "easeInOutCubic",
        });
        this.tours = [];
        this.getNextTours(false);
      });
    },
  },
  created() {
    this.getNextTours();
    this.listenRefreshTours();
  },
};
</script>

<style></style>

<template>
  <v-layout row wrap>
    <v-flex xs12>
      <v-flex xs12 v-if="isLoadingNextTours" text-xs-center mb-5>
        <v-progress-circular
          :size="50"
          color="textgreen"
          indeterminate
        ></v-progress-circular>
      </v-flex>
      <v-flex xs12 v-if="tours.length === 0" mt-3>
        <h3 class="textpres3--text" v-if="!isLoadingNextTours">
          Aún no hay salidas cercanas
        </h3>
      </v-flex>
      <v-flex v-for="tour in tours" xs12 mt-0 pt-0 :key="tour._id">
        <transition name="fade-down" mode="out-in" appear>
          <TourCard :tour="tour" @showCounters="showCounters"></TourCard>
        </transition>
      </v-flex>
    </v-flex>
  </v-layout>
</template>

<script>
import { HTTPFREE } from "../app.config";
const TourCard = () => import("./TourCard.vue");

export default {
  components: {
    TourCard,
  },
  data() {
    return {
      tours: [],
      isLoadingNextTours: false,
    };
  },
  methods: {
    showCounters(
      tour,
      autoOpenCounterSeats,
      amountFree,
      defaultValuesCounters
    ) {
      this.$emit(
        "showCounters",
        tour,
        autoOpenCounterSeats,
        amountFree,
        defaultValuesCounters
      );
    },
    async getNextTours(goToPosition = true, goToTop = true) {
      this.isLoadingNextTours = true;

      let data = {
        next: true,
        global: true,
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
            if (goToTop) {
              this.$vuetify.goTo(0, {
                duration: 300,
                offset: 0,
                easing: "easeInOutCubic",
              });
            }
          }
        })
        .catch((err) => {
          console.log(err);
          this.isLoadingNextTours = false;
          this.tours = [];
        });
    },
    listenRefreshTours() {
      this.$root.$on("refreshNextTours", (gotoTop = true) => {
        if (gotoTop) {
          this.$vuetify.goTo(0, {
            duration: 300,
            offset: 0,
            easing: "easeInOutCubic",
          });
        }
        /*this.tours = [];*/
        this.getNextTours(false, gotoTop);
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

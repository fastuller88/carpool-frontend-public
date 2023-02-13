<template>
  <div class="container-xl mx-auto mt-3">
    <v-container grid-list-md class="mt-0 pt-0 mb-5 pb-5">
      <v-layout row wrap>
        <v-flex xs12 py-1>
          <v-card max-width="620" flat class="mx-auto">
            <v-layout row wrap>
              <v-flex xs12>
                <v-card max-width="520" flat class="mx-auto">
                  <v-flex xs12 text-xs-center mb-4>
                    <h1 class="textpres2--text font-weight-bold">
                      Oportunidades
                    </h1>
                  </v-flex>
                  <v-flex xs12 v-if="tours.length === 0" mt-3>
                    <h3 class="textpres3--text" v-if="!isLoadingNextTours">
                      Aún no hay viajeros solicitando viajes
                    </h3>
                  </v-flex>
                  <v-flex xs12 v-if="isLoadingNextTours" text-xs-center>
                    <v-progress-circular
                      :size="50"
                      color="textgreen"
                      indeterminate
                    ></v-progress-circular>
                  </v-flex>
                  <v-flex v-for="tour in tours" xs12 mt-0 pt-0 :key="tour._id">
                    <transition name="fade-down" mode="out-in" appear>
                      <TripCard adultos="1" :tour="tour"></TripCard>
                    </transition>
                  </v-flex>
                </v-card>
              </v-flex>
            </v-layout>
          </v-card>
        </v-flex>
      </v-layout>
    </v-container>
  </div>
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
          console.log("->", this.tours)
          this.tours = this.tours
            .map((tour) => {
              tour.isDriver = !tour.modal_tour.includes("-user");
              return tour;
            })
            .filter((el) => {
              return !el.isDriver;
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
  },
  created() {
    this.getNextTours();
  },
};
</script>

<style></style>

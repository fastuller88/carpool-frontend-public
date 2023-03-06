<template>
  <div id="serachSchedule">
    <div>
      <div class="container-xxl">
        <v-container grid-list-md fill-height>
          <v-layout wrap justify-center row fill-height>
            <v-flex xs12>
              <v-slide-y-transition>
                <v-layout wrap justify-center row fill-height>
                  <v-card max-width="580" full-width class="transparent" flat>
                    <v-flex xs12>
                      <div class="text-xs-center subhead">
                        <h1
                          class="textpres2--text font-weight-bold"
                          v-if="route.modalTour == 'passangers-user'"
                        >
                          ¿Cuántos asientos necesitas?
                        </h1>
                        <h1 class="textpres2--text font-weight-bold" v-else>
                          Editar asientos
                        </h1>
                        <br />
                      </div>
                    </v-flex>
                    <v-flex xs12>
                      <AmountSeats
                        :key="keySeats"
                        v-model="seats"
                        max="5"
                      ></AmountSeats>
                    </v-flex>
                    <v-flex xs12 text-xs-center mt-3>
                      <v-btn dark color="btn-pri" @click="submit()"
                        >Guardar</v-btn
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
require("../../../../../../static/css/style.css");
import AmountSeats from "../../../../myComponents/AmountSeats";

export default {
  name: "edit-route-amount-seats",
  components: {
    AmountSeats,
  },
  data() {
    return {
      keySeats: 500,
      seats: 3,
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
  watch: {},
  created() {},
  mounted() {
    this.seats = this.$route.params.number;
    this.keySeats++;
  },
  methods: {
    submit() {},
  },
};
</script>
<style></style>

<template>
  <div id="serachSchedule">
    <div class="container-sm">
      <v-container grid-list-md fill-height>
        <v-layout justify-center row fill-height>
          <v-flex xs12>
            <v-slide-y-transition>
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
                  <v-btn dark color="btn-pri" @click="submit()">Guardar</v-btn>
                </v-flex>
              </v-card>
            </v-slide-y-transition>
          </v-flex>
        </v-layout>
      </v-container>
    </div>
    <v-dialog
      v-model="showDialog"
      transition="dialog-bottom-transition"
      :fullscreen="true"
    >
      <v-card flat class="pa-4" color="textpres">
        <v-layout row wrap align-center justify-center class="py-5">
          <v-flex xs12 class="text-xs-center" px-3 mt-4>
            <v-icon size="150" color="greenintense">fas fa-check-circle</v-icon>
          </v-flex>
          <v-flex xs12 text-xs-center mt-5>
            <h1 class="white--text">
              Número de asientos actualizado
            </h1>
          </v-flex>
          <v-flex xs 12 mt-5 text-xs-center pt-3>
            <v-btn
              large
              dark
              style="height:56px;"
              @click="gotoEditTour"
              color="btn-pri"
              >Continuar</v-btn
            >
          </v-flex>
        </v-layout>
      </v-card>
    </v-dialog>
  </div>
</template>
<script>
import { HTTP } from "../../../../../app.config";
require("../../../../../../static/css/style.css");
import AmountSeats from "../../../../myComponents/AmountSeats";
const actionScope = `loader`;

export default {
  name: "edit-route-amount-seats",
  components: {
    AmountSeats,
  },
  data() {
    return {
      showDialog: false,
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
    gotoEditTour() {
      this.$router.go(-1);
    },
    submit() {
      this.$store.dispatch(`${actionScope}/show`);

      const tourId = this.$route.params.idTour;

      const data = {
        companyId: localStorage.getItem("companyId"),
        tourId,
        numberSeats: this.seats,
      };

      console.log(data);

      HTTP.post("admin/seats/update", data)
        .then((res) => {
          console.log(res);
          this.$store.dispatch(`${actionScope}/hide`);
          this.showDialog = true;
        })
        .catch((err) => {
          this.$store.dispatch(`${actionScope}/hide`);
          console.log(err);
        });
    },
  },
};
</script>
<style></style>

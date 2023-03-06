<template>
  <div id="serachSchedule" class="gris5 mt-3">
    <div class="container-xl mx-auto ">
      <v-container grid-list-md class="mt-0 pt-0">
        <v-layout row wrap>
          <v-flex xs12 mt-3>
            <v-card max-width="520" flat class="mx-auto">
              <v-layout row wrap>
                <v-flex xs12 text-xs-center mb-3>
                  <h1 class="textpres2--text font-weight-bold">
                    {{
                      $store.state.isDriver ? "Mis viajes" : "Mis solicitudes"
                    }}
                  </h1>
                </v-flex>

                <v-flex xs12 v-if="!isCompleted" text-xs-center>
                  <v-progress-circular
                    :size="50"
                    color="textgreen"
                    indeterminate
                  ></v-progress-circular>
                </v-flex>

                <v-flex xs12 v-if="tours.length > 0">
                  <v-layout row wrap>
                    <v-flex xs12 v-for="tour in tours" :key="tour._id">
                      <v-card
                        @click="gotoTour(tour._id)"
                        hover
                        class="white radius-15 px-2 pb-2"
                      >
                        <v-card-title>
                          <v-layout align-center row wrap>
                            <v-flex xs8>
                              <h3 class="textpres--text">
                                {{ convertDate(tour.date) }} a las
                                {{ tour.departure }}
                              </h3>
                            </v-flex>
                            <v-flex xs4 text-xs-right>
                              <h4
                                style="color: rgb(5, 71, 82);"
                                :class="
                                  tour.modal_tour.includes('-user')
                                    ? 'textpres2--text'
                                    : 'textpres2--text'
                                "
                              >
                                {{
                                  !tour.modal_tour.includes("-user")
                                    ? "Conductor"
                                    : tour.modal_tour == "passangers-user"
                                    ? "Solicitud asientos"
                                    : "Solicitud encomiendas"
                                }}
                              </h4>
                            </v-flex>
                            <v-flex xs12>
                              <VerticalTimeLine
                                :departure="tour.route.stops[0].city"
                                :arrival="
                                  tour.route.stops[tour.route.stops.length - 1]
                                    .city
                                "
                              ></VerticalTimeLine>
                            </v-flex>
                          </v-layout>
                        </v-card-title>
                      </v-card>
                    </v-flex>
                  </v-layout>
                </v-flex>
                <v-flex xs12 mt-3 v-else text-xs-center>
                  <h2 class="textpres3--text" v-if="isCompleted">
                    {{
                      $store.state.isDriver
                        ? "No tienes viajes activos"
                        : "No tienes solicitudes activas"
                    }}
                  </h2>
                </v-flex>
                <v-flex xs12 my-3>
                  <ListButtons
                    :items="[
                      {
                        text: 'Historial',
                        link: '/admin/tours/history/list',
                      },
                    ]"
                  ></ListButtons>
                </v-flex>
                <v-flex xs12 my-3 v-if="!$store.state.isDriver">
                  <ListButtons
                    color="primary"
                    icon="add_circle_outline"
                    :items="[
                      {
                        text: 'Nueva solicitud',
                        link: '/search/request',
                      },
                    ]"
                  ></ListButtons>
                </v-flex>
              </v-layout>
            </v-card>
          </v-flex>
        </v-layout>
      </v-container>
    </div>
  </div>
</template>
<script>
require("../../../../../static/css/style.css");
import store from "../../../../store";
import axios from "axios";
import {
  HTTP,
  MBOX_ACC_TOKEN,
  SERVICE_TOURS,
  TOKEN_BCF,
} from "../../../../app.config";
import moment from "moment";
moment.locale("es");
import VerticalTimeLine from "../../../myComponents/VerticalTimeLine";
import ListButtons from "../../../myComponents/ListButtons";
export default {
  name: "list-active-tours",
  components: {
    VerticalTimeLine,
    ListButtons,
  },
  data() {
    return {
      tours: [],
      isCompleted: false,
    };
  },
  watch: {},
  computed: {},
  methods: {
    convertDate(date) {
      return moment(date).format("ddd DD MMM");
    },
    gotoTour(idTour) {
      this.$router.push(idTour);
    },
    getTours() {
      this.isCompleted = false;
      let companyId = localStorage.getItem("companyId");
      let now = moment();

      let data = {
        companyId: companyId,
        active: true,
        cancelled: false,
      };

      HTTP.post("schedule/find/tours/filter", data)
        .then((response) => {
          this.loading = false;
          this.tours = response.data;

          if (this.tours.length === 0) {
            this.tours = [];
          } else {
            this.tours = this.tours.filter((tour) => {
              //TODO: move this filter to backend
              if (!this.$store.state.isDriver) {
                return tour.modal_tour.includes("-user");
              }

              if (this.$store.state.isDriver) {
                return !tour.modal_tour.includes("-user");
              }
            });
          }
          // console.log(this.tours)
          this.isCompleted = true;
        })
        .catch((e) => {
          console.log(e);
          this.isCompleted = true;
        });
    },
  },
  created: function() {
    this.getTours();
  },
  mounted() {},
};
</script>
<style scoped>
.radius-15 {
  border-radius: 15px !important;
  margin-top: 3px !important;
}

a {
  text-decoration: none !important;
}
</style>

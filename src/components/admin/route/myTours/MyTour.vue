<template>
  <div>
    <div class="mt-2">
      <v-slide-y-transition>
        <div class="container-xxl">
          <v-container grid-list-md fill-height>
            <v-layout wrap justify-center row fill-height>
              <v-flex xs12 v-if="tour.route">
                <v-slide-y-transition>
                  <v-layout wrap justify-center row fill-height>
                    <v-card width="630" class="transparent" flat>
                      <v-layout row wrap>
                        <v-flex xs12>
                          <div class="text-xs-center subhead">
                            <h1 class="textpres2--text font-weight-bold">
                              Tú publicación
                            </h1>
                          </div>
                        </v-flex>
                        <v-flex xs12 v-if="tour.cancelled">
                          <v-layout row wrap aling-center>
                            <v-icon color="textpres3" class="mr-2"
                              >fas fa-ban</v-icon
                            ><span class="subheading textpres3--text"
                              >Cancelado</span
                            >
                          </v-layout>
                        </v-flex>
                        <v-flex xs12 mt-3 v-if="!tour.cancelled">
                          <v-list>
                            <template>
                              <v-list-tile
                                :disabled="!tour.active"
                                @click="gotoPublicPublication"
                              >
                                <v-list-tile-content class="text-xs-left">
                                  <v-list-tile-title
                                    class="textpres--text font-weight-bold"
                                    >{{
                                      objectListButton.text
                                    }}</v-list-tile-title
                                  >
                                  <v-list-tile-sub-title class="textpres3--text"
                                    >{{
                                      tour.views
                                    }}
                                    vistas</v-list-tile-sub-title
                                  >
                                </v-list-tile-content>
                                <v-spacer></v-spacer>
                                <v-icon color="textpres3--text"
                                  >fas fa-angle-right</v-icon
                                >
                              </v-list-tile>
                            </template>
                          </v-list>
                        </v-flex>
                        <v-flex xs12 my-3>
                          <v-divider></v-divider>
                        </v-flex>
                        <v-flex xs12>
                          <ListButtons :items="itemsListButtons"></ListButtons>
                        </v-flex>
                        <v-flex xs12 my-3>
                          <v-divider></v-divider>
                        </v-flex>
                        <v-flex xs12 mt-3 v-if="!tour.cancelled && tour.active">
                          <v-list>
                            <template>
                              <v-list-tile
                                @click="$router.push('?dialogcancel=true')"
                              >
                                <v-list-tile-content class="text-xs-left">
                                  <v-list-tile-title
                                    class="primary--text font-weight-bold"
                                    >{{
                                      isDriver
                                        ? "Cancelar tu viaje"
                                        : "Cancelar tu solicitud"
                                    }}</v-list-tile-title
                                  >
                                </v-list-tile-content>
                              </v-list-tile>
                            </template>
                          </v-list>
                        </v-flex>
                      </v-layout>
                    </v-card>
                  </v-layout>
                </v-slide-y-transition>
              </v-flex>
              <v-flex xs12 v-else text-xs-center>
                <v-progress-circular
                  :size="50"
                  color="greenintense"
                  indeterminate
                ></v-progress-circular>
              </v-flex>
            </v-layout>
          </v-container>
        </div>
      </v-slide-y-transition>
    </div>
    <v-dialog
      v-model="showDialog"
      transition="dialog-bottom-transition"
      :fullscreen="true"
    >
      <v-card flat class="pa-4" color="textpres">
        <v-layout row wrap align-center justify-center class="py-5">
          <v-flex xs12 text-xs-center mt-5>
            <!-- <img src="../../../../../static/img/ilustrations/undraw_towing_6yy4.svg" width="300" /> -->
            <v-icon color="error" size="100px"
              >fas fa-exclamation-triangle</v-icon
            >
          </v-flex>
          <v-flex
            xs12
            text-xs-center
            py-2
            mt-5
            v-if="!showCompleteButton"
            style="max-width:360px"
          >
            <h1 class="white--text">
              {{
                isDriver
                  ? "Estás a punto de cancelar tu viaje. Además de eliminarse, los viajeros no podrán viajar contigo"
                  : "Estás a punto de cancelar tu solicitud. Los conductores ya no podrán invitarte a sus viajes"
              }}
            </h1>
          </v-flex>
          <v-flex
            xs12
            class="text-xs-center"
            px-3
            mt-4
            v-if="showCompleteButton"
          >
            <v-icon size="50" color="greenintense">fas fa-check-circle</v-icon
            ><br /><br />
            <v-btn
              large
              dark
              style="height:56px;"
              @click="gotoLisTours"
              color="btn-pri"
              >Continuar</v-btn
            >
          </v-flex>
          <v-flex xs12 class="text-xs-center" px-3 mt-5 v-else>
            <!-- <v-btn large style="height:56px;" dark @click="$router.go(-1)" color="btn-pri-round">No</v-btn> -->
            <v-btn
              @click="$router.go(-1)"
              color="white"
              style="height:48px; width:48px;"
              fab
              dark
            >
              <v-icon color="primary">close</v-icon>
            </v-btn>
            <v-btn
              large
              style="height:56px;"
              @click="cancelTour"
              color="button-destruction"
              >Cancelar viaje</v-btn
            >
          </v-flex>
        </v-layout>
      </v-card>
    </v-dialog>
  </div>
</template>
<script>
import axios from "axios";
require("../../../../../static/css/style.css");
import ListButtons from "../../../myComponents/ListButtons";
import * as _ from "underscore";
import moment from "moment";
moment.locale("es");
import { HTTP } from "../../../../app.config";
import store from "../../../../store";
let isFromHome = false;

export default {
  name: "plan-tour-publication",
  components: {
    ListButtons,
  },
  data() {
    return {
      itemsListButtons: [],
      isDriver: true,
      showCompleteButton: false,
      showError: false,
      showDialog: false,
      COMPANY_DOMAIN: "/" + localStorage.getItem("domain"),
      idTour: "",
      idTrack: -1,
      objectListButton: {
        text: "Ver tu publicación en línea",
        link: "/search/trip/info/",
      },
      tour: {},
      listPackages: [],
      showMap: false,
      idStop: 0,
      listPassagers: [],
    };
  },
  filters: {},
  computed: {},
  watch: {
    "$route.query"(val) {
      if (val.dialogcancel) this.showDialog = !this.showDialog;
      else this.showDialog = false;
    },
  },
  beforeRouteEnter(to, from, next) {
    isFromHome = from.path === "/";
    if (to.query.dialog) {
      next(to.path);
    } else {
      next();
    }
  },
  created() {
    this.idTour = this.$route.params.idTour;
    let data = {
      id: this.idTour,
    };

    HTTP.post("schedule/find/tours/getone", data)
      .then((response) => {
        this.tour = response.data;
        this.isDriver = !this.tour.modal_tour.includes("-user");
        let track = _.filter(this.tour.route.tracks, (track) => {
          return track.master_path;
        });
        this.idTrack = track[0].id;

        if (this.tour.modal_tour == "packages-user") {
          this.objectListButton.link += `${this.idTour}/track/${this.idTrack}/${this.tour.packages.box.total}/${this.tour.packages.folder.total}`;
        } else if (this.tour.modal_tour == "passangers") {
          this.objectListButton.link += `${this.idTour}/track/${this.idTrack}/1`;
        } else if (this.tour.modal_tour == "passangers-user") {
          this.objectListButton.link += `${this.idTour}/track/${this.idTrack}/${this.tour.unity.seats[0].number}`;
        } else {
          this.objectListButton.link += `${this.idTour}/track/${this.idTrack}/1/0`;
        }

        // this.objectListButton.link += this.idTour + '/track/' + this.idTrack + '/1';
        // console.log(this.tour, this.idTrack)
        this.isCompleted = true;

        console.log(this.tour)

        const amountFree = this.tour.unity.seats[0].number;

        this.itemsListButtons = [
          {
            text: "Asientos",
            link: `/admin/tours/${this.idTour}/edit/seats/${amountFree}`,
          },
          /*{*/
          /*text: "Encomiendas",*/
          /*link: `/admin/tours/${this.idTour}/edit/packages`,*/
          /*},*/
        ];
      })
      .catch((e) => {
        console.log(e);
        this.isCompleted = true;
      });
  },
  mounted() {},
  methods: {
    gotoLisTours() {
      console.log(isFromHome);
      if (isFromHome) {
        this.$router.replace("/");
      } else {
        this.$router.replace(`${this.COMPANY_DOMAIN}/admin/tours/list-tours`);
      }
    },
    cancelTour() {
      let data = {
        idTour: this.tour._id,
        reason: "Cancelación manual",
      };
      console.log(data);
      HTTP.post("canceltour", data)
        .then((response) => {
          if (response.data.code == 72) {
            this.showError = true;
            this.$notify({
              title: "Cancelación denegada",
              // message: "No se puede cancelar este viaje porque tienes reservas confirmadas. En este caso solo se puede cancelar un viaje con 12 horas de anticipación. Contacta con tus viajeros para informarles de la cancelación y ellos puedan buscar un nuevo viaje. ",
              message:
                "No se puede cancelar este viaje debido a que ya tienes reservas confirmadas. Por favor, comunícate con ellos a través de sus números de teléfono.",
              type: "error",
              duration: 20000,
              // offset: 50,
              // position: 'top-left'
            });
          } else {
            this.showCompleteButton = true;
          }
          console.log(response);
          // this.$router.go(-1);
        })
        .catch((e) => {
          console.log(e);
        });
    },
    gotoPublicPublication() {
      this.$router.push(this.objectListButton.link);
    },
    convertDate(date) {
      return moment(date).format("dddd D MMM");
    },
  },
};
</script>
<style></style>

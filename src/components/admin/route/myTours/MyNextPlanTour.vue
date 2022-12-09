<template>
  <div>
    <div v-if="!showMap" class="mt-2">
      <v-slide-y-transition>
        <div class="container-xxl">
          <v-layout wrap justify-center row fill-height>
            <v-flex xs12 text-xs-left>
              <h2 class="textpres--text font-weight-bold">
                Tu próximo viaje
              </h2>
            </v-flex>
            <v-flex xs12 text-xs-center v-if="!isCompleted">
              <v-progress-circular
                :size="50"
                color="greenintense"
                indeterminate
              ></v-progress-circular>
            </v-flex>
            <v-flex xs12 v-if="tour.route">
              <v-slide-y-transition>
                <v-layout wrap justify-center row fill-height>
                  <v-card width="630" class="transparent" flat>
                    <v-layout row wrap>
                      <v-flex xs12>
                        <div class="text-xs-left subhead">
                          <h2 class="textpres2--text font-weight-bold">
                            Tu próxima salida
                          </h2>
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
                      <v-flex xs12>
                        <h3 class="textpres--text">
                          {{ convertDate(tour.date) }}
                        </h3>
                      </v-flex>
                      <v-flex xs12>
                        <VerticalLineTour :tour="tour"></VerticalLineTour>
                      </v-flex>
                      <v-flex xs12 my-3 v-if="isDriver">
                        <v-layout row wrap>
                          <v-flex xs12 v-if="listPassagers.length == 0">
                            <h3 class="textpres3--text">
                              Aún no tienes viajeros
                            </h3>
                          </v-flex>
                          <v-flex xs12 v-else>
                            <h3 class="textpres3--text">Viajeros</h3>
                            <ListBookingProfileButtons
                              :items="listPassagers"
                            ></ListBookingProfileButtons>
                          </v-flex>
                        </v-layout>
                      </v-flex>
                      <v-flex xs12 v-if="isDriver">
                        <v-divider></v-divider>
                      </v-flex>
                      <v-flex xs12 my-3 v-if="isDriver">
                        <v-layout row wrap>
                          <v-flex
                            xs12
                            v-if="
                              tour.boxes.length == 0 && tour.folders.length == 0
                            "
                          >
                            <h3 class="textpres3--text">
                              Aún no tienes encomiendas
                            </h3>
                          </v-flex>
                          <v-flex xs12 v-else>
                            <h3 class="textpres3--text">Encomiendas</h3>
                            <ListBookingProfileButtons
                              :items="listPackages"
                            ></ListBookingProfileButtons>
                          </v-flex>
                        </v-layout>
                      </v-flex>
                      <v-flex xs12 v-if="isDriver">
                        <v-divider></v-divider>
                      </v-flex>
                      <v-flex xs12 mt-3>
                        <ListButtons :items="[objectListButton]"></ListButtons>
                      </v-flex>
                    </v-layout>
                  </v-card>
                </v-layout>
              </v-slide-y-transition>
            </v-flex>
            <v-flex xs12 v-else>
              <h2 class="textpres3--text">
                No tienes viajes programados
              </h2>
            </v-flex>
          </v-layout>
        </div>
      </v-slide-y-transition>
    </div>
    <div v-else>
      <v-slide-y-transition>
        <div style="width:100% ! important">
          <Map who="view" :stops="tour.route.stops" :mark="idStop"></Map>
        </div>
      </v-slide-y-transition>
    </div>
  </div>
</template>
<script>
import axios from "axios";
require("../../../../../static/css/style.css");
import * as _ from "underscore";
import VerticalLineTour from "../../../myComponents/VerticalLineTour";
import Map from "../trip/MapWithRoute";
import moment from "moment";
moment.locale("es");
import ListButtons from "../../../myComponents/ListButtons";
import ListBookingProfileButtons from "../../../myComponents/ListBookingProfileButtons";
import { HTTP } from "../../../../app.config";
import store from "../../../../store";

export default {
  name: "plan-tour",
  components: {
    VerticalLineTour,
    Map,
    ListButtons,
    ListBookingProfileButtons,
  },
  data() {
    return {
      COMPANY_DOMAIN: "/" + localStorage.getItem("domain"),
      isDriver: true,
      idTour: "",
      idTrack: -1,
      objectListButton: {
        text: "Tu publicación",
        link: "/admin/tours/",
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
      this.showMap = val.id ? true : false;
      this.idStop = val.id;
    },
  },
  created() {
    this.isCompleted = false;

    let companyId = localStorage.getItem("companyId");
    let now = moment();
    let data = {
      companyId: companyId,
      active: true,
      cancelled: false,
    };

    HTTP.post("schedule/find/tours/getone/next", data)
      /*HTTP.post("schedule/find/tours/filter", data)*/
      .then((response) => {
        this.tour = response.data;

        if (!this.tour.route) {
          this.tour = {};
          this.isCompleted = true;
          return;
        }
        let track = _.filter(this.tour.route.tracks, (track) => {
          return track.master_path;
        });
        this.idTrack = track[0].id;
        this.objectListButton.link = `/admin/tours/${this.tour._id}/options`;
        this.isDriver = !this.tour.modal_tour.includes("-user");
        // console.log(this.tour, this.idTrack)
        this.populateBookings();
        this.isCompleted = true;
      })
      .catch((e) => {
        console.log(e);
        this.isCompleted = true;
      });
  },
  mounted() {},
  methods: {
    populateBookings() {
      let bktg = [];
      _.each(this.tour.seats, (seat) => {
        _.each(seat.booking_tracks, (bkt, index) => {
          /*console.log(bkt.is_payment, bkt.status, index, this.idTrack)*/
          if (
            bkt.is_payment &&
            bkt.status == "paid" &&
            bkt.req_status == "ok"
          ) {
            console.log(bkt);
            bkt.main_passanger.track = bkt.track;
            bkt.main_passanger.code = `${bkt.main_passanger._id}${bkt.track}`;
            bktg.push(bkt.main_passanger);
          }
        });
      });

      let countersBooking = _.countBy(bktg, function(num) {
        return num.code;
      });
      bktg = _.map(bktg, (booking) => {
        booking.details = `${countersBooking[booking.code]} ${
          countersBooking[booking.code] == 1 ? "viajero" : "viajeros"
        }`;
        return booking;
      });
      bktg = _.uniq(bktg, "code");

      this.listPassagers = bktg;

      bktg = [];

      let boxes = this.tour.boxes;
      _.each(boxes, (box) => {
        _.each(box.booking_tracks, (bkt, index) => {
          // console.log('bkt.main_passanger.track')
          // console.log(bkt.main_passanger.track)
          // console.log(bkt)
          if (
            bkt.is_payment &&
            bkt.status == "paid" &&
            bkt.req_status == "ok"
          ) {
            bkt.main_passanger.track = bkt.track;
            bkt.main_passanger.code = `${bkt.main_passanger._id}${bkt.track}`;
            bkt.main_passanger.details = `nada`;
            bktg.push(bkt.main_passanger);
          }
        });
      });

      countersBooking = _.countBy(bktg, function(num) {
        return num.code;
      });

      bktg = _.map(bktg, (booking) => {
        booking.details = `${countersBooking[booking.code]} ${
          countersBooking[booking.code] == 1 ? "paquete" : "paquetes"
        }`;
        return booking;
      });
      bktg = _.uniq(bktg, "code");
      let bookingBoxes = bktg;
      this.listPackages = bktg;

      bktg = [];

      let folders = this.tour.folders;
      _.each(folders, (folder) => {
        _.each(folder.booking_tracks, (bkt, index) => {
          if (
            bkt.is_payment &&
            bkt.status == "paid" &&
            bkt.req_status == "ok"
          ) {
            bkt.main_passanger.track = bkt.track;
            bkt.main_passanger.code = `${bkt.main_passanger._id}${bkt.track}`;
            bkt.main_passanger.details = `nada`;
            bktg.push(bkt.main_passanger);
          }
        });
      });

      countersBooking = _.countBy(bktg, function(num) {
        return num.code;
      });

      bktg = _.map(bktg, (booking) => {
        booking.details = `${countersBooking[booking.code]} ${
          countersBooking[booking.code] == 1 ? "sobre" : "sobres"
        }`;
        return booking;
      });

      bktg = _.uniq(bktg, "code");

      let bookingFolders = bktg;

      if (bookingBoxes.length > 0 && bookingFolders.length > 0) {
        this.listPackages = _.map(this.listPackages, (pack) => {
          pack.details += ` ${countersBooking[pack.code]} ${
            countersBooking[pack.code] == 1 ? "sobre" : "sobres"
          }`;
          return pack;
        });
      } else if (bookingFolders.length > 0) {
        this.listPackages = bookingFolders;
      } else if (bookingBoxes.length > 0) {
        this.listPackages = bookingBoxes;
      }
    },
    convertDate(date) {
      return moment(date).format("dddd D MMM");
    },
  },
};
</script>
<style></style>

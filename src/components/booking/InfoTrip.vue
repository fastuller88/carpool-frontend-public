<template>
  <div>
    <div v-if="!showMap" class="px-2">
      <v-slide-y-transition>
        <div class="container-xxl">
          <v-container grid-list-md fill-height v-if="tour">
            <v-layout wrap justify-center row fill-height>
              <v-flex xs12 v-if="tour.route">
                <v-slide-y-transition>
                  <v-layout wrap justify-center row fill-height>
                    <v-card width="630" class="transparent" flat>
                      <v-layout row wrap>
                        <v-flex xs12 mt-4>
                          <h2 class="textpres--text" v-if="isDriver">
                            Te llevo
                          </h2>
                          <h2 class="textpres--text" v-else="isDriver">
                            ¿Me llevas?
                          </h2>
                        </v-flex>
                        <v-flex xs12 mt-1>
                          <h2 class="textpres--text">
                            {{ convertDate(tour.date) }}
                          </h2>
                        </v-flex>
                        <v-flex xs12 mt-3>
                          <VerticalTrackInTour
                            :tour="tour"
                            :idTrack="idTrack"
                          ></VerticalTrackInTour>
                        </v-flex>
                        <v-flex xs12 v-if="isDriver">
                          <v-layout row wrap align-center>
                            <v-flex>
                              <h3 class="textpres3--text">
                                Aportación por {{ descriptionPassanger }}
                              </h3>
                            </v-flex>
                            <v-spacer></v-spacer>
                            <v-flex text-xs-right>
                              <h1 class="textpres--text">
                                {{ currency }} {{ total }}
                              </h1>
                            </v-flex>
                          </v-layout>
                        </v-flex>

                        <v-flex xs12 v-else>
                          <v-layout row wrap align-center>
                            <v-flex>
                              <h3 class="textpres3--text">
                                Solicitud para {{ descriptionPassanger }}
                              </h3>
                            </v-flex>
                            <v-spacer></v-spacer>
                          </v-layout>
                        </v-flex>
                        <v-flex xs12>
                          <v-divider></v-divider>
                        </v-flex>
                        <v-flex xs12>
                          <v-layout row wrap>
                            <v-flex xs12>
                              <h3 class="textpres--text">Conductor</h3>
                              <ListProfileButtons
                                :items="[tour.id_company]"
                              ></ListProfileButtons>
                            </v-flex>
                            <v-flex xs12 px-3>
                              <h3 class="textpres3--text font-weight-regular">
                                &ldquo;{{ tour.comment }}&rdquo;
                              </h3>
                            </v-flex>
                            <v-flex xs12 v-if="!owner && isDriver">
                              <ListButtonsWriteTo
                                icon="far fa-comments"
                                :color="'bluelight'"
                                :items="[itemChat]"
                              ></ListButtonsWriteTo>
                            </v-flex>
                          </v-layout>
                        </v-flex>
                        <v-flex xs12 v-if="isDriver">
                          <v-divider></v-divider>
                        </v-flex>
                        <v-flex xs12 my-3 px-3 v-if="isDriver">
                          <v-layout row wrap>
                            <v-flex xs12 mt-3>
                              <v-icon :color="automatic.color" class="mr-4">{{
                                automatic.icon
                              }}</v-icon>
                              <span class="textpres3--text">{{
                                automatic.text
                              }}</span>
                            </v-flex>
                            <v-flex xs12 mt-3 v-if="!isPackage">
                              <v-icon :color="smoke.color" class="mr-3">{{
                                smoke.icon
                              }}</v-icon>
                              <span class="textpres3--text">{{
                                smoke.text
                              }}</span>
                            </v-flex>
                            <v-flex xs12 mt-3 v-if="!isPackage">
                              <v-icon :color="petFriendly.color" class="mr-3">{{
                                petFriendly.icon
                              }}</v-icon>
                              <span class="textpres3--text">{{
                                petFriendly.text
                              }}</span>
                            </v-flex>
                          </v-layout>
                        </v-flex>
                        <v-flex xs12> </v-flex>
                        <v-flex xs12 my-3 v-if="!isPackage && isDriver">
                          <v-layout row wrap>
                            <v-flex xs12>
                              <h3 class="textpres--text">Viajeros</h3>
                            </v-flex>
                            <v-flex xs12>
                              <v-layout row wrap>
                                <v-flex xs12 v-if="listPassagers.length == 0">
                                  <h3 class="textpres3--text">
                                    Aún no hay viajeros
                                  </h3>
                                </v-flex>
                                <v-flex xs12 v-else>
                                  <ListProfileButtons
                                    :items="listPassagers"
                                  ></ListProfileButtons>
                                </v-flex>
                              </v-layout>
                            </v-flex>
                          </v-layout>
                        </v-flex>
                      </v-layout>
                    </v-card>
                  </v-layout>
                </v-slide-y-transition>
              </v-flex>
              <v-flex xs12 v-else text-xs-center>
                <!-- <v-progress-circular :size="50" color="greenintense" indeterminate></v-progress-circular> -->
              </v-flex>
            </v-layout>
          </v-container>
        </div>
      </v-slide-y-transition>
      <div
        class="flex justify-center sticky-bottom py-l u-separator-top"
        v-if="!isInfo && isDriver"
      >
        <v-flex xs12 text-xs-center v-if="!owner">
          <v-btn @click="next()" color="btn-pri-medium" dark>
            Reservar
          </v-btn>
        </v-flex>
      </div>
      <div
        class="flex justify-center sticky-bottom py-l u-separator-top"
        v-if="!isInfo && !isDriver"
      >
        <v-flex xs12 text-xs-center v-if="!owner">
          <v-btn @click="gotoInvite()" color="btn-pri-medium" dark>
            Ofrecer viaje a {{ tour.id_company.name }}
          </v-btn>
        </v-flex>
      </div>
    </div>
    <div v-else>
      <v-slide-y-transition>
        <div style="width:100% ! important">
          <Map who="view" :stops="tour.route.stops" :mark="idStop"></Map>
        </div>
      </v-slide-y-transition>
    </div>
    <v-dialog v-model="showOverlapDialog" max-width="360" :fullscreen="true">
      <v-card flat class="pa-4" color="textpres">
        <v-layout row wrap align-center justify-center class="py-5">
          <v-flex xs12 text-xs-center mt-5>
            <!-- <img src="../../../static/img/ilustrations/undraw_Letter_re_8m03.svg" height="300" /> -->
            <v-icon color="primary" size="100px">fas fa-info-circle</v-icon>
          </v-flex>
          <v-flex xs12 text-xs-center py-2 mt-5 px-3 style="max-width:360px">
            <h1 class="white--text">{{ messageOverlaDialog }}</h1>
          </v-flex>
          <v-flex xs12 class="text-xs-center" px-3 mt-5>
            <v-btn
              large
              style="height:56px;"
              dark
              @click="gotoMessages"
              color="btn-pri-round"
              >Ver reservas</v-btn
            >
          </v-flex>
        </v-layout>
      </v-card>
    </v-dialog>
  </div>
</template>
<script>
import axios from "axios";
require("../../../static/css/style.css");
import * as _ from "underscore";
import VerticalTrackInTour from "../myComponents/VerticalTrackInTour";
import Map from "../admin/route/trip/MapWithRoute";
import moment from "moment";
moment.locale("es");
import ListProfileButtons from "../myComponents/ListProfileButtons";
import ListButtonsWriteTo from "../myComponents/ListButtonsWriteTo";

import { HTTP } from "../../app.config";
import store from "../../store";
export default {
  name: "info-trip",
  components: {
    VerticalTrackInTour,
    Map,
    ListProfileButtons,
    ListButtonsWriteTo,
  },
  data() {
    return {
      isDriver: true,
      messageOverlaDialog: "",
      showOverlapDialog: false,
      isPackage: false,
      totalFolder: 0,
      totalBox: 0,
      isInfo: false,
      snackbar: true,
      COMPANY_DOMAIN: "/" + localStorage.getItem("domain"),
      idTour: "",
      tour: {},
      showMap: false,
      idStop: 0,
      idTrack: 0,
      totalPassangers: 0,
      total: 0,
      currency: "",
      itemChat: {
        text: "Escribir a ",
        link: "/admin/tours/history/list",
        tour: { id: "" },
      },
      ages: "0 años",
      smoke: { icon: "", color: "", text: "" },
      petFriendly: { icon: "", color: "", text: "" },
      music: { icon: "", color: "", text: "" },
      talk: { icon: "", color: "", text: "" },
      automatic: { icon: "", color: "", text: "" },
      listPassagers: [],
      owner: true,
    };
  },
  filters: {},
  computed: {
    descriptionPassanger() {
      let result = "";
      if (this.isPackage) {
        let descFolder =
          this.totalFolder == 1
            ? this.totalFolder + " sobre "
            : this.totalFolder + " sobres ";
        let descBox =
          this.totalBox == 1
            ? this.totalBox + " paquete "
            : this.totalBox + " paquetes ";
        result = this.totalFolder > 0 ? descFolder : "";
        result += this.totalBox > 0 ? descBox : "";
      } else {
        result =
          this.totalPassangers == 1
            ? this.totalPassangers + " viajero"
            : this.totalPassangers + " viajeros";
      }
      return result;
    },
  },
  watch: {
    "$route.query"(val) {
      this.showMap = val.id ? true : false;
      this.idStop = val.id;
    },
  },
  created() {
    // console.log(this.horario)
    this.isPackage =
      this.$route.params.totalFolder && this.$route.params.totalBox;
    this.totalFolder = Number(this.$route.params.totalFolder);
    this.totalBox = Number(this.$route.params.totalBox);
    this.idTour = this.$route.params.idTour;
    this.idTrack = this.$route.params.idTrack;
    this.totalPassangers = this.$route.params.totalPassangers;
    let data = {
      id: this.idTour,
      counter: this.$route.query.info ? "none" : "add",
      client: localStorage.getItem("companyId"),
    };
    this.isInfo = this.$route.query.info ? true : false;
    HTTP.post("schedule/find/tours/getone", data)
      .then((response) => {
        this.tour = response.data;
        this.isDriver = !this.tour.modal_tour.includes("-user");
        // console.log(this.tour)
        this.currency = this.tour.route.tracks[
          this.idTrack
        ].prices.currency.symbol;
        if (this.isPackage) {
          this.total =
            this.tour.packages.box.price * this.totalBox +
            this.tour.packages.folder.price * this.totalFolder;
        } else {
          this.total =
            this.totalPassangers *
            this.tour.route.tracks[this.idTrack].prices.types[1].types.adult
              .value;
        }
        // console.log( this.tour.packages.box.price * this.totalBox + this.tour.packages.folder.price * this.totalFolder);
        this.itemChat.text += this.tour.id_company.name;
        this.itemChat.link = `/admin/messages/chat/${this.tour._id}?id=${this.tour.id_company._id}&track=${this.idTrack}`;
        this.itemChat.tour = this.tour;
        this.user = this.tour.id_company;
        this.owner = this.user._id == localStorage.getItem("companyId");

        // console.log(localStorage.getItem('companyId'))
        // console.log('this.user')
        // console.log(this.user)

        // this.listPassagers = _.map(this.tour.seats, seat => {
        //   let seatParse = {

        //   }

        //   return seatParse
        // });
        this.setPrefereces();
        // console.log(this.tour.route.tracks[this.idTrack].prices)

        // this.getTickets();
        this.populateBookings();
        if (!this.isInfo) this.checkIfOverlapBooking();
      })
      .catch((e) => {
        console.log(e);
      });
  },
  mounted() {},
  methods: {
    gotoInvite() {
      if (this.isPackage) {
        this.$router.push(
          `/offer/trip/package/${this.idTour}/track/${this.idTrack}/${this.totalBox}/${this.totalFolder}`
        );
      } else {
        this.$router.push(
          `/offer/trip/passenger/${this.idTour}/track/${this.idTrack}/${this.totalPassangers}`
        );
      }
    },
    gotoMessages() {
      this.$router.replace(this.COMPANY_DOMAIN + "/admin/messages/list");
    },
    checkIfOverlapBooking() {
      let data = {
        idTour: this.idTour,
        idClient: localStorage.getItem("companyId"),
        idTrack: this.idTrack,
      };
      // console.log("data to send", data)
      HTTP.post("/external/checkoverlapbooking", data)
        .then((response) => {
          // console.log('is overlap')
          // console.log(response)
          this.showOverlapDialog = response.data.isOverlapBooking;
          this.messageOverlaDialog =
            response.data.type == "bookingInTour"
              ? "Ya tienes una solicitud o reserva en este viaje"
              : "Tienes una solicitud o reserva que se cruza con este viaje";
        })
        .catch((e) => {
          console.log(e);
          this.$Progress.fail();
        });
    },
    populateBookings() {
      let bktg = [];
      _.each(this.tour.seats, (seat) => {
        _.each(seat.booking_tracks, (bkt, index) => {
          // console.log(bkt.is_payment, bkt.status, index, this.idTrack)
          if (
            bkt.is_payment &&
            bkt.status == "paid" &&
            bkt.req_status == "ok"
          ) {
            bkt.main_passanger.track = bkt.track;
            bkt.main_passanger.code = `${bkt.main_passanger._id}${bkt.track}`;
            bktg.push(bkt.main_passanger);
          }
        });
      });

      bktg = _.uniq(bktg, "code");

      this.listPassagers = bktg;
    },
    getTickets() {
      let filters = {
        companyId: this.tour.id_company._id,
        since: "",
        until: "",
        track: "",
        codeTicket: "",
        passanger: "",
        agent: "",
        shortdate: "",
        shortdateF: "",
        unity: "",
        tour: this.tour.idTour,
      };
      HTTP.post("admin/tickets/find", filters)
        .then((response) => {
          // console.log('tickets')
          // console.log(response)
        })
        .catch((e) => {
          console.log(e);
          this.$Progress.fail();
        });
    },
    setPrefereces() {
      this.smoke.icon =
        this.user.preferences.smoke == "no"
          ? "fas fa-smoking-ban"
          : "fas fa-smoking";
      this.smoke.color =
        this.user.preferences.smoke == "no"
          ? "textpres3"
          : this.user.preferences.smoke == "sometimes"
          ? "textyellow"
          : "textgreen";
      this.smoke.text =
        this.user.preferences.smoke == "no"
          ? "No se fuma en el auto"
          : this.user.preferences.smoke == "sometimes"
          ? "Puedo hacer paradas para fumar"
          : "Se puede fumar en el auto";

      this.petFriendly.icon =
        this.user.preferences.pet_friendly == "no"
          ? "fas fa-paw"
          : "fas fa-paw";
      this.petFriendly.color =
        this.user.preferences.pet_friendly == "no"
          ? "textpres3"
          : this.user.preferences.pet_friendly == "sometimes"
          ? "textyellow"
          : "textgreen";
      this.petFriendly.text =
        this.user.preferences.pet_friendly == "no"
          ? "No se admiten mascotas"
          : this.user.preferences.pet_friendly == "sometimes"
          ? "Se admite, dependiendo de la mascota"
          : "Se admiten mascotas";

      this.music.icon =
        this.user.preferences.music == "no" ? "fas fa-music" : "fas fa-music";
      this.music.color =
        this.user.preferences.music == "no"
          ? "textpres3"
          : this.user.preferences.music == "sometimes"
          ? "textyellow"
          : "textgreen";
      this.music.text =
        this.user.preferences.music == "no"
          ? "Prefiero el silencio"
          : this.user.preferences.music == "sometimes"
          ? "Escucho música dependiendo del día"
          : "Con música a todas partes";

      this.talk.icon =
        this.user.preferences.talk == "no"
          ? "fas fa-comments"
          : "fas fa-comments";
      this.talk.color =
        this.user.preferences.talk == "no"
          ? "textpres3"
          : this.user.preferences.talk == "sometimes"
          ? "textyellow"
          : "textgreen";
      this.talk.text =
        this.user.preferences.talk == "no"
          ? "No soy de los que hablan mucho"
          : this.user.preferences.talk == "sometimes"
          ? "Hablo cuando me interesa el tema"
          : "Me encanta hablar de cualquier tema";

      this.automatic.icon = this.tour.automatic_booking
        ? "fas fa-bolt"
        : "fas fa-bolt";
      this.automatic.color = this.tour.automatic_booking
        ? "textgreen"
        : "textpres3";
      this.automatic.text = this.tour.automatic_booking
        ? "Aceptación automática"
        : "Respuesta manual a la reserva (el conductor tiene un tiempo límite para contestar)";
    },
    next() {
      if (this.isPackage) {
        this.$router.push(
          `/booking/tour/${this.idTour}/track/${this.idTrack}/${this.totalBox}/${this.totalFolder}`
        );
      } else {
        this.$router.push(
          `/booking/tour/${this.idTour}/track/${this.idTrack}/${this.totalPassangers}`
        );
      }
    },
    convertDate(date) {
      return moment(date).format("dddd D MMM");
    },
  },
};
</script>
<style>
.sticky-bottom {
  position: -webkit-sticky;
  position: sticky;
  flex: 1 100%;
  bottom: 0;
  background: #fff;
}

.u-separator-top {
  border-top: 1px solid #ddd;
}

.py-l {
  padding-top: 16px !important;
  padding-bottom: 16px !important;
}

.justify-center {
  justify-content: center !important;
}
</style>

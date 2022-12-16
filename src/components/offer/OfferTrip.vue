<template>
  <div>
    <div v-if="!showMap" class="px-2">
      <v-slide-y-transition>
        <div class="container-xxl">
          <v-container grid-list-md fill-height v-if="tour">
            <v-layout wrap justify-center row fill-height>
              <v-flex xs12 v-if="tour.route && !loading">
                <v-slide-y-transition>
                  <v-layout wrap justify-center row fill-height>
                    <v-card width="630" class="transparent" flat>
                      <v-layout row wrap>
                        <v-flex xs12 mt-4>
                          <h1 class="textpres--text">
                            Ofrecer viaje a {{ tour.id_company.name }}
                          </h1>
                        </v-flex>
                        <v-flex xs12>
                          <ListProfileButtons
                            :items="[tour.id_company]"
                          ></ListProfileButtons>
                        </v-flex>
                        <!--                         <v-flex xs12 mt-1>
                          <h2 class="textpres--text">{{convertDate(tour.date)}}</h2>
                        </v-flex> -->
                        <v-flex xs12 v-if="matchTours.length > 0">
                          <h3 class="textgreen--text font-weight-regular">
                            Tienes un viaje cercano que coincide con la
                            solicitud de {{ tour.id_company.name }}. Tiempo de
                            diferencia entre los viajes:
                            {{ matchTours[0].diff }} horas.
                          </h3>
                        </v-flex>
                        <v-flex xs12 v-else>
                          <h3 class="textorange--text font-weight-regular">
                            No tienes viajes cercanos que coincidan con la
                            solicitud de {{ tour.id_company.name }}
                          </h3>
                        </v-flex>
                        <v-flex xs12 mt-3 v-if="matchTours.length == 0">
                          <h2 class="textpres--text pb-2">
                            Detalles de la solicitud de
                            {{ tour.id_company.name }}
                          </h2>
                          <h2 class="textpres--text">
                            {{ convertDate(tour.date) }}
                          </h2>
                          <br />
                          <VerticalTrackInTourPrev
                            :tour="tour"
                            :idTrack="idTrack"
                          ></VerticalTrackInTourPrev>
                        </v-flex>
                        <v-flex xs12 mt-3 v-else>
                          <h2 class="textpres--text pb-2">
                            Detalles de tu viaje
                          </h2>
                          <h2 class="textpres--text">
                            {{ convertDate(matchTours[0].shortdate) }}
                          </h2>
                          <br />
                          <VerticalTrackInTourPrev
                            :tour="matchTours[0].tour"
                            :idTrack="String(matchTours[0].id)"
                          ></VerticalTrackInTourPrev>
                        </v-flex>
                        <v-flex xs12 v-if="matchTours.length > 0">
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
                        <!--                         <v-flex xs12>
                          <v-layout row wrap>
                            <v-flex xs12 v-if="!owner">
                              <ListButtonsWriteTo icon='far fa-comments' :color="'bluelight'" :items="[itemChat]"></ListButtonsWriteTo>
                            </v-flex>
                          </v-layout>
                        </v-flex> -->
                        <v-flex xs12 v-if="isDriver">
                          <v-divider></v-divider>
                        </v-flex>
                        <v-flex xs12> </v-flex>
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
        v-if="!isInfo && !loading"
      >
        <v-flex xs12 text-xs-center v-if="!owner && matchTours.length > 0">
          <v-btn
            @click="$router.push('?showComment=true')"
            color="btn-pri-medium"
            dark
          >
            Ofrecer viaje a {{ tour.id_company.name }}
          </v-btn>
        </v-flex>
        <v-flex xs12 text-xs-center v-else>
          <v-btn @click="gotoCreateTrip()" color="btn-pri-medium" dark>
            Crear viaje para invitar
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
    <v-dialog v-model="showComment" max-width="380" :fullscreen="true">
      <v-card flat class="pa-4" color="white">
        <!--         <v-toolbar height="55px" class="elevation-0 textpres--text" color="white">
          <v-btn flat icon large>
            <v-icon large color="gris" @click="showComment = false">arrow_back_ios</v-icon>
          </v-btn>
        </v-toolbar>  -->
        <v-layout row wrap align-center justify-center class="pb-5 pt-2">
          <v-flex xs12 mb-3 mt-5 text-xs-center>
            <div class="text-xs-center subhead">
              <h1 class="textpres2--text font-weight-bold">
                ¿Te gustaría agregar un comentario?
              </h1>
            </div>
          </v-flex>
          <div>
            <v-textarea
              height="200"
              style="width:360px"
              no-resize
              outline
              single-line
              hide-details
              v-model="comment"
              placeholder="Ejm. Hola. Te puedo llevar. Mi viaje es a la 11am y creo que te podría interesar."
            ></v-textarea>
          </div>
          <v-flex xs12 text-xs-center mt-4>
            <v-btn
              @click="$router.go(-1)"
              color="white"
              style="height:48px; width:48px;"
              fab
              dark
            >
              <v-icon color="primary">close</v-icon>
            </v-btn>
            <v-btn dark color="btn-pri-round" @click="sendOffer"
              >Enviar oferta</v-btn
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
import VerticalTrackInTourPrev from "../myComponents/VerticalTrackInTourPrev";
import Map from "../admin/route/trip/MapWithRoute";
import moment from "moment";
moment.locale("es");
import ListProfileButtons from "../myComponents/ListProfileButtons";
import ListButtonsWriteTo from "../myComponents/ListButtonsWriteTo";

import { HTTP } from "../../app.config";
export default {
  name: "info-trip",
  components: {
    VerticalTrackInTourPrev,
    Map,
    ListProfileButtons,
    ListButtonsWriteTo,
  },
  data() {
    return {
      showComment: false,
      comment: "",
      isDriver: true,
      loading: false,
      matchTours: [],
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
    "$route.query.showComment"(val) {
      this.showComment = !this.showComment;
    },
  },
  created() {
    this.loading = true;
    // console.log(this.horario)
    this.idTour = this.$route.params.idTour;
    this.idTrack = this.$route.params.idTrack;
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
        this.isPackage =
          this.tour.packages.box.total > 0 ||
          this.tour.packages.folder.total > 0;
        this.totalFolder = Number(this.tour.packages.folder.total);
        this.totalBox = Number(this.tour.packages.box.total);
        this.totalPassangers = this.tour.unity.seats[0].number;
        this.getMatchTrips();
        this.user = this.tour.id_company;
        this.owner = this.user._id == localStorage.getItem("companyId");
        if (!this.isInfo) {
          // this.checkIfOverlapBooking();
        }
      })
      .catch((e) => {
        console.log(e);
        this.loading = false;
      });
  },
  mounted() {},
  methods: {
    gotoCreateTrip() {
      let trackReq = this.tour.route.tracks[this.idTrack];
      let isEcomiendas = this.isPackage;
      let boxes = this.totalBox;
      let folders = this.totalFolder;
      let amountPassengers = this.totalPassangers;
      let dateDeparture = trackReq.shortdate;
      let timeDeparture = trackReq.departure;
      let placeDeparture = trackReq.lugar_origen;
      let placeArrival = trackReq.lugar_destino;
      let templateRoute = {
        mode: "offer",
        backto: this.$route.path,
        departure: {
          search: {
            name:
              placeDeparture.city +
              /*", " +*/
              /*placeDeparture.administrative +*/
              " " +
              placeDeparture.country,
          },
          meeting: {
            place: placeDeparture,
          },
        },
        arrival: {
          search: {
            name:
              placeArrival.city +
              /*", " +*/
              /*placeArrival.administrative +*/
              " " +
              placeArrival.country,
          },
          meeting: {
            place: placeArrival,
          },
        },
        stopover: [],
        tour: [],
        stops: [],
        departureDate: dateDeparture,
        departureTime: timeDeparture,
        seats: amountPassengers,
        automaticBooking: false,
        money: false,
        modalPayment: {
          money: 0,
          oil: 0,
          snacks: 0,
          culture: 0,
          conversation: 0,
        },
        comment: "",
        modalTour: "passangers",
        moneyForPackages: false,
        packages: {
          box: { total: boxes, price: 0 },
          folder: { total: folders, price: 0 },
        },
      };
      templateRoute = JSON.stringify(templateRoute);
      localStorage.setItem("route", templateRoute);
      this.$router.push(this.COMPANY_DOMAIN + "/admin/routes/new/departure");
    },
    getMatchTrips() {
      let trackReq = this.tour.route.tracks[this.idTrack];
      // console.log(trackReq)
      let isEcomiendas = this.isPackage;
      let boxes = 0;
      let folders = 0;
      let amountPassengers = this.totalPassangers;
      let dateDeparture = trackReq.shortdate;
      let timeDeparture = trackReq.departure;
      let placeDeparture = trackReq.lugar_origen;
      let placeArrival = trackReq.lugar_destino;
      let data = {
        salida: placeDeparture,
        destino: placeArrival,
        companyId: localStorage.getItem("companyId"),
        date_salida: dateDeparture,
        hora: timeDeparture,
        numberSeatsRequest: amountPassengers,
        shipment: { is: isEcomiendas, box: boxes, folder: folders },
      };
      HTTP.post("/offer/match", data)
        .then((response) => {
          this.matchTours = response.data;
          if (this.matchTours.length > 0) {
            // console.log('matchtour', this.matchTours)
            if (this.isPackage) {
              this.total =
                this.matchTours[0].tour.packages.box.price * this.totalBox +
                this.matchTours[0].tour.packages.folder.price *
                  this.totalFolder;
            } else {
              this.total =
                this.totalPassangers *
                this.matchTours[0].tour.route.tracks[this.matchTours[0].id]
                  .prices.types[1].types.adult.value;
            }
            this.loading = false;
          } else {
            console.log("no hay tours que coincidan");
            this.loading = false;
          }
        })
        .catch((e) => {
          console.log(e);
          this.loading = false;
        });
    },
    showNotiy(message) {
      this.$notify({
        title: "Aviso",
        message: message,
        type: "warning",
      });
    },
    sendOffer() {
      let data = {
        idTourUser: this.tour._id,
        idTourDriver: this.matchTours[0].idTour,
        idTrack: this.matchTours[0].id,
        dateTour: this.matchTours[0].fullDepartureDate,
        origin: this.matchTours[0].lugar_origen.city,
        arrival: this.matchTours[0].lugar_destino.city,
        zoneName: this.matchTours[0].lugar_origen.timezone.zoneName,
        company: this.matchTours[0].id_company._id,
        date: moment().format(),
        comment: this.comment,
      };

      // console.log(data)
      HTTP.post("/newoffer", data)
        .then((response) => {
          // console.log(response)
          let code = response.data.code;
          switch (code) {
            case "73":
              this.showNotiy("Usuario ya no necesita esta solicitud");
              break;
            case "74":
              this.showNotiy("El usuario ya no permite más ofertas");
              break;
            case "75":
              this.showNotiy("Ya has enviado una oferta a esta solicitud");
              break;
            case "0":
              this.show;
              this.$router.replace(
                `/${localStorage.getItem(
                  "domain"
                )}/admin/successful/newoffer?req=/`
              );
              break;
          }
        })
        .catch((e) => {
          console.log(e);
          this.showNotiy("Algo salió mal");
        });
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

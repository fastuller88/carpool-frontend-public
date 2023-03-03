<template>
  <div id="serachSchedule" class="gris5 mt-3">
    <div class="container-xl mx-auto">
      <v-container grid-list-md class="mt-0 pt-0">
        <v-layout row wrap>
          <v-flex xs12 mt-3 px-0>
            <v-card
              max-width="620"
              flat
              class="mx-auto"
              id="divContent"
              color="fff"
            >
              <!-- <v-flex xs12 class="messaging-thread-header" px-0 v-if="notification.booking"> -->
              <v-flex xs12 v-if="notification.subtype == 'TOUR_OFFER_USER'">
                <v-layout row wrap>
                  <v-flex xs12>
                    <h2 class="textpres--text">
                      De acuerdo a tu solicitud,
                      {{ chat.messages.content[0].sender.name }} te ha invitado
                      a reservar su viaje.
                    </h2>
                    <br />
                  </v-flex>
                </v-layout>
              </v-flex>
              <v-flex
                xs12
                class="messaging-thread-header"
                px-0
                v-if="showInfoTrip"
              >
                <v-list>
                  <v-list-tile @click="gotoPlanTrip">
                    <v-list-tile-content class="text-xs-left">
                      <v-list-tile-title
                        class="textpres3--text text-xs-left font-weight-black"
                      >
                        <v-layout row wrap align-center pl-1>
                          <v-icon
                            small
                            color="textpres3"
                            class="mr-2"
                            v-if="cancelled"
                            >fas fa-ban</v-icon
                          >
                          <span class="textpres--text font-weight-bold">{{
                            chat.tour.track.origin
                          }}</span>
                          <svg
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                            class="mx-2"
                            width="16"
                            height="16"
                            aria-hidden="true"
                          >
                            <g
                              fill="none"
                              stroke="#708C91"
                              stroke-width="2"
                              stroke-miterlimit="10"
                              stroke-linejoin="round"
                              stroke-linecap="round"
                              transform="rotate(180 12 12)"
                            >
                              <path d="M9 19l-7-7 7-7"></path>
                              <path d="M22 12H2"></path>
                            </g>
                          </svg>
                          <span class="textpres--text font-weight-bold">{{
                            chat.tour.track.arrival
                          }}</span>
                        </v-layout>
                      </v-list-tile-title>
                      <v-list-tile-sub-title>
                        <h3 class="textpres3--text">
                          {{ convertDate(chat.tour.date) }}
                          {{ chat.tour.departure }}
                        </h3>
                      </v-list-tile-sub-title>
                    </v-list-tile-content>
                    <v-list-tile-action>
                      <v-icon color="textpres3">fas fa-angle-right</v-icon>
                    </v-list-tile-action>
                  </v-list-tile>
                </v-list>
              </v-flex>
              <!--               <v-flex xs12 v-else>
                <v-progress-circular :size="42" color="greenintense" indeterminate></v-progress-circular>
              </v-flex> -->
              <v-flex xs12 v-if="chat.messages.content[0]">
                <v-layout row wrap>
                  <v-flex xs12>
                    <v-list subheader>
                      <v-list-tile
                        avatar
                        @click="gotoProfile(chat.messages.content[0].sender.id)"
                      >
                        <v-list-tile-avatar>
                          <img
                            size="44px"
                            :src="
                              avatar(chat.messages.content[0].sender.avatar)
                            "
                          />
                        </v-list-tile-avatar>
                        <v-list-tile-content>
                          <v-list-tile-title class="textpres2--text">{{
                            nameClient(chat.messages.content[0].sender)
                          }}</v-list-tile-title>
                        </v-list-tile-content>
                      </v-list-tile>
                    </v-list>
                    <ol>
                      <li>
                        <div class="kirk-message sc-kafWEX kPJDpo">
                          <div class="kirk-message-content">
                            <blockquote>
                              <div class="kirk-label">
                                <p
                                  v-html="
                                    getBodyNotification(
                                      chat.messages.content[0].sender.name
                                    )
                                  "
                                ></p>
                              </div>
                            </blockquote>
                          </div>
                          <span
                            class="kirk-text kirk-text-caption sc-ifAKCX cxprdv kirk-message-annotation"
                            >{{ getTime(chat.messages.content[0].date) }}</span
                          >
                          <div
                            class="sc-dnqmqq dlUgHq"
                            aria-hidden="true"
                          ></div>
                        </div>
                      </li>
                    </ol>
                  </v-flex>
                </v-layout>
              </v-flex>
              <v-flex xs12 px-3 v-if="showDetails">
                <v-layout row wrap>
                  <v-flex xs12>
                    <h4 class="textpres2--text">Detalles de la solicitud</h4>
                  </v-flex>
                  <v-flex xs12>
                    <h4 class="textpres3--text font-weight-regular">
                      Reserva: {{ detailsBooking }}
                    </h4>
                  </v-flex>
                  <v-flex xs12>
                    <h4 class="textpres3--text font-weight-regular">
                      Descripción:
                      {{ infoBooking.tickets[0].details_packages.description }}
                    </h4>
                  </v-flex>
                  <v-flex xs12>
                    <h4 class="textpres3--text font-weight-regular">
                      Aportación: ${{ infoBooking.total }}
                    </h4>
                  </v-flex>
                </v-layout>
              </v-flex>
              <v-flex xs12 v-if="showDetails">
                <v-divider></v-divider>
              </v-flex>
              <v-flex xs12 v-if="sendingResponse" text-xs-center>
                <v-progress-circular
                  :size="42"
                  color="greenintense"
                  indeterminate
                ></v-progress-circular>
              </v-flex>
              <v-flex xs12 v-if="notification.subtype == 'TOUR_OFFER_USER'">
                <v-layout row wrap>
                  <!--                   <v-flex xs12>
                    <h3 class="textpres3--text">De acuerdo a tu solicitud, {{chat.messages.content[0].sender.name}} te ha invitado a su viaje.</h3>
                    <v-layout row wrap align-center pl-1>
                      <span class="textpres--text font-weight-bold">{{chat.tour.track.origin}}</span>
                      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="mx-2" width="16" height="16" aria-hidden="true">
                        <g fill="none" stroke="#708C91" stroke-width="2" stroke-miterlimit="10" stroke-linejoin="round" stroke-linecap="round" transform="rotate(180 12 12)">
                          <path d="M9 19l-7-7 7-7"></path>
                          <path d="M22 12H2"></path>
                        </g>
                      </svg>
                      <span class="textpres--text font-weight-bold">{{chat.tour.track.arrival}}</span>
                    </v-layout>
                    <h3 class="textpres3--text">{{convertDate(chat.tour.date)}} {{chat.tour.departure}}</h3>
                  </v-flex> -->
                  <v-flex
                    xs12
                    v-if="
                      !isResponsedOffer &&
                        notification.subtype == 'TOUR_OFFER_USER' &&
                        !loadingStatusOffer
                    "
                  >
                    <v-layout row wrap>
                      <v-flex xs12>
                        <h3 class="textorange--text font-weight-regular">
                          Tiempo de diferencia entre tu viaje y el de la
                          invitación: {{ diffTime }} horas.
                        </h3>
                        <br />
                      </v-flex>
                      <v-flex xs12 sm6 text-xs-center text-sm-right>
                        <v-btn color="button-secondary" @click="rejectOffer"
                          >No esta vez</v-btn
                        >
                      </v-flex>
                      <v-flex xs12 sm6 text-xs-center text-sm-left>
                        <v-btn color="button-completion" @click="gotoPlanTrip"
                          >Ver viaje de
                          {{ chat.messages.content[0].sender.name }}</v-btn
                        >
                      </v-flex>
                    </v-layout>
                  </v-flex>
                </v-layout>
              </v-flex>
              <v-flex
                xs12
                v-if="
                  (notification.subtype == 'BOOKING_REQ_DRIVER' ||
                    notification.subtype == 'CR_BOOKING_REQ_DRIVER') &&
                    showButtonsResponse
                "
              >
                <v-layout row wrap>
                  <v-flex xs6 text-xs-right>
                    <v-btn
                      color="button-secondary"
                      @click="$router.push('?dialogreject=true')"
                      >Denegar</v-btn
                    >
                  </v-flex>
                  <v-flex xs6 text-xs-left>
                    <v-btn
                      color="button-completion"
                      @click="$router.push('?dialogaccept=true')"
                      >Aceptar</v-btn
                    >
                  </v-flex>
                </v-layout>
              </v-flex>
              <v-flex
                xs12
                v-if="
                  (notification.subtype == 'BOOKING_REQ_CLIENT' ||
                    notification.subtype == 'CR_BOOKING_REQ_CLIENT') &&
                    showButtonsResponse
                "
              >
                <v-layout row wrap>
                  <v-flex xs12 text-xs-center>
                    <v-btn
                      color="button-destruction"
                      round
                      @click="$router.push('?dialogcancel=true')"
                      >Cancelar solicitud</v-btn
                    >
                  </v-flex>
                </v-layout>
              </v-flex>
              <v-flex
                xs12
                v-if="
                  (notification.subtype == 'BOOKING_REQ_DRIVER' ||
                    notification.subtype == 'CR_BOOKING_REQ_DRIVER' ||
                    notification.subtype == 'BOOKING_REQ_CLIENT' ||
                    notification.subtype == 'CR_BOOKING_REQ_CLIENT') &&
                    !showButtonsResponse
                "
                text-xs-center
              >
                <el-alert
                  v-if="isCompletedActionButtons"
                  :title="titleResponse"
                  :type="typeAlert"
                  :closable="false"
                >
                </el-alert>
              </v-flex>
              <v-flex
                xs12
                text-xs-center
                v-if="
                  isResponsedOffer && notification.subtype == 'TOUR_OFFER_USER'
                "
              >
                <el-alert
                  title="Invitación respondida"
                  type="info"
                  :closable="false"
                >
                </el-alert>
              </v-flex>
            </v-card>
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
            <h1 class="white--text">Estás a punto de cancelar tu solicitud.</h1>
          </v-flex>
          <v-flex xs12 class="text-xs-center" px-3 mt-5>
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
              @click="responseReq('reject-client')"
              color="button-destruction"
              >Cancelar solicitud</v-btn
            >
          </v-flex>
        </v-layout>
      </v-card>
    </v-dialog>
    <v-dialog
      v-model="showDialogAcceptDriver"
      transition="dialog-bottom-transition"
      :fullscreen="true"
    >
      <v-card flat class="pa-4" color="textpres">
        <v-layout row wrap align-center justify-center class="py-5">
          <v-flex xs12 text-xs-center mt-5>
            <!-- <img src="../../../../../static/img/ilustrations/undraw_towing_6yy4.svg" width="300" /> -->
            <v-icon color="textgreen" size="100px">fas fa-info-circle</v-icon>
          </v-flex>
          <v-flex
            xs12
            text-xs-center
            py-2
            mt-5
            v-if="!showCompleteButton"
            style="max-width:360px"
          >
            <h1 class="white--text">Estás a punto de aceptar la solicitud.</h1>
          </v-flex>
          <v-flex xs12 class="text-xs-center" px-3 mt-5>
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
              dark
              @click="responseReq('ok')"
              color="button-completion"
              >Aceptar solicitud</v-btn
            >
          </v-flex>
        </v-layout>
      </v-card>
    </v-dialog>
    <v-dialog
      v-model="showDialogRejectDriver"
      transition="dialog-bottom-transition"
      :fullscreen="true"
    >
      <v-card flat class="pa-4" color="textpres">
        <v-layout row wrap align-center justify-center class="py-5">
          <v-flex xs12 text-xs-center mt-5>
            <!-- <img src="../../../../../static/img/ilustrations/undraw_towing_6yy4.svg" width="300" /> -->
            <v-icon color="textpres3" size="100px"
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
            <h1 class="white--text">Estás a punto de denegar la solicitud.</h1>
          </v-flex>
          <v-flex xs12 class="text-xs-center" px-3 mt-5>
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
              @click="responseReq('reject')"
              color="button-secondary"
              >Denegar solicitud</v-btn
            >
          </v-flex>
        </v-layout>
      </v-card>
    </v-dialog>
  </div>
</template>
<script>
import axios from "axios";
import moment from "moment";
moment.locale("es");
import * as _ from "underscore";
require("../../../../static/css/style.css");
import store from "../../../store";
import { HTTP, APIENDPOINT, URLWEB, APP_NAME } from "../../../app.config";

let socket = "";

export default {
  name: "chat-messages",
  components: {},
  data() {
    return {
      isCompletedActionButtons: false,
      diffTime: "",
      tourReq: {},
      loadingStatusOffer: false,
      isResponsedOffer: false,
      showDialogAcceptDriver: false,
      showDialogRejectDriver: false,
      showCompleteButton: false,
      showDialog: false,
      showInfoTrip: false,
      showDetails: false,
      detailsBooking: "No hay detalle del booking",
      titleResponse: "",
      typeAlert: "info",
      cancelled: false,
      activeTourButton: true,
      infoBooking: {},
      sendingResponse: false,
      showButtonsResponse: false,
      APP_NAME: APP_NAME,
      idTrack: "",
      notification: {},
      idTour: "",
      idMesage: "",
      isWriteTo: false,
      styleWidth: "",
      chat: {
        _id: "",
        tour: {
          id: 0,
          departure: "",
          date: "",
          track: { id: "", origin: "", arrival: "" },
        },
        messages: {
          date: moment().format(),
          content: [],
        },
      },
      text: "",
      iconSend: "send",
      actualCompany: "2",
      sender: "",
      receiver: "",
    };
  },
  filters: {},
  computed: {},
  watch: {
    "$route.query.dialogcancel"(val) {
      this.showDialog = !this.showDialog;
    },
    "$route.query.dialogaccept"(val) {
      this.showDialogAcceptDriver = !this.showDialogAcceptDriver;
    },
    "$route.query.dialogreject"(val) {
      this.showDialogRejectDriver = !this.showDialogRejectDriver;
    },
    "$vuetify.breakpoint"(val) {
      this.onResize();
    },
  },

  created() {
    this.actualCompany = localStorage.getItem("companyId"); // this.receiver =
    this.idMesage = this.chat._id = this.$route.params.idMessage;
    this.loadChats();
  },
  mounted() {
    this.onResize();
    this.$vuetify.goTo(999999, {
      duration: 0,
      offset: 0,
      easing: "easeInOutCubic",
    });
  },
  methods: {
    calculateDiffTime() {
      let dateDepartureReq = this.tourReq.shortdate;
      let timeDepartureReq = this.tourReq.departure;
      let dateTrack = moment(this.notification.tour.date).format("YYYY-MM-DD");
      let timeTrack = this.notification.tour.departure;
      let trackDeparture = moment(dateTrack + " " + timeTrack);
      let reqDeparture = moment(dateDepartureReq + " " + timeDepartureReq);
      this.diffTime = trackDeparture.diff(reqDeparture, "hours");
    },
    getTourReqTrip() {
      let data = {
        id: this.notification.tour_user.id,
        counter: "none",
        client: localStorage.getItem("companyId"),
      };
      HTTP.post("schedule/find/tours/getone", data)
        .then((response) => {
          this.tourReq = response.data;
          this.calculateDiffTime();
        })
        .catch((e) => {
          console.log(e);
        });
    },
    rejectOffer() {
      let data = {
        idTourUser: this.notification.tour_user.id,
        idTourDriver: this.notification.tour.id,
        company: this.notification.content[0].sender.id,
      };
      HTTP.post("rejectoffer", data)
        .then((response) => {
          let code = response.data.code;
          this.isResponsedOffer = true;
        })
        .catch((e) => {
          console.log(e);
          this.$notify({
            title: "Aviso",
            message: "Algo salió mal",
            type: "eror",
          });
        });
    },
    getBooking() {
      HTTP.get("external/booking/find/" + this.notification.booking)
        .then((res) => {
          this.infoBooking = res.data;
          let tickets = this.infoBooking.tickets;
          // let uniqTickets = _.uniq(tickets, 'passanger_type');

          let description = "";

          if (tickets[0].passanger_type == "adult") {
            description =
              tickets.length + (tickets.length == 1 ? " Viajero" : " Viajeros");
          }

          let boxes = _.filter(tickets, (ticket) => {
            return ticket.passanger_type == "box";
          });

          let folder = _.filter(tickets, (ticket) => {
            return ticket.passanger_type == "folder";
          });

          let descriptionBoxes =
            boxes.length + (boxes.length == 1 ? " Paquete" : " Paquetes");
          let descriptionFolders =
            folder.length + (folder.length == 1 ? " Sobre" : " Sobres");

          if (boxes.length > 0) {
            this.showDetails = true;
            description += descriptionBoxes;
          }

          if (folder.length > 0) {
            this.showDetails = true;
            description +=
              boxes.length > 0 ? ", " + descriptionFolders : descriptionFolders;
          }

          this.detailsBooking = description;
        })
        .catch((e) => {
          console.log(e);
        });
    },
    checkreqstatusbooking() {
      this.isCompletedActionButtons = false;
      // let isOwner = this.actualCompany  == this.messages.receiver ? true : false;
      let data = {
        idTour: this.notification.tour.id,
        idBooking: this.notification.booking,
      };
      HTTP.post("external/checkreqstatusbooking", data)
        .then((response) => {
          this.isCompletedActionButtons = true;
          this.showButtonsResponse =
            response.data.status == "unresponsed" ? true : false;
          this.titleResponse =
            response.data.type == "ok"
              ? "Solicitud aceptada"
              : "Solicitud cancelada/denegada";
          this.typeAlert = response.data.type == "ok" ? "success" : "info";
        })
        .catch((e) => {
          console.log(e);
          console.log("fail checkreqstatusbooking " + e);
          this.isCompletedActionButtons = true;
          this.showButtonsResponse = false;
        });
    },
    tourofferstatus() {
      this.loadingStatusOffer = true;
      let data = {
        idTourUser: this.notification.tour_user.id,
        idTourDriver: this.notification.tour.id,
      };
      HTTP.post("tourofferstatus", data)
        .then((response) => {
          this.isResponsedOffer =
            response.data.data.status == "pending" ? false : true;
          this.loadingStatusOffer = false;
        })
        .catch((e) => {
          console.log(e);
          console.log("fail tourofferstatus " + e);
          this.isResponsedOffer = true;
          this.loadingStatusOffer = false;
        });
    },
    responseReq(status) {
      // let isOwner = this.actualCompany  == this.messages.receiver ? true : false;
      this.sendingResponse = true;
      let data = {
        status: status,
        idTour: this.notification.tour.id,
        idBooking: this.notification.booking,
        notification: this.notification,
        sender: this.actualCompany,
        token: localStorage.getItem("token"),
        url_service: APIENDPOINT,
        typeBooking: this.notification.subtype.includes("CR_")
          ? "packages"
          : "passanger",
      };
      HTTP.post("external/responserequestbooking", data)
        .then((response) => {
          this.sendingResponse = false;
          this.showButtonsResponse = false;
          this.titleResponse =
            data.status == "ok"
              ? "Solicitud aceptada"
              : "Solicitud cancelada/denegada";
          this.typeAlert = data.status == "ok" ? "success" : "info";
          this.$router.go(-1);
        })
        .catch((e) => {
          console.log(e);
          this.sendingResponse = false;
          this.showButtonsResponse = false;
          // this.typeAlert = 'info';
          this.$notify({
            title: "Error",
            message: "Ya no se puede responder/cancelar esta solicitud",
            type: "error",
          });
        });
    },
    getBodyNotification(senderName) {
      let result = "";
      switch (this.notification.subtype) {
        case "TOUR_OFFER_REJECT_DRIVER":
          result = `Lo sentimos. En esta ocasión tu viaje no es conveniente para <strong>${senderName}</strong>.`;
          break;
        case "TOUR_OFFER_DRIVER":
          result = `Tu invitación de viaje ha sido enviada al viajero <strong>${senderName}</strong>. Si el viajero reserva contigo, recibirás su número de celular para acordar los últimos detalles.`;
          break;
        case "BOOKING_REQ_CLIENT":
          result = `Tu solicitud de reserva ha sido enviada al conductor. <strong>${senderName}</strong> tiene ${this.notification.content[0].body} para aceptar tu solicitud de reserva. Si el conductor acepta, recibirás su número de celular para acordar los últimos detalles.`;
          break;
        case "BOOKING_REQ_CANCELLED_USER":
          result = `Has cancelado tu solicitud de reserva al conductor <strong>${senderName}</strong>.`;
          break;
        case "CR_BOOKING_REQ_CLIENT":
          result = `Tu solicitud de reserva ha sido enviada al conductor. <strong>${senderName}</strong> tiene ${this.notification.content[0].body} para aceptar tu solicitud de reserva. Si el conductor acepta, recibirás su número de celular para acordar los últimos detalles.`;
          break;
        case "CR_BOOKING_REQ_CANCELLED_USER":
          result = `Has cancelado tu solicitud de reserva al conductor <strong>${senderName}</strong>.`;
          break;
        case "BOOKING_REQ_DRIVER":
          result = `¡Hola! me gustaría viajar contigo.`;
          break;
        case "BOOKING_REQ_CANCELLED_DRIVER":
          result = `Lo siento, he cancelado mi solicitud de viaje.`;
          break;
        case "CR_BOOKING_REQ_CANCELLED_DRIVER":
          result = `Lo siento, he cancelado mi solicitud de envío de encomienda.`;
          break;
        case "CR_BOOKING_REQ_DRIVER":
          result = "¡Hola! me gustaría enviar una encomienda.";
          break;
        case "BOOKED_DRIVER":
          result = `¡Hola! he reservado tu viaje. Este es mi número de contacto
          <a href="https://wa.me/${this.formattPhoneNumber(
            this.infoBooking.client.company.phone.number
          )}">${
            this.infoBooking.client
              ? this.infoBooking.client.company.phone.number
              : ""
          }</a>.`;
          break;
        case "CR_BOOKED_DRIVER":
          result = `¡Hola! he reservado el envío de encomiendas. Este es mi
          número de contacto <a href="https://wa.me/${this.formattPhoneNumber(
            this.infoBooking.client.company.phone.number
          )}"> ${
            this.infoBooking.client
              ? this.infoBooking.client.company.phone.number
              : ""
          }</a>.`;
          break;
        case "BOOKING_REJECT_CLIENT":
          result = `Lo sentimos mucho 😞 El conductor <strong>${senderName}</strong> ha denegado tu solicitud.<br/>Los conductores con viajes de aceptación manual tienen el derecho de aceptar o rechazar las solicitudes.<br/>Si gustas puedes buscar un nuevo viaje.`;
          break;
        case "CR_BOOKING_REJECT_CLIENT":
          result = `Lo sentimos mucho 😞 El conductor <strong>${senderName}</strong> ha denegado tu solicitud.<br/>Los conductores con viajes de aceptación manual tienen el derecho de aceptar o rechazar las solicitudes.<br/>Si gustas puedes buscar un nuevo viaje para enviar tu encomienda.`;
          break;
        case "BOOKING_REJECT_DRIVER":
          result = `Has denegado la solicitud de viaje a <strong>${senderName}</strong>. Los asientos están nuevamente disponibles.`;
          break;
        case "CR_BOOKING_REJECT_DRIVER":
          result = `Has denegado la solicitud de encomienda a <strong>${senderName}</strong>. Las encomiendas están nuevamente disponibles.`;
          break;
        case "BOOKING_ACCEPT_DRIVER":
          result = `¡Felicidades! <strong>${senderName}</strong> ahora es tu
          viajero. Para facilitar la coordinación del viaje, se han enviado tus
          datos al viajero.<br/><br/> Este es el número de ${senderName}: <a
          href="https://wa.me/${this.formattPhoneNumber(
            this.infoBooking.client.company.phone.number
          )}">
            ${
              this.infoBooking.client
                ? this.infoBooking.client.company.phone.number
                : ""
            }</a>`;
          break;
        case "CR_BOOKING_ACCEPT_DRIVER":
          result = `¡Felicidades! <strong>${senderName}</strong> tienes una nueva encomienda. Para facilitar la coordinación se han enviado tus datos al viajero.`;
          break;
        case "TOUR_CANCELLED_USER":
          this.activeTourButton = false;
          this.cancelled = true;
          result = this.chat.messages.content[0].body;
          break;
        case "TOUR_CANCELLED_DRIVER":
          this.activeTourButton = false;
          this.cancelled = true;
          result = this.chat.messages.content[0].body;
          break;
        case "EVAL_RESULT":
          this.activeTourButton = false;
          result = this.chat.messages.content[0].body;
          break;
        default:
          result = this.chat.messages.content[0].body;
          break;
      }

      if (this.chat.booking) {
        result += `<br/><br/> <strong>Total de viajeros: ${this.infoBooking.tickets.length}</strong>
      <br/><strong>Valor total: $${this.infoBooking.total}</strong>
      `;
      }
      return result;
    },
    formattPhoneNumber(number) {
      if (!number) return "";
      let phone = number.toString();
      phone = "593" + phone.replace(/ /g, "").substring(1);
      return phone;
    },
    changeNotifications() {
      //TODO: cada  vez que leo uno calcular cuantas quedan pendientes
      // localStorage.setItem('notifications', false);
      let vm = this;
      setTimeout(function() {
        vm.$root.$emit("refreshMenu", "reload");
      }, 1200);
    },
    populateTour(tour, idTrack) {
      let track = tour.route.tracks[idTrack];
      let departure = track.lugar_origen.city;
      let arrival = track.lugar_destino.city;
      return {
        id: tour._id,
        date: tour.shortdate,
        departure: track.departure,
        timezone: tour.route.tracks[idTrack].lugar_origen.timezone,
        track: { id: idTrack, origin: departure, arrival: arrival },
      };
    },
    loadChats() {
      this.chat._id = this.idMesage;
      HTTP.post("message", {
        id: this.idMesage,
        idUsuario: localStorage.getItem("companyId"),
      })
        .then((response) => {
          this.$store.dispatch(
            "setStatusNotifications",
            localStorage.getItem("companyId")
          );
          let messages = response.data.data;
          this.notification = messages;
          (this.receiver =
            messages.sender._id == localStorage.getItem("companyId")
              ? messages.receiver
              : messages.sender._id),
            (this.chat.tour = messages.tour);
          this.chat.messages.date = messages.date_created;
          let contents = _.map(messages.content, (content) => {
            let sender = {
              avatar: content.sender.logo,
              name: content.sender.name,
              id: content.sender._id,
            };
            content.sender = sender;
            return content;
          });
          this.chat.messages.content = contents;
          this.changeNotifications();

          if (this.notification.subtype == "TOUR_OFFER_USER") {
            this.getTourReqTrip();
            this.tourofferstatus();
          }

          if (
            this.notification.subtype == "BOOKING_REQ_DRIVER" ||
            this.notification.subtype == "CR_BOOKING_REQ_DRIVER" ||
            this.notification.subtype == "BOOKING_REQ_CLIENT" ||
            this.notification.subtype == "CR_BOOKING_REQ_CLIENT"
          ) {
            this.checkreqstatusbooking();
          }
          if (
            this.notification.subtype == "LICENSE_VAL_REQUEST" ||
            this.notification.subtype == "LICENSE_VAL_SUCCESS" ||
            this.notification.subtype == "LICENSE_VAL_REJECT" ||
            this.notification.subtype == "LICENSE_VAL_FAIL" ||
            this.notification.subtype == "ID_VAL_REQUEST" ||
            this.notification.subtype == "ID_VAL_SUCCESS" ||
            this.notification.subtype == "ID_VAL_REJECT" ||
            this.notification.subtype == "ID_VAL_FAIL" ||
            this.notification.subtype == "TOUR_OFFER_REJECT_DRIVER"
          ) {
            this.showInfoTrip = false;
            this.showDetails = false;
          } else {
            this.showInfoTrip = true;
            // this.showDetails = false;
          }

          if (this.notification.booking) {
            this.getBooking();
          }
        })
        .catch((e) => {
          console.log(e);
        });
    },
    gotoPlanTrip() {
      if (
        this.notification.subtype == "TOUR_OFFER_DRIVER" ||
        this.notification.subtype == "TOUR_OFFER_USER" ||
        this.notification.subtype == "TOUR_OFFER_REJECT_DRIVER"
      ) {
        console.log("===>", this.tourReq);
        if (
          this.tourReq.modal_tour == "packages" ||
          this.tourReq.modal_tour === "packages-user"
        ) {
          this.$router.push(
            `/search/trip/info/${this.chat.tour.id}/track/${this.chat.tour.track.id}/${this.tourReq.packages.box.total}/${this.tourReq.packages.folder.total}`
          );
        } else {
          this.$router.push(
            `/search/trip/info/${this.chat.tour.id}/track/${this.chat.tour.track.id}/${this.tourReq.unity.seats[0].number}`
          );
        }
      } else if (this.infoBooking && this.activeTourButton) {
        this.$router.push(
          `/search/trip/info/${this.chat.tour.id}/track/${this.chat.tour.track.id}/${this.infoBooking.tickets.length}?info=true`
        );
      }
    },
    gotoProfile(idProfile) {
      if (
        this.notification.subtype !== "BOOKING_REQ_CLIENT" &&
        this.notification.subtype !== "BOOKING_REQ_CANCELLED_USER" &&
        this.notification.subtype !== "CR_BOOKING_REQ_CANCELLED_USER" &&
        this.notification.subtype !== "CR_BOOKING_REQ_CLIENT" &&
        this.notification.subtype !== "BOOKING_REJECT_CLIENT" &&
        this.notification.subtype !== "CR_BOOKING_REJECT_CLIENT" &&
        this.notification.subtype !== "BOOKING_REJECT_DRIVER" &&
        this.notification.subtype !== "CR_BOOKING_REJECT_DRIVER" &&
        this.notification.subtype !== "BOOKING_ACCEPT_DRIVER" &&
        this.notification.subtype !== "ID_VAL_SUCCESS" &&
        this.notification.subtype !== "ID_VAL_REJECT" &&
        this.notification.subtype !== "LICENSE_VAL_SUCCESS" &&
        this.notification.subtype !== "LICENSE_VAL_REJECT" &&
        this.notification.subtype !== "TOUR_CANCELLED_DRIVER" &&
        this.notification.subtype !== "TOUR_CANCELLED_USER" &&
        this.notification.subtype !== "TOUR_OFFER_DRIVER" &&
        this.notification.subtype !== "TOUR_OFFER_REJECT_DRIVER" &&
        this.notification.subtype !== "BOOKING_CANCELLED_USER" &&
        this.notification.subtype !== "CR_BOOKING_CANCELLED_USER" &&
        this.notification.subtype !== "CR_BOOKING_ACCEPT_DRIVER"
      ) {
        this.$router.push("/user/profile/" + idProfile);
      }
      // this.route.pus()
    },
    convertDate(date) {
      return moment(date).format("ddd D MMM");
    },
    getTime(date) {
      return moment(date).format("HH:ss");
    },
    changeDate(message, index) {
      if (index == 0) {
        return true;
      } else {
        return (
          moment(message.date).format("DD-MM-YYYY") !==
          moment(this.chat.messages.content[index - 1].date).format(
            "DD-MM-YYYY"
          )
        );
      }
    },
    onResize() {
      try {
        var divContent = document.getElementById("divContent").offsetWidth;
        this.styleWidth = "width: " + divContent + "px";
      } catch (err) {
        console.log(err);
      }
    },
    nameClient(sender) {
      let name = "";
      if (
        this.notification.subtype == "BOOKING_REQ_CLIENT" ||
        this.notification.subtype == "BOOKING_REQ_CANCELLED_USER" ||
        this.notification.subtype == "CR_BOOKING_REQ_CLIENT" ||
        this.notification.subtype == "BOOKING_REJECT_CLIENT" ||
        this.notification.subtype == "CR_BOOKING_REJECT_CLIENT" ||
        this.notification.subtype == "BOOKING_REJECT_DRIVER" ||
        this.notification.subtype == "CR_BOOKING_REJECT_DRIVER" ||
        this.notification.subtype == "BOOKING_ACCEPT_DRIVER" ||
        this.notification.subtype == "ID_VAL_SUCCESS" ||
        this.notification.subtype == "ID_VAL_REJECT" ||
        this.notification.subtype == "LICENSE_VAL_SUCCESS" ||
        this.notification.subtype == "LICENSE_VAL_REJECT" ||
        this.notification.subtype == "TOUR_CANCELLED_DRIVER" ||
        this.notification.subtype == "TOUR_CANCELLED_USER" ||
        this.notification.subtype == "TOUR_OFFER_DRIVER" ||
        this.notification.subtype == "TOUR_OFFER_REJECT_DRIVER" ||
        this.notification.subtype == "CR_BOOKING_ACCEPT_DRIVER"
      ) {
        name = this.APP_NAME;
      } else {
        name = sender.name;
      }
      return name;
    },
    getAppLogo(type) {
      let result = type.contains("REQ");
    },
    avatar(item) {
      let result = "";
      let urlweb = URLWEB + "upload/";
      if (
        this.notification.subtype == "BOOKING_REQ_CLIENT" ||
        this.notification.subtype == "BOOKING_REQ_CANCELLED_USER" ||
        this.notification.subtype == "CR_BOOKING_REQ_CLIENT" ||
        this.notification.subtype == "CR_BOOKING_REQ_CANCELLED_USER" ||
        this.notification.subtype == "BOOKING_REJECT_CLIENT" ||
        this.notification.subtype == "CR_BOOKING_REJECT_CLIENT" ||
        this.notification.subtype == "BOOKING_REJECT_DRIVER" ||
        this.notification.subtype == "CR_BOOKING_REJECT_DRIVER" ||
        this.notification.subtype == "BOOKING_ACCEPT_DRIVER" ||
        this.notification.subtype == "ID_VAL_REJECT" ||
        this.notification.subtype == "ID_VAL_SUCCESS" ||
        this.notification.subtype == "LICENSE_VAL_SUCCESS" ||
        this.notification.subtype == "LICENSE_VAL_REJECT" ||
        this.notification.subtype == "TOUR_CANCELLED_DRIVER" ||
        this.notification.subtype == "TOUR_CANCELLED_USER" ||
        this.notification.subtype == "TOUR_OFFER_DRIVER" ||
        this.notification.subtype == "TOUR_OFFER_REJECT_DRIVER" ||
        this.notification.subtype == "BOOKING_CANCELLED_USER" ||
        this.notification.subtype == "CR_BOOKING_CANCELLED_USER" ||
        this.notification.subtype == "CR_BOOKING_ACCEPT_DRIVER"
      ) {
        result = urlweb + "kombicarnotifications.svg";
        // this.getAppLogo(this.notification.subtype);
      } else {
        result = item ? urlweb + item : urlweb + "company_default.svg";
      }

      return result;

      //

      // keyAvatar++
    },
  },
};
</script>
<style scoped>
.messaging-thread-header {
  position: sticky !important;
  position: -webkit-sticky !important;
  background-color: #fff !important;
  z-index: 1 !important;
  top: 0px !important;
}

.messaging-thread-footer {
  background-color: #fff;
  position: fixed;
  bottom: -28px;
}

ol,
ul {
  list-style: none;
}

.kPJDpo {
  display: flex;
  flex-direction: column;
}

.kPJDpo .kirk-message-content,
.kPJDpo .kirk-message-annotation {
  display: flex;
  margin-left: 15px;
  margin-right: 48px;
  padding-right: 1px;
}

.kPJDpo .kirk-message-content {
  word-break: break-word;
}

.kPJDpo blockquote {
  display: inline-block;
  padding-bottom: 4px;
  margin: 0px;
}

.kPJDpo .kirk-label {
  position: relative;
  color: rgb(5, 71, 82);
  font-size: 16px;
  line-height: 20px;
  padding: 16px;
  border-radius: 0px 16px 16px;
  background: rgba(0, 0, 0, 0.04);
}

.kPJDpo .kirk-label p {
  white-space: pre-line;
  margin: 0px;
}

.kPJDpo .kirk-message-annotation {
  padding-left: 16px;
}

.kPJDpo .kirk-message-content,
.kPJDpo .kirk-message-annotation {
  display: flex;
  margin-left: 15px;
  margin-right: 48px;
}

.cxprdv.kirk-text-caption {
  color: rgb(112, 140, 145);
  font-size: 13px;
  line-height: 16px;
}

.cxprdv {
  font-weight: 400;
  margin: 0px;
}

.dlUgHq {
  padding-top: 16px;
}

.v-list--subheader {
  padding-bottom: 0px !important;
}

.v-avatar {
  height: 48px !important;
  width: 48px !important;
}

.kPJDpo.kirk-active .kirk-message-content,
.kPJDpo.kirk-active .kirk-message-annotation {
  margin-left: 96px;
  margin-right: 0px;
  -webkit-box-pack: end;
  justify-content: flex-end;
}

.kPJDpo .kirk-message-content,
.kPJDpo .kirk-message-annotation {
  display: flex;
}

.kPJDpo .kirk-message-content {
  word-break: break-word;
}

.kPJDpo {
  display: flex;
  flex-direction: column;
}

.kPJDpo blockquote {
  display: inline-block;
  padding-bottom: 4px;
  margin: 0px;
}

.kPJDpo.kirk-active .kirk-label {
  color: rgb(255, 255, 255);
  border-top-left-radius: 16px;
  border-bottom-right-radius: 0px;
  background: rgb(5, 71, 82);
  padding-right: 2px !;
}

.kPJDpo .kirk-label {
  position: relative;
  font-size: 16px;
  line-height: 20px;
  padding: 16px;
  border-radius: 0px 16px 16px;
}

.kPJDpo .kirk-label p {
  white-space: pre-line;
  margin: 0px;
}

.iNbrRr {
  padding-top: 8px;
}

.el-alert--success {
  color: #67c23a;
  background-color: #f0f9eb;
  padding: 12px 12px 12px !important;
  /*border: 1px solid #5dd167 ! important;*/
}

.el-alert--info {
  background-color: #f4f4f5;
  color: #909399;
  padding: 12px 12px 12px !important;
}

.el-alert--warning {
  color: #ffca0c !important;
  background-color: #ffca0c !important;
  padding: 12px 12px 12px !important;
  border: 1px solid #5e90cc !important;
}

.el-alert--error {
  color: #df1b0a !important;
  background-color: #fff2f1 !important;
  padding: 12px 12px 12px !important;
  border: 1px solid #f53727 !important;
}
</style>

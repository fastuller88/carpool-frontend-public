<template>
  <div>
    <v-list two-line>
      <template v-for="(item, index) in items">
        <v-list-tile @click="click(item)">
          <v-list-tile-content class="text-xs-left">
            <v-list-tile-title
              class="textpres3--text text-xs-left font-weight-regular"
            >
              <h4 :class="item.read ? 'font-weight-regular' : 'font-weight-bold'">{{ getTitle(item) }}</h4>
            </v-list-tile-title>
            <v-list-tile-sub-title>
              <!-- <v-layout row wrap align-center pl-1> -->
              <!-- <v-layout row wrap align-center pl v-if="item.booking"> -->
              <v-layout row wrap align-center v-if="showInfoTour(item)">
                <span class="textpres3--text font-weight-regular">{{
                  item.body.split("-")[0]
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
                <span class="textpres3--text font-weight-regular">{{
                  item.body.split("-")[1]
                }}</span>
              </v-layout>
              <small class="textpres3--text">{{
                convertDate(item.date)
              }}</small>
            </v-list-tile-sub-title>
          </v-list-tile-content>
          <v-list-tile-avatar>
            <v-badge overlap color="textredintense" v-model="!item.read">
              <template v-slot:badge>
                <v-icon dark small>
                  fas fa-comment
                </v-icon>
              </template>
              <v-avatar :size="48" color="gris5">
                <img :src="avatar(item)" />
              </v-avatar>
            </v-badge>
          </v-list-tile-avatar>
          <v-list-tile-action>
            <v-icon color="textpres3">fas fa-angle-right</v-icon>
          </v-list-tile-action>
        </v-list-tile>
      </template>
    </v-list>
  </div>
</template>
<script>
import * as _ from "underscore";
import moment from "moment";
import { URLWEB } from "../../app.config";

moment.locale("es");
export default {
  props: {
    items: {
      type: Array,
      default: {
        title: "texto default",
        id: "/",
        body: "",
        date: "",
        avatar: "",
        type: "chat",
      },
    },
  },
  data() {
    return {
      COMPANY_DOMAIN: "/" + localStorage.getItem("domain"),
    };
  },
  watch: {},
  computed: {},
  methods: {
    showInfoTour(item) {
      let result = false;
      switch (item.subtype) {
        case "ID_VAL_SUCCESS":
          result = false;
          break;
        case "ID_VAL_REJECT":
          result = false;
          break;
        case "LICENSE_VAL_SUCCESS":
          result = false;
          break;
        case "LICENSE_VAL_REJECT":
          result = false;
          break;
        case "APP":
          result = false;
          break;
        default:
          result = true;
      }
      return result;
    },
    getTitle(item) {
      // console.log(item)
      let title = "";
      if (item.type == "chat") {
        title = item.title;
      } else {
        switch (item.subtype) {
          case "TOUR_OFFER_REJECT_DRIVER":
            title = "Invitación no aceptada por " + item.sender.name;
            break;
          case "BOOKED_CLIENT":
            title = item.title + " con " + item.sender.name;
            break;
          case "CR_BOOKED_CLIENT":
            title = item.title + " con " + item.sender.name;
            break;
          case "BOOKED_DRIVER":
            title = item.sender.name + " ha reservado tu viaje";
            break;
          case "BOOKING_CANCELLED_DRIVER":
            title = item.sender.name + " ha cancelado su reserva";
            break;
          case "CR_BOOKING_CANCELLED_DRIVER":
            title = item.sender.name + " ha cancelado su envío de encomienda";
            break;
          case "CR_BOOKED_DRIVER":
            title = item.sender.name + " ha reservado una encomienda";
            break;
          case "BOOKING_REQ_DRIVER":
            title = item.sender.name + " ha solicitado viajar contigo";
            break;
          case "BOOKING_REQ_CANCELLED_DRIVER":
            title = item.sender.name + " ha cancelado su solicitud";
            break;
          case "CR_BOOKING_REQ_CANCELLED_DRIVER":
            title = item.sender.name + " ha cancelado su solicitud";
            break;
          case "CR_BOOKING_REQ_DRIVER":
            title = item.sender.name + " ha solicitado enviar encomienda";
            break;
          case "BOOKING_REQ_CLIENT":
            title =
              "Solicitud de viaje enviada al conductor " + item.sender.name;
            break;
          case "BOOKING_REQ_CANCELLED_USER":
            title =
              "Cancelación de solicitud de viaje al conductor " +
              item.sender.name;
            break;
          case "CR_BOOKING_REQ_CLIENT":
            title =
              "Solicitud de encomienda enviada al conductor " +
              item.sender.name;
            break;
          case "CR_BOOKING_REQ_CANCELLED_USER":
            title =
              "Cancelación de solicitud de encomienda al conductor " +
              item.sender.name;
            break;
          case "BOOKING_REJECT_CLIENT":
            title = "Reserva negada por el conductor " + item.sender.name;
            break;
          case "CR_BOOKING_REJECT_CLIENT":
            title =
              "Reserva de encomienda negada por el conductor " +
              item.sender.name;
            break;
          case "BOOKING_REJECT_DRIVER":
            title = "Reserva negada al pasajero " + item.sender.name;
            break;
          case "CR_BOOKING_REJECT_DRIVER":
            title =
              "Reserva de encomienda negada al pasajero " + item.sender.name;
            break;
          case "BOOKING_ACCEPT_DRIVER":
            title = "Aceptación de viaje al pasajero " + item.sender.name;
            break;
          case "CR_BOOKING_ACCEPT_DRIVER":
            title = "Aceptación de encomienda al pasajero " + item.sender.name;
            break;
          case "ID_VAL_SUCCESS":
            title = "Aceptación del doc. indetidad";
            break;
          case "ID_VAL_REJECT":
            title = "Desaprobación del doc. indetidad";
            break;
          case "LICENSE_VAL_SUCCESS":
            title = "Aceptación de la licencia de conducir";
            break;
          case "LICENSE_VAL_REJECT":
            title = "Desaprobación de la licencia de conducir";
            break;
          case "EVAL_REQ_CLIENT":
            title = "Deja una opinión a " + item.sender.name;
            break;
          case "EVAL_REQ_DRIVER":
            title = "Deja una opinión a " + item.sender.name;
            break;
          case "TOUR_CANCELLED_USER":
            title = "Viaje cancelado por el conductor " + item.sender.name;
            break;
          case "EVAL_RESULT":
            title = "Nueva opinión de " + item.sender.name;
            break;
          case "TOUR_OFFER_DRIVER":
            title = "Invitación enviada a " + item.sender.name;
            break;
          case "TOUR_OFFER_USER":
            title = item.sender.name + " te invita a su viaje";
            break;
          default:
            title = item.title;
            break;
        }
      }
      return title;
    },
    convertDate(val) {
      return (
        moment(val).format("ddd DD MMM YYYY") +
        " a las " +
        moment(val).format("HH:mm")
      );
    },
    getAppLogo(type) {
      // console.log("get logo for ", type)
      let result = "kombicarnotifications.svg";
      if (type.includes("REQ")) {
        result = "logoblue.svg";
      } else if (type.includes("BOOKED") || type.includes("ACCEPT")) {
        result = "logogreen.svg";
      }
      return result;
    },
    avatar(item) {
      // return item.avatar = item.avatar ? item.avatar : '/static/img/background/user.svg';
      let urlweb = URLWEB + "upload/";
      let result = "";
      if (item.type == "chat" || item.subtype == "TOUR_OFFER_USER") {
        result = item.avatar
          ? urlweb + item.avatar
          : urlweb + "company_default.svg";
      } else {
        // let typeLogo = this.getAppLogo(item.subtype)
        // result = '../../../static/img/logos/' + typeLogo;
        result = "../../../static/img/logos/kombicarnotifications.svg";
      }
      return result;
    },
    click(item) {
      if (item.type == "chat") {
        this.$router.push(
          this.COMPANY_DOMAIN + "/admin/messages/chat/" + item.id
        );
      } else if (
        item.subtype == "BOOKED_CLIENT" ||
        item.subtype == "CR_BOOKED_CLIENT" ||
        item.subtype == "BOOKING_ACCEPT_CLIENT" ||
        item.subtype == "CR_BOOKING_ACCEPT_CLIENT"
      ) {
        this.$router.push("/booking/find/" + item.booking + "/" + item.id);
      } else if (
        item.subtype == "EVAL_REQ_CLIENT" ||
        item.subtype == "EVAL_REQ_DRIVER"
      ) {
        this.$router.push(this.COMPANY_DOMAIN + "/admin/evaluate/" + item.id);
      } else if (item.subtype == "EVAL_RESULT") {
        this.$router.push(
          this.COMPANY_DOMAIN + "/admin/settings/in-comments?notify=" + item.id
        );
      } else {
        this.$router.push(
          this.COMPANY_DOMAIN + "/admin/messages/notification/" + item.id
        );
      }
    },
  },
  created: function() {},
  mounted() {},
};
</script>
<style scoped>
.avatar {
  height: 48px !important;
  width: 48px !important;
  border-radius: 50 !important;
}
</style>

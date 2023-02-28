<template>
  <div>
    <v-list one-line>
      <template v-for="(item, index) in items">
        <v-divider v-if="index == 0"></v-divider>
        <v-list-tile @click="click(item)">
          <v-list-tile-avatar>
            <img size="32px" key="keyAvatar" :src="avatar(item)" />
          </v-list-tile-avatar>
          <v-list-tile-content class="text-xs-left">
            <v-list-tile-title
              style="display:block; max-width:250px; word-wrap:break-word;"
              class="ttext-xs-left textpres--text font-weight-bold"
              >{{ getTitle(item) }}</v-list-tile-title
            >
            <v-list-tile-sub-title
              v-if="
                ($vuetify.breakpoint.xsOnly && item.booking) ||
                  showInfoTour(item)
              "
            >
              <span class="textpres3--text"
                >{{ item.body.split("-")[0] }} -
                {{ item.body.split("-")[1] }}</span
              >
            </v-list-tile-sub-title>
            <v-list-tile-sub-title v-else>
              <small v-if="item.booking" class="textpres3--text"
                >{{ item.body.split("-")[0] }} -
                {{ item.body.split("-")[1] }} (Enviado el
                {{ convertDate(item.date) }})</small
              >
              <small v-else class="textpres3--text"
                >(Enviado el {{ convertDate(item.date) }})</small
              >
            </v-list-tile-sub-title>
          </v-list-tile-content>
        </v-list-tile>
        <v-divider></v-divider>
      </template>
    </v-list>
  </div>
</template>
<script>
import * as _ from "underscore";
import moment from "moment";
moment.locale("es");
import { URLWEB } from "../../app.config";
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
      keyAvatar: 1,
    };
  },
  watch: {},
  computed: {},
  methods: {
    showInfoTour(item) {
      return item.subtype == "TOUR_CANCELLED_DRIVER" ? true : false;
    },
    getTitle(item) {
      // this.showInfoTour = false;
      // console.log(item)
      let title = "";
      if (item.type == "chat") {
        title = item.title;
      } else {
        switch (item.subtype) {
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
          case "TOUR_CANCELLED_DRIVER":
            title = "Has cancelado tu viaje";
            break;
          case "BOOKING_REQ_CANCELLED_DRIVER":
            title = item.sender.name + " ha cancelado su solicitud";
            // this.item.booking = ''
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
          default:
            title = item.title;
            break;
        }

        // if (item.subtype == "BOOKED_CLIENT") {
        //   title = item.title + ' con ' + item.sender.name
        // } else if (item.subtype == "BOOKED_DRIVER") {
        //   title = item.sender.name + ' ha reservado tu viaje'
        // } else if (item.subtype == "BOOKING_REQ_DRIVER") {
        //   title = item.sender.name + ' ha solicitado viajar contigo'
        // } else if (item.subtype == "BOOKING_REQ_CLIENT") {
        //   title = 'Solicitud enviada al conductor ' + item.sender.name;
        // } else if (item.subtype == "BOOKING_REJECT_CLIENT") {
        //   title = 'Reserva negada por el conductor ' + item.sender.name;
        // } else if (item.subtype == "BOOKING_REJECT_DRIVER") {
        //   title = 'Reserva negada al pasajero ' + item.sender.name;
        // } else if (item.subtype == "BOOKING_ACCEPT_DRIVER") {
        //   title = 'Aceptación de viaje al pasajero ' + item.sender.name;
        // } else if (item.subtype == "ID_VAL_SUCCESS") {
        //   title = 'Aceptación del doc. indetidad ';
        // } else if (item.subtype == "ID_VAL_REJECT") {
        //   title = 'Desaprobación del doc. indetidad ';
        // } else if (item.subtype == "LICENSE_VAL_REJECT") {
        //   title = 'Desaprobación de la licencia de conducir ';
        // } else if (item.subtype == "LICENSE_VAL_SUCCESS") {
        //   title = 'Aprobación de la licencia de conducir';
        // } else if (item.subtype == "EVAL_REQ_CLIENT") {
        //   title = 'Deja una opinión a ' + item.sender.nameñ
        // } else if (item.subtype == "EVAL_REQ_DRIVER") {
        //   title = 'Deja una opinión a ' + item.sender.name
        // } else if (item.subtype == "TOUR_CANCELLED_USER") {
        //   title = 'Viaje cancelado por el conductor ' + item.sender.name
        // } else if (item.subtype == "EVAL_RESULT") {
        //   title = 'Nueva opinión de ' + item.sender.name
        // } else {
        //   title = item.title
        // }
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
    // avatar(item) {
    //   let urlweb = (URLWEB + 'upload/');

    //   let result = ''

    //   if (item.type == 'chat') {
    //     result = item ? urlweb + item : urlweb + 'company_default.svg';
    //   }else{
    //      result = urlweb + 'logo.jpg'
    //   }
    //   return result;

    // },
    avatar(item) {
      // console.log(item)
      // return item.avatar = item.avatar ? item.avatar : '/static/img/background/user.svg';
      let urlweb = URLWEB + "upload/";
      let result = "";
      if (item.type == "chat") {
        result = item.avatar
          ? urlweb + item.avatar
          : urlweb + "company_default.svg";
      } else {
        result = urlweb + "kombicarnotifications.svg";
      }
      return result;
      // keyAvatar++
    },
    click(item) {
      if (item.type == "chat") {
        this.$router.push(
          this.COMPANY_DOMAIN + "/admin/messages/chat/" + item.id
        );
      } else if (
        item.subtype == "BOOKED_CLIENT" ||
        item.subtype == "CR_BOOKED_CLIENT"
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

    // click(link, type) {
    //   if (type == 'chat') {
    //     this.$router.push(this.COMPANY_DOMAIN + '/admin/messages/chat/' + link)
    //   } else {
    //     this.$router.push(this.COMPANY_DOMAIN + '/admin/messages/notification/' + link)
    //   }
    // }
  },
  created: function() {
    // console.log('lisprofile')
    console.log(this.items);
  },
  mounted() {},
};
</script>
<style>
/*.v-avatar{
  height: 32px ! important; 
  width: 32px ! important; 
}*/

* {
  overflow-wrap: hyphenate.;
}
</style>

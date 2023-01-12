<template>
  <div id="serachSchedule" class="gris5 mt-3">
    <div class="container-xl mx-auto ">
      <!-- <v-container grid-list-md class="mt-0 pt-0"> -->
      <v-layout row wrap>
        <v-flex xs12 mt-3>
          <v-card max-width="620" flat class="mx-auto">
            <v-layout row wrap>
              <v-flex xs12 text-xs-center>
                <h1 class="textpres--text font-weight-bold">Mensajes</h1>
              </v-flex>
              <v-flex xs12 v-if="fillingData" text-xs-center>
                <v-progress-circular
                  :size="42"
                  color="greenintense"
                  indeterminate
                ></v-progress-circular>
              </v-flex>

              <v-flex xs12 mt-3 v-if="messages.length > 0">
                <ListMessagesButtons :items="messages"></ListMessagesButtons>
              </v-flex>
              <v-flex xs12 mt-3 v-else px-5>
                <h2 v-if="!fillingData" class="textpres3--text">Aún no tienes mensajes</h2>
              </v-flex>
            </v-layout>
          </v-card>
        </v-flex>
      </v-layout>
      <!-- </v-container> -->
    </div>
  </div>
</template>
<script>
require("../../../../static/css/style.css");
import store from "../../../store";
import axios from "axios";
import {
  HTTP,
  MBOX_ACC_TOKEN,
  SERVICE_TOURS,
  TOKEN_BCF,
} from "../../../app.config";
import moment from "moment";
moment.locale("es");
import VerticalTimeLine from "../../myComponents/VerticalTimeLine";
import ListMessagesButtons from "../../myComponents/ListMessagesButtons";
import * as _ from "underscore";
export default {
  name: "list-messages",
  components: {
    VerticalTimeLine,
    ListMessagesButtons,
  },
  data() {
    return {
      messages: [],
      fillingData: false,
    };
  },
  watch: {},
  computed: {},

  methods: {
    parseMessages(mess) {
      let parseMessages = _.map(mess, (message) => {
        // console.log(message)
        // console.log(message.content[message.content.length - 1].receiver == localStorage.getItem('companyId'))
        return {
          id: message._id,
          title:
            message.type == "chat"
              ? message.sender._id == localStorage.getItem("companyId")
                ? message.receiver.name
                : message.sender.name
              : message.content[0].body,
          body: message.tour.track.origin + " - " + message.tour.track.arrival,
          date: message.content[message.content.length - 1].date,
          avatar:
            message.sender._id == localStorage.getItem("companyId")
              ? message.receiver.logo
              : message.sender.logo,
          type: message.type,
          subtype: message.subtype,
          booking: message.booking,
          sender: message.sender,
          read:
            message.content[message.content.length - 1].receiver ==
              localStorage.getItem("companyId") && message.status == "unread"
              ? false
              : true,
        };
      });

      parseMessages = _.sortBy(parseMessages, function(item) {
        return moment(item.date).unix(); // parse date with moment >> format to UNIX timestamp
      });

      return parseMessages.reverse();
    },
    getMessages() {
      this.fillingData = true;
      let companyId = localStorage.getItem("companyId");
      let now = moment();

      let data = {
        receiver: companyId,
        amount: "all",
      };
      HTTP.post("usermessages", data)
        .then((response) => {
          // console.log(response)
          this.messages = this.parseMessages(response.data.data);
          // console.log(this.messages.length )
          // this.messages = this.messages.reverse();
          // console.log('=====', this.messages)
          this.fillingData = false;
        })
        .catch((e) => {
          console.log(e);
          this.fillingData = false;
        });
    },
  },
  created: function() {
    this.getMessages();
  },
  mounted() {},
};
</script>
<style scoped>
.radius-15 {
  border-radius: 15px !important;
  margin-top: 3px !important;
}
</style>

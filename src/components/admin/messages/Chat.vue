<template>
  <div class="gris5 mt-0">
    <div class="container-xl mx-auto">
      <v-container grid-list-md class="mt-0 pt-0">
        <v-layout row wrap>
          <v-flex xs12 px-0>
            <v-card
              max-width="620"
              flat
              class="mx-auto"
              id="divContent"
              color="fff"
            >
              <v-flex xs12 class="box-messg" ma-2>
                <span class="font-weight-regular">
                  Usa el chat para acordar algunos detalles del viaje. Cuando
                  estés listo, reserva para recibir el número de teléfono del
                  conductor.
                </span>
                <!--     <v-alert
      :value="true"
      color="textpres3"
      icon="info"
      outline
    >
      Por seguridad {{APP_NAME}} no permite el envío de número de teléfonos. Para los datos del viajero/conductor lo recibirás al email cuando se finalice la reserva.
    </v-alert>   -->

    <!--
                <el-alert
                  title="Usa el chat para acordar algunos detalles del viaje. Cuando estés listo, reserva para recibir el número de teléfono del conductor."
                  type="info"
                  :closable="false"
                >
                </el-alert>
                -->
              </v-flex>
              <v-flex
                xs12
                class="messaging-thread-header"
                px-0
                v-if="isCompleted"
              >
                <v-list>
                  <v-list-tile @click="gotoPlanTrip">
                    <v-list-tile-content class="text-xs-left">
                      <v-list-tile-title
                        class="textpres3--text text-xs-left font-weight-black"
                      >
                        <v-layout row wrap align-center pl-1>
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
                        <span class="textpres3--text"
                          >{{ convertDate(chat.tour.date) }}
                          {{ chat.tour.departure }}</span
                        >
                      </v-list-tile-sub-title>
                    </v-list-tile-content>
                    <v-list-tile-action>
                      <v-icon color="textpres3">fas fa-angle-right</v-icon>
                    </v-list-tile-action>
                  </v-list-tile>
                </v-list>
              </v-flex>
              <transition name="fade">
                <v-layout row wrap pb-5 v-show="isCompleted">
                  <v-flex
                    :key="message._id"
                    xs12
                    v-for="(message, index) in chat.messages.content"
                  >
                    <v-flex xs12 v-if="changeDate(message, index)">
                      <span class="textpres3--text font-weight-bold">{{
                        convertDate(message.date)
                      }}</span>
                    </v-flex>
                    <div row wrap v-if="message.sender.id == actualCompany">
                      <ol>
                        <li>
                          <div
                            class="kirk-message kirk-active sc-kafWEX kPJDpo"
                          >
                            <div class="kirk-message-content">
                              <blockquote>
                                <div class="kirk-label">
                                  <p>{{ message.body }}</p>
                                </div>
                              </blockquote>
                            </div>
                            <span
                              class="kirk-text kirk-text-caption sc-ifAKCX cxprdv kirk-message-annotation"
                              >Enviado - {{ getTime(message.date) }}</span
                            >
                            <div
                              class="sc-dnqmqq dlUgHq"
                              aria-hidden="true"
                            ></div>
                          </div>
                        </li>
                      </ol>
                    </div>
                    <v-layout row wrap v-else>
                      <v-flex xs12>
                        <v-list subheader>
                          <v-list-tile
                            avatar
                            @click="gotoProfile(message.sender.id)"
                          >
                            <v-list-tile-avatar>
                              <img
                                size="44px"
                                :src="avatar(message.sender.avatar)"
                              />
                            </v-list-tile-avatar>
                            <v-list-tile-content>
                              <v-list-tile-title>{{
                                message.sender.name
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
                                    <p>{{ message.body }}</p>
                                  </div>
                                </blockquote>
                              </div>
                              <span
                                class="kirk-text kirk-text-caption sc-ifAKCX cxprdv kirk-message-annotation"
                                >{{ getTime(message.date) }}</span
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
                </v-layout>
              </transition>
              <v-flex xs12 v-if="!isCompleted" text-xs-center>
                <v-progress-circular
                  :size="50"
                  color="textgreen"
                  indeterminate
                ></v-progress-circular>
              </v-flex>
              <v-flex
                xs12
                class="messaging-thread-footer"
                :style="styleWidth"
                text-xs-center
              >
                <v-textarea
                  auto-grow
                  rows="1"
                  :append-inner-icon="iconSend"
                  @click:append="sendText"
                  :append-icon="text ? (iconSend = 'send') : (iconSend = '')"
                  outline
                  single-line
                  v-model="text"
                  label="Tu mensaje"
                  :key="textarea"
                >
                </v-textarea>
              </v-flex>
            </v-card>
          </v-flex>
        </v-layout>
      </v-container>
    </div>
  </div>
</template>
<script>
import axios from "axios";
import moment from "moment";
import io from "socket.io-client";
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
      textarea: 9999,
      APP_NAME: APP_NAME,
      explicitNumberContent: "(número confidencial)",
      isCompleted: false,
      idTrack: "",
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
    "$vuetify.breakpoint"(val) {
      // console.log(val)
      this.onResize();
    },
  },
  created() {
    let urlRealtime = APIENDPOINT;
    urlRealtime =
      process.env.NODE_ENV === "production"
        ? urlRealtime.replace("/api/", "")
        : urlRealtime.replace("/lomodeboa/", "");
    socket = io(urlRealtime);
    this.actualCompany = localStorage.getItem("companyId"); // this.receiver =
    this.idMesage = this.chat._id = this.$route.params.idMessage;
    this.loadChats();
    this.startRealTime();
    this.changeNotifications();
  },
  mounted() {
    this.onResize();
  },
  methods: {
    changeNotifications() {
      //TODO: cada  vez que leo uno calcular cuantas quedan pendientes
      localStorage.setItem("notifications", false);
      this.$root.$emit("refreshMenu", "reload");
    },
    pushNewText(send = true) {
      let message = {
        id: this.chat.messages.content.length,
        title: "",
        body: this.text,
        date: moment().format(),
        sender: {
          id: this.actualCompany,
          name: localStorage.getItem("name"),
          avatar: localStorage.getItem("logo"),
        },
      };
      this.chat.messages.content.push(message);
      if (send) {
        socket.emit("SEND_CHAT", { room: this.chat._id, message: message });
      }
      this.text = "";

      const gotoNumber = this.chat.messages.content.length === 1 ? 0 : 999999;

      this.$vuetify.goTo(gotoNumber, {
        duration: 0,
        offset: 0,
        easing: "easeInOutCubic",
      });

    },
    justAddMessage(message) {
      this.chat.messages.content.push(message);

      const gotoNumber = this.chat.messages.content.length === 1 ? 0 : 999999;

      this.$vuetify.goTo(gotoNumber, {
        duration: 0,
        offset: 0,
        easing: "easeInOutCubic",
      });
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
    startRealTime() {
      socket.on("disconnect", () => {
        socket.close();
      });
      socket.on("connect", () => {
        socket.emit("ROOM", this.chat._id);
      });
      socket.on("USER_JOINED", (data) => {});
      //configuro para escuchar CHAT
      socket.on("CHAT", (data) => {
        // console.log("nuevo mensaje recibido")
        // console.log(data)
        if (data.message.sender.id != this.actualCompany) {
          this.justAddMessage(data.message);
        }
      });
    },
    loadChats() {
      this.isCompleted = false;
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

          this.$vuetify.goTo(999999, {
            duration: 0,
            offset: 0,
            easing: "easeInOutCubic",
          });

          this.isCompleted = true;
        })
        .catch((e) => {
          this.isCompleted = true;
          console.log(e);
        });
    },
    gotoPlanTrip() {
      // console.log(this.chat)
      this.$router.push(
        `/search/trip/info/${this.chat.tour.id}/track/${this.chat.tour.track.id}/1`
      );
    },
    gotoProfile(idProfile) {
      // console.log('gotoProfile')
      this.$router.push("/user/profile/" + idProfile);
      // this.route.pus()
    },
    convertDate(date) {
      return moment(date).format("ddd D MMM");
    },
    getTime(date) {
      return moment(date).format("HH:mm");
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
    checkForPhone(text) {
      let Regex = /\b[\+]?[(]?[0-9]{2,6}[)]?[-\s\.]?[-\s\/\.0-9]{3,15}\b/m;
      let tenDigits = (text.match(/\d/g) || []).length >= 10;
      return Regex.test(text) || tenDigits;
    },
    sendText() {
      let numberPhoneInText = this.checkForPhone(this.text);
      this.text = numberPhoneInText ? this.explicitNumberContent : this.text;
      if (!numberPhoneInText) {
        // console.log('sending mess')
        // console.log(this.receiver)
        let data = {
          sender: this.actualCompany,
          senderName: localStorage.getItem("name"),
          receiver: this.receiver,
          idTour: this.chat.tour.id,
          departure: this.chat.tour.departure,
          dateTour: this.chat.tour.date,
          idTrack: this.chat.tour.track.id,
          origin: this.chat.tour.track.origin,
          arrival: this.chat.tour.track.arrival,
          zoneName: this.chat.tour.timezone.zoneName,
          message: this.text,
          id: this.idMesage,
        };
        // console.log("Datos a aenviar", data)
        HTTP.post("updateChat", data)
          .then((response) => {
            // console.log("mensaje enviado")
            // console.log(response)
            this.textarea++;
            this.pushNewText();
          })
          .catch((e) => {
            console.log(e);
          });
      } else {
        this.pushNewText(false);
      }
    },
    onFocus(){
      setTimeout(()=>{
        console.log("resize on focus");
        /*this.onResize();*/
      }, 300)
    },
    onResize() {
      try {
        var divContent = document.getElementById("divContent").offsetWidth;
        this.styleWidth = "width: " + divContent + "px";
        console.log("resize to", this.styleWidth);
      } catch (err) {
        console.log(err);
      }
    },
    avatar(item) {
      // return avatar = avatar ? avatar : '/static/img/background/user.svg';
      let urlweb = URLWEB + "upload/";
      return item ? urlweb + item : urlweb + "company_default.svg";
      // keyAvatar++
    },
  },
};
</script>
<style scoped>
.box-messg {
  background-color: #f4f4f5 !important;
  color: #909399 !important;
  padding: 12px 12px 12px !important;
  border: #f4f4f5 !important;
  font-size: 12px;
  line-height: 15px;
  border-radius: 3px;
}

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
.fade-enter-active {
  transition: opacity 1s ease-in-out;
}

.fade-enter-to {
  opacity: 1;
}

.fade-enter {
  opacity: 0;
}

/*.theme--light.v-text-field--outline > .v-input__control > .v-input__slot {*/
/*border: 0px solid rgba(0, 0, 0, 0.54) !important;*/
/*}*/

/*.theme--light.v-text-field--outline:not(.v-input--is-focused):not(.v-input--has-state)*/
/*> .v-input__control*/
/*> .v-input__slot:hover {*/
/*border: 0px solid rgba(0, 0, 0, 0.54) !important;*/
/*}*/
</style>

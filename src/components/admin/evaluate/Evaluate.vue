<template>
  <div id="serachSchedule" class="gris5 mt-3">
    <div class="container-xl mx-auto">
      <v-container grid-list-md class="mt-0 pt-0">
        <v-layout row wrap>
          <v-flex xs12 mt-2 px-0>
            <v-card
              max-width="620"
              flat
              class="mx-auto px-2"
              id="divContent"
              color="fff"
            >
              <v-flex xs12 text-xs-center>
                <h1 class="textpres--text mb-1">¿Cómo te fue en tu viaje?</h1>
              </v-flex>
              <v-flex xs12 px-0>
                <v-list>
                  <v-list-tile>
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
                  </v-list-tile>
                </v-list>
              </v-flex>
              <v-flex
                xs12
                class="messaging-thread-header"
                v-if="chat.messages.content.length > 0"
              >
                <v-layout row wrap>
                  <v-flex xs12>
                    <h3 class="textpres--text mb-1">Con:</h3>
                  </v-flex>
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
                          <v-list-tile-title class="textpres--text">{{
                            chat.messages.content[0].sender.name
                          }}</v-list-tile-title>
                        </v-list-tile-content>
                      </v-list-tile>
                    </v-list>
                  </v-flex>
                </v-layout>
              </v-flex>
              <v-flex xs12 mt-1>
                <h3 class="textpres--text mb-1">¿Cómo te pareció el viaje?</h3>
                <span :class="genColor(rating) + '--text'">{{
                  getWord(rating)
                }}</span>
                <v-rating :color="genColor(rating)" v-model="rating"></v-rating>
              </v-flex>
              <v-flex xs12 v-if="rating < 4 && isDriver" mt-1>
                <h3 class="textpres--text mb-1">¿Qué tal conduce?</h3>
                <span :class="genColorDriver(ratingDriver) + '--text'">{{
                  getRatingWordsDriver(ratingDriver)
                }}</span>
                <v-rating
                  :length="3"
                  :color="genColorDriver(ratingDriver)"
                  v-model="ratingDriver"
                ></v-rating>
              </v-flex>
              <v-flex xs12 mt-1 pb-5>
                <h3 class="textpres--text mb-1">
                  Deja un comentario sobre esta persona
                </h3>
                <v-textarea
                  height="150"
                  no-resize
                  outline
                  single-line
                  hide-details
                  v-model="comment"
                  placeholder="Todo perfecto!!! Super agradable. Totalmente recomendado."
                ></v-textarea>
              </v-flex>
              <div
                class="flex justify-center sticky-bottom py-l u-separator-top"
              >
                <v-flex xs12 text-xs-center>
                  <v-btn
                    :loading="loading"
                    class="btn-pri"
                    dark
                    @click="submit()"
                    >Enviar evaluación</v-btn
                  >
                </v-flex>
              </div>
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
moment.locale("es");
import * as _ from "underscore";
require("../../../../static/css/style.css");
import store from "../../../store";
import { HTTP, APIENDPOINT, URLWEB } from "../../../app.config";

let socket = "";

export default {
  name: "chat-messages",
  components: {},
  data() {
    return {
      showElvauate: false,
      isDriver: false,
      loading: false,
      colors: [
        "red",
        "red",
        "textorange",
        "textyellow",
        "textgreen",
        "greenintense",
      ],
      colorsDriver: ["red", "red", "textyellow", "textgreen"],
      ratingWords: ["none", "Mal", "Regular", "Bien", "Muy bien", "Genial"],
      ratingWordsDriver: [
        "none",
        "Mal conductor",
        "Aceptable conductor",
        "Excelente conductor",
      ],
      rating: 4,
      comment: "",
      ratingDriver: 2,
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
      // this.onResize();
    },
  },

  created() {
    this.actualCompany = localStorage.getItem("companyId"); // this.receiver =
    this.idMesage = this.chat._id = this.$route.params.idMessage;
    this.loadChats();
    this.changeNotifications();
  },
  mounted() {
    // this.onResize()
    // this.$vuetify.goTo(999999, { duration: 0, offset: 0, easing: 'easeInOutCubic' })
  },
  methods: {
    isDone() {
      let parseRatingDriver = this.ratingDriver >= 3 ? this.ratingDriver : 0;
      let data = {
        tour: this.chat.tour,
        evaluator: localStorage.getItem("companyId"),
        evaluated: this.chat.messages.content[0].sender.id,
        comment: this.comment,
        ranking: this.rating,
        ranking_driver: parseRatingDriver,
      };
      // console.log(data)
      HTTP.post("isdone", data)
        .then((response) => {
          // console.log(response)
          if (response.data.code == "101") {
            this.showElvauate = false;
            this.$router.replace(
              `/${localStorage.getItem("domain")}/admin/successful/doneevaluate`
            );
          } else if (response.data.code == "102") {
            this.showElvauate = true;
          } else {
            // this.$router.go(-1);
          }
        })
        .catch((e) => {
          console.log(e);
        });
    },
    submit() {
      let parseRatingDriver = this.isDriver
        ? this.rating > 3
          ? 3
          : this.ratingDriver
        : 0;
      let data = {
        tour: this.chat.tour,
        evaluator: localStorage.getItem("companyId"),
        evaluated: this.chat.messages.content[0].sender.id,
        comment: this.comment,
        ranking: this.rating,
        ranking_driver: parseRatingDriver,
      };
      console.log(data);
      HTTP.post("rating", data)
        .then((response) => {
          // console.log('rating ok')
          // console.log(response)
          this.$router.replace(
            `/${localStorage.getItem("domain")}/admin/successful/evaluate`
          );
        })
        .catch((e) => {
          console.log(e);

          this.$notify({
            title: "Oops",
            message: "Parece que ya has evaluado",
            type: "warning",
            // offset: 50,
            // position: 'top-left'
          });
        });
    },
    genColor(i) {
      return this.colors[i];
    },
    genColorDriver(i) {
      return this.colorsDriver[i];
    },
    getWord(i) {
      return this.ratingWords[i];
    },
    getRatingWordsDriver(i) {
      return this.ratingWordsDriver[i];
    },
    changeNotifications() {
      //TODO: cada  vez que leo uno calcular cuantas quedan pendientes
      localStorage.setItem("notifications", false);
      this.$root.$emit("refreshMenu", "reload");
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

          this.isDriver = messages.subtype == "EVAL_REQ_CLIENT" ? true : false;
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
          // console.log(response)
          this.isDone();
        })
        .catch((e) => {
          console.log(e);
          // this.$router.go(-1);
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
      // var divContent = document.getElementById('divContent').offsetWidth
      // this.styleWidth = 'width: ' + (divContent) + 'px';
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
  padding-top: 12px !important;
  padding-bottom: 12px !important;
}

.justify-center {
  justify-content: center !important;
}
</style>

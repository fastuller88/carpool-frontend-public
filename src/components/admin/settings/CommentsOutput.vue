<template>
  <div id="companySettings">
    <div class="container-lg">
      <v-container grid-list-md>
        <v-layout row wrap>
          <v-flex md3>
            <MenuVertical active="4"></MenuVertical>
          </v-flex>
          <v-flex md9>
            <v-layout row wrap>
              <v-flex md12 text-xs-center>
                <h1 class="textpres--text">Opiniones dejadas</h1>
              </v-flex>

              <v-flex xs12 v-if="!isCompleted" text-xs-center>
                <v-progress-circular
                  :size="50"
                  color="textgreen"
                  indeterminate
                ></v-progress-circular>
              </v-flex>

              <v-flex xs12 v-if="comments.length === 0" mt-3>
                <h3 class="textpres3--text" v-if="isCompleted">
                  Aún no has dejado opiniones
                </h3>
              </v-flex>
              <v-flex xs12 v-else>
                <v-layout row wrap>
                  <v-flex
                    xs12
                    v-for="(item, index) in comments"
                    mt-2
                    :key="index"
                  >
                    <v-layout row wrap>
                      <v-flex xs12>
                        <v-layout row wrap>
                          <v-flex xs9 sm10 grow>
                            <v-icon
                              small
                              :color="colors[item.ranking]"
                              class="mr-2"
                              >fas fa-circle</v-icon
                            ><span class="textpres--text font-weight-bold"
                              >{{ ratingWords[item.ranking] }}<br /><span
                                class="font-weight-regular"
                                ><strong>Tú:</strong> {{ item.text }}</span
                              ></span
                            ><br />
                            <!-- <h4 class="textpres2--text my-2 font-weight-regular"><strong>Tú</strong> : {{item.text}}</h4> -->
                            <span class="textpres3--text">{{
                              convertDate(item.date_created)
                            }}</span>
                          </v-flex>
                          <v-flex xs3 sm2 text-xs-right>
                            <router-link
                              :to="
                                '/user/profile/' + item.company_who_comment._id
                              "
                            >
                              <v-avatar :size="38">
                                <v-img
                                  class="avatar--image"
                                  :src="avatar(item.company_who_comment.logo)"
                                >
                                </v-img>
                              </v-avatar>
                              <h4 class="textpres2--text font-weight-regular">
                                {{ item.company_who_comment.name }}
                              </h4>
                            </router-link>
                          </v-flex>
                        </v-layout>
                      </v-flex>
                      <v-flex xs12>
                        <div class="sc-eNQAEJ ePfNDl" aria-hidden="true">
                          <hr />
                        </div>
                      </v-flex>
                    </v-layout>
                  </v-flex>
                </v-layout>
              </v-flex>
            </v-layout>
          </v-flex>
        </v-layout>
      </v-container>
    </div>
  </div>
</template>
<script>
// import ViewCardRoute from './ViewCardRoute'
import MenuVertical from "./Menu";
import axios from "axios";

import moment from "moment";
import * as _ from "underscore";
moment.locale("es");
import { APIENDPOINT, APP_NAME, HTTP, URLWEB } from "../../../app.config";
import store from "../../../store";
require("../../../../static/css/style.css");
export default {
  name: "comments-input",
  components: {
    MenuVertical,
  },
  data() {
    return {
      isCompleted: false,
      user: {},
      logo: "",
      APP_NAME: APP_NAME,
      colors: [
        "red",
        "red",
        "textorange",
        "textyellow",
        "textgreen",
        "greenintense",
      ],
      data: null,
      dialog: false,
      companyId: null,
      ratingWords: ["none", "Mal", "Regular", "Bien", "Muy bien", "Genial"],
      comments: [],

      // comments: [{
      //     ranking: 3,
      //     company_who_comment: { id: '1', name: 'Pepe', logo: '' },
      //     text: 'Muy amable. Buena conversacion. Agradable .Hace lo posible por recoger y dejar al pasajero muy cerca de su origen y destino. Perfecto!!!',
      //     date: 'ahora'
      //   },
      // ],
    };
  },
  filters: {},
  computed: {},
  watch: {},
  methods: {
    convertDate(val) {
      return (
        moment(val).format("ddd DD MMM YYYY") +
        " a las " +
        moment(val).format("HH:mm")
      );
    },
    avatar(item) {
      return item
        ? URLWEB + "upload/" + item
        : URLWEB + "upload/company_default.svg";
      this.keyAvatar++;
    },
    percentage(val) {
      let total =
        this.user.ranking.bad +
        this.user.ranking.regular +
        this.user.ranking.good +
        this.user.ranking.very_good +
        this.user.ranking.great;

      return (val / total) * 100;
    },
    format(percentage) {
      return percentage === 100 ? "Full" : `${percentage}%`;
    },
    getCommets() {
      let data = { company: this.companyId };
      this.isCompleted = false;
      HTTP.post("doneratings", data)
        .then((response) => {
          let parseComments = [];
          _.each(response.data.data, (user) => {
            const commentForCompany = user.company;
            _.each(user.comment, (comment) => {
              parseComments.push({
                ...comment,
                company_who_comment: commentForCompany,
              });
            });
          });

          this.comments = parseComments;
          this.comments.reverse();
          this.isCompleted = true;
        })
        .catch((e) => {
          console.log(e);
          this.$Progress.fail();
          this.isCompleted = true;
        });
    },
    getUser() {
      let idCompany = this.companyId;
      HTTP.get("profile/" + idCompany)
        .then((response) => {
          let user = response.data;
          this.user = user;
          this.logo =
            this.user.avatar != "" ? this.user.avatar : "company_default.svg";
          this.logo = URLWEB + "upload/" + this.logo;
          // console.log(this.user)
        })
        .catch((e) => {
          console.log(e);
          this.$Progress.fail();
        });
    },
  },
  created() {
    this.companyId = localStorage.getItem("companyId");
    this.getUser();
    this.getCommets();
  },
  mouted() {},
};
</script>
<style>
.el-dropdown-link2 {
  cursor: pointer;
  color: white;
  font-size: 18px;
}

.el-icon-arrow-down {
  font-size: 14px;
}

.el-dropdown-menu__item {
  font-family: Helvetica Neue, Helvetica, PingFang SC, Hiragino Sans GB,
    Microsoft YaHei, SimSun, sans-serif;
}

.dropdown-divider {
  height: 1px;
  margin: 8px 1px;
  background-color: #e1e4e8;
}

.item {
  font-family: Helvetica Neue, Helvetica, PingFang SC, Hiragino Sans GB,
    Microsoft YaHei, SimSun, sans-serif;
  list-style-type: none;
}

.box-dashboard {
  border-radius: 3px !important;
  background: #ededed !important;
}

.el-progress-bar__outer {
  background-color: #fff !important;
}

.ePfNDl {
  padding-top: 8px;
  padding-bottom: 8px;
}

.ePfNDl {
  margin-left: 0px;
  margin-right: 0px;
  padding-left: 24px !important;
  padding-right: 24px !important;
}

.ePfNDl > hr {
  background-color: rgb(237, 237, 237);
  height: 1px;
  border-width: initial;
  border-style: none;
  border-color: initial;
  border-image: initial;
  margin: 0px;
}

.avatar--image {
  object-fit: cover !important;
  border-radius: 50% !important;
}
a {
  text-decoration: none !important;
}
</style>

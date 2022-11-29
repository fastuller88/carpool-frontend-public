<template>
  <div id="tours" style="width:100%">
    <v-layout column>
      <v-flex xs12>
        <!-- <v-card @click="dialog" hover :class="isDriver ? 'white radius-15 pb-1 pt-2 px-1' : 'white radius-15 pb-1 pt-2 px-1'"> -->
        <v-card
          :class="
            isDriver
              ? 'white radius-15 pb-1 pt-2 px-1'
              : 'white radius-15 pb-1 pt-2 px-1'
          "
        >
          <v-card-title>
            <v-layout justify-center align-center row wrap>
              <v-flex xs12 class="text-xs-left">
                <v-layout row wrap>
                  <v-flex xs6 text mb-2>
                    <h3
                      style="color: rgb(5, 71, 82);"
                      class="kirk-itineraryLocation-label-text"
                    >
                      {{ formattedDate(tour.shortdate) }}
                    </h3>
                  </v-flex>
                  <v-flex xs6 text-xs-right mb-2>
                    <h3
                      style="color: rgb(5, 71, 82);"
                      :class="isDriver ? 'textpres2--text' : 'textpres2--text'"
                    >
                      {{
                        isDriver
                          ? "¡Te llevo!"
                          : tour.modal_tour == "passangers-user"
                          ? "¿Me llevas?"
                          : "¿Me das llevando?"
                      }}
                    </h3>
                    <h3
                      class="textgreen--text font-weight-regular"
                      v-if="!isDriver"
                    >
                      {{
                        isPackage
                          ? getDesPackageReq(amountFree)
                          : getDesPassengerReq(amountFree)
                      }}
                    </h3>
                  </v-flex>
                  <v-flex xs6 text-xs-left d-flex align-center py-0>
                    <ul class="kirk-itinerary--highlightRoad">
                      <li
                        class="kirk-itineraryLocation kirk-itineraryLocation--withTime sc-gzVnrw lgOTzR"
                        itemprop="location"
                        itemscope=""
                        itemtype="http://schema.org/Place"
                      >
                        <div class="kirk-itineraryLocation-wrapper">
                          <!-- <time datetime="2020-10-01T08:00:00+02:00"> -->
                          <div
                            class="kirk-text kirk-text-titleStrong sc-ifAKCX
                            cxprdv mr-2"
                            style="width: 49px"
                          >
                            {{ tour.departure }}
                          </div>
                          <!--
                          </time>
                          -->
                          <div
                            class="kirk-itineraryLocation-roadContainer"
                            aria-hidden="true"
                          >
                            <div
                              class="kirk-bullet kirk-bullet--default sc-bxivhb eCNXKr kirk-itineraryLocation-bullet"
                              aria-hidden="true"
                            ></div>
                            <div class="kirk-itineraryLocation-road"></div>
                          </div>
                          <div class="kirk-itineraryLocation-label">
                            <p
                              class="kirk-text kirk-text-titleStrong sc-ifAKCX cxprdv kirk-itineraryLocation-label-text"
                              style="color: rgb(5, 71, 82);"
                            >
                              {{ tour.lugar_origen.city }}
                            </p>
                            <br />
                            <!-- <p class="kirk-text kirk-text-caption sc-ifAKCX cxprdv kirk-itineraryLocation-label-text" style="color: rgb(5, 71, 82);">{{tour.lugar_origen.street}}</p> -->
                          </div>
                        </div>
                      </li>
                      <li
                        class="kirk-itineraryLocation kirk-itineraryLocation--withTime kirk-itineraryLocation--arrival sc-gzVnrw lgOTzR"
                        itemprop="location"
                        itemscope=""
                        itemtype="http://schema.org/Place"
                      >
                        <!-- <meta itemprop="name" content="Madrid"> -->
                        <!-- <meta itemprop="address" content="Madrid"> -->
                        <div class="kirk-itineraryLocation-wrapper">
                          <!-- <time datetime="2020-10-01T13:50:00+02:00"> -->
                          <div
                            class="kirk-text kirk-text-titleStrong sc-ifAKCX
                            cxprdv mr-2"
                            style="width: 49px"
                          >
                            {{ formattedTime(tour.arrival_time) }}
                          </div>
                          <!--
                          </time>
                          -->
                          <div
                            class="kirk-itineraryLocation-roadContainer"
                            aria-hidden="true"
                          >
                            <div
                              class="kirk-bullet kirk-bullet--default sc-bxivhb eCNXKr kirk-itineraryLocation-bullet"
                              aria-hidden="true"
                            ></div>
                          </div>
                          <div class="kirk-itineraryLocation-label">
                            <p
                              class="kirk-text kirk-text-titleStrong sc-ifAKCX cxprdv kirk-itineraryLocation-label-text"
                              style="color: rgb(5, 71, 82);"
                            >
                              {{ tour.lugar_destino.city }}
                            </p>
                            <p
                              class="kirk-text kirk-text-caption sc-ifAKCX cxprdv kirk-itineraryLocation-label-text"
                              style="color: rgb(5, 71, 82);"
                            ></p>
                            <!-- <p class="kirk-text kirk-text-caption sc-ifAKCX cxprdv kirk-itineraryLocation-label-text" style="color: rgb(5, 71, 82);">{{tour.lugar_destino.street}}</p> -->
                          </div>
                        </div>
                      </li>
                    </ul>
                  </v-flex>
                  <v-flex
                    xs6
                    class="text-xs-right"
                    py-0
                    align-center
                    v-if="isDriver"
                  >
                    <h4 class="textpres3--text" v-if="isPackage">Desde</h4>
                    <h2 class="font-weight-bold textpres--text">
                      {{ currency }}
                      {{
                        isPackage
                          ? getTotalPackage()
                          : tour.prices.types[0].types.adult.value * adultos
                      }}
                    </h2>
                  </v-flex>
                </v-layout>
              </v-flex>
              <v-flex xs12 class="text-xs-left" v-if="isDriver">
                <v-layout row wrap align-center>
                  <v-flex xs3 sm2>
                    <router-link :to="'/user/profile/' + tour.company._id">
                      <img
                        :alt="tour.company.domain"
                        width="48"
                        :key="keyAvatar"
                        height="48"
                        class="avatar--image"
                        :src="tour.company.logo"
                      />
                    </router-link>
                  </v-flex>
                  <v-flex xs5 sm7 text-xs-left>
                    <v-layout row wrap>
                      <v-flex xs12 text-xs-left>
                        <router-link :to="'/user/profile/' + tour.company._id">
                          <span class="textpres--text font-weight-bold mb-1">{{
                            tour.company.name
                          }}</span
                          ><br />
                          <v-icon
                            v-if="tour.company.ranking.total > 0"
                            color="textpres3"
                            small
                            class="pb-1"
                            >fas fa-star</v-icon
                          >
                          <span
                            v-if="tour.company.ranking.total > 0"
                            class="textpres3--text ml-1 font-weight-bold"
                            >{{ tour.company.ranking.total }}</span
                          >
                          <span
                            v-if="tour.company.ranking.total === 0"
                            class="textpres3--text font-weight-regular"
                            >Usuario nuevo</span
                          >
                          <br />
                          <v-icon
                            :color="love[ratingDone].color"
                            small
                            class="pb-1"
                            >military_tech</v-icon
                          >

                          <span
                            :class="
                              love[ratingDone].color +
                                '--text ml-1 font-weight-bold'
                            "
                            font-weight-regular
                            >{{ love[ratingDone].text }}
                          </span>
                        </router-link>
                      </v-flex>
                    </v-layout>
                  </v-flex>
                  <v-flex xs4 sm3 text-xs-right>
                    <v-layout row wrap class="justify-end">
                      <v-flex xs12 v-if="tour.modal_tour == 'packages'">
                        <h3 class="textgreen--text font-weight-regular">
                          Sólo llevo encomiendas
                        </h3>
                      </v-flex>
                      <v-flex
                        xs12
                        v-if="tour.modal_tour.includes('passangers-packages')"
                      >
                        <h4 class="textpres3--text font-weight-regular">
                          También llevo encomiendas
                        </h4>
                      </v-flex>
                      <v-flex
                        xs12
                        text-xs-right
                        v-if="tour.modal_tour.includes('passangers')"
                      >
                        <h3 class="textgreen--text font-weight-regular">
                          {{ getDesPassenger(amountFree) }}
                        </h3>
                        <!-- <v-icon small color="textpres3" v-if="tour.modal_tour.includes('passangers')">far fa-user</v-icon> -->
                      </v-flex>
                    </v-layout>
                  </v-flex>
                  <!--                   <v-flex xs12 v-if="!isDriver">
                    <ol>
                      <li>
                        <div class="kirk-message sc-kafWEX kPJDpo">
                          <div class="kirk-message-content">
                            <blockquote>
                              <div class="kirk-label">
                                <p>{{tour.comment}}</p>
                              </div>
                            </blockquote>
                          </div>
                        </div>
                      </li>
                    </ol>
                  </v-flex> -->
                </v-layout>
              </v-flex>
              <v-flex xs12 class="text-xs-right" v-if="!isDriver">
                <v-layout row wrap align-center>
                  <v-flex xs9 sm10 text-xs-right>
                    <v-layout row wrap>
                      <v-flex xs12 text-xs-right>
                        <router-link :to="'/user/profile/' + tour.company._id">
                          <span class="textpres--text font-weight-black">{{
                            tour.company.name
                          }}</span
                          ><br />
                          <v-icon color="textpres3" small>fas fa-star</v-icon
                          ><span
                            class="textpres3--text ml-2 font-weight-black"
                            >{{ tour.company.ranking.total }}</span
                          >
                        </router-link>
                      </v-flex>
                    </v-layout>
                  </v-flex>
                  <v-flex xs3 sm2>
                    <router-link :to="'/user/profile/' + tour.company._id">
                      <img
                        width="48"
                        :key="keyAvatar"
                        height="48"
                        class="avatar--image"
                        :src="tour.company.logo"
                      />
                    </router-link>
                  </v-flex>
                  <v-flex xs12 v-if="!isDriver" text-xs-left>
                    <ol>
                      <li>
                        <div class="kirk-message sc-kafWEX kPJDpo">
                          <div class="kirk-message-content">
                            <blockquote>
                              <div class="kirk-label">
                                <p>{{ tour.comment }}</p>
                              </div>
                            </blockquote>
                          </div>
                        </div>
                      </li>
                    </ol>
                  </v-flex>
                </v-layout>
              </v-flex>
            </v-layout>
          </v-card-title>
          <v-divider light></v-divider>
          <v-card-actions class="pa-0 ma-0">
            <v-list>
              <template> </template>
            </v-list>
            <!-- Rate this album -->
            <v-spacer></v-spacer>
            <!-- <v-btn flat color="orange">Share</v-btn> -->
            <!-- <v-btn round dark color="btn-3-round"  @click="dialog" class="font-weight-thin"> -->
            <!-- <v-icon left dark>far fa-eye</v-icon> -->
            <!-- {{isDriver ? 'Ver' : 'Ver'}}</v-btn> -->
            <v-list>
              <template>
                <v-list-tile @click="dialog('user')" v-if="showItem('user')">
                  <v-list-tile-content class="text-xs-left">
                    <v-list-tile-title
                      class="textpres--text text-xs-left font-weigth-black"
                    >
                      <h4 class="font-weigth-black">Invitar</h4>
                    </v-list-tile-title>
                  </v-list-tile-content>
                  <v-spacer></v-spacer>
                  <v-list-tile-action>
                    <svg
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                      class="kirk-icon sc-bZQynM fUhqYW"
                      width="24"
                      height="24"
                      aria-hidden="true"
                    >
                      <polyline
                        fill="none"
                        stroke="#708C91"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-miterlimit="10"
                        points="9 18 15 12 9 6"
                      ></polyline>
                    </svg>
                  </v-list-tile-action>
                </v-list-tile>
                <v-list-tile
                  @click="dialog('passangers')"
                  v-if="showItem('passangers')"
                >
                  <v-list-tile-content class="text-xs-left">
                    <v-list-tile-title
                      class="textpres--text text-xs-left font-weigth-black"
                    >
                      <h4 class="font-weigth-black">Reservar asientos</h4>
                    </v-list-tile-title>
                  </v-list-tile-content>
                  <v-spacer></v-spacer>
                  <v-list-tile-action>
                    <svg
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                      class="kirk-icon sc-bZQynM fUhqYW"
                      width="24"
                      height="24"
                      aria-hidden="true"
                    >
                      <polyline
                        fill="none"
                        stroke="#708C91"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-miterlimit="10"
                        points="9 18 15 12 9 6"
                      ></polyline>
                    </svg>
                  </v-list-tile-action>
                </v-list-tile>
                <v-list-tile
                  @click="dialog('packages')"
                  v-if="showItem('packages')"
                >
                  <v-list-tile-content class="text-xs-left">
                    <v-list-tile-title
                      class="textpres--text text-xs-left font-weigth-black"
                    >
                      <h4 class="font-weigth-black">Reservar encomiendas</h4>
                    </v-list-tile-title>
                  </v-list-tile-content>
                  <v-spacer></v-spacer>
                  <v-list-tile-action>
                    <svg
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                      class="kirk-icon sc-bZQynM fUhqYW"
                      width="24"
                      height="24"
                      aria-hidden="true"
                    >
                      <polyline
                        fill="none"
                        stroke="#708C91"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-miterlimit="10"
                        points="9 18 15 12 9 6"
                      ></polyline>
                    </svg>
                  </v-list-tile-action>
                </v-list-tile>
              </template>
            </v-list>
          </v-card-actions>
        </v-card>
      </v-flex>
    </v-layout>
  </div>
</template>
<script>
import Vue from "vue";
import axios from "axios";
import moment from "moment";
import { HTTP, URLWEB, VALOR_SERVICIO } from "../app.config";

export default {
  components: {},
  props: ["adultos", "tour", "company"],
  data() {
    return {
      ratingDone: 0,
      love: [
        { text: "Bronce", color: "yellowalg" },
        { text: "Plata", color: "textpres3" },
        { text: "Oro", color: "gold" },
      ],
      packages: { box: 0, folder: 0 },
      keyCounterPackages: 81,
      keyPassangers: 98,
      totalPassangers: 1,
      showDialog: false,
      rating: 3,
      totalFolder: 0,
      totalBox: 0,
      isDriver: true,
      isVisibleDetalles: false,
      url: "../../upload/",
      companyId: "",
      currency: "",
      keyAvatar: 0,
      pricePackage: 0,
      isPackage: false,
      autoOpenCounterSeats: true,
    };
  },
  watch: {},
  methods: {
    getDesPassenger(val) {
      let res = val == 1 ? "asiento libre" : "asientos libres";
      return val + " " + res;
    },
    getDesPassengerReq(val) {
      let res = val == 1 ? "asiento" : "asientos";
      return "Necesito " + val + " " + res;
    },
    getDesPackageReq(val) {
      let res = val == 1 ? "encomienda" : "encomiendas";
      return "Necesito enviar " + val + " " + res;
    },
    formattedDate(date) {
      return moment(date).format("dddd D MMM");
    },
    formattedTime(time) {
      return time.split(":")[0] + ":" + time.split(":")[1];
    },
    getTotalPackage() {
      let totalValPack = this.tour.packages.folder.price * 1;
      // console.log(this.tour.packages.box.price)
      return totalValPack;
    },
    getTimeArrived(val) {
      return val.substring(0, 5);
    },
    showItem(type) {
      if (this.tour.modal_tour.includes("-user") && type === "user") {
        return true;
      } else {
        if (this.tour.modal_tour === "packages" && type === "packages") {
          return true;
        }

        if (this.tour.modal_tour == "passangers" && type === "passangers") {
          return true;
        }

        if (
          this.tour.modal_tour == "passangers-packages" &&
          (type === "passangers" || type === "packages")
        ) {
          return true;
        }

        return false;
      }
    },
    dialog(type) {
      if (this.tour.modal_tour.includes("-user") && type === "user") {
        this.autoOpenCounterSeats = false;
      } else {
        if (this.tour.modal_tour === "packages" && type === "packages") {
          this.autoOpenCounterSeats = false;
        }
        if (this.tour.modal_tour == "passangers" && type === "passangers") {
          this.autoOpenCounterSeats = true;
        }

        if (
          this.tour.modal_tour == "passangers-packages" &&
          type === "passangers"
        ) {
          this.autoOpenCounterSeats = true;
        }

        if (
          this.tour.modal_tour == "passangers-packages" &&
          type === "packages"
        ) {
          this.autoOpenCounterSeats = false;
        }
      }
      if (this.tour.modal_tour.includes("-user")) {
        this.goToBooking();
      } else {
        if (this.tour.modal_tour == "packages") {
          this.packages.box = 1;
          this.packages.folder = 0;
        }
        if (this.tour.modal_tour == "passangers") {
          this.totalPassangers = 1;
          this.packages.box = 0;
          this.packages.folder = 0;
        }
        if (this.tour.modal_tour == "passangers-packages") {
          this.totalPassangers = 1;
          this.packages.box = 0;
          this.packages.folder = 0;
        }
        this.$emit("showCounters", this.tour, this.autoOpenCounterSeats);
      }
    },

    goToBooking() {
      this.totalFolder = 0;
      this.totalBox = 1;

      if (!this.isDriver) {
        this.totalFolder = this.tour.packages.folder.total;
        this.totalBox = this.tour.packages.box.total;
        // this.adultos = this.tour.unity.seats[0].number;
      }
      if (String(this.tour.prices.types[1].active) == String("true")) {
        if (this.tour.company.web_shop == "") {
          const idTour = this.tour.idTour;
          const idTrack = this.tour.id;
          if (this.isPackage) {
            this.$router.push(
              `/search/trip/info/${idTour}/track/${idTrack}/${this.totalBox}/${this.totalFolder}`
            );
          } else {
            this.$router.push(
              `/search/trip/info/${idTour}/track/${idTrack}/${this.tour.unity.seats[0].number}`
            );
          }
        } else {
          // this.$router.go(this.tour.company.web_shop)
          window.open(this.tour.company.web_shop, "_blank");
        }
      }
    },
  },
  created() {
    this.amountFree =
      this.tour.amount_seats_unity - this.tour.amount_seats_booking;
  },
  mounted() {
    // console.log(this.tour)
    this.currency = this.tour.prices.currency.symbol;
    this.companyId = localStorage.getItem("companyId");
    let urlweb = URLWEB + "upload/";
    this.tour.company.logo =
      this.tour.company.logo == urlweb
        ? urlweb + "company_default.svg"
        : this.tour.company.logo;

    this.ratingDone = this.tour.company.ranking_donate.ranking
      ? Math.floor(
          this.tour.company.ranking_donate.ranking_donate.ranking / 100
        )
      : 0;

    this.ratingDone =
      this.ratingDone > 0 ? this.ratingDone - 1 : this.ratingDone;

    this.isDriver = !this.tour.modal_tour.includes("-user");

    if (this.isDriver) {
      this.isPackage = this.tour.modal_tour == "packages";
      // console.log("is only packages", this.isPackage)
    } else {
      this.isPackage = this.tour.modal_tour == "packages-user";
    }

    // console.log(this.isPackage)
    if (this.isPackage) {
      this.amountFree =
        this.tour.packages.box.total + this.tour.packages.folder.total;
    }
    // console.log(this.tour.company.logo, urlweb)
    this.keyAvatar++;
  },
};
</script>
<style scoped>
.avatar--image {
  object-fit: cover;
  border-radius: 50%;
}

.texto-opaco {
  color: rgba(0, 0, 0, 0.54) !important;
}

.radius {
  /*border-style: solid ! important;*/
  /*border-width: 1px ! important;*/
  /*border-color: rgba(0, 0, 0, .2) ! important;*/
  border-radius: 20px !important;
  margin-top: 3px !important;
}

.radius-15 {
  /*border-style: solid ! important;*/
  /*border-width: 1px ! important;*/
  /*border-color: rgba(0, 0, 0, .2) ! important;*/
  border-radius: 15px !important;
  margin-top: 3px !important;
}

.caja-hora {
  width: 200px;
}

.caja-nombres-ciudad {
  width: 188px;
}

.negrita {
  font-weight: bold;
}

a {
  text-decoration: none;
}

.duration {
  color: #a1a9c3;
  font-size: 14px;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  text-align: center;
  width: 100%;
}

.separator-duration {
  background-color: #a1a9c3;
  -webkit-box-flex: 2;
  -ms-flex-positive: 2;
  flex-grow: 2;
  height: 1px;
  margin: auto 4px;
  border-radius: 1px;
  opacity: 0.45;
}

.kirk-itineraryLocation-road {
  display: block;
  width: 4px;
  height: calc(100% - 10px + 4px);
  position: relative;
  top: -1px;
  margin: 0px auto;
}

.kirk-itineraryLocation-roadContainer {
  position: relative;
  top: 4px;
  margin-right: 8px;
}

.kirk-itinerary--highlightRoad .kirk-itineraryLocation-road {
  background-color: rgb(5, 71, 82);
}

.dDuRPF li {
  position: relative;
  list-style-type: none;
}

.lgOTzR {
  position: relative;
  list-style-type: none;
}

.lgOTzR a.kirk-itineraryLocation-wrapper {
  user-select: none;
  -webkit-tap-highlight-color: rgba(221, 221, 221, 0.4);
  background: none;
  text-decoration: none;
}

.dDuRPF .kirk-itineraryLocation-wrapper {
  padding: 0px;
}

.lgOTzR .kirk-itineraryLocation-wrapper {
  display: flex;
}

.lgOTzR time {
  min-width: 58px;
}

.cxprdv.kirk-text-bodyStrong,
.cxprdv.kirk-text-subheaderStrong,
.cxprdv.kirk-text-titleStrong {
  font-weight: 500;
}

.cxprdv.kirk-text-title,
.cxprdv.kirk-text-titleStrong {
  /*color: rgb(5, 71, 82);*/
  font-size: 18px;
  line-height: 20px;
}

.cxprdv {
  font-weight: 400;
  margin: 0px;
}

.lgOTzR .kirk-itineraryLocation-roadContainer {
  position: relative;
  top: 4px;
  margin-right: 8px;
}

.lgOTzR .kirk-itineraryLocation-bullet {
  z-index: 1;
  position: relative;
}

.eCNXKr {
  box-sizing: border-box;
  width: 10px;
  height: 10px;
  background-color: rgb(255, 255, 255);
  border-width: 2px;
  border-style: solid;
  border-color: rgb(5, 71, 82);
  border-image: initial;
  border-radius: 50%;
}

.dDuRPF .kirk-itineraryLocation-label {
  padding-bottom: 16px;
}

.lgOTzR .kirk-itineraryLocation-label {
  min-width: 0px;
  flex: 1 1 0%;
}

.lgOTzR .kirk-itineraryLocation-label-text {
  text-overflow: ellipsis;
  overflow: hidden;
}

.cxprdv.kirk-text-bodyStrong,
.cxprdv.kirk-text-subheaderStrong,
.cxprdv.kirk-text-titleStrong {
  font-weight: 500;
}

.cxprdv.kirk-text-title,
.cxprdv.kirk-text-titleStrong {
  font-size: 18px;
  line-height: 20px;
}

.lgOTzR .kirk-itineraryLocation-label-text {
  text-overflow: ellipsis;
  overflow: hidden;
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

.lgOTzR .kirk-itineraryLocation-chevron {
  display: flex;
  align-self: center;
}

.fUhqYW {
  fill: rgb(112, 140, 145);
}

polyline[Attributes Style] {
  fill: none;
  stroke: rgb(112, 140, 145);
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-miterlimit: 10;
}

.lgOTzR a.kirk-itineraryLocation-wrapper {
  user-select: none;
  -webkit-tap-highlight-color: rgba(221, 221, 221, 0.4);
  background: none;
  text-decoration: none;
}

.dDuRPF .kirk-itineraryLocation-wrapper {
  padding: 0px;
}

.lgOTzR .kirk-itineraryLocation-wrapper {
  display: flex;
}

.lgOTzR .kirk-itineraryLocation-roadContainer {
  position: relative;
  top: 4px;
  margin-right: 8px;
}

.lgOTzR .kirk-itineraryLocation-bullet {
  z-index: 1;
  position: relative;
}

.eCNXKr {
  box-sizing: border-box;
  width: 10px;
  height: 10px;
  background-color: rgb(255, 255, 255);
  border-width: 2px;
  border-style: solid;
  border-color: rgb(5, 71, 82);
  border-image: initial;
  border-radius: 50%;
}

.lgOTzR a.kirk-itineraryLocation-wrapper:hover,
.lgOTzR button.kirk-itineraryLocation-wrapper:hover {
  background-color: rgba(221, 221, 221, 0.4);
}

ul,
ol {
  padding-left: 0px !important;
}

.dDuRPF .kirk-itinerary--highlightRoad .kirk-itineraryLocation-road {
  background-color: rgb(5, 71, 82) !important;
}

.lgOTzR .kirk-itineraryLocation-roadContainer {
  position: relative;
  top: 4px;
  margin-right: 8px;
}

.dDuRPF .kirk-itineraryLocation-label {
  padding-bottom: 16px;
}

.lgOTzR .kirk-itineraryLocation-label {
  min-width: 0px;
  flex: 1 1 0%;
}

.lgOTzR .kirk-itineraryLocation-label-text {
  text-overflow: ellipsis;
  overflow: hidden;
}

.lgOTzR .kirk-itineraryLocation-bullet {
  z-index: 1;
  position: relative;
}

.eCNXKr {
  box-sizing: border-box;
  width: 10px;
  height: 10px;
  background-color: rgb(255, 255, 255);
  border-width: 2px;
  border-style: solid;
  border-color: rgb(5, 71, 82);
  border-image: initial;
  border-radius: 50%;
}

.lgOTzR a.kirk-itineraryLocation-wrapper {
  user-select: none;
  -webkit-tap-highlight-color: rgba(221, 221, 221, 0.4);
  background: none;
  text-decoration: none;
}

.dDuRPF .kirk-itineraryLocation-wrapper {
  padding: 0px;
}

.lgOTzR .kirk-itineraryLocation-wrapper {
  display: flex;
}

.dDuRPF li {
  position: relative;
  list-style-type: none;
}

.lgOTzR time {
  min-width: 58px;
}

ul,
ol {
  padding-left: 0px !important;
}

.lgOTzR a.kirk-itineraryLocation-wrapper {
  user-select: none;
  -webkit-tap-highlight-color: rgba(221, 221, 221, 0.4);
  background: none;
  text-decoration: none;
}

.kirk-itineraryLocation-label {
  padding-bottom: 16px !important;
}

.cxprdv.kirk-text-bodyStrong,
.cxprdv.kirk-text-subheaderStrong,
.cxprdv.kirk-text-titleStrong {
  font-weight: 500;
}

.cxprdv.kirk-text-title,
.cxprdv.kirk-text-titleStrong {
  color: rgb(5, 71, 82);
  font-size: 18px;
  line-height: 20px;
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
  justify-content: flex-end;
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
  /*border-radius: 0px 16px 16px;*/
  border-radius: 16px 0px 16px 16px;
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
  margin-right: 20px;
  justify-content: flex-end;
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
  /*border-radius: 0px 16px 16px;*/
  border-radius: 16px 0px 16px 16px;
}

.kPJDpo .kirk-label p {
  white-space: pre-line;
  margin: 0px;
}

.iNbrRr {
  padding-top: 8px;
}
</style>

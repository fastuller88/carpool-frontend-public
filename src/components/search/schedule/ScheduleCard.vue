<template>
  <div id="horarios" style="width:100%">
    <v-layout column>
      <v-flex xs12>
        <v-card
          @click="goToBooking"
          hover
          class="white radius-15 pb-1 pt-2 px-1"
        >
          <v-card-title>
            <v-layout justify-center align-center row wrap>
              <v-flex xs12 class="text-xs-left">
                <v-layout row wrap>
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
                            class="kirk-text kirk-text-titleStrong sc-ifAKCX cxprdv"

                            style="width: 52px !important"
                          >
                            {{ horario.departure }}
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
                              {{ horario.lugar_origen.city }}
                            </p>
                            <br />
                            <!-- <p class="kirk-text kirk-text-caption sc-ifAKCX cxprdv kirk-itineraryLocation-label-text" style="color: rgb(5, 71, 82);">{{horario.lugar_origen.street}}</p> -->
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
                            style="width: 52px !important"
                            class="kirk-text kirk-text-titleStrong sc-ifAKCX cxprdv"
                          >
                            {{ formattedTime(horario.arrival_time) }}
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
                              {{ horario.lugar_destino.city }}
                            </p>
                            <p
                              class="kirk-text kirk-text-caption sc-ifAKCX cxprdv kirk-itineraryLocation-label-text"
                              style="color: rgb(5, 71, 82);"
                            ></p>
                            <!-- <p class="kirk-text kirk-text-caption sc-ifAKCX cxprdv kirk-itineraryLocation-label-text" style="color: rgb(5, 71, 82);">{{horario.lugar_destino.street}}</p> -->
                          </div>
                        </div>
                      </li>
                    </ul>
                  </v-flex>
                  <v-flex xs6 class="text-xs-right" py-0 align-center>
                    <h2 class="font-weight-bold textpres--text">
                      {{ currency }}
                      {{
                        isPackage
                          ? getTotalPackage()
                          : horario.prices.types[0].types.adult.value * adultos
                      }}
                    </h2>
                  </v-flex>
                </v-layout>
              </v-flex>
              <v-flex xs12 class="text-xs-left">
                <v-layout row wrap align-center>
                  <v-flex xs3 sm2 text-xs-center>
                    <img
                      :key="keyAvatar"
                      height="48"
                      class="avatar--image"
                      :src="horario.company.logo"
                    />
                  </v-flex>
                  <v-flex xs9 sm10 text-xs-left>
                    <v-layout row wrap>
                      <v-flex xs12 text-xs-left>
                        <span class="textpres--text font-weight-bold">{{
                          horario.company.name
                        }}</span
                        ><br />
                        <v-icon
                          v-if="horario.company.ranking.total > 0"
                          color="textpres3"
                          small
                          class="pb-1"
                          >fas fa-star</v-icon
                        >
                        <span
                          v-if="horario.company.ranking.total > 0"
                          class="textpres3--text ml-1 font-weight-black"
                          >{{ horario.company.ranking.total }}</span
                        >

                        <span
                          v-if="horario.company.ranking.total === 0"
                          class="textpres3--text font-weight-regular"
                          >Usuario nuevo</span
                        >
                        <LevelUser
                          :key="keyLevelUser"
                          v-model="ratingDone"
                        ></LevelUser>
                      </v-flex>
                    </v-layout>
                  </v-flex>
                </v-layout>
              </v-flex>
            </v-layout>
          </v-card-title>
        </v-card>
      </v-flex>
    </v-layout>
  </div>
</template>
<script>
import Vue from "vue";
import axios from "axios";
import { HTTP, URLWEB, VALOR_SERVICIO } from "../../../app.config";
import LevelUser from "../../LevelUser.vue";

export default {
  components: {
    LevelUser,
  },
  props: ["adultos", "horario", "fechaSalida", "company", "isOneCompany"],
  data() {
    return {
      keyLevelUser: 0,
      ratingDone: 0,
      rating: 3,
      isVisibleDetalles: false,
      url: "../../upload/",
      companyId: "",
      currency: "",
      keyAvatar: 0,
      pricePackage: 0,
      isPackage: false,
    };
  },
  methods: {
    formattedTime(time) {
      return time.split(":")[0] + ":" + time.split(":")[1];
    },
    getTotalPackage() {
      let totalValPack =
        this.horario.packages.box.price * this.$route.query.boxes +
        this.horario.packages.folder.price * this.$route.query.folders;
      // console.log(totalValPack)
      return totalValPack;
    },
    getTimeArrived(val) {
      return val.substring(0, 5);
    },
    goToBooking() {
      let totalFolder = this.$route.query.folders;
      let totalBox = this.$route.query.boxes;
      if (String(this.horario.prices.types[1].active) == String("true")) {
        if (this.horario.company.web_shop == "") {
          const idTour = this.horario.idTour;
          const idTrack = this.horario.id;
          // console.log(this.horario)
          const domain = this.company
            ? this.company.domain
            : this.horario.company.domain;
          if (this.isPackage) {
            this.$router.push(
              `/search/trip/info/${idTour}/track/${idTrack}/${totalBox}/${totalFolder}`
            );
          } else {
            this.$router.push(
              `/search/trip/info/${idTour}/track/${idTrack}/${this.adultos}`
            );
          }
        } else {
          // this.$router.go(this.horario.company.web_shop)
          window.open(this.horario.company.web_shop, "_blank");
        }
      }
    },
  },
  mounted() {
    // console.log(this.horario)
    this.isPackage = this.$route.query.boxes && this.$route.query.folders;
    this.currency = this.horario.prices.currency.symbol;
    this.companyId = localStorage.getItem("companyId");
    let urlweb = URLWEB + "upload/";
    this.horario.company.logo =
      this.horario.company.logo == urlweb
        ? urlweb + "company_default.svg"
        : this.horario.company.logo;
    this.ratingDone = this.horario.company.ranking_donate.ranking;
    this.keyLevelUser++;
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
</style>

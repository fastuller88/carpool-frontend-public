<template>
  <div id="tours" style="width:100%">
    <v-layout column>
      <v-flex xs12>
        <v-card class="white radius-15 pb-1 pt-2 px-1">
          <v-card-title>
            <v-layout justify-center align-center row wrap>
              <v-flex xs12 class="text-xs-left">
                <v-layout row wrap>
                  <v-flex xs6 text mb-2>
                    <h3
                      style="color: rgb(5, 71, 82);"
                      class="kirk-itineraryLocation-label-text"
                    >
                      {{ tour.departureDate }}
                    </h3>
                  </v-flex>

                  <v-flex xs6 text-xs-right mb-2> </v-flex>

                  <v-flex xs6 text-xs-left d-flex align-center py-0>
                    <ul class="kirk-itinerary--highlightRoad">
                      <li
                        class="kirk-itineraryLocation kirk-itineraryLocation--withTime sc-gzVnrw lgOTzR"
                        itemprop="location"
                        itemscope=""
                        itemtype="http://schema.org/Place"
                      >
                        <div class="kirk-itineraryLocation-wrapper">
                          <div
                            class="kirk-text kirk-text-titleStrong sc-ifAKCX
                            cxprdv"
                            style="width: 58px"
                          >
                            {{ tour.departure }}
                          </div>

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
                            <!--
                            <p
                              class="kirk-text kirk-text-caption sc-ifAKCX cxprdv kirk-itineraryLocation-label-text"
                              style="color: rgb(5, 71, 82);"
                            >
                              {{ tour.lugar_origen.street }}
                            </p>
                            -->
                          </div>
                        </div>
                      </li>
                      <li
                        class="kirk-itineraryLocation kirk-itineraryLocation--withTime kirk-itineraryLocation--arrival sc-gzVnrw lgOTzR"
                        itemprop="location"
                        itemscope=""
                        itemtype="http://schema.org/Place"
                      >
                        <div class="kirk-itineraryLocation-wrapper">
                          <div
                            class="kirk-text kirk-text-titleStrong sc-ifAKCX
                            cxprdv"
                            style="width: 58px"
                          >
                            {{ tour.arrivalTime }}
                          </div>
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
                            <!--
                            <p
                              class="kirk-text kirk-text-caption sc-ifAKCX cxprdv kirk-itineraryLocation-label-text"
                              style="color: rgb(5, 71, 82);"
                            >
                              {{ tour.lugar_destino.street }}
                            </p>
                            -->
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
                      {{ tour.currency }}
                      {{ tour.total }}
                    </h2>
                  </v-flex>
                </v-layout>
              </v-flex>
              <v-flex xs12 class="text-xs-left" v-if="isDriver">
                <v-layout row wrap align-center>
                  <v-flex xs3 sm2 text-xs-center>
                    <router-link :to="'/user/profile/' + tour.company._id">
                      <img
                        :alt="tour.company.domain"
                        :key="keyAvatar"
                        height="48"
                        class="avatar--image"
                        :src="tour.company.logo"
                      />
                    </router-link>
                  </v-flex>
                  <v-flex xs4 sm7 text-xs-left>
                    <v-layout row wrap>
                      <v-flex xs12 text-xs-left>
                        <router-link :to="'/user/profile/' + tour.company._id">
                          <span class="textpres--text font-weight-bold mb-1">{{
                            tour.company.name
                          }}</span
                          ><br />
                          <v-icon
                            v-if="!tour.company.isNewUser"
                            color="textpres3"
                            small
                            class="pb-1"
                            >fas fa-star</v-icon
                          >
                          <span
                            v-if="!tour.company.isNewUser"
                            class="textpres3--text ml-1 font-weight-bold"
                            >{{ tour.company.ranking.total }}</span
                          >
                          <span
                            v-if="tour.company.isNewUser"
                            class="textpres3--text font-weight-regular"
                            >Usuario nuevo</span
                          >
                          <br />
                          <LevelUser
                            :key="keyLevelUser"
                            v-model="tour.company.ranking_donate.ranking"
                          ></LevelUser>
                        </router-link>
                      </v-flex>
                    </v-layout>
                  </v-flex>
                  <v-flex xs5 sm3 text-xs-right>
                    <v-layout row wrap class="justify-end">
                      <v-flex xs12 v-if="tour.isOnlyPackages">
                        <h3 class="textgreen--text font-weight-regular">
                          Sólo llevo encomiendas
                        </h3>
                      </v-flex>

                      <v-flex xs12 v-if="tour.isPassengersPackages">
                        <h4 class="textpres3--text font-weight-regular">
                          También llevo encomiendas
                        </h4>
                      </v-flex>

                      <v-flex xs12 text-xs-right v-if="tour.isOnlyPassengers">
                        <h3 class="textgreen--text font-weight-regular">
                          {{ tour.descriptionPassenger }}
                        </h3>
                      </v-flex>
                    </v-layout>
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
            <v-spacer></v-spacer>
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
import LevelUser from "./LevelUser.vue";

export default {
  components: {
    LevelUser,
  },
  props: ["tour"],
  data() {
    return {
      packages: { box: 0, folder: 0 },
      totalPassangers: 1,
      showDialog: false,
      totalFolder: 0,
      totalBox: 0,
      isDriver: true,
      keyAvatar: 0,
      isPackage: false,
      autoOpenCounterSeats: true,
      keyLevelUser: 0,
    };
  },
  watch: {},
  methods: {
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

        this.$emit(
          "showCounters",
          this.tour,
          this.autoOpenCounterSeats,
          this.tour.amountFree
        );
      }
    },
    goToBooking() {
      this.totalFolder = 0;
      this.totalBox = 1;

      if (!this.isDriver) {
        this.totalFolder = this.tour.packages.folder.total;
        this.totalBox = this.tour.packages.box.total;
      }

      if (String(this.tour.prices.types[1].active) == String("true")) {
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
      }
    },
  },
  created() {},
  mounted() {
    console.log("req", this.tour);
    this.keyLevelUser++;
    this.isDriver = !this.tour.modal_tour.includes("-user");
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

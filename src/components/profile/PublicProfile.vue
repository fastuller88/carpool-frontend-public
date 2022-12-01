<template>
  <div id="serachSchedule">
    <div>
      <div class="container-xxl">
        <v-container grid-list-md fill-height>
          <v-layout wrap justify-center row fill-height>
            <v-flex xs12 v-if="user.name">
              <v-slide-y-transition>
                <v-layout wrap justify-center row fill-height align-center>
                  <v-card width="650" class="transparent px-2" flat>
                    <v-layout row wrap>
                      <v-flex xs12 text-xs-center>
                        <img
                          width="100"
                          height="100"
                          class="avatar--image"
                          :src="logo"
                        />
                      </v-flex>
                      <v-flex xs12 text-xs-center>
                        <LevelUser
                          v-model="ratingDonate"
                          :key="keyLevelUser"
                          :link="true"
                        ></LevelUser>
                      </v-flex>
                      <v-flex xs12 text-xs-center>
                        <h1 class="textpres--text font-weight-bold">
                          {{ user.name }}
                        </h1>
                      </v-flex>
                      <v-flex xs12 text-xs-center>
                        <h3 class="textpres3--text font-weight-bold">
                          {{ ages }}
                        </h3>
                      </v-flex>
                      <v-flex xs12 text-xs-left mt-3 v-if="user.bio != ''">
                        <span class="textpres3--text font-weight-bold">{{
                          user.bio
                        }}</span>
                      </v-flex>
                      <v-flex xs12 text-xs-left mt-3>
                        <v-layout row wrap>
                          <!-- <v-flex xs12 v-if="user.totalComments > 0"> -->
                          <v-flex xs12>
                            <v-list two-line>
                              <template>
                                <v-list-tile @click="gotoReviews">
                                  <v-list-tile-content class="text-xs-left">
                                    <v-list-tile-title class="align-center">
                                      <v-icon color="textpres3"
                                        >fas fa-star</v-icon
                                      ><span
                                        class="subheading ml-2 textpres--text"
                                        >{{ user.ranking.total }}/5.0</span
                                      >
                                      <span class="subheading textpres--text">
                                        –
                                        {{ user.totalComments }} opiniones</span
                                      >
                                    </v-list-tile-title>
                                  </v-list-tile-content>
                                  <v-spacer></v-spacer>
                                  <v-icon color="textpres3"
                                    >fas fa-angle-right</v-icon
                                  >
                                </v-list-tile>
                              </template>
                            </v-list>
                          </v-flex>
                          <v-flex
                            xs12
                            mt-3
                            v-if="user.ranking_driver.total > 0"
                          >
                            <span class="textpres--text font-weight-black"
                              >{{ getLevelDriver(user.ranking_driver.total) }} –
                              {{ user.ranking_driver.total }}/3</span
                            ><br />
                          </v-flex>
                          <v-flex xs12 text-xs-left mt-3>
                            <h3 class="textpres3--text font-weight-regular">
                              {{ user.total_tours }}
                              {{ getWordsTours(user.total_tours) }}
                            </h3>
                          </v-flex>
                          <v-flex xs12>
                            <v-divider></v-divider>
                          </v-flex>
                          <v-flex xs12 mt-3>
                            <v-icon :color="smoke.color" class="mr-2">{{
                              smoke.icon
                            }}</v-icon>
                            <span class="textpres3--text">{{
                              smoke.text
                            }}</span>
                          </v-flex>
                          <v-flex xs12 mt-3>
                            <v-icon :color="petFriendly.color" class="mr-2">{{
                              petFriendly.icon
                            }}</v-icon>
                            <span class="textpres3--text">{{
                              petFriendly.text
                            }}</span>
                          </v-flex>
                          <v-flex xs12 mt-3>
                            <v-icon :color="music.color" class="mr-2">{{
                              music.icon
                            }}</v-icon>
                            <span class="textpres3--text">{{
                              music.text
                            }}</span>
                          </v-flex>
                          <v-flex xs12 mt-3>
                            <v-icon :color="talk.color" class="mr-2">{{
                              talk.icon
                            }}</v-icon>
                            <span class="textpres3--text">{{ talk.text }}</span>
                          </v-flex>
                          <v-flex xs12 my-3>
                            <v-divider></v-divider>
                          </v-flex>
                          <v-flex xs12>
                            <v-layout row wrap>
                              <v-flex xs12>
                                <v-icon
                                  small
                                  class="pr-2"
                                  :color="
                                    user.email.valid == 'valid'
                                      ? 'textgreen'
                                      : 'textorange'
                                  "
                                  >{{
                                    user.email.valid == "valid"
                                      ? "fas fa-check-circle"
                                      : "fas fa-exclamation-circle"
                                  }}</v-icon
                                >
                                <span
                                  :class="
                                    user.email.valid == 'valid'
                                      ? 'greenintense--text'
                                      : 'textpres3--text'
                                  "
                                  >{{
                                    user.email.valid == "valid"
                                      ? "Email verificado"
                                      : "Email no verificado"
                                  }}</span
                                ><br />
                              </v-flex>
                              <v-flex xs12 mt-2>
                                <v-icon
                                  small
                                  class="pr-2"
                                  :color="
                                    user.phone.valid == 'valid'
                                      ? 'textgreen'
                                      : 'textorange'
                                  "
                                  >{{
                                    user.phone.valid == "valid"
                                      ? "fas fa-check-circle"
                                      : "fas fa-exclamation-circle"
                                  }}</v-icon
                                >
                                <span
                                  :class="
                                    user.phone.valid == 'valid'
                                      ? 'greenintense--text'
                                      : 'textpres3--text'
                                  "
                                  >{{
                                    user.phone.valid == "valid"
                                      ? "Teléfono verificado"
                                      : "Teléfono no verificado"
                                  }}</span
                                ><br />
                              </v-flex>
                              <v-flex xs12 mt-2>
                                <v-icon
                                  small
                                  class="pr-2"
                                  :color="
                                    user.idetification_document.valid == 'valid'
                                      ? 'textgreen'
                                      : 'textorange'
                                  "
                                  >{{
                                    user.idetification_document.valid == "valid"
                                      ? "fas fa-check-circle"
                                      : "fas fa-exclamation-circle"
                                  }}</v-icon
                                >
                                <span
                                  :class="
                                    user.idetification_document.valid == 'valid'
                                      ? 'greenintense--text'
                                      : 'textpres3--text'
                                  "
                                  >{{
                                    user.idetification_document.valid == "valid"
                                      ? "Doc. identidad verificado"
                                      : "Doc. identidad no verificado"
                                  }}</span
                                ><br />
                              </v-flex>
                              <v-flex xs12 mt-2>
                                <v-icon
                                  small
                                  class="pr-2"
                                  :color="
                                    user.driving_license.valid == 'valid'
                                      ? 'textgreen'
                                      : 'textorange'
                                  "
                                  >{{
                                    user.driving_license.valid == "valid"
                                      ? "fas fa-check-circle"
                                      : "fas fa-exclamation-circle"
                                  }}</v-icon
                                >
                                <span
                                  :class="
                                    user.driving_license.valid == 'valid'
                                      ? 'greenintense--text'
                                      : 'textpres3--text'
                                  "
                                  >{{
                                    user.driving_license.valid == "valid"
                                      ? "Licencia de conducir verificada"
                                      : "Licencia de conducir no verificada"
                                  }}</span
                                ><br />
                              </v-flex>
                              <!--                         <v-flex xs12 mt-3 text-xs-center>
                          <v-btn @click="updateInfoCompany" class="button-completion">Actualizar información</v-btn>
                        </v-flex> -->
                            </v-layout>
                          </v-flex>
                          <v-flex xs12 my-3>
                            <v-divider></v-divider>
                          </v-flex>
                          <v-flex xs12>
                            <span class="textpres3--text font-weight-bold"
                              >Usuario desde {{ since }}</span
                            >
                          </v-flex>
                        </v-layout>
                      </v-flex>
                    </v-layout>
                  </v-card>
                </v-layout>
              </v-slide-y-transition>
            </v-flex>
          </v-layout>
        </v-container>
      </div>
    </div>
  </div>
</template>
<script>
require("../../../static/css/style.css");
import LevelUser from "../LevelUser.vue";
import * as _ from "underscore";
import moment from "moment";
moment.locale("es");
import { HTTP, URLWEB } from "../../app.config";
import store from "../../store";

export default {
  name: "public-profile",
  components: { LevelUser },
  data() {
    return {
      ratingDonate: 0,
      user: {},
      logo: "",
      ages: "0 años",
      smoke: { icon: "", color: "", text: "" },
      petFriendly: { icon: "", color: "", text: "" },
      music: { icon: "", color: "", text: "" },
      talk: { icon: "", color: "", text: "" },
      since: "",
    };
  },
  filters: {},
  computed: {},
  watch: {},
  created() {
    this.getUser();
  },
  mounted() {},
  methods: {
    gotoReviews() {
      this.$router.push(
        "/user/profile/" + this.$route.params.idCompany + "/reviews"
      );
    },
    getWordsTours(val) {
      let result = "";
      if (val == 1) result = "viaje publicado";
      else result = "viajes publicados";
      return result;
    },
    getLevelDriver(val) {
      let result = "";
      val = Number(val);

      if (val >= 0 && val <= 1) result = "Mal conductor";
      else if (val > 1 && val <= 2) result = "Buen conductor";
      else if (val > 2) result = "Excelente conductor";

      return result;
    },
    setPrefereces() {
      this.smoke.icon =
        this.user.preferences.smoke == "no"
          ? "fas fa-smoking-ban"
          : "fas fa-smoking";
      this.smoke.color =
        this.user.preferences.smoke == "no"
          ? "textpres3"
          : this.user.preferences.smoke == "sometimes"
          ? "textyellow"
          : "textgreen";
      this.smoke.text =
        this.user.preferences.smoke == "no"
          ? "Por favor, no fumar en el auto"
          : this.user.preferences.smoke == "sometimes"
          ? "Puedo hacer paradas para fumar"
          : "No hay problema con fumar";

      this.petFriendly.icon =
        this.user.preferences.pet_friendly == "no"
          ? "fas fa-paw"
          : "fas fa-paw";
      this.petFriendly.color =
        this.user.preferences.pet_friendly == "no"
          ? "textpres3"
          : this.user.preferences.pet_friendly == "sometimes"
          ? "textyellow"
          : "textgreen";
      this.petFriendly.text =
        this.user.preferences.pet_friendly == "no"
          ? "Lo siento, prefiero no viajar con mascotas"
          : this.user.preferences.pet_friendly == "sometimes"
          ? "Depende de la mascota"
          : "Amo las mascotas";

      this.music.icon =
        this.user.preferences.music == "no" ? "fas fa-music" : "fas fa-music";
      this.music.color =
        this.user.preferences.music == "no"
          ? "textpres3"
          : this.user.preferences.music == "sometimes"
          ? "textyellow"
          : "textgreen";
      this.music.text =
        this.user.preferences.music == "no"
          ? "Prefiero el silencio"
          : this.user.preferences.music == "sometimes"
          ? "Escucho música dependiendo del día"
          : "Con música a todas partes";

      this.talk.icon =
        this.user.preferences.talk == "no"
          ? "fas fa-comments"
          : "fas fa-comments";
      this.talk.color =
        this.user.preferences.talk == "no"
          ? "textpres3"
          : this.user.preferences.talk == "sometimes"
          ? "textyellow"
          : "textgreen";
      this.talk.text =
        this.user.preferences.talk == "no"
          ? "No soy de los que hablan mucho"
          : this.user.preferences.talk == "sometimes"
          ? "Hablo cuando me interesa el tema"
          : "Me encanta hablar de cualquier tema";
    },
    getUser() {
      let idCompany = this.$route.params.idCompany;
      HTTP.get("profile/" + idCompany)
        .then((response) => {
          let user = response.data;
          this.user = user;
          this.logo =
            this.user.avatar != "" ? this.user.avatar : "company_default.svg";
          this.logo = URLWEB + "upload/" + this.logo;
          this.ages =
            moment().diff(moment(this.user.birthday, "DD-MM-YYYY"), "years") +
            " años";
          this.since = moment(this.user.since).format("MMMM YYYY");
          console.log(user);
          this.ratingDonate = this.user.ranking_donate.ranking;
          this.keyLevelUser++;
          this.setPrefereces();
          // console.log(this.user)
        })
        .catch((e) => {
          console.log(e);
          this.$Progress.fail();
        });
    },
  },
};
</script>
<style>
.avatar--image {
  object-fit: cover;
  border-radius: 50%;
}
</style>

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
                        <div
                          :class="['avatar-container', { 'avatar-verified': user.certifications && user.certifications.verified }]"
                        >
                          <img
                            width="100"
                            height="100"
                            class="avatar--image"
                            :src="user.avatar"
                          />
                          <div
                            v-if="user.certifications && user.certifications.verified"
                            class="badge"
                          >
                            <svg
                              viewBox="0 0 24 24"
                              fill="#00aaff"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path d="M12 2C11.7 2 11.4 2.1 11.2 2.3L5.2 5.8C4.5 6.2 4 6.9 4 7.7V13.3C4 17.2 7.2 20.6 11 21V22C11 22.6 11.4 23 12 23C12.6 23 13 22.6 13 22V21C16.8 20.6 20 17.2 20 13.3V7.7C20 6.9 19.5 6.2 18.8 5.8L12.8 2.3C12.6 2.1 12.3 2 12 2ZM10.3 14.7L7.7 12.1C7.3 11.7 7.3 11.1 7.7 10.7C8.1 10.3 8.7 10.3 9.1 10.7L11 12.6L14.9 8.7C15.3 8.3 15.9 8.3 16.3 8.7C16.7 9.1 16.7 9.7 16.3 10.1L11.7 14.7C11.3 15.1 10.7 15.1 10.3 14.7Z"/>
                            </svg>
                          </div>
                        </div>
                      </v-flex>
                      <v-flex xs12 text-xs-center>
                        <LevelUser
                          v-model="user.ratingDonate"
                          styleClass="text-xs-center"
                        ></LevelUser>
                      </v-flex>
                      <v-flex xs12 text-xs-center mt-3>
                        <span class="display-1 textpres--text font-weight-bold">
                          {{ user.name }}
                        </span>
                      </v-flex>
                      <v-flex xs12 text-xs-center>
                        <h3 class="textpres3--text font-weight-bold">
                          {{ user.ages }}
                        </h3>
                      </v-flex>
                      <v-flex xs12 text-xs-left mt-3 v-if="user.bio != ''">
                        <span class="textpres3--text font-weight-bold">{{
                          user.bio
                        }}</span>
                      </v-flex>
                      <v-flex xs12 text-xs-left mt-3>
                        <v-layout row wrap>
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
                              >{{ user.levelDriver }} –
                              {{ user.ranking_driver.total }}/3</span
                            ><br />
                          </v-flex>
                          <v-flex xs12 text-xs-left mt-3>
                            <h3 class="textpres3--text font-weight-regular">
                              {{ user.totalTours }}
                            </h3>
                          </v-flex>
                          <v-flex xs12>
                            <v-divider></v-divider>
                          </v-flex>
                          <v-flex xs12>
                            <Preferences :preferences="user.preferences"/>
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
                                  :color="user.certificationsFormat.email.color"
                                  >{{
                                    user.certificationsFormat.email.icon
                                  }}</v-icon
                                >
                                <span
                                  :class="
                                    user.certificationsFormat.email.color +
                                      '--text'
                                  "
                                  >{{
                                    user.certificationsFormat.email.text
                                  }}</span
                                ><br />
                              </v-flex>
                              <v-flex xs12 mt-2>
                                <v-icon
                                  small
                                  class="pr-2"
                                  :color="user.certificationsFormat.phone.color"
                                >
                                  {{ user.certificationsFormat.phone.icon }}
                                </v-icon>
                                <span
                                  :class="
                                    user.certificationsFormat.phone.color +
                                      '--text'
                                  "
                                  >{{
                                    user.certificationsFormat.phone.text
                                  }}</span
                                >
                                <br />
                              </v-flex>
                              <v-flex xs12 mt-2>
                                <v-icon
                                  small
                                  class="pr-2"
                                  :color="
                                    user.certificationsFormat.identification
                                      .color
                                  "
                                  >{{
                                    user.certificationsFormat.identification
                                      .icon
                                  }}</v-icon
                                >
                                <span
                                  :class="
                                    user.certificationsFormat.identification
                                      .color + '--text'
                                  "
                                  >{{
                                    user.certificationsFormat.identification
                                      .text
                                  }}</span
                                ><br />
                              </v-flex>
                              <v-flex xs12 mt-2>
                                <v-icon
                                  small
                                  class="pr-2"
                                  :color="
                                    user.certificationsFormat.license.color
                                  "
                                  >{{
                                    user.certificationsFormat.license.icon
                                  }}</v-icon
                                >
                                <span
                                  :class="
                                    user.certificationsFormat.license.color +
                                      '--text'
                                  "
                                  >{{
                                    user.certificationsFormat.license.text
                                  }}</span
                                ><br />
                              </v-flex>
                            </v-layout>
                          </v-flex>
                          <v-flex xs12 my-3>
                            <v-divider></v-divider>
                          </v-flex>
                          <v-flex xs12>
                            <span class="textpres3--text font-weight-bold"
                              >Usuario desde {{ user.since }}</span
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
require("../../../static/css/profile.css");
import LevelUser from "../LevelUser.vue";
import Preferences from "./Preferences.vue";
import { HTTP } from "../../app.config";

export default {
  name: "public-profile",
  components: { LevelUser, Preferences},
  data() {
    return {
      user: {},
      logo: "",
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
    getUser() {
      let idCompany = this.$route.params.idCompany;
      HTTP.get("profile/" + idCompany)
        .then((response) => {
          this.user = response.data;
        })
        .catch((e) => {
          console.log(e);
        });
    },
  },
};
</script>

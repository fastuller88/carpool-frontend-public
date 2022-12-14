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
                          :src="user.avatar"
                        />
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
                          <v-flex xs12 mt-3>
                            <v-icon
                              :color="user.preferences.smoke.color"
                              class="mr-2"
                              >{{ user.preferences.smoke.icon }}</v-icon
                            >
                            <span class="textpres3--text">{{
                              user.preferences.smoke.text
                            }}</span>
                          </v-flex>
                          <v-flex xs12 mt-3>
                            <v-icon
                              :color="user.preferences.petFriendly.color"
                              class="mr-2"
                              >{{ user.preferences.petFriendly.icon }}</v-icon
                            >
                            <span class="textpres3--text">{{
                              user.preferences.petFriendly.text
                            }}</span>
                          </v-flex>
                          <v-flex xs12 mt-3>
                            <v-icon
                              :color="user.preferences.music.color"
                              class="mr-2"
                              >{{ user.preferences.music.icon }}</v-icon
                            >
                            <span class="textpres3--text">{{
                              user.preferences.music.text
                            }}</span>
                          </v-flex>
                          <v-flex xs12 mt-3>
                            <v-icon
                              :color="user.preferences.talk.color"
                              class="mr-2"
                              >{{ user.preferences.talk.icon }}</v-icon
                            >
                            <span class="textpres3--text">{{
                              user.preferences.talk.text
                            }}</span>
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
import LevelUser from "../LevelUser.vue";
import { HTTP } from "../../app.config";

export default {
  name: "public-profile",
  components: { LevelUser },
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
<style>
.avatar--image {
  object-fit: cover;
  border-radius: 50%;
}
</style>

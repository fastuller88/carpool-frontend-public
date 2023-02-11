<template>
  <div id="publicRewiews">
    <div>
      <div class="container-xxl">
        <v-container grid-list-md fill-height>
          <v-layout wrap justify-center row fill-height>
            <v-flex xs12 v-if="user.name">
              <v-slide-y-transition>
                <v-layout wrap justify-center row fill-height align-center>
                  <v-card width="580" class="transparent px-3" flat>
                    <v-layout row wrap>
                      <v-flex xs12 text-xs-center>
                        <h1 class="textpres--text font-weight-bold">
                          Opiniones
                        </h1>
                      </v-flex>
                      <v-flex xs12 text-xs-left mt-3>
                        <v-layout row wrap>
                          <v-flex xs12>
                            <v-icon color="textpres3">fas fa-star</v-icon
                            ><span class="subheading ml-2 textpres3--text"
                              >{{ user.ranking.total }}/5.0</span
                            >
                            <span class="subheading textpres3--text">
                              – {{ user.totalComments }} opiniones</span
                            >
                          </v-flex>
                          <v-flex
                            xs12
                            mt-3
                            v-if="
                              user.ranking_driver.bad > 0 ||
                                user.ranking_driver.regular > 0 ||
                                user.ranking_driver.great > 0
                            "
                          >
                            <span class="textpres3--text font-weight-black"
                              >{{ user.levelDriver }} –
                              {{ user.ranking_driver.total }}/3</span
                            ><br />
                          </v-flex>
                          <v-flex xs12 text-xs-left mt-3 v-if="user.ranking">
                            <v-layout row wrap>
                              <v-flex xs6>
                                <h3 class="textpres3--text font-weight-regular">
                                  Genial
                                </h3>
                              </v-flex>
                              <v-flex xs6 text-xs-right>
                                <h2 class="textpres2--text">
                                  {{ user.ranking.great }}
                                </h2>
                              </v-flex>
                              <v-flex xs6 mt-2>
                                <h3 class="textpres3--text font-weight-regular">
                                  Muy bien
                                </h3>
                              </v-flex>
                              <v-flex xs6 text-xs-right mt-2>
                                <h2 class="textpres2--text">
                                  {{ user.ranking.very_good }}
                                </h2>
                              </v-flex>
                              <v-flex xs6 mt-2>
                                <h3 class="textpres3--text font-weight-regular">
                                  Bien
                                </h3>
                              </v-flex>
                              <v-flex xs6 text-xs-right mt-2>
                                <h2 class="textpres2--text">
                                  {{ user.ranking.good }}
                                </h2>
                              </v-flex>
                              <v-flex xs6 mt-2>
                                <h3 class="textpres3--text font-weight-regular">
                                  Regular
                                </h3>
                              </v-flex>
                              <v-flex xs6 text-xs-right mt-2>
                                <h2 class="textpres2--text">
                                  {{ user.ranking.regular }}
                                </h2>
                              </v-flex>
                              <v-flex xs6 mt-2>
                                <h3 class="textpres3--text font-weight-regular">
                                  Mal
                                </h3>
                              </v-flex>
                              <v-flex xs6 text-xs-right mt-2>
                                <h2 class="textpres2--text">
                                  {{ user.ranking.bad }}
                                </h2>
                              </v-flex>
                            </v-layout>
                          </v-flex>
                        </v-layout>
                      </v-flex>
                      <v-flex xs12 v-if="!isCompleted" text-xs-center mt-5>
                        <v-progress-circular
                          :size="50"
                          color="textgreen"
                          indeterminate
                        ></v-progress-circular>
                      </v-flex>
                      <v-flex xs12 v-if="comments.length === 0" mt-5>
                        <h3 class="textpres3--text" v-if="isCompleted">
                          Aún no ha recibido ninguna opinión
                        </h3>
                      </v-flex>
                      <v-flex
                        xs12
                        v-for="(item, index) in comments"
                        mt-2
                        :key="index"
                      >
                        <v-layout row wrap>
                          <v-flex xs12>
                            <v-list two-line>
                              <template>
                                <v-list-tile
                                  @click="click(item.company_who_comment._id)"
                                >
                                  <v-list-tile-content class="text-xs-left">
                                    <v-list-tile-title
                                      class="textpres--text text-xs-left"
                                    >
                                      <h4 class="font-weigth-black">
                                        {{ item.company_who_comment.name }}
                                      </h4>
                                    </v-list-tile-title>
                                  </v-list-tile-content>
                                  <v-list-tile-avatar>
                                    <img key="keyAvatar" :src="item.logo" />
                                  </v-list-tile-avatar>
                                  <v-list-tile-action>
                                    <v-icon color="textpres3"
                                      >fas fa-angle-right</v-icon
                                    >
                                  </v-list-tile-action>
                                </v-list-tile>
                              </template>
                            </v-list>
                          </v-flex>
                          <v-flex xs12>
                            <h2 class="textpres--text font-weight-regular">
                              {{ item.ratingWords }}
                            </h2>
                            <h4
                              class="textpres3--text my-2 font-weight-regular"
                            >
                              {{ item.text }}
                            </h4>
                            <span class="textpres3--text">{{
                              item.friendlyDate
                            }}</span>
                          </v-flex>
                          <v-flex xs12>
                            <div class="sc-eNQAEJ ePfNDl" aria-hidden="true">
                              <hr />
                            </div>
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
import { HTTP, URLWEB } from "../../app.config";

export default {
  name: "public-profile-reviews",
  components: {},
  data() {
    return {
      isCompleted: false,
      user: {},
      comments: [],
    };
  },
  filters: {},
  computed: {},
  watch: {},
  created() {
    this.getUser();
  },
  mounted() {
    this.getCommets();
  },
  methods: {
    gotoProfile() {
      this.$router.push(
        "/user/profile/" + this.$route.params.idCompany + "/reviews"
      );
    },
    getCommets() {
      this.isCompleted = false;
      let data = { company: this.$route.params.idCompany };
      HTTP.post("receivedratings", data)
        .then((response) => {
          this.isCompleted = true;
          this.comments = response.data.data;
          console.log(this.comments);
        })
        .catch((e) => {
          this.isCompleted = true;
          console.log(e);
          this.$Progress.fail();
        });
    },
    click(link) {
      this.$router.push("/user/profile/" + link);
    },
    getUser() {
      let idCompany = this.$route.params.idCompany;
      HTTP.get("profile/" + idCompany)
        .then((response) => {
          this.user = response.data;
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
</style>

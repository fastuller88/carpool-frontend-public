<template>
  <div id="companySettings">
    <div class="container-lg">
      <v-container grid-list-md>
        <v-layout row wrap>
          <v-flex md3>
            <MenuVertical active="3"></MenuVertical>
          </v-flex>
          <v-flex md9>
            <v-layout row wrap>
              <v-flex md12>
                <v-card flat class="box-dashboard pa-4" v-if="isCompleted">
                  <v-layout row wrap>
                    <v-flex xs12>
                      <v-layout row wrap>
                        <v-flex xs12 md7 v-if="user.ranking">
                          <v-layout row wrap>
                            <v-flex xs12>
                              <h2 class="textpres--text">
                                Opiniones recibidas
                              </h2>
                            </v-flex>
                            <v-flex xs12>
                              <v-icon color="textpres3" small
                                >fas fa-star</v-icon
                              ><span class="ml-2 textpres3--text"
                                >{{ user.ranking.total }}/5.0</span
                              >
                              <span class="textpres3--text ">
                                - {{ user.totalComments }} opiniones</span
                              >
                            </v-flex>
                          </v-layout>
                        </v-flex>
                        <v-flex xs12 md5 v-if="user.name">
                          <v-layout row wrap align-center>
                            <v-flex xs3 py-0 ma-a>
                              <span class="textpres--text">Genial</span>
                            </v-flex>
                            <v-flex xs8 py-0 my-0>
                              <el-progress
                                :percentage="percentage(user.ranking.great)"
                                :color="$vuetify.theme.greenintense"
                                :show-text="false"
                                :format="format"
                              ></el-progress>
                            </v-flex>
                            <v-flex xs1 py-0 my-0>
                              <span class="textpres--text">{{
                                user.ranking.great
                              }}</span>
                            </v-flex>
                            <v-flex xs3 py-0 ma-a>
                              <span class="textpres--text">Muy bien</span>
                            </v-flex>
                            <v-flex xs8 py-0 my-0>
                              <el-progress
                                :percentage="percentage(user.ranking.very_good)"
                                :show-text="false"
                                :color="$vuetify.theme.textgreen"
                              ></el-progress>
                            </v-flex>
                            <v-flex xs1 py-0 my-0>
                              <span class="textpres--text">{{
                                user.ranking.very_good
                              }}</span>
                            </v-flex>
                            <v-flex xs3 py-0 ma-a>
                              <span class="textpres--text">Bien</span>
                            </v-flex>
                            <v-flex xs8 py-0 my-0>
                              <el-progress
                                :percentage="percentage(user.ranking.good)"
                                :show-text="false"
                                :color="$vuetify.theme.textyellow"
                              ></el-progress>
                            </v-flex>
                            <v-flex xs1 py-0 my-0>
                              <span class="textpres--text">{{
                                user.ranking.good
                              }}</span>
                            </v-flex>
                            <v-flex xs3 py-0 ma-a>
                              <span class="textpres--text">Regular</span>
                            </v-flex>
                            <v-flex xs8 py-0 my-0>
                              <el-progress
                                :percentage="percentage(user.ranking.regular)"
                                :show-text="false"
                                :color="$vuetify.theme.textorange"
                              ></el-progress>
                            </v-flex>
                            <v-flex xs1 py-0 my-0>
                              <span class="textpres--text">{{
                                user.ranking.regular
                              }}</span>
                            </v-flex>
                            <v-flex xs3 py-0 ma-a>
                              <span class="textpres--text">Mal</span>
                            </v-flex>
                            <v-flex xs8 py-0 my-0>
                              <el-progress
                                :percentage="percentage(user.ranking.bad)"
                                :show-text="false"
                                :color="$vuetify.theme.red"
                              ></el-progress>
                            </v-flex>
                            <v-flex xs1 py-0 my-0>
                              <span class="textpres--text">{{
                                user.ranking.bad
                              }}</span>
                            </v-flex>
                          </v-layout>
                        </v-flex>
                      </v-layout>
                    </v-flex>
                  </v-layout>
                </v-card>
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
                  Aún no has recibido opiniones
                </h3>
              </v-flex>
              <v-flex xs12 v-for="(item, index) in comments" mt-2 :key="index">
                <v-layout row wrap>
                  <v-flex xs12>
                    <v-layout row wrap>
                      <v-flex xs2 sm1 text-xs-center>
                        <router-link
                          :to="'/user/profile/' + item.company_who_comment._id"
                        >
                          <v-avatar :size="38">
                            <v-img
                              class="avatar--image"
                              :src="item.logo"
                            >
                            </v-img>
                          </v-avatar>
                        </router-link>
                      </v-flex>
                      <v-flex xs10 sm11 grow>
                        <v-icon small :color="colors[item.ranking]" class="mr-2"
                          >fas fa-circle</v-icon
                        ><span class="textpres--text font-weight-bold">{{
                          item.ratingWords
                        }}</span>
                        <h4 class="textpres2--text my-2 font-weight-regular">
                          <strong>{{ item.company_who_comment.name }}</strong> :
                          {{ item.text }}
                        </h4>
                        <span class="textpres3--text">{{
                          item.friendlyDate
                        }}</span>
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
      </v-container>
    </div>
  </div>
</template>
<script>
import MenuVertical from "./Menu";
import { HTTP } from "../../../app.config";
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
    };
  },
  filters: {},
  computed: {},
  watch: {},
  methods: {
    percentage(val) {
      let total =
        this.user.ranking.bad +
        this.user.ranking.regular +
        this.user.ranking.good +
        this.user.ranking.very_good +
        this.user.ranking.great;

      if(!val) return 0;

      return (val / total) * 100;
    },
    format(percentage) {
      return percentage === 100 ? "Full" : `${percentage}%`;
    },
    getCommets() {
      this.isCompleted = false;
      let data = { company: this.companyId };
      HTTP.post("receivedratings", data)
        .then((response) => {
          this.isCompleted = true;
          this.comments = response.data.data;
          console.log(this.comments)
        })
        .catch((e) => {
          this.isCompleted = true;
          console.log(e);
          this.$Progress.fail();
        });
    },
    getUser() {
      let idCompany = this.companyId;
      HTTP.get("profile/" + idCompany)
        .then((response) => {
          this.user = response.data;
        })
        .catch((e) => {
          console.log(e);
          this.$Progress.fail();
        });
    },
    changeStatusMessageToRead() {
      let idMesage = this.$route.query.notify;
      HTTP.post("message", {
        id: idMesage,
        idUsuario: localStorage.getItem("companyId"),
      })
        .then((response) => {})
        .catch((e) => {
          console.log(e);
        });
    },
  },
  created() {
    this.companyId = localStorage.getItem("companyId");
    this.getUser();
    this.getCommets();
    if (this.$route.query.notify) {
      this.changeStatusMessageToRead();
    }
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
</style>

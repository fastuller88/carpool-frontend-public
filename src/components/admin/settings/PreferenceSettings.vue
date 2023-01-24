<template>
  <div id="companySettings">
    <div class="container-lg">
      <v-container grid-list-md>
        <v-layout row wrap>
          <v-flex md3 hidden-xs-only>
            <MenuVertical active="1"></MenuVertical>
          </v-flex>
          <v-flex md9>
            <v-layout row wrap>
              <v-flex xs12 md10 text-xs-center>
                <h1 class="textpres--text">Preferencias</h1>
              </v-flex>
              <v-flex xs12 mb-4>
                <!-- <v-divider></v-divider> -->
              </v-flex>
              <v-flex md12>
                <v-layout row wrap>
                  <v-flex md10>
                    <el-form
                      :model="data"
                      :rules="rules"
                      ref="ruleForm"
                      label-width="120px"
                      class="demo-ruleForm"
                    >
                      <v-layout row wrap v-if="data">
                        <v-flex xs12>
                          <v-icon color="textpres3">fas fa-smoking</v-icon>
                          <span class="pl-2 body-2">Fumar</span><br />
                        </v-flex>
                        <v-flex xs12>
                          <v-divider></v-divider>
                        </v-flex>
                        <v-flex xs12>
                          <el-form-item label-width="0">
                            <el-radio-group
                              v-model="data.preferences.smoke"
                              size="medium"
                            >
                              <v-layout row wrap>
                                <v-flex xs12>
                                  <el-radio border label="no" style="width:100%"
                                    >Por favor, no fumar en el auto</el-radio
                                  >
                                </v-flex>
                                <v-flex xs12>
                                  <el-radio
                                    border
                                    label="sometimes"
                                    style="width:100%"
                                    >Puedo hacer paradas para fumar</el-radio
                                  >
                                </v-flex>
                                <v-flex xs12>
                                  <el-radio
                                    border
                                    label="yes"
                                    style="width:100%"
                                    >No hay problema con fumar</el-radio
                                  >
                                </v-flex>
                              </v-layout>
                            </el-radio-group>
                          </el-form-item>
                        </v-flex>
                        <v-flex xs12>
                          <v-icon color="textpres3">fas fa-paw</v-icon>
                          <span class="pl-2 body-2">Mascotas</span><br />
                        </v-flex>
                        <v-flex xs12>
                          <v-divider></v-divider>
                        </v-flex>
                        <v-flex xs12>
                          <el-form-item label-width="0">
                            <el-radio-group
                              v-model="data.preferences.pet_friendly"
                              size="medium"
                            >
                              <v-layout row wrap>
                                <v-flex xs12>
                                  <el-radio border label="no" style="width:100%"
                                    >Lo siento, prefiero no viajar con
                                    mascotas</el-radio
                                  >
                                </v-flex>
                                <v-flex xs12>
                                  <el-radio
                                    border
                                    label="sometimes"
                                    style="width:100%"
                                    >Depende de la mascota</el-radio
                                  >
                                </v-flex>
                                <v-flex xs12>
                                  <el-radio
                                    border
                                    label="yes"
                                    style="width:100%"
                                    >Amo las mascotas</el-radio
                                  >
                                </v-flex>
                              </v-layout>
                            </el-radio-group>
                          </el-form-item>
                        </v-flex>
                        <v-flex xs12>
                          <v-icon color="textpres3">fas fa-music</v-icon>
                          <span class="pl-2 body-2">Música</span><br />
                        </v-flex>
                        <v-flex xs12>
                          <v-divider></v-divider>
                        </v-flex>
                        <v-flex xs12>
                          <el-form-item label-width="0">
                            <el-radio-group
                              v-model="data.preferences.music"
                              size="medium"
                            >
                              <v-layout row wrap>
                                <v-flex xs12>
                                  <el-radio border label="no" style="width:100%"
                                    >Prefiero el silencio</el-radio
                                  >
                                </v-flex>
                                <v-flex xs12>
                                  <el-radio
                                    border
                                    label="sometimes"
                                    style="width:100%"
                                    >Escucho música dependiendo del
                                    día</el-radio
                                  >
                                </v-flex>
                                <v-flex xs12>
                                  <el-radio
                                    border
                                    label="yes"
                                    style="width:100%"
                                    >Con música a todas partes</el-radio
                                  >
                                </v-flex>
                              </v-layout>
                            </el-radio-group>
                          </el-form-item>
                        </v-flex>
                        <v-flex xs12>
                          <v-icon color="textpres3">fas fa-comments</v-icon>
                          <span class="pl-2 body-2">Conversación</span><br />
                        </v-flex>
                        <v-flex xs12>
                          <v-flex xs12>
                            <v-divider></v-divider>
                          </v-flex>
                          <el-form-item label-width="0">
                            <el-radio-group
                              v-model="data.preferences.talk"
                              size="medium"
                            >
                              <v-layout row wrap>
                                <v-flex xs12>
                                  <el-radio border label="no" style="width:100%"
                                    >No soy de los que hablan mucho</el-radio
                                  >
                                </v-flex>
                                <v-flex xs12>
                                  <el-radio
                                    border
                                    label="sometimes"
                                    style="width:100%"
                                    >Hablo cuando me interesa el tema</el-radio
                                  >
                                </v-flex>
                                <v-flex xs12>
                                  <el-radio
                                    border
                                    label="yes"
                                    style="width:100%"
                                    >Hablo hasta por los codos</el-radio
                                  >
                                </v-flex>
                              </v-layout>
                            </el-radio-group>
                          </el-form-item>
                        </v-flex>
                        <v-flex xs12>
                          <!-- <v-divider></v-divider> -->
                        </v-flex>
                        <div
                          class="flex justify-center sticky-bottom py-l u-separator-top"
                        >
                          <v-flex xs12 text-xs-center>
                            <v-btn
                              round
                              @click="updateInfoCompany"
                              class="button-completion"
                              >Actualizar información</v-btn
                            >
                          </v-flex>
                        </div>
                      </v-layout>
                    </el-form>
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
import {
  APIENDPOINT,
  APP_NAME,
  HTTP,
  MBOX_ACC_TOKEN,
} from "../../../app.config";
import store from "../../../store";
require("../../../../static/css/style.css");
export default {
  name: "list-unity-company",
  components: {
    MenuVertical,
  },
  data() {
    return {
      APP_NAME: APP_NAME,
      COMPANY_DOMAIN: "/" + localStorage.getItem("domain"),
      data: null,
      dialog: false,
      companyId: null,
      rules: {
        email_notifications: [{ type: "email", message: "Correo inválido" }],
        email_support: [{ type: "email", message: "Correo inválido" }],
        //web: [{ type: "web", message: 'Web inválida' }],
      },
    };
  },
  filters: {},
  computed: {},
  watch: {
    "$store.state.company": function() {
      this.configPage(this.$store.state.company);
    },
  },
  methods: {
    configPage(data) {
      if (data) this.data = data;
    },
    showInfo(message) {
      this.$notify({
        title: "Exitoso",
        message: message,
        type: "success",
        // offset: 50,
        // position: 'top-left'
      });
    },
    updateInfoCompany() {
      this.$refs["ruleForm"].validate((valid) => {
        if (valid) {
          let data = {
            id: this.data._id,
            data: {
              preferences: this.data.preferences,
            },
          };
          // console.log(data)
          HTTP.post("admin/company", data)
            .then((response) => {
              // console.log(response)
              // this.showInfo("Cambios realizados");
              // this.$router.go(-1);
              this.$router.push(this.COMPANY_DOMAIN + "/dashboard");
            })
            .catch((e) => {
              this.$store.dispatch("emitError", e);
            });
        }
      });
    },
    loadData() {
      this.$Progress.start();
      HTTP.get("admin/company/" + this.companyId)
        .then((response) => {
          this.data = response.data.company;
          this.$Progress.finish();
        })
        .catch((e) => {
          console.log(e);
          this.$Progress.fail();
        });
    },
  },
  created() {
    this.companyId = localStorage.getItem("companyId");
    this.configPage(this.$store.state.company);
    /*this.loadData()*/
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
  padding-top: 16px !important;
  padding-bottom: 16px !important;
}

.justify-center {
  justify-content: center !important;
}
</style>

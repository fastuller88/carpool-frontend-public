<template>
  <div id="companySettings">
    <div class="container-lg">
      <v-container grid-list-md>
        <v-layout row wrap>
          <v-flex md3>
            <MenuVertical active="2"></MenuVertical>
          </v-flex>
          <v-flex md9>
            <v-layout row wrap ml-3>
              <v-flex xs12>
                <div class="subhead">
                  <span class="headline">Métodos de pago</span><br />
                  <span class="gris--text">
                    Cuando recibes un pago por una reserva de boleto, le
                    llamamos «pago»
                  </span>
                </div>
              </v-flex>
              <v-flex xs12>
                <strong
                  >Tienes que establecer al menos una forma de pago para poder
                  vender boletos en línea</strong
                ><br />
                <span class="gris--text">
                  {{ APP_NAME }} envía los pagos aproximadamente 24 horas
                  después de la venta de boletos. El tiempo necesario para que
                  el pago aparezca reflejado en tu cuenta dependerá de la forma
                  de pago que hayas elegido
                </span>
              </v-flex>
              <v-flex xs12 mb-4>
                <v-divider></v-divider>
              </v-flex>
              <v-flex md12>
                <v-layout row wrap>
                  <v-flex md10>
                    <el-form
                      :model="payout"
                      :rules="rules"
                      ref="ruleForm"
                      label-width="120px"
                      class="demo-ruleForm"
                    >
                      <v-layout row wrap v-if="data">
                        <v-flex xs12>
                          <span class="body-2">Institución financiera</span
                          ><br />
                          <small class="gris--text"
                            >Nombre de la institución financiera donde tienes
                            una cuenta activa</small
                          >
                        </v-flex>
                        <v-flex xs12>
                          <el-form-item label-width="0" prop="bank_name">
                            <el-input v-model="payout.bank_name"></el-input>
                          </el-form-item>
                        </v-flex>
                        <v-flex xs12>
                          <span class="body-2">Tipo de cuenta</span><br />
                        </v-flex>
                        <v-flex xs12>
                          <el-form-item label-width="0" prop="account_type">
                            <el-select
                              v-model="payout.account_type"
                              placeholder="Selecciona"
                            >
                              <el-option
                                v-for="item in optionsTypeAccount"
                                :key="item"
                                :label="item"
                                :value="item"
                              >
                              </el-option>
                            </el-select>
                          </el-form-item>
                        </v-flex>
                        <v-flex xs12>
                          <span class="body-2">Beneficiario de la cuenta</span
                          ><br />
                          <small class="gris--text"
                            >Nombre de la cuenta en donde se liquidaran tus
                            ventas</small
                          >
                        </v-flex>
                        <v-flex xs12>
                          <el-form-item label-width="0" prop="account_name">
                            <el-input v-model="payout.account_name"></el-input>
                          </el-form-item>
                        </v-flex>
                        <v-flex xs12>
                          <span class="body-2">Número de la cuenta</span><br />
                          <small class="gris--text"
                            >Número de la cuenta donde se liquidarán tus
                            ventas</small
                          >
                        </v-flex>
                        <v-flex xs12>
                          <el-form-item label-width="0" prop="account_number">
                            <el-input
                              v-model="payout.account_number"
                            ></el-input>
                          </el-form-item>
                        </v-flex>

                        <v-flex xs12 mt-3>
                          <v-btn
                            @click="updateInfoCompany"
                            class="button-completion"
                            >Actualizar información</v-btn
                          >
                        </v-flex>
                        <v-flex xs12>
                          <v-divider></v-divider>
                        </v-flex>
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
    var validateDomain = (rule, value, callback) => {
      if (value === "") {
        callback(new Error("Requerido"));
      } else {
        let isValid = this.validDomain(value);
        if (!isValid)
          callback(
            new Error("No poner mayúsculas, espacios ni caracteres especiales")
          );
        else {
          if (value.trim() != this.originalDomain.trim()) {
            HTTP.get("user/auth/domain/name/" + value.trim())
              .then((response) => {
                if (response.data.message != "ok")
                  callback(new Error("Dominio ya está tomado"));
                else callback();
              })
              .catch((e) => {
                console.log("Dominio tomado");
                console.log(this.errors);
                callback(new Error("Dominio ya está tomado"));
                this.validacionDomain = false;
              });
          } else callback();
        }
      }
    };
    return {
      APP_NAME: APP_NAME,
      data: null,
      dialog: false,
      companyId: null,
      optionsTypeAccount: ["Ahorros", "Corriente"],
      payout: {
        type: "transferbank",
        country: "",
        bank_name: "",
        account_name: "",
        account_email: "",
        account_number: "",
        account_type: "",
      },
      rules: {
        account_name: [{ required: true, message: "Requerido" }],
        account_number: [{ required: true, message: "Requerido" }],
        bank_name: [{ required: true, message: "Requerido" }],
        account_type: [{ required: true, message: "Requerido" }],
        email: [{ type: "email", message: "Correo inválido" }],
      },
    };
  },
  filters: {},
  computed: {},
  watch: {},
  methods: {
    showInfo(message) {
      this.$notify({
        title: "Exitoso",
        message: message,
        type: "success",
        // offset: 50,
        // position: 'top-left'
      });
    },
    validDomain(value) {
      console.log(value);
      const pattern = /^[a-z0-9]*$/;
      let isvalid = pattern.test(value.trim());
      return isvalid;
    },
    updateInfoCompany() {
      this.$refs["ruleForm"].validate((valid) => {
        if (valid) {
          this.payout.country = this.data.country;
          let data = {
            id: this.data._id,
            data: {
              payout: [this.payout],
            },
          };
          HTTP.post("admin/company", data)
            .then((response) => {
              console.log(response);
              this.showInfo("Cambios realizados");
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
          if (this.data.payout)
            this.payout = this.data.payout[0]
              ? this.data.payout[0]
              : this.payout;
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
    this.loadData();
  },
  mouted() {},
};
</script>
<style scoped>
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
</style>

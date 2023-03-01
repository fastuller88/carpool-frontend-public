<template>
  <div id="companySettings">
    <div class="container-lg">
      <v-container grid-list-md>
        <v-layout row wrap>
          <v-flex md3>
            <MenuVertical active="5"></MenuVertical>
          </v-flex>
          <v-flex md9>
            <v-layout row wrap>
              <v-flex xs12 text-xs-center>
                <h1 class="textpres--text">Configuración</h1>
              </v-flex>
              <v-flex xs12>
                <v-list two-line>
                  <template>
                    <v-list-tile @click="logout">
                      <v-list-tile-content class="text-xs-left">
                        <v-list-tile-title class="textpres2--text text-xs-left">
                          <h4>Cerrar sesión</h4>
                        </v-list-tile-title>
                      </v-list-tile-content>
                    </v-list-tile>
                  </template>
                </v-list>
              </v-flex>
              <v-flex xs12 ml-3>
                <el-button
                  type="text"
                  @click="$router.push('?dialogcancel=true')"
                  ><span class="third--text">Eliminar cuenta</span></el-button
                >
              </v-flex>
            </v-layout>
          </v-flex>
        </v-layout>
      </v-container>
    </div>
    <v-dialog
      v-model="showDialog"
      transition="dialog-bottom-transition"
      :fullscreen="true"
    >
      <v-card flat class="pa-4" color="textpres">
        <v-layout row wrap align-center justify-center class="py-5">
          <v-flex xs12 text-xs-center>
            <img
              width="200"
              src="../../../../static/img/ilustrations/error-min.png"
            />
          </v-flex>
          <v-flex
            xs12
            text-xs-center
            py-2
            mt-5
            v-if="!showCompleteButton"
            style="max-width:360px"
          >
            <h1 class="white--text">
              Estás a punto de eliminar tu cuenta con todos tus datos.
            </h1>
            <br />
            <br />
            <h4 class="white--text">
              Escribe "{{ textSecurityWord }}" para confirmar la eliminación.
            </h4>
            <br />
            <br />
            <v-text-field
              no-resize
              outline
              single-line
              hide-details
              v-model="securityWord"
              :placeholder="textSecurityWord"
            ></v-text-field>
          </v-flex>
          <v-flex
            xs12
            class="text-xs-center"
            px-3
            mt-4
            v-if="showCompleteButton"
          >
            <h1 class="white--text">
              Cuenta eliminada
            </h1>
            <v-icon size="50" color="greenintense">fas fa-check-circle</v-icon>
            <br /><br />
            <v-btn
              large
              dark
              style="height:56px;"
              @click="$router.replace('/')"
              color="btn-pri"
              >Continuar</v-btn
            >
          </v-flex>
          <v-flex xs12 class="text-xs-center" px-3 mt-5 v-else>
            <!-- <v-btn large style="height:56px;" dark @click="$router.go(-1)" color="btn-pri-round">No</v-btn> -->
            <v-btn
              @click="$router.go(-1)"
              color="white"
              style="height:48px; width:48px;"
              fab
              dark
            >
              <v-icon color="primary">close</v-icon>
            </v-btn>
            <v-btn
              large
              style="height:56px;"
              @click="deleteAccount"
              color="button-destruction"
              >Eliminar cuenta</v-btn
            >
          </v-flex>
        </v-layout>
      </v-card>
    </v-dialog>
  </div>
</template>
<script>
import MenuVertical from "./Menu";
import { HTTP } from "../../../app.config";
require("../../../../static/css/style.css");
export default {
  name: "list-unity-company",
  components: {
    MenuVertical,
  },
  data() {
    return {
      securityWord: "",
      showDialog: false,
      showCompleteButton: false,
      textSecurityWord: "kombi fuera",
    };
  },
  filters: {},
  computed: {},

  watch: {
    "$route.query"(val) {
      if (val.dialogcancel) this.showDialog = !this.showDialog;
      else this.showDialog = false;
      this.securityWord = "";
    },
  },
  methods: {
    deleteAccount() {
      let data = {
        companyId: localStorage.getItem("companyId"),
        userId: localStorage.getItem("userId"),
      };

      if (this.securityWord === this.textSecurityWord) {
        HTTP.post("admin/account/delete", data)
          .then((response) => {
            this.showCompleteButton = true;
            this.logout();
          })
          .catch((err) => {
            console.log(err);
            this.$notify({
              title: "Problemas al eliminar",
              message:
                "No se puede eliminar tu cuenta con todos tus datos, debido a que cuentas con viajes o reservas activas, por favor cancela los viajes, reservas y solicitudes e inténalo nuevamente",
              type: "error",
              duration: 10000,
            });
          });
      }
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
    logout() {
      this.$store.dispatch("logout");
    },
  },
  created() {
    this.companyId = localStorage.getItem("companyId");
  },
  mouted() {},
};
</script>
<style></style>

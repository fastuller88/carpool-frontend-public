<template>
  <v-content style="margin-top:-20px; z-index:1">
    <v-container fill-height>
      <v-layout justify-center row wrap align-center class="container-sm">
        <v-flex xs12 text-xs-center align-center>
          <img
            v-if="!finishDonate"
            src="../../../static/img/ilustrations/wait-min.png"
            height="370px"
          />
          <img
            v-if="finishDonate && !error"
            src="../../../static/img/ilustrations/successful-min.png"
            width="300px"
          />
          <img
            v-if="error"
            src="../../../static/img/ilustrations/error-min.png"
            width="280px"
          />
        </v-flex>
        <v-flex xs12 text-xs-left>
          <v-flex xs12 text-xs-center>
            <span
              v-if="!finishDonate"
              class="highlighted secondary--text"
              style="font-size:28px"
              >Espera por favor...</span
            >
          </v-flex>
          <span
            class="secondary--text"
            style="font-size:16px"
            v-if="finishDonate && !error"
          >
            <br />
            <br />
            ¡Genial!
            <br />
            <br />
            Gracias por ayudar al mantenimiento de este puente de viajes y
            experiencias compartidas.

            <br />
            <br />
            Si tienes una insignia de Amigo o Familia o Guardián de la Familia;
            manteniéndola mostrarás claramente el compromiso que tienes con que
            esto siga en pie.
            <br />
            <br />

            ¿Qué insignias?
            <br />
            <br />
            Las que son proporcionales en cuanto a viajes completados y valor
            aportado.

            <br />
            <br />
            Y, además, se muestran en tu perfil.
            <br />
          </span>
        </v-flex>
        <v-flex my-3 v-if="finishDonate && !error" text-xs-center>
          <v-btn dark color="btn-pri-round" @click="gotoWall()" large
            >Ir a mi perfil</v-btn
          >
        </v-flex>
        <v-flex xs12 v-if="error && finishDonate" text-xs-center>
          <span
            v-if="finishDonate && error"
            class="highlighted secondary--text"
            style="font-size:28px"
            >Parece que algo salió mal y nos quedamos sin colas.</span
          >
          <br /><br />
          <span
            v-if="finishDonate && error"
            class="highlighted textpres2--text"
            style="font-size:20px"
            >Puesdes volver a intentarlo.</span
          >
          <br /><br />
          <v-btn
            color="btn-pri-round"
            @click="$router.replace('/we/donate')"
            dark
            large
            >Regresar</v-btn
          >
        </v-flex>
      </v-layout>
    </v-container>
  </v-content>
</template>
<script>
import axios from "axios";
import store from "../../store";
require("../../../static/css/style.css");
import app_footer from "../Footer";
const uuidv4 = require("uuid/v4");
const actionScope = `loader`;
import {
  TOKEN_PAYPHONE,
  URL_REDIRECT_PAYMENT_CONFIRM,
  HTTP,
} from "../../app.config";

export default {
  components: { app_footer },
  data() {
    return {
      finishDonate: false,
      error: false,
    };
  },
  methods: {
    gotoWall() {
      this.$router.replace("/none/dashboard");
    },
    postRedirectPayment() {
      this.$store.dispatch(`${actionScope}/show`);
      let vm = this;
      const transaction = this.$route.query.id;
      const clientTransactionId = this.$route.query.clientTransactionId;

      if (!transaction || !clientTransactionId) {
        this.error = true;
        this.finishDonate = true;
        this.$store.dispatch(`${actionScope}/hide`);
        /*vm.$notify({*/
        /*title: "Error",*/
        /*message: "Transacción cancelada",*/
        /*type: "error",*/
        /*});*/
      }

      const paramsConfirmPayphone = {
        id: transaction,
        clientTxId: clientTransactionId,
      };

      console.log(paramsConfirmPayphone);

      axios
        .post(URL_REDIRECT_PAYMENT_CONFIRM, paramsConfirmPayphone, {
          headers: {
            Authorization: `Bearer ${TOKEN_PAYPHONE}`,
          },
        })
        .then(function(res) {
          vm.finishDonate = true;
          console.log(res);
          vm.$store.dispatch(`${actionScope}/hide`);
          const transactionStatusCode = res.data.statusCode;
          if (transactionStatusCode === 2) {
            vm.error = true;
            /*vm.$notify({*/
            /*title: "Error",*/
            /*message: "Transacción cancelada",*/
            /*type: "error",*/
            /*});*/
          }
          if (transactionStatusCode === 3) {
            vm.addDonateToCompany();
            vm.error = false;
          }
        })
        .catch(function(error) {
          vm.$store.dispatch(`${actionScope}/hide`);
          vm.finishDonate = true;
          vm.error = true;
          console.log(error);
          /*vm.$notify({*/
          /*title: "Error",*/
          /*message: "Algo salió mal :(",*/
          /*type: "error",*/
          /*});*/
        });
    },
    addDonateToCompany() {
      this.$store.dispatch(`${actionScope}/show`);
      const vm = this;
      const companyId = localStorage.getItem("companyId");
      const amount = localStorage.getItem("donate");

      if (!companyId || !amount) {
        this.$store.dispatch(`${actionScope}/hide`);
        return;
      }

      let data = {
        companyId,
        amount,
      };

      console.log(data);

      HTTP.post("newdonate", data)
        .then((response) => {
          vm.$store.dispatch(`${actionScope}/hide`);
          console.log(response);
          this.$store.commit("setCompany", response.data.data);
        })
        .catch((e) => {
          vm.$store.dispatch(`${actionScope}/hide`);
          console.log(e);
        });
    },
  },

  created() {
    // Scrolls to top when view is displayed
    window.scrollTo(0, 0);
    this.postRedirectPayment();
    /*this.addDonateToCompany();*/
  },
};
</script>
<style scoped>
.steps {
  background-image: url(/static/img/background/bgkombicar3-min.png);
  /*color: #484848 !important;*/
  background-repeat: no-repeat;
  height: 200px;
  background-size: cover;
  background-position: center;
  width: 100%;
  margin-top: -75px;
  font-weight: bold;
  line-height: 42px !important;
  letter-spacing: -0.8px !important;
}

.header-about {
  margin-top: -75px;
  padding: 0px !important;
  background-color: #24292e !important;
}

/*color: #484848 !important;*/
.steps-box {
  max-width: 75%;
  text-align: left;
  margin: auto;
}

blockquote {
  margin-right: 20px;
}

.container {
  max-width: 1012px !important;
}
</style>

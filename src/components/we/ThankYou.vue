<template>
  <v-content class="textgreen" style="margin-top:-70px; z-index:1">
    <v-container fill-height>
      <v-layout justify-center row wrap align-center fill-height>
        <v-flex xs12 md5 text-xs-center align-center>
          <img v-if="finishDonate && !error" src="../../../static/img/ilustrations/undraw_spread_love_re_v3cl.svg" width="100%" />
          <img v-if="error" src="../../../static/img/ilustrations/undraw_feeling_blue_-4-b7q.svg" width="100%" />
        </v-flex>
        <v-flex xs12 md7 text-xs-center>
          <span v-if="!finishDonate" class="highlighted white--text" style="font-size:28px">Espera por favor...</span>
          <span v-if="finishDonate && !error" class="highlighted white--text" style="font-size:26px">
            ¡Esa es! 
            <br /> <br /> 
            Bien por ayudar al mantenimiento de este puente de viajes y experiencias compartidas. 
            <br />
          </span>
          <span v-if="finishDonate && error" class="highlighted white--text" style="font-size:28px">Algo salió mal :(</span>
          <br/><br/>
          <!--
            <h2 class="white--text" v-if="isDriver">Así que te avisaremos por email cuando tengas una reserva.</h2>
            <h2 class="white--text" v-else>Así que te avisaremos por email cuando tengas una invitación.</h2>
            <br />
            <h3 class="white--text">Tendrás que estar atento al correo o a tu perfil de Kombicar.</h3>
          -->
          <v-btn v-if="finishDonate && !error"  color="button-secondary" @click="gotoWall()" dark large>Ir al muro</v-btn>          
          <v-btn v-if="error && finishDonate"  color="btn-pri-round"
                                               @click="$router.replace('/we/donate')" dark large>Volver</v-btn>          
        </v-flex>
      </v-layout>
    </v-container>
  </v-content>
</template>
<script>
  import axios from "axios";
  require("../../../static/css/style.css");
  import app_footer from "../Footer";
  const uuidv4 = require("uuid/v4");
  import {
    TOKEN_PAYPHONE,
    URL_REDIRECT_PAYMENT_CONFIRM,
    HTTP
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
        this.$router.replace("/");
      },
      postRedirectPayment() {
        this.$Progress.start();
        let vm = this;
        const transaction = this.$route.query.id;
        const clientTransactionId = this.$route.query.clientTransactionId;

        if (!transaction || !clientTransactionId) {
          this.error = true;
          this.finishDonate = true;
          this.$Progress.finish();
          vm.$notify({
            title: "Error",
            message: "Transacción cancelada",
            type: "error",
          });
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
            vm.$Progress.start();
            const transactionStatusCode = res.data.statusCode;
            if (transactionStatusCode === 2) {
              vm.error = true;
              vm.$notify({
                title: "Error",
                message: "Transacción cancelada",
                type: "error",
              });
            }
            if (transactionStatusCode === 3) {
              vm.addDonateToCompany();
              vm.error = false;
            }
          })
          .catch(function(error) {
            vm.finishDonate = true;
            vm.error = true;
            console.log(error);
            vm.$notify({
              title: "Error",
              message: "Algo salió mal :(",
              type: "error",
            });
          });
      },
      addDonateToCompany() {
        const companyId = localStorage.getItem('companyId');
        const amount = localStorage.getItem('donate');

        if (!companyId || !amount) return;

        let data = {
          companyId,
          amount
        }

        console.log(data)

        HTTP.post('newdonate', data)
          .then(response => {
            console.log(response)
          })
          .catch(e => {
            console.log(e)
          })
      },
    },

    created() {
      // Scrolls to top when view is displayed
      window.scrollTo(0, 0);
      this.postRedirectPayment();
    },
  };
  </script>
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

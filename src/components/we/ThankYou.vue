<template>
  <v-content class="textgreen" style="margin-top:-70px; z-index:1">
    <v-container fill-height>
      <v-layout justify-center row wrap align-center fill-height>
        <v-flex xs12 md5 text-xs-center align-center>
          <img src="../../../static/img/ilustrations/undraw_chasing_love_re_9r1c.svg" width="100%" />
        </v-flex>
        <v-flex xs12 md7 text-xs-center>
          <span class="highlighted white--text" style="font-size:28px">¡Gracias!</span>
          <br/><br/>
          <!--
          <h2 class="white--text" v-if="isDriver">Así que te avisaremos por email cuando tengas una reserva.</h2>
          <h2 class="white--text" v-else>Así que te avisaremos por email cuando tengas una invitación.</h2>
          <br />
          <h3 class="white--text">Tendrás que estar atento al correo o a tu perfil de Kombicar.</h3>
          -->
          <v-btn  color="button-secondary" @click="gotoWall()" dark large>Ir al muro</v-btn>          
        </v-flex>
      </v-layout>
    </v-container>
  </v-content>
</template>
<script>
require("../../../static/css/style.css");
import app_footer from "../Footer";
const uuidv4 = require("uuid/v4");

export default {
  components: { app_footer },
  data() {
    return {};
  },
  methods: {
    gotoWall() {
      this.$router.replace("/");
    },
    postRedirectPayment() {
      let vm = this;
      console.log("postRedirectPayment");
      const transaction = this.$route.query.id;
      const client = this.$route.query.clientTransactionId;

      if (!transaction || !clientTransactionId) {
        vm.$notify({
          title: "Error",
          message: "Transacción cancelada",
          type: "error",
        });
      }

      const paramsConfirmPayphone = {
        id: transaction,
        clientTxId: client,
      };

      console.log(paramsConfirmPayphone);


      axios
        .post(URL_REDIRECT_PAYMENT_CONFIRM, paramsConfirmPayphone, {
          headers: {
            Authorization: `Bearer ${TOKEN_PAYPHONE}`,
          },
        })
        .then(function(res) {
          console.log(res);
          const transactionStatusCode = res.data.statusCode;
          if (transactionStatusCode === 2) {
            vm.$notify({
              title: "Error",
              message: "Transacción cancelada",
              type: "error",
            });
          }
          if (transactionStatusCode === 3) {
            vm.confirmBookingAfterPayment(res.data);
          }
        })
        .catch(function(error) {
          console.log(error);
          vm.$notify({
            title: "Error",
            message: "Pago no realizado",
            type: "error",
          });
        });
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

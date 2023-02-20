<template>
  <v-dialog v-model="show" max-width="360" persistent :fullscreen="true">
    <v-card flat class="pa-4" color="textgreen">
      <v-layout row wrap align-center justify-center class="py-5 container-sm">
        <v-flex xs12 text-xs-center align-center>
          <img
            v-if="isDriver"
            src="../../../../../static/img/ilustrations/tourcreated-min.png"
            height="280"
          />
          <img
            v-else
            src="../../../../../static/img/ilustrations/tourcreatedpassenger-min.png"
            heigth="280"
          />
        </v-flex>
        <v-flex xs12 text-xs-center>
          <h2 v-if="isDriver" class="highlighted secondary--text">
            ¡Tu viaje ha sido publicado! <br /><br />
            La comunidad de Kombicar ya puede reservar contigo.
          </h2>
          <h2 v-else class="highlighted secondary--text">
            ¡Tu solicitud ha sido publicada!<br /><br />
            La comunidad de Kombicar ya puede enviarte invitaciones.
          </h2>

          <br />

          <h2 class="secondary--text" v-if="isDriver">
            Así que te notificaremos cuando tengas una reserva.
          </h2>
          <h2 class="secondary--text" v-else>
            Así que te notificaremos cuando tengas una invitación.
          </h2>
          <br />
          <h3 class="secondary--text">
            Tendrás que estar atento al correo o a las notificaciones de
            Kombicar.
          </h3>
          <br />
          <br />
          <v-btn color="button-secondary" @click="gotoWall()" dark large
            >Ir al inicio</v-btn
          >
          <v-btn color="btn-pri-round" @click="click()" dark large>{{
            $store.state.isDriver ? "Mis viajes" : "Mi solicitudes"
          }}</v-btn>
        </v-flex>
      </v-layout>
    </v-card>
  </v-dialog>
</template>
<script>
require("../../../../../static/css/style.css");

export default {
  name: "successful",
  components: {},
  data() {
    return {
      COMPANY_DOMAIN: "/" + localStorage.getItem("domain"),
      isDriver: true,
      show: true,
    };
  },
  methods: {
    click() {
      this.$router.replace(this.COMPANY_DOMAIN + "/admin/tours/list-tours");
    },
    gotoWall() {
      this.$router.replace("/");
    },
  },
  created() {},
  mounted() {
    this.isDriver = !this.$route.query.driver ? true : false;
  },
};
</script>

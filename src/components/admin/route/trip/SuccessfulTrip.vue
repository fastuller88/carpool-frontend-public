<template>
  <v-content class="textgreen" style="margin-top:-10px; z-index:1">
    <v-container fill-height>
      <v-layout justify-center row wrap align-center fill-height>
        <v-flex xs12 md5 text-xs-center align-center>
          <img
            src="../../../../../static/img/ilustrations/undraw_celebration_0jvk.svg"
            width="100%"
          /><br />
        </v-flex>
        <v-flex xs12 md7 text-xs-center>
          <h2 v-if="isDriver" class="highlighted white--text">
            ¡Tu viaje ha sido publicado! La comunidad de Kombicar ya puede
            reservar contigo.
          </h2>
          <h2 v-else class="highlighted white--text">
            ¡Tu solicitud ha sido publicada! La comunidad de Kombicar ya puede
            enviarte invitaciones para viajar.
          </h2>

          <br />

          <h2 class="white--text" v-if="isDriver">
            Así que te notificaremos cuando tengas una reserva.
          </h2>
          <h2 class="white--text" v-else>
            Así que te notificaremos cuando tengas una invitación.
          </h2>
          <br />
          <h3 class="white--text">
            Tendrás que estar atento al correo o a tus mensajes de Kombicar.
          </h3>
          <br /><br /><br />
          <v-btn color="button-secondary" @click="gotoWall()" dark large
            >Ir al muro</v-btn
          >
          <v-btn color="btn-pri-round" @click="click()" dark large
            >Mis viajes</v-btn
          >
        </v-flex>
      </v-layout>
    </v-container>
  </v-content>
</template>
<script>
export default {
  name: "successful",
  components: {},
  data() {
    return {
      COMPANY_DOMAIN: "/" + localStorage.getItem("domain"),
      isDriver: true,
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

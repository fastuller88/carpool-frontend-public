<template>
  <v-dialog v-model="show" max-width="360" persistent :fullscreen="true">
    <v-layout
      row
      wrap
      align-center
      justify-center
      fill-height
      class="py-5 textgreen px-2"
    >
      <v-flex xs12 text-xs-center align-center>
        <img
          v-if="isDriver"
          src="../../../../../static/img/ilustrations/tourcreated-min.png"
          height="320"
        />
        <img
          v-else
          src="../../../../../static/img/ilustrations/tourcreatedpassenger-min.png"
          height="320"
        />
      </v-flex>
      <v-flex xs12 text-xs-center>
        <h1 v-if="isDriver" class="secondary--text">
          ¡Tu viaje ha sido publicado! <br /><br />
        </h1>
        <h1 v-else class="secondary--text">
          ¡Tu solicitud ha sido publicada!<br /><br />
        </h1>
        <span class="title secondary--text" v-if="isDriver">
          La comunidad de Kombicar ya puede reservar contigo. <br/><br />
          Así que te notificaremos cuando tengas una reserva.
        </span>
        <span class="title secondary--text" v-else>
          La comunidad de Kombicar ya puede enviarte invitaciones.<br/><br/>
          Así que te notificaremos cuando tengas una invitación.
        </span>
        <br />
        <span class="subheading secondary--text">
          <br />
          Tendrás que estar atento al correo o a las notificaciones de Kombicar.
        </span>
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

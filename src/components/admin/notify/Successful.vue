<template>
  <v-dialog v-model="show" max-width="360" persistent :fullscreen="true">
    <v-card flat class="pa-4" color="textgreen">
      <v-layout row wrap align-center justify-center class="py-5 container-sm">
        <v-flex xs12 text-xs-center align-center>
          <img :src="notify.img" width="250" />
        </v-flex>

        <v-flex xs12 text-xs-center mt-3>
          <span
            class="secondary--text"
            style="font-size:20px"
            v-html="notify.body"
          ></span>
          <br />
          <br />
          <v-btn
            v-if="type === 'evaluate'"
            @click="$router.push('/we/donate')"
            dark
            class="btn-third-round"
            color="third"
          >
            <v-icon left dark>favorite</v-icon>
            Pa las colas
          </v-btn>
          <v-btn color="btn-pri-round" dark @click="click(notify.link)" large>{{
            notify.button
          }}</v-btn>
        </v-flex>
      </v-layout>
    </v-card>
  </v-dialog>
</template>
<script>
require("../../../../static/css/style.css");
export default {
  name: "successful",
  components: {},
  data() {
    return {
      show: true,
      COMPANY_DOMAIN: "/" + localStorage.getItem("domain"),
      notify: { title: "", body: "", link: "", img: "", button: "" },
      type: undefined,
    };
  },
  methods: {
    click(link) {
      if(link === "/") {
        this.$router.replace(link);
        return;
      }

      if (this.$route.query.req) {
        this.$router.replace(link);
      } else {
        this.$router.replace(this.COMPANY_DOMAIN + link);
      }
    },
  },
  created() {
    let type = this.$route.params.type;
    this.type = type;
    switch (type) {
      case "evaluate":
        this.notify = {
          title: "",
          /*body:*/
          /*"Gracias por evaluar. Tus opiniones son muy importantes para la Comunidad. Permite que las demás personas puedan basar su confianza en tu antigua experiencia.",*/
          body:
            "<strong>¡Gracias por evaluar!</strong> <br /><br />Tus opiniones son muy importantes para la Comunidad.<br /><br />Si Kombicar te está siendo útil, te dejamos un enlace para que nos colabores.",
          link: "/admin/settings/out-comments",
          img: "../../../../../static/img/ilustrations/evaluatethaks-min.png",
          button: "En otro momento",
        };
        break;

      case "doneevaluate":
        this.notify = {
          title: "",
          body:
            "<strong>Ya has evaluado a este usuario</strong> <br/> <br/> Tus opiniones son muy importantes para la Comunidad. <br /> <br /> Permite que las demás personas puedan basar su confianza en tu antigua experiencia. <br/> <br/> ¡Gracias!",
          link: "/admin/messages/list",
          img: "../../../../../static/img/ilustrations/evaluatedone-min.png",
          button: "Continuar",
        };
        break;

      case "createtripoffer":
        this.notify = {
          title: "",
          body:
            "¡Tu viaje ha sido publicado! La comunidad de Kombicar ya puede reservar contigo.<br/> <br/>Ahora ya puedes ofrecer tu viaje a los viajeros.",
          link: this.$route.query.req,
          img:
            "../../../../../static/img/ilustrations/undraw_celebration_0jvk.svg",
          button: "Continuar",
        };
        break;

      case "newoffer":
        this.notify = {
          title: "",
          body:
            "<strong>¡Tu oferta de viaje ha sido enviada!</strong><br/><br/>Mantente pendiente de las solicitudes<br/> de reserva que recibes de los viajeros.",
          link: "/",
          button: "Estupendo",
          img:
            "../../../../../static/img/ilustrations/invitationsent-min.png",
        };
        break;
    }
  },
};
</script>

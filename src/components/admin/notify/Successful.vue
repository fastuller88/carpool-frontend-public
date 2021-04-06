<template>
  <v-content class="textgreen" style="margin-top:-70px; z-index:1">
    <v-container fill-height>
      <v-layout align-center justify-center row wrap align-center fill-height>
        <v-flex xs12 md5 text-xs-center align-center>
          <img :src="notify.img" width="100%" /><br />
        </v-flex>
        <v-flex xs12 md7 text-xs-center>
          <span class="highlighted white--text" style="font-size:22px" v-html="notify.body"></span><br /><br /><br /><br />
          <v-btn color="btn-pri-round" dark @click="click(notify.link)" large>{{notify.button}}</v-btn>
        </v-flex>
      </v-layout>
    </v-container>
  </v-content>
</template>
<script>
export default {
  name: 'successful',
  components: {},
  data() {
    return {
      COMPANY_DOMAIN: '/' + localStorage.getItem('domain'),
      notify: { title: '', body: '', link: '', img: '', button: '' }
    }
  },
  methods: {
    click(link) {
      if (this.$route.query.req) {
        this.$router.replace(link)
      } else {
        this.$router.replace(this.COMPANY_DOMAIN + link)
      }
    },
  },
  created() {
    let type = this.$route.params.type;
    switch (type) {
      case 'evaluate':
        this.notify = { title: '', body: 'Gracias por evaluar. Tus opiniones son muy importantes para la Comunidad. Permite que las demás personas puedan basar su confianza en tu antigua experiencia.', link: '/admin/settings/out-comments', img: '../../../../../static/img/ilustrations/undraw_reviews_lp8w.svg', button: 'Continuar' }
        break;

      case 'doneevaluate':
        this.notify = { title: '', body: 'Ya has evaluado a este usuario. <br/> Tus opiniones son muy importantes para la Comunidad. Permite que las demás personas puedan basar su confianza en tu antigua experiencia. <br/> ¡Gracias!', link: '/admin/messages/list', img: '../../../../../static/img/ilustrations/undraw_Feeling_of_joy_re_cqko.svg', button: 'Continuar' }
        break;

      case 'createtripoffer':
        this.notify = { title: '', body: '¡Tu viaje ha sido publicado! La comunidad de Vaya Llevando ya puede reservar contigo.<br/> <br/>Ahora ya puedes ofrecer tu viaje a los viajeros.', link: this.$route.query.req, img: '../../../../../static/img/ilustrations/undraw_celebration_0jvk.svg', button: 'Continuar' }
        break;

      case 'newoffer':
        this.notify = { title: '', body: '¡Tu oferta de viaje ha sido enviada!<br/><br/>Mantente pendiente de las solicitudes<br/> de reserva que recibes de los viajeros', link: '/', button: 'Estupendo', img: '../../../../../static/img/ilustrations/undraw_Email_campaign_re_m6k5.svg' }
        break;        
    }
  }
};

</script>

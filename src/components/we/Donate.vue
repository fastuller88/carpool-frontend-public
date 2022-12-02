<template>
  <div>
    <!--
    <section class="steps">
      <v-layout row wrap class="space-top-info">
        <div class="container-lg">
          <v-container fill-height>
            <v-layout row wrap full-width justify-center>
              <v-flex xs12 pt-5 class="text-xs-center">

                              <span style="font-size:29px !important;
                                           line-height:29px"  class="white--text
                                        text-xs-left general-font
                                        font-weight-regular">
                                          conectando
                                          <strong>VIAJES</strong>,<br/>creando<br
                                          /><strong>EXPERIENCIAS</strong>
                                          </span>
              </v-flex>
            </v-layout>
          </v-container>
        </div>
      </v-layout>
    </section>
    -->
    <div>
      <v-container fill-height>
        <v-layout row wrap justify-center class="container-sm">
          <!--           <v-flex xs12 mt-5>
            <h1 class="mx-0 px-0 textpres--text">Nosotros</h1>
          </v-flex>
          <v-flex xs12 class="text-xs-center">
            <img height="250px" src="../../../static/img/ilustraciones/undraw_fans.svg"></img>
          </v-flex>
          <v-flex xs12>
            <blockquote class="blockquote mx-0 textpres2--text px-0 mb-5">
              Somos un grupo de amigos principalmente de Ecuador y Francia, para nosotros, viajar es un estilo de vida y un momento obligado para abrir la mente y conocer otras formas de ver la vida. Deseamos que los viajes sean más accesibles por todo el mundo, sin importar donde te encuentres y que lengua hables, para que puedas planificar tu viaje a tus gusto. Nos encanta tomar el canelazo porque en Cuenca, de noche, hace frío y tocar pasillo para animar cada momento cuando tenemos una guitarra cerca de las manos.
            </blockquote>
          </v-flex> -->
          <v-flex xs12 mt-5>
            <h2 class="mx-0 px-0 textpres--text">
              Selecciona la cantidad que acolas
            </h2>
          </v-flex>
          <v-flex xs12 mt-3>
            <v_donate v-model="amount"></v_donate>
          </v-flex>
          <v-flex xs12 class="text-xs-center" mt-5>
            <img
              height="200px"
              src="../../../static/img/ilustrations/undraw_appreciation_re_q28r.svg"
            />
          </v-flex>
          <v-flex xs12>
            <v-flex xs12 mt-5>
              <h2 class="mx-0 px-0 textpres--text">
                Lo que hoy es gratis, mañana puede desaparecer
              </h2>
            </v-flex>
            <blockquote
              class="line-height-42 blockquote mx-0 textpres2--text px-0 mb-5"
            >
              Es ley de vida.
              <br />
              <br />
              Imagina esto.
              <br />
              <br />
              Hay dos lugares separados por un río.

              <br />
              Los productos que produce el uno, el otro no lo hace.
              <br />
              El uno tiene un delicioso café.
              <br />
              En el otro hay un pan buenísimo, que solo verlo se te hace agua la
              boca.
              <br />
              Gran ironía, dos manjares en diferentes sitios con incómodo
              acceso.
              <br />
              <br />

              Pero un día, una persona estudió y aprendió a hacer puentes.

              <br />
              Se las arregla y consigue hacer uno que conecta a estos dos
              lugares.

              <br />
              Así, pueden intercambiar y disfrutar de muchas cosas.

              <br />
              Sobre todo, de un buen café con pan al atardecer.

              <br />
              <br />
              El que construyó el puente cumplió su objetivo.

              <br />
              <br />
              Y como la gente de ambos lugares son muy observadores, saben que
              ese puente necesita mantenimiento.
              <br />
              Saben que si lo descuidan no solo se caerá, también ya no podrán
              intercambiar productos.
              <br />
              Y, además, tampoco podrán disfrutar cómodamente del gran café con
              pan de la tarde.
              <br />

              <br />
              Así que todos van a una.
              <br />
              Porque son una comunidad, un grupo.
              <br />
              Porque todos quieren seguir disfrutando de las nuevas ventajas.
              <br />
              <br />
              Así mismo, puedes hacer que este puente que Kombicar hizo para
              vos, no desaparezca y siga siendo de entrada y uso libre (sin
              costo).
              <br />

              <br />
              Tu aporte ayudará a que Kombicar pueda seguir conectando viajes y
              creando experiencias…
              <br />
              <br />
              …Y una de ellas puede ser que disfrutes del café con pan de la
              tarde del lugar a donde vayas.
            </blockquote>
          </v-flex>

          <v-flex xs12 mt-2>
            <h2 class="mx-0 px-0 textpres--text">
              Selecciona la cantidad que acolas
            </h2>
          </v-flex>
          <v-flex xs12 mt-3>
            <v_donate v-model="amount"></v_donate>
          </v-flex>

          <v-flex xs12 mt-5 ref="donate">
            <v-flex xs12 mt-5>
              <h2 class="mx-0 px-0 textpres--text">
                Hay formas de proteger este puente
              </h2>
            </v-flex>
            <blockquote
              class="line-height-42 blockquote mx-0 textpres2--text px-0 mb-5"
            >
              Y estas son las insignias de protector que podrías tener y la
              forma de mantenerlas.<br /><br />
              Son proporcionales en cuanto a viajes completados y valor
              aportado. <br /><br />
              Además, la insignia que adquieras estará en tu perfil.
              <br />
              <br />
              <br />
              <v-icon :color="love[0].color" class="pb-1"
                >workspace_premium</v-icon
              >
              <strong :class="love[0].color + '--text ml-1 font-weight-bold'"
                >Conocido</strong
              >
              <br /><br />
              Ejemplo: cuando has completado cuatro viajes y no has aportado
              nada o el aporte ha sido de $1.<br /><br />
              Eres parte te este grupo, te conocemos.<br />
              Sin embargo queremos una amistad con vos. <br /><br />
              Porque esto nos permitirá seguir con el puente firme.<br /><br />
              Para que lo cruces cada vez que te haga falta.
              <br />
              <br />
              <v-icon :color="love[1].color" class="pb-1"
                >workspace_premium</v-icon
              >
              <strong :class="love[1].color + '--text ml-1 font-weight-bold'"
                >Amigo</strong
              ><br />
              <br />
              Ejemplo: cuando has completado cuatro viajes y tu aporte ha sido
              de $2.<br />
              <br />
              Tú estás comprometido a que esto no caiga.<br />
              <br />
              Porque te caemos bien, porque te somos útiles o las dos
              anteriores.<br />
              <br />
              Como sea, eres un pilar para nosotros. <br />
              <br />
              Y si llegas a ser familia…
              <br />
              <br />

              <v-icon :color="love[2].color" class="pb-1"
                >workspace_premium</v-icon
              >
              <strong :class="love[2].color + '--text ml-1 font-weight-bold'"
                >Familia</strong
              ><br />
              <br />
              Ejemplo: cuando has completado cuatro viajes y tu aporte ha sido
              de $3.<br /><br />
              ¡Fascinante! Eres el pilar y el puente de esto. <br /><br />
              El café con pan de la tarde sabe mejor cuando se toma con la
              familia.<br />
              <br />

              <v-icon :color="love[3].color" class="pb-1"
                >workspace_premium</v-icon
              >
              <strong :class="love[3].color + '--text ml-1 font-weight-bold'"
                >Guardián de la Familia</strong
              >
              <br />
              <br />
              Ejemplo: cuando has completado cuatro viajes y tu aporte ha sido
              de $4. <br /><br />
              ¡Wow! Ya lo dice el distintivo. <br /><br />
              Eres el guardián de Kombicar. <br /><br />
              Este compromiso es de gran responsabilidad. <br /><br />
              Qué gusto haberte encontrado. <br /><br />

              Podrías preguntarte ¿Qué pasa si completo un viaje y aporto con
              $20? <br />
              <br />

              Pues que serás un Guardián de la Familia por 19 futuros viajes
              más.
              <br />
              <br />
              Y eso mostrará la insignia de tu perfil.
            </blockquote>
          </v-flex>
          <v-flex xs12 mt-3 mb-5>
            <v_donate v-model="amount" text="Proteger el puente"></v_donate>
          </v-flex>
          <!--           <v-flex xs12>
            <h1 class="mx-0 px-0 textpres--text">Somos únicos</h1>
          </v-flex>
          <v-flex xs12 class="text-xs-center">
            <img height="250px" src="../../../static/img/ilustraciones/undraw_taken.svg"></img>
          </v-flex>
          <v-flex xs12>
            <blockquote class="blockquote mx-0 textpres2--text px-0 mb-5">
              Buscarfly es la única plataforma de este ámbito que esté de libre uso para las compañías de transporte y que es totalmente gratuita. Es también el único sitio web de transporte que para que no te pierdas ninguna oportunidad de vivir algo nuevo, proponiéndote las próximas fiestas y eventos que hay a tu alrededor. 
            </blockquote>
          </v-flex> -->
        </v-layout>
      </v-container>
    </div>
    <!--
    <app_footer></app_footer>
    -->
  </div>
</template>
<script>
require("../../../static/css/style.css");
import axios from "axios";
import {
  APP_NAME,
  TOKEN_PAYPHONE,
  URL_REDIRECT_PAYMENT_PREPARE,
  URL_REDIRECT_PAYMENT_CONFIRM,
  RESPONSE_URL_PAYMENT_DONATE,
  RESPONSE_URL_PAYMENT,
} from "../../app.config";
import app_footer from "../Footer";
import v_donate from "./DonateComponent.vue";
const uuidv4 = require("uuid/v4");
const actionScope = `loader`;

export default {
  components: { app_footer, v_donate },
  data() {
    return {
      love: [
        { text: "Conocido", color: "textpres3" },
        { text: "Amigo", color: "yellowalg" },
        { text: "Familia", color: "gold" },
        { text: "Guardián", color: "guardian" },
      ],
      amount: "1",
      APP_NAME: APP_NAME,
      isLoading: false,
    };
  },
  watch: {
    amount(val) {
      console.log(val);
      this.$forceUpdate();
    },
  },
  methods: {
    donateWithPayPhone() {
      localStorage.setItem("donate", this.amount);
      this.isLoading = true;
      this.$store.dispatch(`${actionScope}/show`);
      const vm = this;
      const dataForPayphone = {
        amount: this.amount * 100,
        amountWithoutTax: this.amount * 100,
        /*amountWithoutTax: this.amount * 100 - this.amount * 100 * 12 / 100,*/
        clientTransactionId: uuidv4(),
        responseUrl: `${RESPONSE_URL_PAYMENT_DONATE}`,
        cancellationUrl: `${RESPONSE_URL_PAYMENT_DONATE}`,
      };

      console.log(dataForPayphone);

      axios
        .post(URL_REDIRECT_PAYMENT_PREPARE, dataForPayphone, {
          headers: {
            Authorization: `Bearer ${TOKEN_PAYPHONE}`,
          },
        })
        .then(function(res) {
          vm.isLoading = false;
          /*vm.$store.dispatch(`${actionScope}/hide`);*/
          const urlRedirect = res.data.payWithCard;
          window.location.href = urlRedirect;
        })
        .catch(function(error) {
          vm.isLoading = false;
          vm.$notify({
            title: "Error",
            message: "Transacción cancelada",
            type: "error",
          });
          console.log(error);
        });
    },
  },
  created() {
    // Scrolls to top when view is displayed
    const goto = this.$route.query.goto;
    console.log(goto);
    window.scrollTo(0, 0);

    if (goto) {
      this.$vuetify.goTo(this.$refs.donate);
    }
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

strong {
  font-weight: 800;
}
</style>

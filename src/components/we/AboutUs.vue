<template>
  <div class="container-sm">
    <div class="mx-auto mt-3">
      <v-container grid-list-md class="mt-0 pt-0">
        <v-layout row wrap>
          <v-flex xs12 py-1>
            <v-card max-width="520" flat class="mx-auto">
              <v-layout row wrap>
                <v-img
                  src="../../static/img/background/974defd5-6f52-4a31-befd-018ca36d652d.png">
                  <span
                    style="font-size:20px !important; line-height:0px"
                    class="textpres--text text-xs-left general-font font-weight-regular"
                  >
                  Un <strong>viaje</strong><br />diferente<br />
                  </span>
                </v-img>
              </v-layout>
            </v-card>
          </v-flex>
        </v-layout>
      </v-container>
    </div>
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
          </v-flex>

          <v-flex xs12 mt-5>
            <h1 class="mx-0 px-0 textpres--text">Acerca de {{APP_NAME}}</h1 >
          </v-flex>
          <v-flex xs12 class="text-xs-center">
            <img height="250px" src="../../../static/img/ilustraciones/undraw_off_road_9oae.svg"></img>
          </v-flex>
          -->
          <v-flex xs12>
            <blockquote
              class="line-height-42 blockquote mx-0 textpres2--text
              px-0 mb-5 container-sm"
            >
              <strong>
                ¿De dónde salió todo esto?
              </strong>
              <br />
              <br />
              Salió de necesidades propias de este tipo de viajes.
              <br />
              <br />
              Y de observar que no había una plataforma dónde se puedan
              contactar fácilmente viajeros que tienen carros, con viajeros que
              vayan al mismo lugar y necesiten asientos.
              <br />
              <br />

              Realmente es un viaje donde todos ganan.
              <br />
              Y no solo es una frase bonita. Es un hecho real.
              <br />
              <br />

              Salió de la mezcla de ideas y habilidades de personas que
              coincidieron en el momento y lugares justos.
              <br />
              Donde cada una plantó un pilar, en los cuales se levantó la
              plataforma en la que estás ahora.
              <br />
              <br />

              Para nosotros es buenísima.
              <br />
              ¿Pero qué otra cosa te vamos a decir?
              <br />
              A ver.
              <br />
              Somos los creadores de esto.
              <br />
              <br />
              Ahora te toca a ti ver si Kombicar te resulta útil.
              <br />
              Y si lo es.
              <br />
              Lo usarás.
              <br />
              Lo recomendarás.
              <br />
              Nos ayudarás a que crezca.
              <br />
              Y, sobre todo, a que se mantenga siéndote útil.
              <router-link
                to="/we/donate"
                class="third--text
                font-weight-regular"
              >
                PA LAS COLAS
              </router-link>
              <br />

              <br />

              <br />
              Si aún no estás dentro.
              <br />
              <br />

              <v-btn
                @click="$router.push('/account/signup?step=0')"
                dark
                color="btn-pri-round"
                >Regístrate aquí</v-btn
              >
            </blockquote>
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
    <app_footer mt-5></app_footer>
  </div>
</template>
<script>
require("../../../static/css/style.css");
import { APP_NAME } from "../../app.config";
import app_footer from "../Footer";

export default {
  components: { app_footer },
  data() {
    return {
      APP_NAME: APP_NAME,
    };
  },
  created() {
    // Scrolls to top when view is displayed
    window.scrollTo(0, 0);
  },
};
</script>
<style scoped>
a {
  text-decoration-line: none;
}

strong {
  font-weight: 600;
}
.steps {
  background-image: url(/static/img/background/974defd5-6f52-4a31-befd-018ca36d652d.png);
  /*color: #484848 !important;*/
  background-repeat: no-repeat;
  min-height: 820px;
  /*background-size: cover;*/
  background-position: center;
  width: 100%;
  margin-top: -75px !important;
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

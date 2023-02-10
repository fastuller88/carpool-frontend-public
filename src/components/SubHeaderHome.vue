<template>
  <v-card flat white v-if="show">
    <transition name="fade">
      <v-flex xs12>
        <v-container fill-height fluid class="px-0">
          <v-layout fill-height>
            <v-flex xs12 align-end flexbox class="px-0">
              <v-layout justify-lelft row wrap>
                <v-flex xs12>
                  <v-divider></v-divider>
                </v-flex>
                <v-flex xs12>
                  <v-layout>
                    <v-flex xs12>
                      <v-layout justify-center row wrap>
                        <v-flex xs12 my-4 text-xs-center>
                          <h1 class="secondary--text">
                            Para pasajeros
                          </h1>
                        </v-flex>
                        <v-flex xs12 text-xs-center>
                          <img
                            width="280px"
                            src="../../static/img/ilustrations/passengersfinal-min.png"
                          />
                        </v-flex>
                        <v-flex xs12 text-xs-center>
                          <span class="bluelight--text subheading">
                            Ahorra tiempo
                          </span>
                          <br />
                          <span class="text-why textpres3--text">
                            Viajas más rápido y con menos estrés.<br />
                            No ir parando hasta intentar subir a un oso o a un
                            armadillo en calzoncillo (te lo imaginaste, ¿eh?),
                            acelera tu llegada. Y claro, te resta ese estrés.
                          </span>
                        </v-flex>

                        <v-flex xs12 text-xs-center mt-3>
                          <span class="bluelight--text subheading">
                            Equipaje seguro
                          </span>
                          <br />
                          <span class="text-why textpres3--text">
                            Tu equipaje está seguro. Si cierras los ojos, cuando
                            los abras tus cosas estarán ahí.
                          </span>
                        </v-flex>

                        <v-flex xs12 text-xs-center mt-3>
                          <span class="bluelight--text subheading">
                            Vive la experiencia
                          </span>
                          <br />

                          <span class="text-why textpres3--text"
                            >Podrás compartir experiencias, historias…<br />De
                            ellas podrás aprender algo. <br />Se te puede
                            ocurrir una idea de negocio o solo pasar un buen
                            rato. (En fin, que tu viaje será una experiencia por
                            sí mismo). <br /><br />
                          </span>
                        </v-flex>
                        <v-flex xs12 text-xs-center mt-2>
                          <v-btn
                            @click="$router.push('/search/options')"
                            dark
                            color="btn-pri-round"
                            >Encuentra tu viaje</v-btn
                          >
                        </v-flex>
                      </v-layout>
                    </v-flex>
                  </v-layout>
                </v-flex>
                <v-flex xs12 mt-3>
                  <v-layout>
                    <v-flex xs12>
                      <v-layout justify-center row wrap>
                        <v-flex xs12 my-4 text-xs-center>
                          <h1 class="secondary--text">
                            Para conductores
                          </h1>
                        </v-flex>
                        <v-flex xs12 text-xs-center>
                          <img
                            width="320px"
                            src="../../static/img/ilustrations/driverfinal-min.png"
                          />
                        </v-flex>
                        <v-flex xs12 text-xs-center>
                          <span class="bluelight--text subheading">
                            Ahorra
                          </span>
                          <br />
                          <span class="text-why textpres3--text"
                            >Reducirás los gastos del viaje. Porque podrás
                            cobrar una cantidad por cada asiento. (Solo con esta
                            ventaja, ya vale la pena compartir tu viaje).<br />
                          </span>
                        </v-flex>
                        <v-flex xs12 text-xs-center mt-3>
                          <span class="bluelight--text subheading">
                            Conoce gente
                          </span>
                          <br />

                          <span class="text-why textpres3--text"
                            >Tendrás compañía para viajar. A todos nos gustan
                            las historias, pueda que tengas una que contar o
                            haya una que escuchar.</span
                          ><br />
                        </v-flex>

                        <v-flex xs12 text-xs-center mt-3>
                          <span class="bluelight--text subheading">
                            Te pone pilas
                          </span>
                          <br />

                          <span class="text-why textpres3--text"
                            >Te anima a estar más atento. Eso no solo es bueno
                            para quienes llevas, también lo es para vos y para
                            quienes te esperan.<br /><br />
                          </span>
                        </v-flex>
                        <v-flex xs12 text-xs-center mt-2>
                          <v-btn
                            @click="$router.push('/account/signup')"
                            dark
                            color="btn-pri-round"
                            >Publica tu viaje</v-btn
                          >
                        </v-flex>
                      </v-layout>
                    </v-flex>
                  </v-layout>
                </v-flex>
                <v-flex xs12 mt-3>
                  <v-layout>
                    <v-flex xs12>
                      <v-layout justify-center row wrap>
                        <v-flex xs12 my-4 text-xs-center>
                          <h1 class="secondary--text">
                            ¿Te está gustando?
                          </h1>
                        </v-flex>
                        <v-flex xs12 text-xs-center>
                          <img
                            width="240px"
                            src="../../static/img/ilustrations/fish-min.png"
                          />
                        </v-flex>
                        <v-flex xs12 text-xs-center mt-3>
                          <span class="text-why textpres3--text">
                            Hay mucho trabajo detrás para darte la mayor
                            seguridad posible.
                            <br /><br />
                          </span>
                        </v-flex>
                        <v-flex xs12 text-xs-center mt-2>
                          <v-btn
                            @click="$router.push('/we/more')"
                            dark
                            color="btn-pri-round"
                            >Aquí te explicamos más</v-btn
                          >
                        </v-flex>
                      </v-layout>
                    </v-flex>
                  </v-layout>
                </v-flex>
                <v-flex xs12 mt-4>
                  <v-divider></v-divider>
                </v-flex>
              </v-layout>
            </v-flex>
          </v-layout>
        </v-container>
      </v-flex>
    </transition>
  </v-card>
</template>
<script>
require("../../static/css/style.css");

export default {
  data() {
    return {
      show: false,
      visibleIcon: false,
      loaded: false,
      textLoaded: false,
    };
  },
  methods: {},
  created() {
    setTimeout(() => {
      this.show = true;
      this.$emit("handlerHeaderIsLoaded");
    }, 500);
  },
};
</script>

<style scoped>
.fade-enter-active {
  transition: opacity 1s ease-in-out;
}

.fade-enter-to {
  opacity: 1;
}

.fade-enter {
  opacity: 0;
}
.subheading {
  font-weight: 500 !important;
}
.text-why {
  font-weight: 500 !important;
  font-size: 14px;
}
</style>

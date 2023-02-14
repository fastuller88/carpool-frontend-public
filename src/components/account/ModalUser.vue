<template>
  <div id="serachSchedule">
    <div>
      <div class="container-xxl">
        <v-container grid-list-md fill-height>
          <v-layout wrap justify-center row fill-height>
            <v-flex xs12>
              <v-slide-y-transition>
                <v-layout wrap justify-center row fill-height align-center>
                  <v-flex xs12 text-center>
                    <v-layout row wrap justify-center fill-height align-center>
                      <v-card max-width="580" class="transparent" flat>
                        <v-layout row wrap>
                          <v-flex xs12 class="text-xs-center subhead" mt-3>
                            <h1 class="textpres2--text font-weight-bold">
                              ¿En qué modo te gustaría empezar a usar Kombicar?
                            </h1>
                            <br />
                          </v-flex>
                          <v-flex xs12 mt-3>
                            <v-list two-line>
                              <template>
                                <!--                                 <v-flex xs12>
                                  <v-divider></v-divider>
                                </v-flex> -->
                                <v-list-tile
                                  @click="updateModalUser('passenger')"
                                >
                                  <v-list-tile-content class="text-xs-left">
                                    <v-list-tile-title
                                      class="textpres2--text text-xs-left"
                                    >
                                      <h3>Modo pasajero</h3>
                                    </v-list-tile-title>
                                    <v-list-tile-sub-title>
                                      <span
                                        >Reserva asientos, envía
                                        encomiendas</span
                                      >
                                    </v-list-tile-sub-title>
                                  </v-list-tile-content>
                                  <v-list-tile-action>
                                    <v-icon color="textpres3"
                                      >fas fa-angle-right</v-icon
                                    >
                                  </v-list-tile-action>
                                </v-list-tile>
                                <v-list-tile
                                  @click="updateModalUser('driver')"
                                >
                                  <v-list-tile-content class="text-xs-left">
                                    <v-list-tile-title
                                      class="textpres2--text text-xs-left"
                                    >
                                      <h3>Modo conductor</h3>
                                    </v-list-tile-title>
                                    <v-list-tile-sub-title>
                                      <span
                                        >Publica tu viaje para llevar
                                        pasajeros</span
                                      >
                                    </v-list-tile-sub-title>
                                  </v-list-tile-content>
                                  <v-list-tile-action>
                                    <v-icon color="textpres3"
                                      >fas fa-angle-right</v-icon
                                    >
                                  </v-list-tile-action>
                                </v-list-tile>
                              </template>
                            </v-list>
                          </v-flex>
                          <v-flex xs12 mt-5 px-3>
                            <span class="textpres3--text"
                              >Podrás cambiarte de un modo a otro desde el menú
                              de la aplicación.</span
                            >
                          </v-flex>
                        </v-layout>
                      </v-card>
                    </v-layout>
                  </v-flex>
                </v-layout>
              </v-slide-y-transition>
            </v-flex>
          </v-layout>
        </v-container>
      </div>
    </div>
  </div>
</template>
<script>
const actionScope = `loader`;
require("../../../static/css/style.css");
import { HTTP } from "../../app.config";

export default {
  name: "modal-user-app",
  components: {},
  data() {
    return {
    };
  },
  filters: {},
  computed: {},
  watch: {},
  created() {},
  mounted() {},
  methods: {
    updateModalUser(mode) {
      const isDriver = mode === "driver";
      this.$store.dispatch(`${actionScope}/show`);
      const data = {
        idCompany: localStorage.getItem("companyId"),
        isDriver: isDriver,
      };

      HTTP.post("modaluser", data)
        .then((response) => {
          const data = response.data.data;
          this.$store.commit("setCompany", data);
          this.$store.commit("setIsDriver", data.is_driver);
          this.$store.dispatch(`${actionScope}/hide`);
          /*this.$router.go();*/

          this.$router.replace("/");
          if (this.$route.query.dialogMenu) {
            this.$router.replace("/");
          }
        })
        .catch((e) => {
          this.$store.dispatch(`${actionScope}/hide`);
          this.$store.dispatch("emitError", e);
        });
    },
  },
};
</script>
<style>
</style>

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
                              Esta funcionalidad necesita un cambio de modo
                            </h1>
                          </v-flex>
                          <v-flex xs12 mt-3 text-xs-center>
                            <ModalUserChange />
                          </v-flex>
                          <v-flex xs12 mt-5 px-3>
                            <span class="textpres3--text"
                              >Podrás cambiarte de un modo a otro desde
                              el menú de la aplicación.</span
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
import ModalUserChange from "../ModalUserChange";

export default {
  name: "change-modal-user-app",
  components: {
    ModalUserChange,
  },
  data() {
    return {};
  },
  filters: {},
  computed: {},
  watch: {},
  created() {},
  mounted() {},
  methods: {
  },
};
</script>
<style></style>

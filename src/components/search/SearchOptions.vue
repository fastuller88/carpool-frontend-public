<template>
  <div>
    <div id="searchCar" class="px-2" style="max-width: 600px; margin: auto;">
      <div class="text-xs-center mt-2">
        <h1 class=" textpres2--text font-weight-bold">Buscar</h1>
      </div>
      <v-layout row wrap class="mt-3">
        <v-flex>
          <div>
            <v-layout justify-center row wrap>
              <v-flex>
                <SearchGeneral :isFlat="true" key="searchPhone"></SearchGeneral>
              </v-flex>
            </v-layout>
          </div>
        </v-flex>
        <!--
        <v-flex xs12>
          <v-list two-line>
            <template>
              <v-list-tile @click="$router.push('/search/car/passenger')">
                <v-list-tile-content class="text-xs-left">
                  <v-list-tile-title class="textpres--text text-xs-left font-weight-black">
                    <h3 class="font-weight-black">Quien me lleve</h3>
                  </v-list-tile-title>
                </v-list-tile-content>
                <v-list-tile-action>
                  <v-icon color="textpres3">fas fa-angle-right</v-icon>
                </v-list-tile-action>
              </v-list-tile>
              <v-list-tile @click="$router.push('/search/car/package')">
                <v-list-tile-content class="text-xs-left">
                  <v-list-tile-title class="textpres--text text-xs-left font-weight-black">
                    <h3 class="font-weight-black">Quien lleva encomiendas</h3>
                  </v-list-tile-title>
                </v-list-tile-content>
                <v-list-tile-action>
                  <v-icon color="textpres3">fas fa-angle-right</v-icon>
                </v-list-tile-action>
              </v-list-tile>              
            </template>
          </v-list>
        </v-flex>
        -->
      </v-layout>
    </div>
  </div>
</template>
<script>
const SearchGeneral = () => import("../search/SearchGeneral");
import store from "../../store";
export default {
  components: {
    SearchGeneral
  },
  data() {
    return {};
  },
  beforeRouteEnter(to, from, next) {
    if (!store.state.isDriver) {
      next();
    } else {
      next(`/account/change-modal-user?page=${to.path}`);
    }
  },
  watch: {},
  methods: {},
  created() {},
};
</script>
<style></style>

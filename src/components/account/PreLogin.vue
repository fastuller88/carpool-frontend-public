<template>
  <div>
    <div id="login" class="mt-3" style="max-width: 700px; margin: auto; mb-5">
      <div class="text-xs-center mb-2 px-2">
        <h1 class="textpres2--text font-weight-bold">¿Cómo quieres iniciar sesión?</h1><br />
      </div>
      <v-layout row wrap>
        <v-flex xs12>
          <v-list two-line>
            <template>
              <v-list-tile @click="withFb()" >
                <v-list-tile-content class="text-xs-left">
                  <v-list-tile-title class="textpres--text text-xs-left font-weigth-black">
                    <h4 class="font-weigth-black">Continuar con Facebook</h4>
                  </v-list-tile-title>
                </v-list-tile-content>
                <v-list-tile-avatar>
                  <img key="keyAvatar" :src="avatar(item)">
                </v-list-tile-avatar>
                <v-list-tile-action>
                  <v-icon color="textpres3">fas fa-angle-right</v-icon>
                </v-list-tile-action>
              </v-list-tile>
            </template>
          </v-list>
        </v-flex>
      </v-layout>
    </div>
  </div>
</template>
<script>
require('../../../static/css/style.css');
import axios from 'axios';
import { HTTP, APP_NAME } from '../../app.config';


export default {
  components: {
    Logo,
  },
  data() {
    return {
      titleLogin: '',

    }
  },

  created() {

  },
  methods: {
    withFb() {

      FB.getLoginStatus(function(response) {
        statusChangeCallback(response);
      });

    },

  }
};

</script>
<style>
a {
  text-decoration-line: none;
}

.btn-buscar {
  color: #fff ! important;
  background-color: #28a745 ! important;
  background-image: linear-gradient(-180deg, #ff595e 0%, #e64a4e 90%) ! important;
}

</style>

<template>
  <v-content>
    <v-container>
      <v-layout align-center justify-center row wrap>
        <v-flex xs12 text-xs-center align-center>
          <span class="gris--text highlighted" style="font-size:100px">404</span>
         </v-flex>
         <v-flex xs12 text-xs-center>
            <img src="../../static/img/ilustraciones/notfound404.png" height="200px" />
         </v-flex> 
        </v-flex>
        <v-flex xs12 text-xs-center>
          <span class="highlighted gris--text" style="font-size:40px">Página desaparecida</span><br />
        </v-flex>
      </v-layout>
    </v-container>
  </v-content>
</template>
<script>
require('../../static/css/style.css')
import store from '../store'
import { APIENDPOINT, URLWEB, HTTP } from '../app.config';
export default {
  name: 'notfound',
  components: {},
  data() {
    return {
      url: URLWEB + 'upload',

    }
  }
};

</script>

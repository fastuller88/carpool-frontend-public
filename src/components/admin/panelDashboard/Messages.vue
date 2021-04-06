<template>
  <div id="panelTours">
    <v-card flat class="transparent px-1">
      <v-layout row wrap>
        <v-flex xs12 md12>
          <v-icon color="textpres">fas fa-envelope</v-icon><span class="headline textpres--text ml-2">Nuevos mensajes</span>
        </v-flex>
        <v-flex xs12 md12>
          <v-divider></v-divider>
        </v-flex>        
      </v-layout>
    </v-card>
    <v-container>
      <v-layout>
        <v-flex xs12 pa-2>
          <v-layout v-if="!isCompleted" my-3 justify-center align-center row wrap>
            <v-flex xs12 text-xs-center>
              <v-progress-circular :size="20" :width="2" indeterminate color="gris"></v-progress-circular>
              <v-flex xs12 text-xs-center mt-1>
                <small class="gris--text">Cargando datos...</small>
              </v-flex>
            </v-flex>
          </v-layout>
        </v-flex>
      </v-layout>
    </v-container>
  </div>
</template>
<script>
require('../../../../static/css/style.css');
import { HTTP, MBOX_ACC_TOKEN } from '../../../app.config';
import store from '../../../store'
import moment from 'moment'
moment.locale("es");

export default {
  props: ['date'],
  isCompleted: true,
  name: 'panel-tours',
  components: {

  },
  data() {
    return {
      tours: '',

    }
  },
  watch: {

  },
  computed: {

  },
  methods: {
    getLastMessages(){

    },
  },
  created() {
    this.getLastMessages();

  }
};

</script>
<style scoped>
</style>

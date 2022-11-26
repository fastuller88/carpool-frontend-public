<template>
  <div>
    <div class="text-xs-center">
    </div>
    <div>
      <v-text-field :key="keyTextTotalPassengers" @focus="openDialog" v-model="totalPassanger" prepend-inner-icon="far fa-user" outline single-line hide-details></v-text-field>
    </div>
    <v-dialog v-model="dialog" :fullscreen="$vuetify.breakpoint.xsOnly" width="500" hide-overlay transition="slide-x-reverse-transition">
      <v-card>
        <v-toolbar height="55px" class="elevation-0 textpres--text" color="white">
          <v-btn flat icon large v-if="$vuetify.breakpoint.xsOnly">
            <v-icon large color="gris" @click="closeDialog">arrow_back_ios</v-icon>
          </v-btn>
          <v-flex xs12 text-xs-left>
            <span class="font-weight-black subheading">Número de viajeros</span><br />
          </v-flex>
        </v-toolbar>
        <v-layout row wrap mt-3>
          <v-layout pa-2 row wrap justify-space-between mt-2 align-center>
            <v-flex xs4 text-xs-center>
              <v-btn fab outline color="primary" @click.native="less" :disabled="passanger <= 1">
                <v-icon :color="passanger > 1 ? 'primary' : 'gris'" large>fas fa-minus</v-icon>
              </v-btn>
            </v-flex>
            <v-flex xs4 text-xs-center>
              <span class="display-4 textpres2--text">{{passanger}}</span>
            </v-flex>
            <v-flex xs4 text-xs-center>
              <v-btn fab outline color="primary" @click.native="add" :disabled="passanger >= max">
                <v-icon color="primary" large :color="passanger < max ? 'primary' : 'gris'">fas fa-plus</v-icon>
              </v-btn>
            </v-flex>
            <v-flex xs12 text-xs-center mt-5>
<!--             <v-btn @click="closeDialog" color="white" style="height:48px; width:48px;" fab dark>
              <v-icon color="primary">close</v-icon>
            </v-btn>      -->         
              <v-btn dark large color="btn-pri" @click="gotoInfoTrip">Continuar</v-btn>
            </v-flex>
          </v-layout>
        </v-layout>
      </v-card>
    </v-dialog>
  </div>
</template>
<script>
import * as _ from 'underscore';
export default {
  props: ['value', 'path', 'auto'],
  data() {
    return {
      keyTextTotalPassengers: 99,
      passanger: 1,
      max: 4,
      totalPassanger: '1 Viajero',
      description: 'Viajero',
      dialog: false,
    }
  },
  watch: {
    passanger(val) {
      this.description = val == 1 ? 'Viajero' : 'Viajeros'
      this.$emit('input', val)
      this.totalPassanger = val + ' ' + this.description;
      this.keyTextTotalPassengers++
    },
    '$route'(to, from) {
      // console.log(to)
      let isOpen = to.query.dialog;
      if (isOpen !== "true")
        this.closeDialog(false);
    },

  },
  computed: {

  },
  methods: {
    gotoInfoTrip(){
      // alert(this.path)

      // this.$router.replace(this.path);
      if (this.$vuetify.breakpoint.xsOnly) {
        this.$router.replace(this.path);
      } else {
        this.$router.push(this.path);
      }      
    },
    closeDialog(back = true) {
      // console.log("closing")
      this.$emit('click')
      this.dialog = false;
      if (back)
        this.$router.go(-1)
      // this.$router.replace(this.path);
    },
    openDialog() {
      if(this.$vuetify.breakpoint.xsOnly){
         // console.log("opening in mobil")
         this.dialog = true;
         this.$router.push("?dialog=true");
      }else{
        this.$emit('click')
        this.dialog = true;
      }         
    },
    add() {
      if (this.passanger < this.max) {
        this.passanger++
        // console.log(this.passanger)
      }
    },
    less() {
      if (this.passanger > 1) {
        this.passanger--
      }
    }
  },
  created: function() {
    this.passanger = this.value

    if(this.auto) {
      this.openDialog();
    }

  },
  mounted() {
  }
};

</script>
<style scoped>
</style>

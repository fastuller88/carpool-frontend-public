<template>
  <div>
    <div class="text-xs-center"></div>
    <div v-if="$vuetify.breakpoint.mdAndDown">
      <v-text-field
        :key="keyTextTotalPassengers"
        @click="openDialog"
        readonly
        v-model="totalPassanger"
        prepend-inner-icon="far fa-user"
        outline
        single-line
        hide-details
      ></v-text-field>
    </div>
    <div v-else>
      <v-layout row wrap justify-space-between align-center>
        <v-flex xs4 text-xs-center>
          <v-btn
            small
            fab
            outline
            color="primary"
            @click.native="less"
            :disabled="passanger <= 1"
          >
            <v-icon :color="passanger > 1 ? 'primary' : 'gris'"
              >fas fa-minus</v-icon
            >
          </v-btn>
        </v-flex>
        <v-flex xs4 text-xs-center>
          <span class="headline textpres2--text">{{ passanger }}</span>
          <v-icon class="px-2">far fa-user</v-icon>
        </v-flex>
        <v-flex xs4 text-xs-center>
          <v-btn
            small
            fab
            outline
            color="primary"
            @click.native="add"
            :disabled="passanger >= max"
          >
            <v-icon
              color="primary"
              :color="passanger < max ? 'primary' : 'gris'"
              >fas fa-plus</v-icon
            >
          </v-btn>
        </v-flex>
      </v-layout>
    </div>
    <v-dialog
      v-model="dialog"
      v-if="$vuetify.breakpoint.mdAndDown"
      fullscreen
      hide-overlay
      transition="slide-x-reverse-transition"
    >
      <v-card>
        <v-toolbar
          height="55px"
          class="elevation-0 textpres--text"
          color="white"
        >
          <v-btn flat icon large>
            <v-icon large color="gris" @click="closeDialog"
              >arrow_back_ios</v-icon
            >
          </v-btn>
          <v-flex xs12 text-xs-center mr-5>
            <span class="font-weight-black subheading">Número de viajeros</span
            ><br />
          </v-flex>
        </v-toolbar>
        <v-layout row wrap mt-3>
          <v-layout pa-2 row wrap justify-space-between mt-2 align-center>
            <v-flex xs4 text-xs-center>
              <v-btn
                fab
                outline
                color="primary"
                @click.native="less"
                :disabled="passanger <= 1"
              >
                <v-icon :color="passanger > 1 ? 'primary' : 'gris'" large
                  >fas fa-minus</v-icon
                >
              </v-btn>
            </v-flex>
            <v-flex xs4 text-xs-center>
              <span class="display-4 textpres2--text">{{ passanger }}</span>
            </v-flex>
            <v-flex xs4 text-xs-center>
              <v-btn
                fab
                outline
                color="primary"
                @click.native="add"
                :disabled="passanger >= max"
              >
                <v-icon
                  color="primary"
                  large
                  :color="passanger < max ? 'primary' : 'gris'"
                  >fas fa-plus</v-icon
                >
              </v-btn>
            </v-flex>
            <v-flex xs12 text-xs-center mt-5>
              <v-btn dark large color="btn-pri" @click="closeDialog()"
                >Continuar</v-btn
              >
            </v-flex>
          </v-layout>
        </v-layout>
      </v-card>
    </v-dialog>
  </div>
</template>
<script>
import * as _ from "underscore";
export default {
  props: ["value"],
  data() {
    return {
      keyTextTotalPassengers: 99,
      passanger: 1,
      max: 4,
      totalPassanger: "1 Viajero",
      description: "Viajero",
      dialog: false,
    };
  },
  watch: {
    passanger(val) {
      this.description = val == 1 ? "Viajero" : "Viajeros";
      this.$emit("input", val);
      this.totalPassanger = val + " " + this.description;
      this.keyTextTotalPassengers++;
    },
    $route(to, from) {
      // console.log(to)
      let isOpen = to.query.dialog;
      if (isOpen !== "true") this.closeDialog(false);
    },
  },
  computed: {},
  methods: {
    closeDialog(back = true) {
      this.dialog = false;
      if (back) this.$router.go(-1);
    },
    openDialog() {
      this.$router.push("?dialog=true");
      this.dialog = true;
    },
    add() {
      if (this.passanger < this.max) {
        this.passanger++;
        // console.log(this.passanger)
      }
    },
    less() {
      if (this.passanger > 1) {
        this.passanger--;
      }
    },
  },
  created: function() {
    this.passanger = this.value;
  },
  mounted() {},
};
</script>
<style scoped></style>

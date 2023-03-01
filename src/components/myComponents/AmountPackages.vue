<template>
  <div>
    <v-container fluid grid-list-xs class="pa-0">
      <v-layout pa-2 row wrap justify-space-between mt-2 align-center>
        <v-flex xs4 text-xs-center>
          <v-icon
            @click="less"
            :color="package > min ? 'bluelight' : 'gris'"
            size="70"
            >remove_circle_outline</v-icon
          >
        </v-flex>
        <v-flex xs4 text-xs-center>
          <span class="display-4 textpres2--text">{{ package }}</span>
        </v-flex>
        <v-flex xs4 text-xs-center>
          <v-icon
            @click="add"
            size="70"
            :color="package < max ? 'bluelight' : 'gris'"
            >add_circle_outline</v-icon
          >
        </v-flex>
      </v-layout>
    </v-container>
  </div>
</template>
<script>
import * as _ from "underscore";
export default {
  props: ["value"],
  data() {
    return {
      max: 20,
      min: 0,
      package: 0,
      description: "Asiento",
    };
  },
  watch: {
    package(val) {
      this.description = val == 1 ? "Paquete" : "Paquetes";
      this.$emit("input", val);
    },
  },
  methods: {
    add() {
      if (this.package < this.max) {
        this.package++;
      }
    },
    less() {
      if (this.package > this.min) {
        this.package--;
      }
    },
  },
  created: function() {
    this.package = this.value;
  },
  mounted() {},
};
</script>
<style scoped></style>

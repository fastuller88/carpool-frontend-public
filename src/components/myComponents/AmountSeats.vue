<template>
  <div>
    <v-container fluid grid-list-xs class="pa-0">
      <v-layout pa-2 row wrap justify-space-between mt-2 align-center>
        <v-flex xs4 text-xs-center>
          <v-icon
            @click="less"
            :color="seat > min ? 'primary' : 'gris'"
            size="70"
            >remove_circle_outline</v-icon
          >
        </v-flex>
        <v-flex xs4 text-xs-center>
          <span class="display-4 textpres2--text">{{ seat }}</span>
        </v-flex>
        <v-flex xs4 text-xs-center>
          <v-icon
            @click="add"
            size="70"
            :color="seat < max ? 'primary' : 'gris'"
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
      seat: 1,
      max: 5,
      min: 1,
      description: "Asiento",
    };
  },
  watch: {
    seat(val) {
      this.description = val == 1 ? "Asiento" : "Asientos";
      this.$emit("input", val);
    },
  },
  methods: {
    add() {
      if (this.seat < this.max) {
        this.seat++;
      }
    },
    less() {
      if (this.seat > this.min) {
        this.seat--;
      }
    },
  },
  created: function() {
    this.seat = this.value;
  },
  mounted() {},
};
</script>
<style scoped></style>

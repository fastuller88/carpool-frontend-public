<template>
  <div>
    <v-layout justify-end align-center>
      <v-card flat width="180">
        <v-layout row wrap justify-left align-center>
          <v-flex xs4 text-xs-center>
            <v-icon
              @click="less"
              size="28"
              :color="price > min ? 'primary' : 'gris'"
              >remove_circle_outline</v-icon
            >
          </v-flex>
          <v-flex xs4 text-xs-center v-if="price >= 0">
            <span class="subheading greenintense--text font-weight-bold"
              >{{ currency }} {{ price }}</span
            ><br />
            <!--
               <small class="textpres3--text">+ {{currency}}{{more}} *</small><br/>
               -->
          </v-flex>
          <v-flex xs4 text-xs-center v-else>
            <v-progress-circular
              :size="22"
              color="greenintense"
              indeterminate
            ></v-progress-circular>
          </v-flex>
          <v-flex xs4 text-xs-center>
            <v-icon
              @click="add"
              size="28"
              :color="price < max ? 'primary' : 'gris'"
              >add_circle_outline</v-icon
            >
          </v-flex>
          <v-flex xs12>
            <!-- <small>+ gastos de gestión</small> -->
          </v-flex>
        </v-layout>
      </v-card>
    </v-layout>
  </div>
</template>
<script>
import * as _ from "underscore";
export default {
  props: ["value", "currency", "max", "more", "min"],
  data() {
    return {
      price: 0,
      description: "Viajero",
    };
  },
  watch: {
    price(val) {
      this.description = val == 1 ? "Viajero" : "Viajeros";
      this.$emit("input", val);
    },
  },
  methods: {
    change() {
      this.$emit("change");
    },
    add() {
      if (this.price < this.max) {
        this.price++;
        this.change();
      }
    },
    less() {
      console.log(this.price);
      if (this.price > 0) {
        this.price--;
        this.change();
      }
    },
  },
  created: function() {
    this.price = this.value;
  },
  mounted() {},
};
</script>
<style scoped></style>

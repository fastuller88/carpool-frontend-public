<template>
  <div>
    <div v-if="$vuetify.breakpoint.mdAndDown">
      <v-text-field
        @click="openSelectPhone"
        readonly
        :loading="loading"
        v-model="dateFormatted"
        :placeholder="placeholder"
        :prepend-inner-icon="prepend"
        outline
        single-line
        hide-details
      ></v-text-field>
    </div>
    <div v-else>
      <v-menu
        lazy
        :close-on-content-click="true"
        v-model="menuDate"
        transition="scale-transition"
        offset-y
        full-width
        :nudge-right="40"
        max-width="290px"
        min-width="290px"
      >
        <v-text-field
          outline
          single-line
          hide-details
          readonly
          slot="activator"
          class="elevation-0"
          v-model="dateFormatted"
          :prepend-inner-icon="prepend"
        ></v-text-field>
        <v-date-picker
          color="textpres2"
          :min="minDate"
          v-model="date"
          :locale="$i18n.locale"
          no-title
          scrollable
          actions
        >
        </v-date-picker>
      </v-menu>
    </div>
    <v-dialog
      v-model="dialog"
      v-if="$vuetify.breakpoint.mdAndDown"
      fullscreen
      hide-overlay
      transition="slide-x-reverse-transition"
    >
      <v-card>
        <!--         <v-toolbar height="55px" class="elevation-0 textpres3--text" color="white">
          <v-btn flat icon large>
            <v-icon large color="grey lighten-1" @click="closeDialog">arrow_back_ios</v-icon>
          </v-btn>
          <v-flex xs12 text-xs-center mr-5>
            <span class="font-weight-black subheading">{{$t('departure-date')}}</span><br />
          </v-flex>
          <v-spacer></v-spacer>
        </v-toolbar> -->
        <v-layout row wrap>
          <v-date-picker
            dense
            class="elevation-0"
            full-width
            v-model="date"
            :min="minDate"
            :locale="$i18n.locale"
            @input="closeDialog"
            color="primary"
            header-color="textpres3"
          ></v-date-picker>
        </v-layout>
      </v-card>
    </v-dialog>
  </div>
</template>
<script>
import * as _ from "underscore";
import moment from "moment";
export default {
  props: ["value", "prepend", "placeholder", "loading"],
  data() {
    return {
      dialog: false,
      menuDate: false,
      dateFormatted: null,
      minDate: "2018-02-20",
    };
  },
  watch: {
    "$i18n.locale"(val) {
      /*console.log(val);*/
      this.dateFormatted = this.formatDate(this.value);
    },
    $route(to, from) {
      /*console.log(to.fullPath, from.fullPath);*/

      if (from.fullPath === to.fullPath) {
        return;
      }

      let isOpen = to.query.dialog;
      if (isOpen !== "true") this.closeDialog(false);
    },
  },
  computed: {
    date: {
      get() {
        return this.value;
      },
      set(newValue) {
        // console.log("setear " + newValue)
        this.dateFormatted = this.formatDate(newValue);
        //this.name = this.value ? this.value.name : '';
        //console.log("vamos a sert " + newValue)
        this.$emit("input", newValue);
      },
    },
  },
  methods: {
    closeDialog(back = true) {
      this.dialog = false;
      if (back) this.$router.go(-1);
    },
    openSelectPhone() {
      this.dialog = true;
      this.$router.push("?dialog=true");
    },
    formatDate(date) {
      moment.locale(this.$i18n.locale);
      return moment(date).format("ddd D MMM");
    },
  },
  created: function() {
    // console.log("iniciando con el valor" + this.value)
    this.date = this.value || moment().format("YYYY-MM-DD");
    this.minDate = moment().format("YYYY-MM-DD");
    moment.locale(this.$i18n.locale);

    // this.dateFormatted = this.formatDate(this.date);
  },
  mounted() {},
};
</script>
<style scoped>
.v-card>:first-child:not(.v-btn):not(.v-chip) {
  border-top-left-radius: 0 !important;
  border-top-right-radius: 0 !important;
}
</style>

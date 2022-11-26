<template>
  <div>
    <div v-if="$vuetify.breakpoint.mdAndDown">
      <v-text-field @focus="openSelectPhone" :loading="loading" v-model="dateFormatted" :placeholder="placeholder" :prepend-inner-icon="prepend" outline single-line hide-details></v-text-field>
    </div>
    <div v-else>
      <v-menu lazy :close-on-content-click="true" v-model="menuDate" transition="scale-transition" full-width max-width="290px" min-width="290px">
        <v-text-field outline single-line hide-details readonly slot="activator" class="elevation-0" v-model="dateFormatted" :prepend-inner-icon="prepend"></v-text-field>
        <v-date-picker color="primary" :min="minDate" v-model="date" :locale="$i18n.locale" scrollable actions>
        </v-date-picker>
      </v-menu>
    </div>
    <v-dialog v-model="dialog" v-if="$vuetify.breakpoint.mdAndDown" fullscreen hide-overlay transition="slide-x-reverse-transition">
      <v-card>
        <v-toolbar flat height="55px" class="elevation-0 textpres--text" color="white">
          <v-btn flat icon large>
            <v-icon large color="gris" @click="closeDialog">arrow_back_ios</v-icon>
          </v-btn>
          <v-flex xs12 text-xs-left>
            <span class="font-weight-black subheading">{{label}}</span><br />
          </v-flex>
        </v-toolbar>
        <v-layout row wrap>
          <v-flex xs12>
            <!-- <v-divider></v-divider> -->
          </v-flex>
          <v-flex xs12 mt-1 v-if="dialog">
            <DatePicker  ref="calendar" v-model='date' color="blue" @dayclick="handlerDayClick" is-inline :min-date="new Date()" :locale="$i18n.locale" is-expanded :columns="$vuetify.breakpoint.xsOnly ? 1 : 2" :rows="12" />
          </v-flex>
        </v-layout>
      </v-card>
    </v-dialog>
  </div>
</template>
<script>
import * as _ from 'underscore';
/*import DatePicker from 'v-calendar/lib/components/date-picker.umd'*/

import moment from 'moment';
export default {
  components: {
    /*DatePicker*/
  },
  props: ['value', 'prepend', 'placeholder', 'loading'],
  data() {
    return {
      label: 'Hoy',
      dialog: false,
      menuDate: false,
      dateFormatted: null,
      minDate: '2018-02-20',

    }
  },
  watch: {
    '$i18n.locale'(val) {
      // console.log(val)
      this.dateFormatted = this.formatDate(this.value)

    },
    '$route'(to, from) {
      // console.log(to)
      let isOpen = to.query.dialog;
      if (isOpen !== "true")
        this.closeDialog(false);
    },

  },
  computed: {
    date: {
      get() {
        return this.value
      },
      set(newValue) {
        // console.log("setear " + newValue)
        this.dateFormatted = this.formatDate(newValue)
        //this.name = this.value ? this.value.name : '';
        //console.log("vamos a sert " + newValue)
        this.$emit('input', newValue)

      }
    },
  },
  methods: {
    handlerDayClick(val) {
      // alert(val)
      // console.log(val)

      // this.date = val.id;
      console.log(this.date)
      this.label = val.ariaLabel;
      this.closeDialog()

    },
    closeDialog(back = true) {
      this.dialog = false;
      if (back)
        this.$router.go(-1)
    },
    openSelectPhone() {
      this.$router.push("?dialog=true");
      moment.locale(this.$i18n.locale);
      this.date = moment(this.value, "YYYY-MM-DD").toDate() || new Date();
      // this.minDate = moment().format('YYYY-MM-DD');
      this.dialog = true;
      // this.loadDate();
    },
    async loadDate() {
      try {
        // console.log('ss', this.value)
        // const calendar = this.$refs.calendar
        // calendar.move(this.value)
        // calendar.focusDate(this.value)
        // console.log(calendar)
      } catch (err) {
        console.log(err)
      }

    },
    formatDate(date) {
      moment.locale(this.$i18n.locale);
      return moment(date).format('ddd D MMM');
    },


  },
  created: function() {

    console.log("iniciando con el valor" + this.value)
    this.date = this.value || new Date();

    // this.datePanel = new Date(this.date)
    // console.log(this.datePanel)
    // this.datePanel = moment().format('YYYY-MM-DD');
    this.minDate = moment().format('YYYY-MM-DD');
    moment.locale(this.$i18n.locale);


    // this.dateFormatted = this.formatDate(this.date);
  },
  mounted() {


  }
};

</script>
<style>
.vc-border-gray-400 {
  border-color: #FFF ! important;
}

</style>

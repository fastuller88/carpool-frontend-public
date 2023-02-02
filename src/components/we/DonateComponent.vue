<template>
  <v-layout row wrap justify-center v-if="isActiveDonate">
    <v-flex xs12 mt-3>
      <el-radio-group v-model="localValue" style="margin-bottom: 30px;">
        <el-radio-button label="1">$1</el-radio-button>
        <el-radio-button label="2">$2</el-radio-button>
        <el-radio-button label="5">$5</el-radio-button>
        <el-radio-button label="10">$10</el-radio-button>
        <el-radio-button label="20">$20</el-radio-button>
      </el-radio-group>
    </v-flex>
    <v-flex xs12 text-xs-left>
      <v-btn
        @click.native="donateWithPayPhone()"
        dark
        :loading="isLoading"
        class="button-completion"
        color="third"
      >
        <v-icon left dark>volunteer_activism</v-icon>
        {{ text ? text : "Tomen unas colas" }}
              </v-btn>
    </v-flex>
  </v-layout>
</template>
<script>
require("../../../static/css/style.css");
import axios from "axios";
import {
  TOKEN_PAYPHONE,
  URL_REDIRECT_PAYMENT_PREPARE,
  RESPONSE_URL_PAYMENT_DONATE,
  ACTIVATE_DONATE
} from "../../app.config";

const uuidv4 = require("uuid/v4");
const actionScope = `loader`;

export default {
  props: ["value", "text"],
  data() {
    return {
      isLoading: false,
      localValue: "1",
      isNativeIOS: false,
      isActiveDonate: ACTIVATE_DONATE
    };
  },
  watch: {
    localValue(value) {
      this.$emit("input", value);
    },
  },
  methods: {
    getIsNativeIOS() {
      /*return /KombicarIOS\/[0-9\.]+$/.test(navigator.userAgent);*/
      return localStorage.getItem("isNativeIOS") === "true"
    },
    donateWithPayPhone() {
      this.$store.dispatch(`${actionScope}/show`);
      this.amount = this.localValue;
      localStorage.setItem("donate", this.amount);
      this.isLoading = true;
      const vm = this;
      const dataForPayphone = {
        amount: this.amount * 100,
        amountWithoutTax: this.amount * 100,
        /*amountWithoutTax: this.amount * 100 - this.amount * 100 * 12 / 100,*/
        clientTransactionId: uuidv4(),
        responseUrl: `${RESPONSE_URL_PAYMENT_DONATE}`,
        cancellationUrl: `${RESPONSE_URL_PAYMENT_DONATE}`,
      };

      console.log(dataForPayphone);

      axios
        .post(URL_REDIRECT_PAYMENT_PREPARE, dataForPayphone, {
          headers: {
            Authorization: `Bearer ${TOKEN_PAYPHONE}`,
          },
        })
        .then(function(res) {
          vm.isLoading = false;
          vm.$store.dispatch(`${actionScope}/hide`);
          const urlRedirect = res.data.payWithCard;
          window.location.href = urlRedirect;
        })
        .catch(function(error) {
          vm.isLoading = false;
          vm.$store.dispatch(`${actionScope}/hide`);
          vm.$notify({
            title: "Error",
            message: "Transacción cancelada",
            type: "error",
          });
          console.log(error);
        });
    },
  },
  created() {
    this.localValue = this.value;
    /*this.isNativeIOS = this.getIsNativeIOS();*/
    this.isNativeIOS = localStorage.getItem("device") === "ios";
    console.log("is ios in donate", this.isNativeIOS)
  },
};
</script>

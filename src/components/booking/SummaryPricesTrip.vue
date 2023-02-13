<template>
  <div>
    <v-card class="card-resumen-summary mt-3 mb-2" color="#fff">
      <v-card-title primary-title>
        <v-flex xs8>
          <span class="textpres--text subheading"
            >{{ $t("tickets") }}: {{ textTypesPassanger }}
          </span>
        </v-flex>
        <v-flex xs4 class="textpres--text text-xs-right caja-valores">
          <span class="textpres--text subheading"
            >{{ currency }} {{ valorTotal }}</span
          >
        </v-flex>
            <!--
        <v-flex xs8 mt-1>
          <span class="textpres--text subheading ">{{ $t("taxes") }}: </span>
        </v-flex>
        <v-flex xs4 class="textpres--text text-xs-right caja-valores">
          <v-tooltip bottom max-width="200" color="textpres" v-if="false">
            <span slot="activator" class="highlighted">
              <v-icon size="16" color="textpres">far fa-question-circle</v-icon>
            </span>
            <span class="white--text " v-html="descrptionFee"></span>
          </v-tooltip>
          <span class="textpres--text subheading "
            >{{ currency }} {{ fee }}</span
          >
        </v-flex>
        <v-flex xs12> </v-flex>
        -->
        <v-flex xs8 mt-1>
          <span class="textpres--text subheading font-weight-bold"
            >{{ $t("total") }}:
          </span>
        </v-flex>
        <v-flex xs4 class="textpres--text text-xs-right caja-valores">
          <span class="textpres--text subheading font-weight-bold">
            <!--
                {{ currency }} {{ valorPagar }}
                -->
                {{ currency }} {{ valorTotal}}
          </span>
        </v-flex>
      </v-card-title>
    </v-card>
  </div>
</template>
<script>
import { HTTP, APP_NAME } from "../../app.config";
import * as _ from "underscore";

export default {
  components: {},
  props: ["horario", "passangers", "currency", "method", "modal"],
  data() {
    return {
      APP_NAME: APP_NAME,
      descrptionFee: "nada aun",
      settings: null,
      lenguaje: "es",
      url: "https://tururuta.com/upload/",
      fee: 0,
      FEED_BCF: 0,
      totalValuePromotions: 0,
      IVA: 0,
      promotions: [],
      feesMethod: null,
      valorTotal: 0,
      listPrices: [],
      textTypesPassanger: "",
      typesPassenger: [
        {
          value: "box",
          label: "Paquete",
          labelp: "Paquetes",
        },
        {
          value: "folder",
          label: "Sobre",
          labelp: "Sobres",
        },
        {
          value: "adult",
          label: this.$t("adult"),
          labelp: this.$t("adultes"),
        },
        {
          value: "child",
          label: "Niño",
          labelp: "Niños",
        },
        {
          value: "senior",
          label: "Tercera edad",
          labelp: "Tercera edad",
        },
        {
          value: "special",
          label: "Discapacitado",
          labelp: "Discapacitados",
        },
      ],
    };
  },
  watch: {
    method: function(val) {
      let method = _.filter(val.modal_payment, (mpy) => {
        return mpy.modal == this.modal;
      });

      this.feesMethod = method[0].fees;

      if (this.listPrices.length > 0) this.calculateTotalValue(this.valorTotal);
    },
    valorTotal: function(val) {
      if (this.listPrices.length > 0) this.calculateTotalValue(val);
    },
    passangers: function() {
      this.reviewPrices();
    },
  },
  computed: {
    arrivalTime() {
      return this.horario.arrival_time.substring(0, 5);
    },
    valorPagar: function() {
      let valor = parseFloat(this.valorTotal) + parseFloat(this.fee);
      return Number(valor.toFixed(2));
    },
  },
  methods: {
    getTotal() {
      return this.valorPagar;
    },
    calculateTotalValue(val) {
      let totalFeeMethod = 0;

      let setting = [];

      _.each(this.feesMethod, (feeM) => {

        if (feeM.more) {
          setting = _.filter(this.settings, (setting) => {
            return setting.name == feeM.more;
          });
        } else {
          setting = [];
        }

        let more = setting.length == 1 && feeM.more ? setting[0].value : "0";
        totalFeeMethod =
          totalFeeMethod + (feeM.value * val + feeM.value * val * more);
      });


      // let totalServicieBcf = (this.FEED_BCF * val) + ((this.FEED_BCF * val) * this.IVA);


      let totalItems =
        this.listPrices[0].type == "box" || this.listPrices[0].type == "folder"
          ? 1
          : this.passangers.length;

      let totalServicieBcf =
        val == 0
          ? (this.FEED_BCF + this.FEED_BCF * this.IVA) * totalItems
          : this.FEED_BCF * totalItems + this.FEED_BCF * totalItems * this.IVA;


      this.fee = (totalServicieBcf + totalFeeMethod).toFixed(2);

      console.log("======fee", this.fee)

      this.descrptionFee = `$${this.fee} incluido impuestos, por el uso de la plataforma. Este valor nos ayuda a que ${APP_NAME} siga siendo genial.`;

      let feeMoreTaxes = this.FEED_BCF + this.FEED_BCF * this.IVA;

      if (this.promotions.length > 0) {
        this.descrptionFee = "";
        this.descrptionFee += _.map(this.promotions, (promotion) => {
          return `<span class="white--text"> ${promotion.description}. Luego de esta fecha, la aportación por el uso de la plataforma se reestablecerá a $${feeMoreTaxes} incluido impuestos por viajero.</span><br/>`;
        });
      }

      this.totalValuePromotions =
        this.totalValuePromotions * this.passangers.length;

      this.fee = Number(this.fee - this.totalValuePromotions);
      this.fee = Number(this.fee.toFixed(2));

      this.fee = 0;

      console.log("======fee", this.fee, this.totalValuePromotions)

      // this.valorPagar = this.valorPagar.toFixed(2);


      let subTotal = Number(this.valorPagar - this.fee);
      subTotal = Number(subTotal.toFixed(2));

      this.allVlues = {
        subTotal: subTotal,
        ownFee: parseFloat(totalServicieBcf.toFixed(2)),
        methodFee: parseFloat(totalFeeMethod.toFixed(2)),
        taxes: this.fee,
        total: this.valorPagar,
      };


      this.$emit("updateTotalToPay", this.allVlues);
    },
    reviewPrices() {
      (this.textTypesPassanger = ""), (this.listPrices = []);

      let typesPrices = this.horario.prices.types[0].types;
      let types = Object.keys(typesPrices);
      let typesValuePrices = Object.keys(typesPrices).map(
        (i) => typesPrices[i]
      );

      _.each(types, (type, index) => {
        let passangerType = _.filter(this.passangers, (passanger) => {
          return passanger.tipo_pasajero == types[index];
        });

        let numberPassangerType = passangerType.length;
        let valuePrice = typesValuePrices[index];

        if (numberPassangerType > 0) {
          this.listPrices.push({
            type: types[index],
            amount: numberPassangerType,
            price: valuePrice,
          });
        }
      });

      this.valorTotal = _.reduce(
        this.listPrices,
        (memo, item, idx) => {
          return memo + item.price.value * item.amount;
        },
        0
      );


      this.valorTotal = this.valorTotal.toFixed(2);


      this.$emit("updateTotalToPay", this.valorTotal);

      this.textTypesPassanger = _.reduce(
        this.listPrices,
        (memo, item, idx) => {
          let typo = _.find(this.typesPassenger, (types) => {
            return types.value == item.type;
          });

          return (
            memo +
            (item.amount +
              " " +
              (item.amount == 1 ? typo.label : typo.labelp) +
              (this.listPrices.length - 1 > idx ? ", " : ""))
          );
        },
        ""
      );
    },
    loadSettings() {
      HTTP.get("admin/settings")
        .then((res) => {
          this.settings = res.data;

          let ivaEcuador = _.filter(this.settings, (setting) => {
            return setting.name == "iva_ecuador";
          });

          this.IVA = Number(ivaEcuador[0].value);

          let feeBCF = _.filter(this.settings, (setting) => {
            return setting.name == "fee_bcf";
          });

          this.FEED_BCF = Number(feeBCF[0].value);

          let promotions = _.filter(this.settings, (setting) => {
            return setting.name == "promotions";
          });

          this.promotions = promotions[0];

          this.promotions = _.map(this.promotions.array_values, (promotion) => {
            promotion.value =
              (promotion.value / 100) *
              (this.FEED_BCF + this.FEED_BCF * this.IVA);
            return promotion;
          });

          this.promotions = _.filter(this.promotions, (promotion) => {
            return promotion.status == "active";
          });

          this.totalValuePromotions = _.reduce(
            this.promotions,
            (memo, promotion) => {
              return memo + promotion.value;
            },
            0
          );

          if (this.listPrices.length > 0)
            this.calculateTotalValue(this.valorTotal);
        })
        .catch((e) => {
          console.log(e);
        });
    },
  },
  mounted: function() {
    this.reviewPrices();
    this.$emit("isCharged", true);
  },
  created: function() {
    this.loadSettings();
  },
};
</script>
<style>
.card-resumen-summary {
  border-radius: 12px !important;
  color: #3a416f !important;
}

.card-resumen-summary-inside {
  background-color: #fff !important;
  border-radius: 12px !important;
  margin-left: 20px !important;
  margin-right: 20px !important;
  padding: 10px !important;
  margin-bottom: 20px !important;
}

.negrita {
  font-weight: bold !important;
}
</style>

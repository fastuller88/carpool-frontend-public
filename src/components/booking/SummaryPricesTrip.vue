<template>
  <div>
    <v-card class="card-resumen-summary mt-3 mb-2" color="#fff">
      <v-card-title primary-title>
        <!--         <v-flex xs9 class="caja-valores">
          <span class="caption">Pasajes ({{passangers.length}})</span><br /><br />
        </v-flex> -->
        <!--         <v-flex xs3 class="text-xs-right caja-valores">
          <span class="caption">{{$n(valorTotal, 'currency') }}</span><br /><br />
        </v-flex> -->
        <!--         <v-flex xs9 class="caja-valores">
          <span class="caption">Servicio</span><br /><br />
        </v-flex>
 -->
        <v-flex xs8>
          <span class="textpres--text subheading">{{ $t('tickets') }}: {{textTypesPassanger}}
            <!-- <span class="textpres--text caption">(incluido impuestos)</span> -->
          </span>
        </v-flex>
        <v-flex xs4 class="textpres--text text-xs-right caja-valores">
          <span class="textpres--text subheading">{{currency}} {{valorTotal}}</span>
        </v-flex>
        <v-flex xs8 mt-1>
          <span class="textpres--text subheading ">{{ $t('taxes') }}:
          </span>
        </v-flex>
        <v-flex xs4 class="textpres--text text-xs-right caja-valores">
          <v-tooltip bottom max-width="200" color="textpres" v-if="false">
            <span slot="activator" class="highlighted">
              <v-icon size="16" color="textpres">far fa-question-circle</v-icon>
            </span>
            <span class="white--text " v-html="descrptionFee"></span>
          </v-tooltip>
          <span class="textpres--text subheading ">{{currency}} {{fee}}</span>
        </v-flex>
        <v-flex xs12>
        </v-flex> 
        <v-flex xs8 mt-1>
            <span class="textpres--text subheading font-weight-bold">{{ $t('total') }}:
              <!-- <span class="textpres--text caption">(incluido impuestos)</span> -->
            </span>
        </v-flex>
        <v-flex xs4 class="textpres--text text-xs-right caja-valores">
          <span class="textpres--text subheading font-weight-bold">{{currency}} {{valorPagar}}</span>
        </v-flex>
        </v-layout>
      </v-card-title>
    </v-card>
  </div>
</template>
<script>
import moment from 'moment'
import { URLWEB, TOKEN_BCF, HTTP, APP_NAME } from '../../app.config';
import * as _ from 'underscore';
require('../../../static/css/style.css');

export default {
  components: {

  },
  props: ['horario', 'passangers', 'currency', 'method', 'modal'],
  data() {
    return {
      APP_NAME: APP_NAME,
      descrptionFee: 'nada aun',
      settings: null,
      lenguaje: 'es',
      url: 'https://tururuta.com/upload/',
      fee: 0,
      FEED_BCF: 0,
      totalValuePromotions: 0,
      IVA: 0,
      promotions: [],
      feesMethod: null,
      valorTotal: 0,
      listPrices: [],
      textTypesPassanger: '',
      typesPassenger: [{
        value: 'box',
        label: 'Paquete',
        labelp: 'Paquetes'
      }, {
        value: 'folder',
        label: 'Sobre',
        labelp: 'Sobres'
      }, {
        value: 'adult',
        label: this.$t('adult'),
        labelp: this.$t('adultes')
      }, {
        value: 'child',
        label: 'Niño',
        labelp: 'Niños'
      }, {
        value: 'senior',
        label: 'Tercera edad',
        labelp: 'Tercera edad'
      }, {
        value: 'special',
        label: 'Discapacitado',
        labelp: 'Discapacitados'
      }],
    }
  },
  watch: {
    method: function(val) {
      // console.log('metodo')
      // console.log(val)
      let method = _.filter(val.modal_payment, mpy => {
        return mpy.modal == this.modal;
      })
      this.feesMethod = method[0].fees;

      //console.log(this.feesMethod)
      if (this.listPrices.length > 0)
        this.calculateTotalValue(this.valorTotal);


    },
    valorTotal: function(val) {
      if (this.listPrices.length > 0)
        this.calculateTotalValue(val);

    },
    passangers: function() {
      // console.log('change passangers')
      this.reviewPrices();
    }
  },
  computed: {
    arrivalTime() {
      return this.horario.arrival_time.substring(0, 5);
    },
    valorPagar: function() {
      // `this` points to the vm instance
      let valor = parseFloat(this.valorTotal) + parseFloat(this.fee);
      return Number(valor.toFixed(2));
    },
    fechaSalidaConvert: function() {
      //console.log("fecha  "+this.horario.fecha_salida)
      // const fecha = moment(this.horario.fecha_salida).format('DD-MM-YYYY');
      //
      //console.log("fecha  "+this.horario.fecha_salida)

      return moment(this.horario.shortdate, 'YYYY-MM-DD').format('ddd D MMM');
    }
  },
  methods: {
    getTotal() {
      return this.valorPagar;
    },
    calculateTotalValue(val) {

      let totalFeeMethod = 0;

      let setting = [];

      _.each(this.feesMethod, feeM => {
        if (feeM.more) {
          setting = _.filter(this.settings, setting => {
            return setting.name == feeM.more
          });
        } else {
          setting = [];
        }

        let more = setting.length == 1 && feeM.more ? setting[0].value : '0';
        totalFeeMethod = totalFeeMethod + (feeM.value * val + (feeM.value * val * more));

      });

      //console.log("total", totalFeeMethod)
      //console.log(this.FEED_BCF , this.FEED_BCF, this.IVA);

      // let totalServicieBcf = (this.FEED_BCF * val) + ((this.FEED_BCF * val) * this.IVA);

      // console.log("listPrices", this.listPrices[0].type in ['box', 'folder'])

      // console.log(this.listPrices)

      let totalItems = (this.listPrices[0].type == 'box' || this.listPrices[0].type == 'folder') ? 1 : this.passangers.length;

      let totalServicieBcf = val == 0 ? ((this.FEED_BCF + this.FEED_BCF * this.IVA) * totalItems) : (this.FEED_BCF * totalItems + (this.FEED_BCF * totalItems * this.IVA));


      // alert(this.passangers.length * this.FEED_BCF)


      this.fee = (totalServicieBcf + totalFeeMethod).toFixed(2);


      this.descrptionFee = `$${this.fee} incluido impuestos, por el uso de la plataforma. Este valor nos ayuda a que ${APP_NAME} siga siendo genial.`;

      let feeMoreTaxes = this.FEED_BCF + this.FEED_BCF * this.IVA;

      if (this.promotions.length > 0) {
        this.descrptionFee = '';
        this.descrptionFee += _.map(this.promotions, promotion => {
          return `<span class="white--text"> ${promotion.description}. Luego de esta fecha, la aportación por el uso de la plataforma se reestablecerá a $${feeMoreTaxes} incluido impuestos por viajero.</span><br/>`
        });
      }

      this.totalValuePromotions = this.totalValuePromotions * this.passangers.length;

      this.fee = Number(this.fee - this.totalValuePromotions);
      this.fee = Number(this.fee.toFixed(2));


      // this.valorPagar = this.valorPagar.toFixed(2);

      // console.log(this.FEED_BCF, totalServicieBcf, this.IVA, this.totalValuePromotions);

      let subTotal = Number(this.valorPagar - this.fee);
      subTotal = Number(subTotal.toFixed(2));

      this.allVlues = {
        subTotal: subTotal,
        ownFee: parseFloat(totalServicieBcf.toFixed(2)),
        methodFee: parseFloat(totalFeeMethod.toFixed(2)),
        taxes: this.fee,
        total: this.valorPagar
      }

      // console.log("todos los valores", this.allVlues);

      this.$emit("updateTotalToPay", this.allVlues);
      //console.log(this.method)      
    },
    reviewPrices() {
      // console.log('reviewPrices')
      this.textTypesPassanger = '',
        this.listPrices = [];
      // console.log("calculando")
      let typesPrices = this.horario.prices.types[0].types;
      let types = Object.keys(typesPrices);
      let typesValuePrices = Object.keys(typesPrices).map(i => typesPrices[i]);


      _.each(types, (type, index) => {
        let passangerType = _.filter(this.passangers, passanger => {
          // console.log("tipo de pasajero en el summary ", passanger.tipo_pasajero, types[index])
          return passanger.tipo_pasajero == types[index];
        });
        let numberPassangerType = passangerType.length
        let valuePrice = typesValuePrices[index];
        if (numberPassangerType > 0) {
          this.listPrices.push({ "type": types[index], amount: numberPassangerType, price: valuePrice })
        }
      })

      this.valorTotal = _.reduce(this.listPrices, (memo, item, idx) => {
        return memo + (item.price.value * item.amount)
      }, 0);

      // console.log(this.listPrices)

      this.valorTotal = this.valorTotal.toFixed(2)

      // console.log("updateTotalToPay", this.valorTotal)

      this.$emit("updateTotalToPay", this.valorTotal);

      this.textTypesPassanger = _.reduce(this.listPrices, (memo, item, idx) => {

        let typo = _.find(this.typesPassenger, types => { return types.value == item.type });

        return memo + (item.amount + ' ' + (item.amount == 1 ? typo.label : typo.labelp) + (this.listPrices.length - 1 > idx ? ', ' : ''));
      }, '');

      //console.log(this.textTypesPassanger)       

    },
    loadSettings() {
      // HTTP.post('admin/seat/booking', formData)
      HTTP.get('admin/settings')
        .then(res => {
          this.settings = res.data;
          let ivaEcuador = _.filter(this.settings, setting => {
            return setting.name == 'iva_ecuador'
          });
          this.IVA = Number(ivaEcuador[0].value);
          // this.IVA = 0;
          let feeBCF = _.filter(this.settings, setting => {
            return setting.name == 'fee_bcf'
          });

          this.FEED_BCF = Number(feeBCF[0].value);


          let promotions = _.filter(this.settings, setting => {
            return setting.name == 'promotions'
          });

          this.promotions = promotions[0];

          this.promotions = _.map(this.promotions.array_values, promotion => {
            promotion.value = (promotion.value / 100) * (this.FEED_BCF + this.FEED_BCF * this.IVA)
            return promotion
          });

          this.promotions = _.filter(this.promotions, promotion => {
            return promotion.status == 'active'
          });

          this.totalValuePromotions = _.reduce(this.promotions, (memo, promotion) => {
            return memo + promotion.value
          }, 0)


          // this.FEED_BCF = 1.0;
          if (this.listPrices.length > 0)
            this.calculateTotalValue(this.valorTotal)
          // console.log('settings loaded')
        })
        .catch(e => {
          console.log(e)
        })


    }
  },
  mounted: function() {
    this.reviewPrices()
    this.$emit("isCharged", true);
    // console.log(this.method)

  },
  created: function() {
    this.loadSettings();
    moment.locale(this.lenguaje);
  },
};

</script>
<style>
.card-resumen-summary {
  border-radius: 12px ! important;
  /*padding-bottom: 5px ! important;*/
  color: #3a416f ! important;
}

.card-resumen-summary-inside {
  background-color: #fff ! important;
  border-radius: 12px ! important;
  margin-left: 20px ! important;
  margin-right: 20px ! important;
  padding: 10px ! important;
  margin-bottom: 20px ! important;
}

.negrita {
  font-weight: bold ! important;
  ;
}

</style>

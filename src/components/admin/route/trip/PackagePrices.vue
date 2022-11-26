<template>
  <div id="serachSchedule">
    <div>
      <div class="container-xxl">
        <v-btn @click="submit()" color="redintense" dark absolute bottom right fab v-if="$vuetify.breakpoint.smAndDown">
          <v-icon>arrow_forward</v-icon>
        </v-btn>
        <v-container grid-list-md fill-height>
          <v-layout wrap justify-center row fill-height>
            <v-flex xs12>
              <v-slide-y-transition>
                <v-layout wrap justify-center row fill-height>
                  <v-card max-width="580" full-width class="transparent" flat>
                    <v-flex xs12>
                      <div class="text-xs-center subhead">
                        <h1 class="textpres2--text font-weight-bold">Aportación por las encomiendas</h1>
                      </div>
                    </v-flex>
                    <!--                   <v-flex xs12 text-xs-center>
                    <v-progress-circular :size="50" color="greenintense" indeterminate></v-progress-circular>
                  </v-flex>   -->
                    <v-flex xs12 :key="keyPrices" mt-3>
                      <v-layout row wrap class="align-center">
                        <v-flex xs6 v-if="packages.box.total > 0">
                          <h2 class="textpres2--text font-weight-black">Paquetes</h2>
                        </v-flex>
                        <v-flex xs6 v-if="packages.box.total > 0">
                          <PriceComponent min="0" max="30" :more="more" v-model="packages.box.price" currency="$"></PriceComponent>
                        </v-flex>
                        <v-flex xs12 my-2>
                          <!-- <v-divider></v-divider> -->
                        </v-flex>
                        <v-flex xs6 v-if="packages.folder.total > 0">
                          <h2 class="textpres2--text font-weight-black">Sobres</h2>
                        </v-flex>
                        <v-flex xs6 v-if="packages.folder.total > 0">
                          <PriceComponent min="0" max="30" :more="more" v-model="packages.folder.price" currency="$"></PriceComponent>
                        </v-flex>
                        <!--
                        <v-flex xs12 my-3>
                          <v-divider></v-divider>
                        </v-flex>
                        <v-flex xs12 v-if="promotions.length == 0">
                          <span class="textpres3--text">* ${{more}} incluido impuestos, por el uso de la plataforma. Si alguien reserva tu viaje, este valor lo deberás transferir a {{APP_NAME}}.</span>
                        </v-flex>
                        <v-flex xs12>
                          <v-layout row wrap>
                            <v-flex xs12 v-for="promotion in promotions">
                              <span class="textpres3--text">* {{promotion.description}}. Luego de esta fecha, la aportación por uso de plataforma se reestablecerá a ${{FEED_BCF}} incluido impuestos.
                              </span>
                            </v-flex>
                          </v-layout>
                        </v-flex>
                        -->
                        <v-flex xs12 text-xs-center hidden-sm-and-down mt-5>
                          <v-btn dark color="btn-pri" @click="submit()">Continuar</v-btn>
                        </v-flex>
                      </v-layout>
                    </v-flex>
                  </v-card>
                </v-layout>
              </v-slide-y-transition>
            </v-flex>
          </v-layout>
        </v-container>
      </div>
    </div>
  </div>
</template>
<script>
import PriceComponent from '../../../myComponents/PriceComponent'
import axios from 'axios';
require('../../../../../static/css/style.css')
import * as _ from 'underscore';
import {
  HTTP,
  APP_NAME
} from '../../../../app.config';
import store from '../../../../store'

export default {
  name: 'prices-trip',
  components: {
    PriceComponent
  },
  data() {
    return {
      APP_NAME,
      promotions: [],
      more: 0,
      IVA: 0,
      less: 0,
      FEED_BCF: 0,
      keyPrices: 700,
      packages: { box: { total: 0, price: 1 }, folder: { total: 0, price: 1 } },
      COMPANY_DOMAIN: '/' + localStorage.getItem('domain'),

    }
  },
  filters: {

  },
  computed: {

  },
  beforeRouteEnter(to, from, next) {

    if (from.name !== 'modal-payment-packages' && from.name !== 'modal-booking' && from.name !== 'packages') {
      localStorage.setItem("route", {});
      next('/' + localStorage.getItem('domain') + '/admin/routes/new/departure')
    } else {
      next()
    }

  },
  watch: {
    'packages.box.price'(val) {
      // console.log(val)
      this.route.packages.box.price = val;
      localStorage.setItem("route", JSON.stringify(this.route));
    },
    'packages.folder.price'(val) {
      // console.log(val)
      this.route.packages.folder.price = val;
      localStorage.setItem("route", JSON.stringify(this.route));
    }

  },
  created() {


  },
  mounted() {
    this.route = JSON.parse(localStorage.getItem('route'));
    this.packages = this.route.packages;
    this.getFee();



  },
  methods: {
    submit(val) {
      this.$router.push(this.COMPANY_DOMAIN + '/admin/routes/new/modal-booking')
    },
    getFee() {
      HTTP.get('admin/settings')
        .then(res => {
          let settings = res.data;
          let ivaEcuador = _.filter(settings, setting => {
            return setting.name == 'iva_ecuador'
          });
          this.IVA = ivaEcuador[0].value;
          let feeBCF = _.filter(settings, setting => {
            return setting.name == 'fee_bcf'
          });
          this.FEED_BCF = Number(feeBCF[0].value);
          this.more = this.FEED_BCF + (this.FEED_BCF * this.IVA);
          // console.log('settings loaded')

          this.FEED_BCF = this.more;

          let promotions = _.filter(settings, setting => {
            return setting.name == 'promotions'
          });
          this.promotions = promotions[0];

          this.promotions = _.map(this.promotions.array_values, promotion => {
            promotion.value = (promotion.value / 100) * this.more
            return promotion
          });

          this.promotions = _.filter(this.promotions, promotion => {
            return promotion.status == 'active'
          });

          let totalValuePromotions = _.reduce(this.promotions, (memo, promotion) => {
            return memo + promotion.value
          }, 0)

          this.more = this.more - totalValuePromotions;
          this.less = totalValuePromotions;

          // console.log(this.promotions) 

        })
        .catch(e => {
          console.log(e)
        })
    },


  }
};

</script>
<style>
/*.theme--light.v-icon {
  color: #a1a9c3 ! important;
}
*/
.v-menu__content {
  z-index: 99999 ! important;
}




.v-input__prepend-inner {
  margin-top: 12px ! important;
}

.ap-input:hover {
  border: 1px solid #fff ! important;
}

.ap-input {
  border: 1px solid #fff ! important;
  border-radius: 8px ! important;
  background-color: #f1f2f6 ! important;
  height: 64px ! important;
}

</style>

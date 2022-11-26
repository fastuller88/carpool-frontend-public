<template>
  <div id="serachSchedule">
    <div>
      <div class="container-xxl">
        <v-container grid-list-md fill-height>
          <v-layout wrap justify-center row fill-height>
            <v-flex xs12>
              <v-slide-y-transition>
                <v-layout wrap justify-center row fill-height align-center>
                  <v-flex xs12 text-center>
                    <v-layout row wrap justify-center row fill-height align-center>
                      <v-card max-width="580" class="transparent" flat>
                        <v-flex xs12 class="text-xs-center subhead mb-2">
                          <h1 class="textpres2--text font-weight-bold">¿Como te gustaría que tus pasajeros colaboren con el viaje?</h1>
                          <v-flex xs12 text-xs-center mt-3>
                            <v-btn round block style="height:52px" class="button-secondary greenintense--text" @click="submit('money')">Con dinero</v-btn>
                          </v-flex>
                          <v-flex xs12 text-xs-center>
                            <v-btn round block style="height:52px" class="button-secondary" @click="submit('free')">Con la voluntad del pasajero</v-btn>
                          </v-flex>
                        </v-flex>
                        <!--                         <v-flex xs12 class="py-2">
                          <p class="headline textpres2--text font-weight-bold">Dinero por el asiento</p>
                          <v-btn-toggle style="height=70px" v-model="modalPayment.money" mandatory>
                            <v-btn flat>
                              <v-icon color="gris" size="70">money_off</v-icon>
                            </v-btn>
                            <v-btn flat style="height=70px">
                              <v-icon color="greealg" size="70">attach_money</v-icon>
                            </v-btn>
                          </v-btn-toggle>
                        </v-flex> -->
                        <!--                         <v-flex xs12 v-show="modalPayment.money == 0" mt-3>
                          <v-layout row wrap>
                            <v-flex xs12 class="py-2">
                              <v-layout row wrap>
                                <v-flex xs12>
                                  <p class="headline textpres2--text font-weight-bold" multiple>Gasolina</p>
                                </v-flex>
                                <v-flex xs12>
                                  <v-btn-toggle v-model="modalPayment.oil" mandatory>
                                    <v-btn flat>
                                      <v-icon color="gris" size="55" class="px-3">fas fa-times</v-icon>
                                    </v-btn>
                                    <v-btn flat>
                                      <v-icon color="greealg" size="55">fas fa-oil-can</v-icon>
                                    </v-btn>
                                  </v-btn-toggle>
                                </v-flex>
                              </v-layout>
                            </v-flex>
                            <v-flex xs12 mt-3>
                              <v-layout row wrap>
                                <v-flex xs12>
                                  <p class="headline textpres2--text font-weight-bold" multiple>Comida</p>
                                </v-flex>
                                <v-flex xs12>
                                  <v-btn-toggle v-model="modalPayment.snacks" mandatory>
                                    <v-btn flat>
                                      <v-icon color="gris" size="55" class="px-3">fas fa-times</v-icon>
                                    </v-btn>
                                    <v-btn flat>
                                      <v-icon color="greealg" size="53" class="px-2">fas fa-hamburger</v-icon>
                                    </v-btn>
                                  </v-btn-toggle>
                                </v-flex>
                              </v-layout>
                            </v-flex>
                            <v-flex xs12 mt-3>
                              <v-layout row wrap>
                                <v-flex xs12>
                                  <p class="headline textpres2--text font-weight-bold" multiple>Cultura</p>
                                </v-flex>
                                <v-flex xs12>
                                  <v-btn-toggle v-model="modalPayment.culture" mandatory>
                                    <v-btn flat>
                                      <v-icon color="gris" size="55" class="px-3">fas fa-times</v-icon>
                                    </v-btn>
                                    <v-btn flat>
                                      <v-icon color="greealg" size="53" class="px-2">fas fa-book</v-icon>
                                      <v-icon color="greealg" size="58" class="px-2">fas fa-compact-disc</v-icon>
                                    </v-btn>
                                  </v-btn-toggle>
                                </v-flex>
                              </v-layout>
                            </v-flex>
                            <v-flex xs12 class="py-2" mt-3>
                              <v-layout row wrap>
                                <v-flex xs12>
                                  <p class="headline textpres2--text font-weight-bold" multiple>Conversación</p>
                                </v-flex>
                                <v-flex xs12>
                                  <v-btn-toggle v-model="modalPayment.conversation" mandatory>
                                    <v-btn flat>
                                      <v-icon color="greealg" size="60" class="px-1">fas fa-comment</v-icon>
                                    </v-btn>
                                    <v-btn flat>
                                      <v-icon color="greealg" size="60">fas fa-comments</v-icon>
                                    </v-btn>
                                  </v-btn-toggle>
                                </v-flex>
                              </v-layout>
                            </v-flex>
                          </v-layout>
                        </v-flex> -->
                        <!--                         <v-flex xs12 text-xs-center hidden-sm-and-down>
                          <v-btn dark color="btn-pri" @click="submit()">Continuar</v-btn>
                        </v-flex> -->
                      </v-card>
                    </v-layout>
                  </v-flex>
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
import axios from 'axios';
require('../../../../../static/css/style.css')
import * as _ from 'underscore';

export default {
  name: 'modal-payment',
  components: {
  },
  data() {
    return {
      modalPayment: {
        money: 0,
        oil: 0,
        snacks: 0,
        culture: 0
      },
      conversation: 0,
      keyModalPayment: 500,
      routeOrder: {},
      COMPANY_DOMAIN: '/' + localStorage.getItem('domain'),
      route: {
        stopover: [{
          search: {},
          meeting: {}
        }]
      },
      isVisibleAddStopOvers: false,
      schedules: [],
      isTour: false
    }
  },
  filters: {

  },
  computed: {

  },
  beforeRouteEnter(to, from, next) {

    if (from.name !== 'seats' && from.name !== 'prices' && from.name !== 'modal-booking' && from.name !== 'packages') {
      localStorage.setItem("route", {});
      next('/' + localStorage.getItem('domain') + '/admin/routes/new/departure')
    } else {
      next()
    }

  },
  watch: {
    // 'modalPayment.money'(val) {
    //   this.route.modalPayment.money = val;
    //   localStorage.setItem("route", JSON.stringify(this.route));
    // },
    // 'modalPayment.oil'(val) {
    //   this.route.modalPayment.oil = val;
    //   localStorage.setItem("route", JSON.stringify(this.route));
    // },
    // 'modalPayment.snacks'(val) {
    //   this.route.modalPayment.snacks = val;
    //   localStorage.setItem("route", JSON.stringify(this.route));
    // },
    // 'modalPayment.culture'(val) {
    //   this.route.modalPayment.culture = val;
    //   localStorage.setItem("route", JSON.stringify(this.route));
    // },
    // 'modalPayment.conversation'(val) {
    //   this.route.modalPayment.conversation = val;
    //   localStorage.setItem("route", JSON.stringify(this.route));
    // }
  },
  created() {


  },
  mounted() {
    this.route = JSON.parse(localStorage.getItem('route'));
    // this.modalPayment = this.route.modalPayment;
    // this.keyModalPayment++
  },
  methods: {
    // submit(val) {
    //   this.$router.push(this.COMPANY_DOMAIN + '/admin/routes/new/prices')
    // },
    submit(val) {

      if (val == 'money') {
        this.route.money = true;
        localStorage.setItem("route", JSON.stringify(this.route));
        this.$router.push(this.COMPANY_DOMAIN + '/admin/routes/new/prices')
      } else {
        this.route.money = false;
        localStorage.setItem("route", JSON.stringify(this.route));
        if (this.route.modalTour == 'passangers-packages') {
          this.$router.push(this.COMPANY_DOMAIN + '/admin/routes/new/packages')
        } else {
          this.$router.push(this.COMPANY_DOMAIN + '/admin/routes/new/modal-booking')
        }
      }
      // console.log(this.route.money)
      // this.$router.push(this.COMPANY_DOMAIN + '/admin/routes/new/modal-payment')

    },
  }
};

</script>
<style scoped>
.theme--light.v-btn-toggle {
  height: 70px ! important;
}

/*.v-btn-toggle .v-btn:first-child {
  height: 70px! important; 
}*/
.theme--light.v-btn-toggle .v-btn {
  height: 70px ! important;
}

</style>

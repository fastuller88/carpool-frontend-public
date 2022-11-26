<template>
  <div>
    <v-flex xs12 sm12 md12 lg11 xl11>
      <el-alert v-if="!choosePayment" :closable="false" :title="$t('no-payment-method')" type="error">
      </el-alert>
      <v-expansion-panel class="elevation-0" v-model="mehtodsPayment.active">
        <v-expansion-panel-content v-if="showIfExistMethod('paymentezbcopacifico')">
          <template v-slot:actions>
            <v-icon color="teal"></v-icon>
          </template>
          <template v-slot:header>
            <v-layout row wrap align-center justify-left>
              <div class="pa-0 ma-0">
                <v-checkbox v-model="mehtodsPayment[getIndexMehtod('paymentezbcopacifico')].active" color="primary" single-line hide-details class="ma-0 pa-0">
                </v-checkbox>
              </div>
              <!-- ================ DEFAULT ===================================== -->
              <div>
                <img height="17px" src="../../../static/img/icons/visa.png"></img>
                <img height="20px" class="ml-2" src="../../../static/img/icons/mastercard.png"></img>
              </div>
            </v-layout>
          </template>
          <v-card>
            <!-- ================ DEFAULT ===================================== -->
            <div>
              <el-form :model="data" :rules="rulesDefault" :ref="mehtodsPayment[getIndexMehtod('paymentezbcopacifico')].value">
                <v-layout row wrap>
                  <v-flex xs12 sm6 md6 lg6 pr-3 xl6>
                    <span class="body-1 textpres2--text">{{ $t('card-name') }}</span>
                    <el-form-item prop="nombre">
                      <el-input v-model="data.nombre" style="width=100%" clearable>
                      </el-input>
                    </el-form-item>
                  </v-flex>
                  <v-flex xs12 sm6 md6 lg6 pr-3>
                    <span class="body-1 textpres2--text">{{ $t('card-last-name') }}</span>
                    <el-form-item prop="apellido">
                      <el-input v-model="data.apellido" clearable>
                      </el-input>
                    </el-form-item>
                  </v-flex>
                  <v-flex xs12 sm6 md6 lg6 pr-3 xl6>
                    <span class="body-1 textpres2--text">{{ $t('card-number') }}</span>
                    <el-form-item prop="numeroTarjeta">
                      <el-input v-model.number="data.numeroTarjeta" clearable>
                      </el-input>
                    </el-form-item>
                  </v-flex>
                  <v-flex md2>
                    <span class="body-1 textpres2--text">{{ $t('card-expire') }}</span>
                    <el-form-item prop="date">
                      <el-input placeholder="12/24" v-mask="'##/##'" v-model.number="data.date">
                      </el-input>
                    </el-form-item>
                  </v-flex>
                  <v-flex md2>
                    <span class="body-1 textpres2--text">CVV</span>
                    <el-form-item prop="cvv">
                      <el-input v-model.number="data.cvv">
                      </el-input>
                    </el-form-item>
                  </v-flex>
                  <v-flex xs6></v-flex>
                </v-layout>
              </el-form>
            </div>
          </v-card>
        </v-expansion-panel-content>
        <v-expansion-panel-content v-if="showIfExistMethod('cacpeg')">
          <template v-slot:actions>
            <v-icon color="teal"></v-icon>
          </template>
          <template v-slot:header>
            <v-layout row wrap align-center justify-left>
              <div class="pa-0 ma-0">
                <v-checkbox v-model="mehtodsPayment[getIndexMehtod('cacpeg')].active" color="primary" single-line hide-details class="ma-0 pa-0">
                </v-checkbox>
              </div>
              <!-- ================ CACPEG ===================================== -->
              <div class="title font-weight-bold">
                <img height="39px" class="ml-2" src="../../../static/img/icons/cacpeg.png"></img>
              </div>
            </v-layout>
          </template>
          <v-card>
            <!-- ================ CACPEG ===================================== -->
            <div>
              <el-form :model="dataCacpeg" :rules="rulesCacpeg" :ref="mehtodsPayment[getIndexMehtod('cacpeg')].value">
                <v-layout row wrap>
                  <v-flex xs12 sm6 md6 lg6 pr-3 xl6>
                    <span class="body-1 textpres2--text">{{ $t('card-name') }}</span>
                    <el-form-item prop="name">
                      <el-input v-model="dataCacpeg.name" clearable>
                      </el-input>
                    </el-form-item>
                  </v-flex>
                  <v-flex md3>
                    <span class="body-1 textpres2--text">{{ $t('code') }}</span>
                    <v-layout row wrap>
                      <v-flex xs6 pr-2>
                        <el-form-item prop="code">
                          <el-input placeholder="code" v-model.number="dataCacpeg.code">
                          </el-input>
                        </el-form-item>
                      </v-flex>
                    </v-layout>
                  </v-flex>
                </v-layout>
              </el-form>
            </div>
          </v-card>
        </v-expansion-panel-content>
        <v-expansion-panel-content v-if="showIfExistMethod('jazuay')">
          <template v-slot:actions>
            <v-icon color="teal"></v-icon>
          </template>
          <template v-slot:header>
            <v-layout row wrap align-center justify-left>
              <div class="pa-0 ma-0">
                <v-checkbox v-model="mehtodsPayment[getIndexMehtod('jazuay')].active" color="primary" single-line hide-details class="ma-0 pa-0">
                </v-checkbox>
              </div>
              <!-- ================ CACPEG ===================================== -->
              <div class="title font-weight-bold">
                <img height="39px" class="ml-2" src="../../../static/img/icons/jazuay.png"></img>
              </div>
            </v-layout>
          </template>
          <v-card>
            <!-- ================ JAZUAY ===================================== -->
            <div>
              <el-form :model="dataJAzuay" :rules="rulesJAzuay" :ref="mehtodsPayment[getIndexMehtod('jazuay')].value">
                <v-layout row wrap>
                  <v-flex md3>
                    <span class="body-1 textpres2--text">{{ $t('code') }}</span>
                    <v-layout row wrap>
                      <v-flex xs6 pr-2>
                        <el-form-item prop="code">
                          <el-input placeholder="code" v-model.number="dataJAzuay.code">
                          </el-input>
                        </el-form-item>
                      </v-flex>
                    </v-layout>
                  </v-flex>
                </v-layout>
              </el-form>
            </div>
          </v-card>
        </v-expansion-panel-content>
      </v-expansion-panel>
    </v-flex>
  </div>
</template>
<script>
import * as _ from 'underscore';
import { HTTP, TOKEN_BCF } from "../../app.config";
export default {

  props: {
    valorTotal: { default: 0, type: Number },
    data: { default: {}, type: Object },
    payments: { default: {}, type: Array }
  },
  data() {
    return {
      choosePayment: true,
      activeMethod: null,
      mehtodsPayment: [],
      dataJAzuay: {
        code: '',
      },
      rulesJAzuay: {
        code: [
          { required: true, message: 'Requerido', trigger: ['blur', 'change'] },
          { type: 'number', message: 'Ingrese números' }
        ],
      },
      dataCacpeg: {
        name: '',
        code: '',
      },
      rulesCacpeg: {
        name: [
          { required: true, message: 'Requerido', trigger: ['blur', 'change'] },
          { min: 3, max: 50, message: 'Tamaño máximo 50 caracteres', trigger: ['blur', 'change'] }
        ],
        code: [
          { required: true, message: 'Requerido', trigger: ['blur', 'change'] },
          { type: 'number', message: 'Ingrese números' }
        ],
      },
      isComponentValid: false,
      rulesDefault: {
        nombre: [
          { required: true, message: 'Requerido', trigger: ['blur', 'change'] },
          { min: 3, max: 50, message: 'Tamaño máximo 50 caracteres', trigger: ['blur', 'change'] }
        ],
        apellido: [
          { required: true, message: 'Requerido', trigger: ['blur', 'change'] },
          { min: 3, max: 50, message: 'Tamaño máximo 50 caracteres', trigger: ['blur', 'change'] }
        ],
        numeroTarjeta: [
          { required: true, message: 'Requerido', trigger: ['blur', 'change'] },
          { type: 'number', message: 'Ingrese números' }
        ],
        date: [
          { required: true, message: 'Requerido', trigger: ['blur', 'change'] },
          { type: 'number', message: 'Ingrese números' },
        ],
        cvv: [
          { required: true, message: 'Requerido', trigger: ['blur', 'change'] },
          { type: 'number', message: 'Ingrese números' },
        ],
      },
    }
  },
  watch: {
    "mehtodsPayment.active": function(val) {
      this.activeMethod = null;
      _.each(this.mehtodsPayment, (p, index) => {
        if (index != val)
          p.active = false;
        else {
          p.active = true;
          this.activeMethod = index;
          this.choosePayment = true;
          this.$emit("changeMethod", p);

        }

      })
    },
  },
  methods: {
    getIndexMehtod(val) {
      let methodFounded = _.filter(this.mehtodsPayment, method => {
        return method.value == val;
      });
      return methodFounded[0].index;
    },
    showIfExistMethod(val) {
      let methodFounded = _.filter(this.mehtodsPayment, method => {
        return method.value == val;
      });
      return methodFounded.length == 1;
    },
    hanlderChangeChk(item) {
      //console.log(item)
    },
    validPayment() {
      let whatForm = this.activeMethod !== null ? this.mehtodsPayment[this.activeMethod].value : null;
      console.log(this.activeMethod)
      return new Promise((resolve, reject) => {
        if (whatForm) {
          this.$refs[whatForm].validate((valid) => {
            resolve(valid);
          });
          this.choosePayment = true;

        } else {
          this.choosePayment = false;
          resolve(false);

        }

      });

    }
  },
  mounted() {
    console.log(this.mehtodsPayment)

  },
  created() {
    this.mehtodsPayment = _.map(this.payments, (paym, index) => {
      // const parsePay
      paym.active = false;
      paym.index = index;
      return paym;
    });
  }
};

</script>
<style>
.v-expansion-panel__header {
  padding: 12px 0px ! important;
}

</style>

<template>
  <div>
    <v-card  width="100%" class="card-resumen-summary px-3 mb-1" transition="slide-y-transition">
      <el-form :model="data" :rules="rulesMain" ref="passMain" v-if="isMain">
        <v-layout row wrap pb-3>
          <v-flex xs12 md12 mb-3>
            <br />
            <span class="body-2 textpres--text" v-if="!isMain">
              <v-icon small color="textpres">person</v-icon> {{$t('pasanger-other')}}
            </span>
            <span class="body-2 textpres--text" v-if="isMain">
              <v-icon small color="textpres">person</v-icon> {{type == 'passanger' ? $t('pasanger-main'): 'Envía'}} 
            </span>
          </v-flex>
          <v-flex xs12 md6 pr-3>
            <!-- <h4 class="textpres--text">{{$t('pasanger-name')}}</h4> -->
            <span class="textpres--text">{{data.nombre}}</span><br/>
            <span class="textpres--text">{{data.identifiacion}}</span>

<!--             <el-form-item prop="nombre">
              <el-input v-model="data.nombre" clearable :disabled="true">
              </el-input>
            </el-form-item> -->
          </v-flex>
<!--           <v-flex xs12 md6 pr-3>
            <span class="body-1 textpres--text">{{$t('pasanger-last-name')}}</span>
            <el-form-item prop="apellido">
              <el-input v-model="data.apellido" clearable :disabled="true">
              </el-input>
            </el-form-item>
          </v-flex> -->
<!--           <v-flex xs12 md6 pr-3>
            <span class="body-1 textpres--text">{{$t('pasanger-indetity-type')}}</span>
            <el-form-item prop="tipo_identificacion">
              <el-select v-model="data.tipo_identificacion" placeholder="" style="width:100%; margin-top:2px" :disabled="true">
                <el-option v-for="item in options" :key="item.alpha3Code" :label="item.label" :value="item.value">
                </el-option>
              </el-select>
            </el-form-item>
          </v-flex> -->
<!--           <v-flex xs12 md6 pr-3>
            <v-flex xs12>
              <h4 class="textpres--text">{{$t('pasanger-indetity-number')}}</h4>
               <span class="body-1 textpres3--text">{{data.identifiacion}}</span>
            </v-flex> -->
<!--             <el-form-item prop="identifiacion">
              <el-input v-model="data.identifiacion" clearable :disabled="true">
              </el-input>
            </el-form-item> -->
<!--           </v-flex> -->
<!--           <v-flex xs12 md6 pr-3>
            <v-flex xs12><span class="body-1 textpres--text">{{$t('pasanger-email')}}</span></v-flex>
            <el-form-item prop="email">
              <el-input v-model="data.email" clearable :disabled="true">
              </el-input>
            </el-form-item>
          </v-flex> -->
          <!--       <v-flex xs12 md6 pr-3>
        <span class="body-1 textpres--text">Tipo pasajero</span>
        <el-form-item prop="types_passenger">
          <el-select v-model="data.tipo_pasajero" placeholder="" style="width:100%; margin-top:2px">
            <el-option v-for="item in types_passenger" :key="item.alpha3Code" :label="item.label" :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
      </v-flex> -->
        </v-layout>
      </el-form>
      <el-form :model="data" :rules="rulesOther" ref="passOther" v-else>
        <v-layout row wrap>
          <v-flex xs12 md12 mb-3>
            <br />
            <h4 class="textpres--text" v-if="!isMain">
              <v-icon small color="textpres">person</v-icon> {{$t('pasanger-other')}} adicional
            </h4>
            <span class="body-2 textpres--text" v-if="isMain">
              <v-icon small color="textpres">person</v-icon> {{$t('pasanger-main')}}
            </span>
          </v-flex>
          <v-flex xs12 md6 pr-3>
            <span class="body-1 textpres--text">{{$t('pasanger-name')}}</span>
            <el-form-item prop="nombre">
              <el-input v-model="data.nombre" clearable>
              </el-input>
            </el-form-item>
          </v-flex>
<!--           <v-flex xs12 md6 pr-3>
            <span class="body-1 textpres--text">{{$t('pasanger-last-name')}}</span>
            <el-form-item prop="apellido">
              <el-input v-model="data.apellido" clearable>
              </el-input>
            </el-form-item>
          </v-flex> -->
<!--           <v-flex xs12 md6 pr-3>
            <span class="body-1 textpres--text">{{$t('pasanger-indetity-type')}}</span>
            <el-form-item prop="tipo_identificacion">
              <el-select v-model="data.tipo_identificacion" placeholder="" style="width:100%; margin-top:2px">
                <el-option v-for="item in options" :key="item.alpha3Code" :label="item.label" :value="item.value">
                </el-option>
              </el-select>
            </el-form-item>
          </v-flex> -->
          <v-flex xs12 md6 pr-3>
            <v-flex xs12><span class="body-1 textpres--text">{{$t('pasanger-indetity-number')}}</span></v-flex>
            <el-form-item prop="identifiacion">
              <el-input v-model="data.identifiacion" clearable>
              </el-input>
            </el-form-item>
          </v-flex>
          <!--       <v-flex xs12 md6 pr-3>
        <span class="body-1 textpres--text">Tipo pasajero</span>
        <el-form-item prop="types_passenger">
          <el-select v-model="data.tipo_pasajero" placeholder="" style="width:100%; margin-top:2px">
            <el-option v-for="item in types_passenger" :key="item.alpha3Code" :label="item.label" :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
      </v-flex> -->
        </v-layout>
      </el-form>
    </v-card>
  </div>
</template>
<script>
//import axios from 'axios';

export default {
  props: {
    isMain: { default: false, type: Boolean },
    data: { type: Object },
    type: { type: String, default: 'passanger' },
  },
  data() {
    return {
      isComponentValid: false,
      nombre: '',
      rules2: {
        required: value => !!value || this.$t('required'),
        listRequired: value => {
          return value.name ? true : this.$t('required');
        }
      },

      rulesMain: {
        nombre: [
          { required: true, message: this.$t('required'), trigger: ['blur', 'change'] },
          { max: 50, message: this.$t('max-50'), trigger: ['blur', 'change'] }
        ],
        apellido: [
          { required: true, message: this.$t('required'), trigger: ['blur', 'change'] },
          { max: 50, message: this.$t('max-50'), trigger: ['blur', 'change'] }
        ],
        email: [
          { required: true, message: this.$t('required'), trigger: ['blur', 'change'] },
          { type: 'email', message: this.$t('error-email'), trigger: ['blur', 'change'] }
        ],
        pais: [
          // { required: true, message: this.$t('required'), trigger: 'blur, change' }
        ],
        identifiacion: [
          { required: true, message: this.$t('required'), trigger: ['blur', 'change'] }
        ],
        tipo_identificacion: [
          { required: true, message: this.$t('required'), trigger: ['blur, change'] }
        ],

      },
      rulesOther: {
        nombre: [
          { required: true, message: this.$t('required'), trigger: ['blur', 'change'] },
          { max: 50, message: this.$t('max-50'), trigger: ['blur', 'change'] }
        ],
        apellido: [
          { required: true, message: this.$t('required'), trigger: ['blur', 'change'] },
          { max: 50, message: this.$t('max-50'), trigger: ['blur', 'change'] }
        ],
        pais: [
          // { required: true, message: 'Requerido', trigger: 'blur, change' }
        ],
        identifiacion: [
          { required: true, message: this.$t('required'), trigger: ['blur', 'change'] }
        ],
        tipo_identificacion: [
          { required: true, message: this.$t('required'), trigger: ['blur, change'] }
        ],

      },
      options: [{
        value: 'CI',
        label: this.$t('identity-card')
      }, {
        value: 'Pasaporte',
        label: this.$t('passport')
      }, {
        value: 'Otros',
        label: this.$t('others')
      }],
      types_passenger: [{
        value: 'adult',
        label: 'Adulto'
      }, {
        value: 'child',
        label: 'Niño'
      }, {
        value: 'senior',
        label: 'Tercera edad'
      }, {
        value: 'special',
        label: 'Discapacitado'
      }],
      value: '',
      countries: [],
      loading: false,
    }
  },
  // watch: {
  //   "data.nombre": function(val) {
  //     this.submitForm();
  //     this.data.valid = this.isComponentValid

  //   },
  //   "data.apellido": function(val) {
  //     this.submitForm();
  //     this.data.valid = this.isComponentValid
  //   },
  //   "data.email": function(val) {
  //     this.submitForm();
  //     this.data.valid = this.isComponentValid
  //   },
  //   "data.tipo_identificacion": function(val) {
  //     this.submitForm();
  //     this.data.valid = this.isComponentValid
  //   },
  //   "data.tipo_pasajero": function(val) {
  //     this.submitForm();
  //     this.data.valid = this.isComponentValid
  //     this.$emit("updatePassanger", true);
  //   }

  // },
  methods: {
    valid() {
      return new Promise((resolve, reject) => {
        let whatForm = this.isMain ? 'passMain' : 'passOther';
        this.$refs[whatForm].validate((valid) => {
          resolve(valid);
        });
      });
    },
    remoteMethod(query) {
      var vm = this;
      if (query !== '') {
        this.loading = true;

        // axios.get('https://restcountries.eu/rest/v2/name/' + query)
        //   .then(function(response) {
        //     vm.loading = false;
        //     vm.countries = response.data
        //     console.log(response);
        //   })
        //   .catch(function(error) {
        //     console.log(error);
        //   });

      } else {
        this.options4 = [];
      }
    }
  },
  mounted() {
    //this.submitForm();
  }
};

</script>
<style>
.el-scrollbar__view {
  font-family: 'Roboto', sans-serif !important;
  font-size: 14px !important;
  font-weight: 400 ! important;
  ;
}

.el-select-dropdown__empty {
  font-family: 'Roboto', sans-serif !important;
  font-size: 14px !important;
  font-weight: 400 ! important;
  ;
}


.el-input__inner {
  border: 1px solid #fff ! important;
  ;
  border-radius: 8px ! important;
  background-color: #f1f2f6 ! important;
}

.el-form-item.is-success .el-input__inner,
.el-form-item.is-success .el-input__inner:focus,
.el-form-item.is-success .el-textarea__inner,
.el-form-item.is-success .el-textarea__inner:focus {
  border: 1px solid #fff ! important;
  ;
}

el-form-item.is-success .el-input__inner,
.el-form-item.is-success .el-input__inner:focus,
.el-form-item.is-success .el-textarea__inner,
.el-form-item.is-success .el-textarea__inner:focus {
  border-color: #425486 ! important;
}

.el-form-item.is-error .el-input__inner,
.el-form-item.is-error .el-input__inner:focus,
.el-form-item.is-error .el-textarea__inner,
.el-form-item.is-error .el-textarea__inner:focus,
.el-message-box__input input.invalid,
.el-message-box__input input.invalid:focus {
  border-color: #df1b0a ! important;
  background-color: #fff2f1 ! important;
  color: #425486 ! important;
}

</style>

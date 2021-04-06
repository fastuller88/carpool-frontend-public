<template>
  <div >
  <div id="reset" class="my-3" style="max-width: 700px; margin: auto;">
    <div class="text-xs-center mb-2">
      <h1 class="textpres2--text font-weight-bold">Restablecer contraseña</h1>
    </div>
    <v-card full-width flat>
      <v-form v-model="valid" ref="form" lazy-validation>
        <v-container fluid grid-list-md style="max-width: 700px;" >
          <v-layout justify-center row wrap>
            <v-flex xs12 sm12>
              <v-text-field validate-on-blur outline single-line label="Contraseña" v-model="registro.clave" :rules="[rules.required, rules.clave]" :append-icon="e1 ? 'visibility' : 'visibility_off'" hint="Mínimo 8 caracteres" :append-icon-cb="() => (e1 = !e1)" :type="e1 ? 'password' : 'text'" :counter="16"></v-text-field>
            </v-flex>
            <v-flex xs12 sm12>
              <v-text-field  validate-on-blur outline single-line label="Repetir contraseña" v-model="registro.clave_repetir" :rules="[rules.required, rules.clave, rules.clave_repetir]" :append-icon="e2 ? 'visibility' : 'visibility_off'" hint="Mínimo 8 caracteres" :append-icon-cb="() => (e2 = !e2)" :type="e2 ? 'password' : 'text'" :counter="16"></v-text-field>
            </v-flex>
            <v-flex xs12>
              <v-alert outline class="ma-3 text-xs-center" color="error" icon="warning" value="true" v-if="error" transition="scale-transition">
                {{mensaje}}
              </v-alert>
            </v-flex>
            <v-flex class="text-xs-left" xs12>
              <v-btn large block color="btn-pri" dark @click="submit">
                Enviar
              </v-btn>
            </v-flex>
            <v-flex class="text-xs-center" xs12 mt-2>
              <router-link to="/account/login" active-class="active">
                <h3 class="priamry--text">
                    Ir al inicio
                  </h3>
              </router-link>
            </v-flex>
          </v-layout>
        </v-container>
      </v-form>
    </v-card>
    <v-layout row justify-center>
      <v-dialog persistent v-model="dialog" max-width="290">
        <v-card>
          <v-card-title class="textpres2--text"><h2>Contraseña restablecida con éxito</h2></v-card-title>
          <v-card-text  class="textpres2--text"><h4>Ingresa a {{APP_NAME}} con tu nueva contraseña</h4></v-card-text>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn color="primary" flat="flat" @click.native="$router.replace('/account/login')">Aceptar</v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-layout>
  </div>
</div>
</template>
<script>
import axios from 'axios';
import { HTTP, APP_NAME } from '../../app.config';
import Logo from "../../../static/img/icons/tururutaUnbox.vue"

export default {
  components: {
    Logo,
  },  
  data() {
    return {
      APP_NAME: APP_NAME,
      dialog: false,
      e1: true,
      e2: true,
      token: null,
      error: false,
      email_existe: true,
      validacion_email: false,
      valid: true,
      registro: {
        clave_repetir: ''
      },

      error: null,
      errors: [],
      mensaje: '',
      rules: {
        required: (value) => !!value || 'Requerido',
        email: (value) => {
          const pattern = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
          return pattern.test(value) || 'Correo electrónico inválido'
        },
        clave: (v) => v && v.length >= 8 && v.length <= 16 || 'Tamaño mínimo 8 y máximo 16 caracteres',
        clave_repetir: (v) => v && v == this.registro.clave || 'Las contraseñas no son inguales',
      }
    }
  },
  computed: {
    uppercase() {
      return this.registro.nombre.toUpperCase()
    }
  },
  methods: {
    submit() {
      if (this.$refs.form.validate()) {
        const formData = {
          password: this.registro.clave_repetir,
          token: this.token,
          isNew: false,
        }
        HTTP.post('/user/auth/reset', formData)
          .then(response => {
            this.mensaje = response.data.message;
            if (response.data.message === "ok") {
              this.mensaje = response.data.message;
              this.error = false;
              this.dialog = true;
            } else {
              this.error = true;
            }
          })
          .catch(e => {
            console.log(this.errors)
            this.validacion_email = false;
          })


      }
    },
    clear() {
      this.$refs.form.reset();
      this.error = false;
    }
  },
  created() {
    this.token = this.$route.query.token;
  }
};

</script>
<style scoped>
.header2 {
  /*background-image:linear-gradient(to bottom right,#7753eb,#4264fb) !important;*/
  /*background-color: #4264fb!important;*/
  /*background-image: url(/static/img/ilustraciones/home-top-grid-xl.svg);*/
  background-color: #050F2C ! important;

  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
  -webkit-font-smoothing: antialiased;
  /*min-height: 1000px !important;*/
}
a {
  text-decoration: none;
}

.btn-buscar {
  color: #fff;
  background-color: #28a745;
  background-image: linear-gradient(-180deg, #ff595e 0%, #e64a4e 90%);
}

</style>

<template>
  <div id="menuAdmin" class="negro">
<!--       <v-toolbar  flat class="negro container-lg" dark>     -->
      <v-toolbar  flat class="negro" dark>
        <v-toolbar-items class="hidden-sm-and-down ma-0 pa-0 text-xs-left">
          <BuscarflyIcon @click="$router.push('/dashboard')" size="65px" fillColor="white"></BuscarflyIcon>
          <v-menu offset-y :nudge-width="100">
              <v-btn flat slot="activator">Rutas</v-btn>
            <v-list >
              <v-list-tile @click="$router.push('/admin/routes/new')">
                <v-list-tile-title>Nueva</v-list-tile-title>
              </v-list-tile>
              <v-list-tile @click="$router.push('/admin/routes/list-routes')">
                <v-list-tile-title>Mis Rutas</v-list-tile-title>
              </v-list-tile>
            </v-list>
          </v-menu>
          <v-btn flat @click="$router.push('/admin/units/list-unit')">Unidades</v-btn>
          <v-menu offset-y :nudge-width="100">
              <v-btn flat slot="activator">Precios</v-btn>
            <v-list >
              <v-list-tile @click="$router.push('/admin/price/new-price')">
                <v-list-tile-title>Nuevo</v-list-tile-title>
              </v-list-tile>
              <v-list-tile @click="$router.push('/admin/price/list-prices')">
                <v-list-tile-title>Mis Precios</v-list-tile-title>
              </v-list-tile>
            </v-list>
          </v-menu>
          <v-menu offset-y :nudge-width="100">
              <v-btn flat slot="activator">Horarios</v-btn>
            <v-list >
              <v-list-tile @click="$router.push('/admin/template/list-templates')">
                <v-list-tile-title>Mis Plantillas de Día</v-list-tile-title>
              </v-list-tile>
              <v-list-tile @click="$router.push('/admin/timetable/list-timetable')">
                <v-list-tile-title>Mis Planificaciones</v-list-tile-title>
              </v-list-tile>
            </v-list>
          </v-menu>
          <v-menu offset-y :nudge-width="100">
              <v-btn flat slot="activator">Usuarios</v-btn>
            <v-list >
              <v-list-tile @click="$router.push('/admin/template/list-templates')">
                <v-list-tile-title>Mis Plantillas</v-list-tile-title>
              </v-list-tile>
              <v-list-tile @click="$router.push('/admin/timetable/list-timetable')">
                <v-list-tile-title>Mis Horarios</v-list-tile-title>
              </v-list-tile>
            </v-list>
          </v-menu>
          <v-btn flat @click="$router.push('/admin/schedule/search')">Boletería</v-btn>


        </v-toolbar-items>
        <v-spacer></v-spacer>
<!--       <h1 v-show="horario.logo" class="title gris--text mb-0">{{ horario.cooperativa }}</h1> -->
        <el-dropdown class="ma-0 pa-0">
          <div class="el-dropdown-link">
          <img v-show="isLogo" height="35px"  :src="logo"  class="avatar-logo"></img>
          <v-icon color="white">expand_more</v-icon>
        </div>
        <el-dropdown-menu slot="dropdown" class="my-2">
          <li class="item px-3">{{userEmail}}</li>
          <li class="item dropdown-divider"></li>
          <div @click="goToSettigns">
            <el-dropdown-item>
              <el-button @click="goToSettigns" type="text">Configuraciones</el-button>
            </el-dropdown-item>
          </div>
          <li class="item dropdown-divider"></li>
          <div @click="logout">
            <el-dropdown-item>
              <el-button @click="logout" type="text">Salir</el-button>
            </el-dropdown-item>
          </div>
        </el-dropdown-menu>
        </el-dropdown>
      </v-toolbar>
  </div>
</template>

<style>

/*  @import '../../../static/css/style.css'*/

  .el-dropdown-link {
    cursor: pointer;
    color: white;
  }
  .el-icon-arrow-down {
    font-size: 14px;
  }

  .el-dropdown-menu__item{
    font-family: Helvetica Neue,Helvetica,PingFang SC,Hiragino Sans GB,Microsoft YaHei,SimSun,sans-serif;
    list-style-type: none;
  }
  .avatar-logo{
    border-radius: 3px;
    vertical-align: middle;
    display: inline-block;
    overflow: hidden;
    line-height: 1;
  }
  .item{
    font-family: Helvetica Neue,Helvetica,PingFang SC,Hiragino Sans GB,Microsoft YaHei,SimSun,sans-serif;
    list-style-type: none;
  }
  .dropdown-divider{
    height: 1px;
    margin: 8px 1px;
    background-color: #e1e4e8;
  }
  li{

  }


</style>

<script >
  import {URLWEB} from "../../app.config"


  require('../../../static/css/style.css')

  import BuscarflyIcon from "../../../static/img/icons/buscarfly.vue"
  export default {
    components: {
      BuscarflyIcon,
    },
    data: () => ({
      logo: '',
      isLogo: true,
      userEmail: localStorage.getItem('userEmail')
    }),
    methods: {
      goToSettigns(){
        this.$router.push('/admin/settings/profile')
      },
      logout(){
        this.$store.dispatch('logout')
        this.session = this.$store.getters.isAuthenticated
      }
    },
    mounted(){
      this.logo = URLWEB+"/upload/" + localStorage.getItem('logo');
    }
  };
</script>
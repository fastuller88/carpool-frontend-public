<template>
  <div id="menu">
    <MenuPhone :open="open" :move="move" v-if="$vuetify.breakpoint.mdAndDown"></MenuPhone>
    <MenuWeb :move="move" v-else></MenuWeb>
  </div>
</template>
<script>
import MenuWeb from './MenuWeb'
import MenuPhone from './MenuPhone'
export default {
  props: {
    move: {default: false, type: Boolean},
    open: {default: false, type: Boolean},
  },
  components: {
    MenuWeb,
    MenuPhone
  },
  data() {
    return {

    }
  },
  beforeDestroy() {

    
  },

  mounted() {

  },

  methods: {

    onResize() {

    }

  },

  created() {


  },
  mounted() {


  }
};

</script>
<style scoped>
</style>

<template>
  <Menu :open="open"></Menu>
</template>
<script>
  import Menu from '../Menu'
  export default {
    props: ["open"],
    name: 'menuPr',
    components: {
      Menu,
    },
    data() {
      return {
      }
    }
  };
</script>
<style scoped>
</style>

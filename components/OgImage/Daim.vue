<script setup lang="ts">
defineProps({
  title: { type: String, default: 'Daim' },
  description: { type: String, default: '' },
});
</script>

<template>
  <div
    style="display:flex;flex-direction:column;justify-content:space-between;width:100%;height:100%;padding:80px 100px;background:#050505;color:#f5f5f5;"
  >
    <div style="display:flex;font-size:25px;font-weight:700;">Daim</div>
    <div style="display:flex;flex-direction:column;">
      <div style="display:flex;font-size:75px;font-weight:700;line-height:1.1;">
        {{ title }}
      </div>
      <div
        v-if="description"
        style="display:flex;font-size:35px;opacity:0.8;margin-top:40px;"
      >
        {{ description }}
      </div>
    </div>
    <div style="display:flex;font-size:25px;opacity:0.6;">daim.dev</div>
  </div>
</template>

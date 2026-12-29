# Vue

A small directive on an element around the input is all it takes.

```vue
<script setup>
import { ref } from 'vue';
import BirdUI from 'bird-ui-kit';

const vBirds = { mounted: box => BirdUI.start({ root: box }) };

const on = ref(true);
const volume = ref(40);
const deleted = ref(false);
</script>

<template>
  <form @submit.prevent>
    <span v-birds><input type="checkbox" id="sound" data-birds="toggle" v-model="on" /></span>
    <label for="sound">Sound is {{ on ? 'on' : 'off' }}</label>

    <span v-birds><input type="range" id="level" data-birds v-model.number="volume" /></span>
    <label for="level">Volume {{ volume }}</label>

    <span v-birds><button type="button" id="remove" data-birds="hold" @confirm="deleted = true">Hold to delete</button></span>
    <p>{{ deleted ? 'Deleted' : 'Still here' }}</p>
  </form>
</template>
```

When Vue removes the element, its birds leave by themselves.

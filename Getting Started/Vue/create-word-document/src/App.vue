<script setup lang="ts">
import { createWordDocument, fetchImageBytes } from './wordDocument';

async function createWord(): Promise<void> {
  // Load the picture bytes first, so the document is only built when the images are available.
  const mountain200 = await fetchImageBytes('assets/Mountain-200.png');
  const mountain300 = await fetchImageBytes('assets/Mountain-300.png');
  createWordDocument(mountain200, mountain300);
}
</script>

<template>
  <div class="container">
    <div class="card">
      <h2>JavaScript Word Library</h2>
      <p>Click the button below to generate a Word document using the Syncfusion JavaScript Word Library.</p>
      <button type="button" @click="createWord">Generate Word</button>
    </div>
  </div>
</template>

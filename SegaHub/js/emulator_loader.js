let emulator;

function startEmulator(romName) {
  const canvas = document.getElementById('screen');
  fetch(`roms/${romName}`)
    .then(r => r.arrayBuffer())
    .then(romBuffer => {
      if (emulator) emulator.stop();
      emulator = new SegaEmulator(canvas, romBuffer);
      emulator.start();
    })
    .catch(err => console.error("Ошибка загрузки ROM:", err));
}

function stopEmulator() {
  if (emulator) emulator.stop();
}

function restartEmulator() {
  if (emulator) emulator.reset();
}
